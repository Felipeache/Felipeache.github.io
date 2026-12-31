#!/bin/sh
# Refresh the training page from Garmin and open it. Double-click to run.
cd "$(dirname "$0")" || exit 1
python3 -I scripts/athlete_garmin.py || echo "Refresh failed (reason above). Opening the last data."
python3 -I scripts/athlete_dashboard_build.py || echo "Build failed (reason above). Opening the last dashboard."
# The page needs the development server, which also serves the recovery data kept only on this computer.
[ -d node_modules ] || npm ci
echo "Close this window (or press Ctrl+C) when you are done."
npm run dev -- --open /training.html
