"""Race-plan generator for training.html. Stdlib only.

Input: athlete-activities.json snapshot (Strava activities + PRs).
Output: a dict for window.ATHLETE.racePlan. The training-athlete workflow runs it daily.
"""
import datetime as dt
import math

# ---- Config: change dates/goals here -------------------------------------
PLAN_START = dt.date(2026, 12, 21)   # Monday of the first plan week
RACES = [
    dict(key='half', name='Paris Half Marathon', date=dt.date(2027, 3, 7), dist_m=21097.5),
    dict(key='marathon', name='Paris Marathon', date=dt.date(2027, 4, 4), dist_m=42195),
]
WEEKLY_CEILING_KM = 100      # a cap, never a target
LONG_RUN_CAP_KM = 32
EASY_HR_CAP = 164            # top of Strava Z2 (max-HR zones)
# Weekly volumes come from the athlete's own plan (not generated). week start -> (km, group, type, label).
# Weeks after the half are not set yet: km stays None until the athlete provides them.
YOUR_PLAN = {
    '2026-12-21': (56, 'Base', 'load', 'Base'),
    '2026-12-28': (60, 'Base', 'load', 'Base · last week of base'),
    '2027-01-04': (75, 'Build', 'load', 'Build'),
    '2027-01-11': (46, 'Build', 'down', 'Build · down week'),
    '2027-01-18': (85, 'Build', 'load', 'Build'),
    '2027-01-25': (94, 'Build', 'load', 'Build'),
    '2027-02-01': (94, 'Build', 'load', 'Build'),
    '2027-02-08': (56, 'Build', 'down', 'Build · down week'),
    '2027-02-15': (94, 'Build', 'load', 'Build'),
    '2027-02-22': (94, 'Peak', 'load', 'Peak'),
    '2027-03-01': (51, 'Race week', 'race', 'Half Marathon week'),
}
DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
RUN_SPORTS = {'Run', 'TrailRun', 'VirtualRun'}


# ---- Fitness model ----------------------------------------------------------
def _vo2(v):            # v in m/min
    return -4.60 + 0.182258 * v + 0.000104 * v * v


def vdot(time_s, dist_m):
    t = time_s / 60.0
    v = dist_m / t
    pct = 0.8 + 0.1894393 * math.exp(-0.012778 * t) + 0.2989558 * math.exp(-0.1932605 * t)
    return _vo2(v) / pct


def pace_at(vd, frac):  # sec/km at a fraction of VDOT
    target = vd * frac
    a, b, c = 0.000104, 0.182258, -(4.60 + target)
    v = (-b + math.sqrt(b * b - 4 * a * c)) / (2 * a)
    return 1000 / v * 60


def predict_s(vd, dist_m):
    lo, hi = 600.0, 30000.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if vdot(mid, dist_m) > vd:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def fmt_pace(s):
    s = round(s)
    return f"{s // 60}:{s % 60:02d}"


def fmt_time(s):
    s = round(s)
    return f"{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}"


def load_series(acts, today):
    daily = {}
    for a in acts:
        d = dt.date.fromisoformat(a['date'])
        daily[d] = daily.get(d, 0) + a['effort']
    ctl = atl = 0.0
    hist = {}
    d = min(daily)
    while d <= today:
        e = daily.get(d, 0)
        ctl += (e - ctl) / 42
        atl += (e - atl) / 7
        hist[d] = (ctl, atl)
        d += dt.timedelta(days=1)
    return hist


def monday(d):
    return d - dt.timedelta(days=d.weekday())


PURPOSE = {
    'Base': 'Rebuild easy volume and routine. Strides and fartlek only.',
    'Build': 'Add threshold work, marathon-pace runs and longer long runs.',
    'Peak': 'Highest volume of the block, the week before the half.',
    'Race week': 'Race. Keep the week light and the legs fresh.',
    'Recovery': 'Absorb the half, keep the legs moving, sharpen gently.',
    'Taper': 'Cut volume, keep some intensity, arrive fresh.',
}


def phase_runs(weeks):
    runs = []
    for w in weeks:
        end = (dt.date.fromisoformat(w['start']) + dt.timedelta(days=6)).isoformat()
        if runs and runs[-1]['group'] == w['group']:
            runs[-1]['end'] = end
            runs[-1]['weeks'] += 1
        else:
            runs.append(dict(group=w['group'], start=w['start'], end=end, weeks=1, purpose=PURPOSE[w['group']]))
    return runs


# ---- Plan -----------------------------------------------------------------------
def build_plan(snap, races=RACES):
    today = dt.date.fromisoformat(snap['today'])
    asof = dt.date.fromisoformat(snap.get('generated', snap['today']))   # last day with data
    acts = snap['activities']
    runs = [a for a in acts if a['sport'] in RUN_SPORTS]
    best = snap['best_s']

    vd = max(vdot(best['k10'], 10000), vdot(best['half'], 21097.5))
    paces = dict(
        easy_lo=pace_at(vd, 0.70), easy_hi=pace_at(vd, 0.62),   # lo/hi = faster/slower pace
        marathon=predict_s(vd, 42195) * 1.03 / 42.195,   # +3%: endurance not yet at fitness level
        half=predict_s(vd, 21097.5) / 21.0975,
        threshold=pace_at(vd, 0.88), interval=pace_at(vd, 0.98),
    )
    est = dict(half=predict_s(vd, 21097.5), marathon=predict_s(vd, 42195) * 1.03)

    # fatigue state
    hist = load_series(acts, today)
    ctl, atl = hist[today]
    tsb = ctl - atl
    ratio = atl / ctl if ctl else 1
    notes = []
    vol_factor = 1.0
    quality_ok = True
    if tsb < -10 or ratio > 1.3:
        vol_factor, quality_ok = 0.85, False
        notes.append(f"Form is {tsb:+.1f} (ATL/CTL {ratio:.2f}), so this week's volume is cut 15% and quality sessions become easy runs.")
    elif tsb > 10:
        vol_factor = 1.05
        notes.append(f"Form is {tsb:+.1f}, so you are fresh: +5% volume allowed.")
    else:
        notes.append(f"Form is {tsb:+.1f} (ATL/CTL {ratio:.2f}), inside the productive band: no adjustment, plan runs as written.")

    # weekly volume baseline = trailing 4 weeks of running
    run28 = sum(a['km'] for a in runs if today - dt.timedelta(days=27) <= dt.date.fromisoformat(a['date']) <= today)
    run84 = sum(a['km'] for a in runs if today - dt.timedelta(days=83) <= dt.date.fromisoformat(a['date']) <= today)
    # rebuild baseline: recent 4 weeks, but never below 70% of the 12-week average
    base_wk = max(run28 / 4.0, 0.7 * run84 / 12.0)

    marathon = races[-1]['date']
    half = races[0]['date']
    wk0 = PLAN_START
    race_wk = monday(marathon)
    n_weeks = (race_wk - wk0).days // 7 + 1
    half_idx = (monday(half) - wk0).days // 7

    weeks = []
    for i in range(n_weeks):
        w2m = n_weeks - 1 - i
        wstart = wk0 + dt.timedelta(days=7 * i)
        spec = YOUR_PLAN.get(wstart.isoformat())
        if spec:
            km, group, typ, phase = spec
        elif i == half_idx + 1:
            km, group, typ, phase = None, 'Recovery', 'down', 'Recover + sharpen'
        elif w2m in (2, 1):
            km, group, typ, phase = None, 'Taper', 'down', 'Taper'
        elif w2m == 0:
            km, group, typ, phase = None, 'Race week', 'race', 'Marathon week'
        else:
            km, group, typ, phase = None, 'Build', 'load', 'Build'
        weeks.append(dict(start=wstart.isoformat(), idx=i, w2m=w2m, km=km, phase=phase, type=typ, group=group))

    ci = min(max((monday(today) - wk0).days // 7, 0), n_weeks - 1)    # current week
    cur = weeks[ci]
    cur_km = round(min((cur['km'] or max(base_wk * 1.15, 18.0)) * vol_factor, WEEKLY_CEILING_KM), 1)
    cur['km'] = cur_km
    phase_key = cur['phase']
    peak_w = max((w for w in weeks if w['km']), key=lambda w: w['km'])

    # sessions for a week: all 7 days, Wed and Fri are rest ---------------------------
    def easy_txt(km, strides=False):
        s = f"{km:.0f} km easy, {fmt_pace(paces['easy_lo'])} to {fmt_pace(paces['easy_hi'])}/km, HR under {EASY_HR_CAP} bpm"
        return s + (", then 6 × 20 s strides" if strides else "")

    REST = dict(Wed=('Rest day', 'Full rest or 10 min of mobility. Adaptation happens on rest days.'),
                Fri=('Rest day', 'Rest. Optional 20 to 30 min of strength work, nothing hard.'))
    fr = dict(Mon=0.16, Tue=0.20, Thu=0.14, Sat=0.18, Sun=0.32)

    def week_sessions(wk_start, week_km, phase_key):
        kms = {d: round(week_km * f) for d, f in fr.items()}
        kms['Sun'] = min(kms['Sun'], LONG_RUN_CAP_KM)
        meta = dict(leftKm=None, behindKm=0.0)
        past = [d for d in fr if wk_start + dt.timedelta(days=DAYS.index(d)) < min(today, asof)]
        rem = [d for d in fr if d not in past]
        if past and rem:
            done_prior = sum(a['km'] for a in runs if wk_start <= dt.date.fromisoformat(a['date']) < min(today, asof))
            left = max(week_km - done_prior, 0.0)
            tot = sum(fr[d] for d in rem)
            alloc = {d: left * fr[d] / tot for d in rem}
            if alloc.get('Sun', 0) > LONG_RUN_CAP_KM:
                extra = alloc['Sun'] - LONG_RUN_CAP_KM
                alloc['Sun'] = LONG_RUN_CAP_KM
                others = [d for d in rem if d != 'Sun']
                for d in others:
                    alloc[d] += extra * fr[d] / sum(fr[x] for x in others)
            for d in rem:
                kms[d] = round(alloc[d])
            expected = week_km * sum(fr[d] for d in past)
            meta = dict(leftKm=round(left, 1), behindKm=round(max(expected - done_prior, 0.0), 1))
        base_phase = phase_key.startswith('Base')
        ses = {'Mon': ('Easy + strides', easy_txt(kms['Mon'], True))}
        if not quality_ok:
            ses['Tue'] = ('Easy (quality swapped out)', easy_txt(kms['Tue']))
        elif base_phase:
            n = 6 if kms['Tue'] < 8 else 8
            ses['Tue'] = ('Fartlek', f"2 km easy, {n} × 1 min @ {fmt_pace(paces['interval'])}/km with 90 s jog, easy to {kms['Tue']} km")
        else:
            work = max(kms['Tue'] - 4, 3)
            n = max(round(work / 2), 2)
            ses['Tue'] = ('Threshold', f"2 km warm-up, {n} × 2 km @ {fmt_pace(paces['threshold'])}/km (60 s jog), 2 km cool-down")
        ses['Thu'] = ('Easy', easy_txt(kms['Thu']))
        if base_phase or not quality_ok:
            ses['Sat'] = ('Easy + strides', easy_txt(kms['Sat'], True))
        else:
            mp = max(kms['Sat'] - 5, 3)
            ses['Sat'] = ('Marathon pace', f"3 km easy, {mp} km @ {fmt_pace(paces['marathon'])}/km, 2 km easy")
        long_km = kms['Sun']
        if base_phase or not quality_ok or long_km < 18:
            ses['Sun'] = ('Long run', f"{long_km} km easy, {fmt_pace(paces['easy_lo'])} to {fmt_pace(paces['easy_hi'])}/km, HR under {EASY_HR_CAP} bpm")
        else:
            fin = min(10, long_km // 3)
            ses['Sun'] = ('Long run, MP finish', f"{long_km} km: first {long_km - fin} km easy, last {fin} km @ {fmt_pace(paces['marathon'])}/km")
        out = []
        for dname in DAYS:
            d = wk_start + dt.timedelta(days=DAYS.index(dname))
            if dname in REST:
                title, detail = REST[dname]
                out.append(dict(day=dname, date=d.isoformat(), title=title, km=0, detail=detail, status='rest', doneKm=0))
                continue
            day_runs = [a for a in runs if a['date'] == d.isoformat()]
            done_km = round(sum(a['km'] for a in day_runs), 1)
            status = ('done' if day_runs and done_km >= 2 else 'today' if d == today else 'upcoming' if d > today
                      else 'missed' if d < asof else 'no data')
            title, detail = ses[dname]
            out.append(dict(day=dname, date=d.isoformat(), title=title, km=kms[dname], detail=detail, status=status, doneKm=done_km))
        return out, meta

    week_start = wk0 + dt.timedelta(days=7 * ci)
    shown = []
    for i in range(ci, min(ci + 3, n_weeks)):     # spare weeks so an old page still has the current one
        w = weeks[i]
        ws = wk0 + dt.timedelta(days=7 * i)
        if i != ci:
            w['km'] = round(min((w['km'] or max(base_wk * 1.15, 18.0)) * vol_factor, WEEKLY_CEILING_KM), 1)
        done = round(sum(a['km'] for a in runs if ws <= dt.date.fromisoformat(a['date']) <= ws + dt.timedelta(days=6)), 1)
        ses, meta = week_sessions(ws, w['km'], w['phase'])
        shown.append(dict(start=ws.isoformat(), end=(ws + dt.timedelta(days=6)).isoformat(),
                          phase=w['phase'], type=w['type'], group=w['group'], km=w['km'], doneKm=done, provisional=False,
                          leftKm=meta['leftKm'], behindKm=meta['behindKm'], sessions=ses))
    out_sessions = shown[0]['sessions']

    # race tiles
    pb = dict(half=best['half'], marathon=best['marathon'])
    tiles = []
    for r in races:
        e = est[r['key']]
        tiles.append(dict(key=r['key'], name=r['name'], date=r['date'].isoformat(), days=(r['date'] - today).days,
                          estimate=fmt_time(e), pb=fmt_time(pb[r['key']]), faster=round(pb[r['key']] - e),
                          goalPace=fmt_pace(e / (r['dist_m'] / 1000))))
    week_done_km = round(sum(a['km'] for a in runs if week_start <= dt.date.fromisoformat(a['date']) <= week_start + dt.timedelta(days=6)), 1)

    return dict(
        races=tiles, vdot=round(vd, 1), ceiling=WEEKLY_CEILING_KM,
        paces={k: fmt_pace(v) for k, v in paces.items()},
        phase=phase_key, weekNo=ci + 1, weeksTotal=n_weeks, weekKm=cur_km, weekDoneKm=week_done_km,
        baselineKm=round(base_wk, 1), recent4wKm=round(run28 / 4.0, 1), avg12wKm=round(run84 / 12.0, 1), peakKm=peak_w['km'], peakWeek=peak_w['start'], planSource='your plan',
        notes=notes, sessions=out_sessions, weeks=shown,
        ramp=[dict(start=w['start'], km=w['km'], phase=w['phase'], type=w['type'], group=w['group']) for w in weeks],
        calendar=[dict(start=w['start'], end=(dt.date.fromisoformat(w['start']) + dt.timedelta(days=6)).isoformat(), phase=w['phase'], group=w['group'], type=w['type'], km=w['km']) for w in weeks],
        raceDays=[dict(key=r['key'], name=r['name'], date=r['date'].isoformat()) for r in races],
        phases=phase_runs(weeks),
        form=dict(ctl=round(ctl, 1), atl=round(atl, 1), tsb=round(tsb, 1), ratio=round(ratio, 2)),
    )
