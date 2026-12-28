#!/bin/sh
# Refresh the training page from Garmin and open it. Double-click to run.
cd "$(dirname "$0")" || exit 1
python3 -I scripts/athlete_garmin.py || echo "Refresh failed (reason above). Opening the last data."
python3 -I scripts/athlete_dashboard_build.py || echo "Build failed (reason above). Opening the last dashboard."
open training.html
