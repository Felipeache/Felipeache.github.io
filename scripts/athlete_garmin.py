"""Garmin Connect Personal API access for training.html. Stdlib only.

    python3 -I scripts/athlete_garmin.py --probe     # print response field names, no values
    python3 -I scripts/athlete_garmin.py             # refresh athlete-activities.json

The key is read from GARMIN_API_KEY, or else ~/.config/garmin/connect-personal-api-key, and is never printed.
The snapshot it writes is gitignored: it holds recovery data.
"""
import datetime as dt
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

BASE = 'https://personal.connectapi.garmin.com'
TOKEN_PATH = '/personalapitoken-service/personal-api/personal-api-key/token'
KEY_FILE = os.path.expanduser('~/.config/garmin/connect-personal-api-key')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SNAPSHOT = os.path.join(ROOT, 'athlete-activities.json')
EFFORT_SCALE = 0.402   # Garmin training load -> Strava Relative Effort scale, measured on activities in both
ATHLETE = dict(name='Luis Felipe Henao', initials='LH')
HISTORY_START = '2025-01-01'
RECOVERY_DAYS = 14


class GarminError(Exception):
    pass


def _open(req, what):
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return resp.read().decode('utf-8')
    except urllib.error.HTTPError as err:
        raise GarminError(f'{what}: HTTP {err.code} {err.reason}')
    except urllib.error.URLError as err:
        raise GarminError(f'{what}: {err.reason}')


def connect():
    """Exchange the API key for a bearer token and return a get(path, **params) function."""
    key = os.environ.get('GARMIN_API_KEY', '').strip()
    if not key:
        try:
            with open(KEY_FILE) as fh:
                key = fh.read().strip()
        except OSError:
            raise GarminError(f'no API key in GARMIN_API_KEY or at {KEY_FILE}')
    token = _open(urllib.request.Request(BASE + TOKEN_PATH, data=b'', method='POST',
                  headers={'Accept': '*/*', 'Authorization': 'ApiKey ' + key, 'User-Agent': 'athlete-dashboard'}),
                  'token exchange').strip()

    def get(path, **params):
        url = BASE + path + ('?' + urllib.parse.urlencode(params) if params else '')
        body = _open(urllib.request.Request(url, headers={
            'Accept': 'application/json', 'Authorization': 'Bearer ' + token, 'User-Agent': 'athlete-dashboard'}), path)
        return json.loads(body) if body.strip() else None

    return get


def shape(value, depth=0):
    """Field names and types only, never values."""
    if isinstance(value, dict):
        if depth > 3:
            return 'object'
        return {k: shape(v, depth + 1) for k, v in value.items()}
    if isinstance(value, list):
        return [shape(value[0], depth + 1)] if value else []
    return type(value).__name__


def probe():
    get = connect()
    today = dt.date.today()
    day = (today - dt.timedelta(days=1)).isoformat()
    week = (today - dt.timedelta(days=7)).isoformat()
    acts = []

    def show(name, path, **params):
        try:
            data = get(path, **params)
        except GarminError as err:
            print(f'## {name}: FAILED {err}'.replace(str(acts[0]['activityId']) if acts else '\0', '{id}'))
            return None
        print(f'## {name}\n{json.dumps(shape(data))}')
        return data

    found = show('activities', '/activitylist-service/activities/search/activities', start=0, limit=3)
    if found:
        acts.extend(found)
        aid = acts[0]['activityId']
        show('activity summary', f'/activity-service/activity/{aid}')
        show('activity splits', f'/activity-service/activity/{aid}/splits')
        show('activity time in HR zones', f'/activity-service/activity/{aid}/hrTimeInZones')
    show('HR zones', '/biometric-service/heartRateZones/v2')
    show('daily summaries', '/usersummary-service/v2/dailysummaries', startDate=week, endDate=day)
    show('sleep', '/sleep-service/sleep/dailySleepSummariesByDate', startDate=week, endDate=day)
    show('HRV', f'/hrv-service/hrv/daily/{week}/{day}')
    show('heart rate', '/wellness-service/wellness/dailyHeartRate', date=day)
    show('stress', f'/usersummary-service/stats/stress/daily/{week}/{day}')
    show('body battery', '/wellness-service/wellness/bodyBattery/reports/daily', startDate=week, endDate=day)


# ---- Refresh ---------------------------------------------------------------
def sport_of(type_key):
    if 'running' in type_key or type_key == 'virtual_run':
        return 'Run'
    if 'cycling' in type_key or 'biking' in type_key or type_key == 'virtual_ride':
        return 'Ride'
    if 'swimming' in type_key:
        return 'Swim'
    return {'hiking': 'Hike', 'walking': 'Walk', 'yoga': 'Yoga', 'hiit': 'HighIntensityIntervalTraining',
            'strength_training': 'WeightTraining'}.get(type_key, type_key)


def fetch_activities(get, today):
    found, start = [], 0
    while True:
        page = get('/activitylist-service/activities/search/activities', start=start, limit=100,
                   startDate=HISTORY_START, endDate=today) or []
        found.extend(page)
        if len(page) < 100:
            return found
        start += 100


def to_row(a):
    return dict(date=a['startTimeLocal'][:10], sport=sport_of(a['activityType']['typeKey']),
                km=round((a.get('distance') or 0) / 1000, 3),
                moving_s=round(a.get('movingDuration') or a.get('duration') or 0),
                elev=round(a.get('elevationGain') or 0), load=a.get('activityTrainingLoad') or 0)


def latest_runs(acts, count=3):
    """The newest runs with heart rate, newest first. No activity names."""
    runs = [a for a in acts if sport_of(a['activityType']['typeKey']) == 'Run' and a.get('averageHR')]
    out = []
    for a in sorted(runs, key=lambda x: x['startTimeLocal'], reverse=True)[:count]:
        when = dt.datetime.fromisoformat(a['startTimeLocal'])
        km = a['distance'] / 1000
        secs = a.get('movingDuration') or a.get('duration')
        pace = round(secs / km) if km else 0
        h, rest = divmod(round(secs), 3600)
        out.append(dict(when=f"{when:%a} {when.day} {when:%b} · {when:%H:%M}", dist=round(km, 2),
                        pace=f'{pace // 60}:{pace % 60:02d}', time=(f'{h}:' if h else '') + f'{rest // 60:02d}:{rest % 60:02d}',
                        hr=round(a['averageHR']), elev=round(a.get('elevationGain') or 0)))
    return out


def recovery(get, today):
    days = [today - dt.timedelta(days=n) for n in range(RECOVERY_DAYS - 1, -1, -1)]
    start, end = days[0].isoformat(), today.isoformat()
    out = {d.isoformat(): dict(date=d.isoformat()) for d in days}

    def put(date, **values):
        if date in out:
            out[date].update({k: v for k, v in values.items() if v is not None and v >= 0})

    errors = []

    def attempt(name, fn):
        try:
            fn()
        except (GarminError, KeyError, TypeError, ValueError) as err:
            errors.append(f'{name}: {err}')

    def daily():
        data = get('/usersummary-service/v2/dailysummaries', startDate=start, endDate=end) or {}
        for x in data.get('data', []):
            bb = x.get('bodyBattery') or {}
            put(x['calendarDate'], rhr=(x.get('heartRate') or {}).get('restingValue'),
                stress=(x.get('stress') or {}).get('avgLevel'), bb=bb.get('maxValue'))

    def sleep():
        for x in get('/sleep-service/sleep/dailySleepSummariesByDate', startDate=start, endDate=end) or []:
            secs = x.get('sleepTimeSeconds')
            put(x['calendarDate'], sleep=round(secs / 3600, 2) if secs else None,
                sleepScore=((x.get('sleepScores') or {}).get('overall') or {}).get('value'))

    def hrv():
        data = get(f'/hrv-service/hrv/daily/{start}/{end}') or {}
        for x in data.get('hrvSummaries', []):
            base = x.get('baseline') or {}
            put(x['calendarDate'], hrv=x.get('lastNightAvg'), hrvLow=base.get('balancedLow'), hrvHigh=base.get('balancedUpper'))

    attempt('daily summaries', daily)
    attempt('sleep', sleep)
    attempt('HRV', hrv)
    return list(out.values()), errors


def refresh():
    today = dt.date.today()
    get = connect()
    acts = fetch_activities(get, today.isoformat())
    if not acts:
        raise GarminError('no activities returned; the snapshot was left unchanged')
    rows = [to_row(a) for a in acts]
    for r in rows:
        r['effort'] = round(r.pop('load') * EFFORT_SCALE)
    rec, errors = recovery(get, today)

    snap = dict(athlete=ATHLETE, source='garmin', generated=today.isoformat(), today=today.isoformat(),
                activities=sorted(rows, key=lambda r: r['date'], reverse=True),
                latest_runs=latest_runs(acts), recovery=rec)
    with open(SNAPSHOT + '.tmp', 'w') as fh:
        json.dump(snap, fh, indent=1, ensure_ascii=False)
    os.replace(SNAPSHOT + '.tmp', SNAPSHOT)
    print(f'Garmin: {len(rows)} activities')
    for e in errors:
        print('  missing', e)


if __name__ == '__main__':
    try:
        probe() if '--probe' in sys.argv else refresh()
    except GarminError as err:
        sys.exit(f'Garmin: {err}')
