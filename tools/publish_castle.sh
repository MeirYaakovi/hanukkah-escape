#!/bin/sh
# Publishes the castle branch's index.html as a preview at /castle/ on main.
set -e
git checkout -q main
mkdir -p castle
git show castle:index.html | sed '0,/<head>/s//<head>\n<base href="..\/">/' > castle/index.html
git checkout castle -- wings stages.sealed.js
git rm -rq --ignore-unmatch stages.js stages/pack_1.json stages/pack_2.json stages/pack_3.json stages/pack_4.json stages/pack_5.json stages/pack_6.json stages/pack_7.json stages/pack_8.json
git add castle wings stages.sealed.js
git commit -q -m "Update castle preview

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01NExcDTFF88PYMK33E6MTPX" || true
git push -q origin main
git checkout -q castle
