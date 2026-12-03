#!/bin/bash
# AWAI-4117 minimal host restart/readback fixture. Usage: run.sh <empty-temp-dir>
set -euo pipefail
T="$1"; HERE="$(cd "$(dirname "$0")" && pwd)"; APP="$(cd "$HERE/../.." && pwd)"
JAVA_HOME="${JAVA_HOME:-/opt/homebrew/opt/openjdk@21}"; J="$JAVA_HOME/bin"
[ -z "$(ls -A "$T" 2>/dev/null)" ] || { echo "fixture dir must be empty"; exit 2; }
mkdir -p "$T/classes" "$T/data"
"$J/javac" -d "$T/classes" "$APP/src-tauri/gen/android/app/src/main/java/network/awai/drive/DriveFiles.java" "$HERE/RestartReadback.java"
wait_flag(){ for _ in $(seq 1 300); do [ -f "$1" ] && return 0; sleep 0.1; done; echo "timeout $1"; exit 1; }
echo "== phase 1: save via DriveFiles (JVM A)"
"$J/java" -cp "$T/classes" RestartReadback save "$T/data" & PA=$!
wait_flag "$T/data/java-saved.flag"; kill -9 $PA; wait $PA 2>/dev/null || echo "JVM A exit=$? (137 = SIGKILL)"
echo "== phase 2: seal encrypted snapshot (node B)"
node "$HERE/encrypted-restart.mjs" save "$T/data" "$T/data" & PB=$!
wait_flag "$T/data/enc-saved.flag"; kill -9 $PB; wait $PB 2>/dev/null || echo "node B exit=$? (137 = SIGKILL)"
ls -a "$T/data/drive-local-v1/owner-synthetic-user"
echo "== phase 3: fresh JVM C readback"
"$J/java" -cp "$T/classes" RestartReadback read "$T/data"
echo "== phase 4: fresh node D open + compare"
node "$HERE/encrypted-restart.mjs" read "$T/data" "$T/data"
