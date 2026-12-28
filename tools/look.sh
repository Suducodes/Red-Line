#!/bin/sh
# tools/look.sh <model> <outdir> [views...]: path-traced previews, one after another
B="/c/Program Files/Blender Foundation/Blender 5.1/blender.exe"; M=$1; O=$2; shift 2
for v in "$@"; do timeout 75 "$B" -b -P art/look.py -- $M "$O/$M-$v.png" $v 48 2>&1 | grep -E "Error|error|line|TRIS|^AT|Saved" | tail -${LINES_:-14}; done
