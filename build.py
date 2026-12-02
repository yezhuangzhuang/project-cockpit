# -*- coding: utf-8 -*-
"""Build data.js for the requirement-first project cockpit.

Usage:
    python build.py --input examples/demo/project.json
    python build.py --input my-project.json --out data.js
"""
from __future__ import annotations
import argparse
import json
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
REQUIRED_PROJECT = ["name"]
REQUIRED_FOCUS = ["rid", "requirement", "week", "milestone", "task", "status", "progress"]
REQUIRED_REQ = ["id", "name", "progress", "status"]
REQUIRED_TL = ["week", "rid", "label", "status"]

def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)

def validate(d):
    errors = []
    p = d.get("project") or {}
    for k in REQUIRED_PROJECT:
        if not p.get(k):
            errors.append("project." + k + " missing")
    f = d.get("focus") or {}
    for k in REQUIRED_FOCUS:
        if f.get(k) is None or f.get(k) == "":
            errors.append("focus." + k + " missing")
    reqs = d.get("requirements") or []
    if not reqs:
        errors.append("requirements empty")
    for i, r in enumerate(reqs):
        for k in REQUIRED_REQ:
            if r.get(k) is None or r.get(k) == "":
                errors.append("requirements[%d].%s missing" % (i, k))
    tl = d.get("timeline") or []
    if not tl:
        errors.append("timeline empty")
    for i, x in enumerate(tl):
        for k in REQUIRED_TL:
            if x.get(k) is None or x.get(k) == "":
                errors.append("timeline[%d].%s missing" % (i, k))
    return errors

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--input", default=os.path.join(ROOT, "examples", "demo", "project.json"))
    ap.add_argument("--out", default=os.path.join(ROOT, "data.js"))
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    d = load(a.input)
    errors = validate(d)
    if errors:
        for e in errors:
            print("ERROR", e, file=sys.stderr)
        return 1
    if a.check:
        print("ok", len(d.get("requirements", [])), "requirements")
        return 0
    with open(a.out, "w", encoding="utf-8") as f:
        f.write("window.DASHBOARD_DATA = " + json.dumps(d, ensure_ascii=False, indent=2) + ";\n")
    print("wrote", a.out, len(d.get("requirements", [])), "requirements")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
