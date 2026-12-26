#!/usr/bin/env python3
"""
AI Engineering Academy — content compiler.

Reads lesson/exam sources from content-src/ and writes JavaScript bundles to data/
that index.html loads (works straight from file://, no server needed).

Usage:  python3 tools/build.py
Needs:  pip install markdown pygments pyyaml
"""
from __future__ import annotations

import html
import json
import re
import shlex
import sys
from pathlib import Path

import markdown
import yaml
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name, TextLexer

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "content-src"
OUT = ROOT / "data"

SECTION_ORDER = [
    ("objectives", "Learning Objectives"),
    ("prerequisites", "Prerequisites"),
    ("concept", "Conceptual Explanation"),
    ("mechanics", "Internal Mechanics"),
    ("visual", "Visual Explanation"),
    ("code", "Code Walkthrough"),
    ("compare", "Compare & Contrast"),
    ("realworld", "Real-World Applications"),
    ("mistakes", "Common Mistakes"),
    ("exercises", "Practice Exercises"),
    ("quiz", "Knowledge Check"),
]
SECTION_TITLES = dict(SECTION_ORDER)

FORMATTER = HtmlFormatter(nowrap=True, classprefix="t-")


class BuildError(Exception):
    pass


# --------------------------------------------------------------------------- markdown

FENCE_RE = re.compile(r"^```([^\n`]*)\n(.*?)^```[ \t]*$", re.M | re.S)
CALLOUT_RE = re.compile(r"^:::(tip|warn|info|key|deep)[ \t]*(.*?)\n(.*?)^:::[ \t]*$", re.M | re.S)


def render_code(lang: str, flags: list[str], code: str) -> str:
    code = code.rstrip("\n")
    try:
        lexer = get_lexer_by_name(lang) if lang else TextLexer()
    except Exception:
        lexer = TextLexer()
    body = highlight(code, lexer, FORMATTER)
    runnable = lang in ("python", "py") and "norun" not in flags
    label = {"python": "Python", "py": "Python", "bash": "Terminal", "shell": "Terminal",
             "text": "Output", "console": "Terminal", "pycon": "Python REPL", "toml": "TOML",
             "json": "JSON", "yaml": "YAML", "ini": "INI"}.get(lang, lang or "text")
    if "output" in flags:
        label = "Output"
    attrs = f' data-lang="{html.escape(lang)}"'
    if runnable:
        attrs += ' data-run="1"'
    if "output" in flags or lang == "text":
        attrs += ' data-kind="output"'
    raw = html.escape(code)
    return (f'<div class="code"{attrs}><div class="code-bar"><span>{html.escape(label)}</span></div>'
            f'<pre><code>{body}</code></pre><textarea class="code-src" hidden>{raw}</textarea></div>')


def md_to_html(text: str, widgets: dict | None = None) -> str:
    """Render markdown with our own code-block, callout and widget handling."""
    placeholders: dict[str, str] = {}

    def stash(fragment: str) -> str:
        key = f"ZZPH{len(placeholders)}ZZ"
        placeholders[key] = fragment
        return f"\n\n{key}\n\n"

    def fence(m):
        info = m.group(1).strip().split()
        lang = info[0] if info else ""
        return stash(render_code(lang, info[1:], m.group(2)))

    text = FENCE_RE.sub(fence, text)

    def callout(m):
        kind, title, body = m.group(1), m.group(2).strip(), m.group(3)
        default = {"tip": "Tip", "warn": "Watch out", "info": "Note", "key": "Key idea",
                   "deep": "Going deeper"}[kind]
        inner = md_to_html(body)
        return stash(f'<div class="callout callout-{kind}"><div class="callout-title">'
                     f'{html.escape(title or default)}</div>{inner}</div>')

    text = CALLOUT_RE.sub(callout, text)

    if widgets:
        for key, frag in widgets.items():
            text = text.replace(key, stash(frag))

    out = markdown.markdown(text, extensions=["tables", "sane_lists", "attr_list", "md_in_html"],
                            output_format="html")
    # placeholders may come wrapped in <p>
    for _ in range(5):
        if "ZZPH" not in out:
            break
        for key, frag in placeholders.items():
            out = out.replace(f"<p>{key}</p>", frag).replace(key, frag)
    return out


def restore(text: str, placeholders: dict) -> str:
    return text


def md_inline(text: str) -> str:
    out = markdown.markdown(text.strip(), output_format="html")
    if out.startswith("<p>") and out.endswith("</p>") and out.count("<p>") == 1:
        out = out[3:-4]
    return out


# --------------------------------------------------------------------------- parser

def parse_args(rest: str) -> tuple[list[str], dict]:
    pos, kw = [], {}
    for tok in shlex.split(rest):
        if "=" in tok:
            k, v = tok.split("=", 1)
            kw[k] = v
        else:
            pos.append(tok)
    return pos, kw


def parse_source(path: Path) -> dict:
    lines = path.read_text(encoding="utf-8").splitlines()
    doc = {"meta": {}, "sections": {}, "exercises": [], "quiz": [], "widgets": {}}
    cur = None          # current block dict
    cur_field = None    # field name to append lines to
    in_fence = False
    widget = None

    def start(block, field):
        nonlocal cur, cur_field
        cur, cur_field = block, field
        block.setdefault(field, [])

    for lineno, line in enumerate(lines, 1):
        stripped = line.strip()
        if stripped.startswith("```"):
            in_fence = not in_fence if stripped == "```" or not in_fence else in_fence
        if line.startswith("@@") and not in_fence:
            directive, _, rest = line[2:].partition(" ")
            pos, kw = parse_args(rest)
            if widget is not None and directive != "endwidget":
                raise BuildError(f"{path}:{lineno}: directive inside widget")
            if directive == "meta":
                cur, cur_field = {"_meta": []}, "_meta"
                doc["_metablock"] = cur
            elif directive == "section":
                name = pos[0]
                if name not in SECTION_TITLES and name not in ("intro",):
                    raise BuildError(f"{path}:{lineno}: unknown section {name}")
                block = {"name": name, "md": []}
                doc["sections"][name] = block
                start(block, "md")
            elif directive == "widget":
                key = f"ZZWG{len(doc['widgets'])}ZZ"
                widget = {"type": pos[0], "body": [], "key": key, "kw": kw}
                cur["md" if "md" in cur else cur_field].append("\n" + key + "\n")
            elif directive == "endwidget":
                cfg = yaml.safe_load("\n".join(widget["body"])) or {}
                cfg.update(widget["kw"])
                doc["widgets"][widget["key"]] = (
                    f'<div class="widget" data-widget="{html.escape(widget["type"])}" '
                    f"data-config='{html.escape(json.dumps(cfg), quote=True)}'></div>")
                widget = None
            elif directive == "exercise":
                ex = {"id": pos[0], "level": kw.get("level", "basic"), "title": kw.get("title", ""),
                      "lesson": kw.get("lesson"), "kind": kw.get("kind", "code"),
                      "prompt": [], "hints": []}
                doc["exercises"].append(ex)
                start(ex, "prompt")
            elif directive == "quiz":
                q = {"id": pos[0], "type": kw.get("type", "mc"), "lesson": kw.get("lesson"),
                     "prompt": [], "options": [], "explain": [], "accept": []}
                doc["quiz"].append(q)
                start(q, "prompt")
            elif directive in ("starter", "solution", "check", "explain", "accept", "options", "rubric"):
                start(cur, directive)
            elif directive == "hint":
                cur["hints"].append([])
                cur_field = "_hint"
            else:
                raise BuildError(f"{path}:{lineno}: unknown directive @@{directive}")
            continue
        if widget is not None:
            widget["body"].append(line)
            continue
        if cur is None:
            if stripped:
                raise BuildError(f"{path}:{lineno}: text before first directive")
            continue
        if cur_field == "_hint":
            cur["hints"][-1].append(line)
        else:
            cur[cur_field].append(line)

    meta = yaml.safe_load("\n".join(doc.pop("_metablock", {"_meta": []})["_meta"])) or {}
    doc["meta"] = meta
    return doc


def join(lines) -> str:
    return "\n".join(lines).strip("\n") if isinstance(lines, list) else (lines or "")


def strip_code_fence(text: str) -> str:
    t = text.strip("\n")
    m = re.match(r"^```[^\n]*\n(.*?)\n```\s*$", t, re.S)
    return m.group(1) if m else t


def compile_doc(doc: dict, path: Path, kind: str) -> dict:
    meta = doc["meta"]
    if "id" not in meta:
        raise BuildError(f"{path}: meta.id missing")
    widgets = doc["widgets"]
    out = dict(meta)
    out["sections"] = []
    order = SECTION_ORDER if kind == "lesson" else [("intro", "Instructions")]
    for name, title in order:
        if name == "quiz":
            continue
        block = doc["sections"].get(name)
        if block is None:
            if kind == "lesson" and name != "exercises":
                raise BuildError(f"{path}: missing section {name}")
            if name != "exercises":
                continue
            block = {"md": []}
        used = {k: v for k, v in widgets.items() if k in join(block["md"])}
        out["sections"].append({"id": name, "title": title, "html": md_to_html(join(block["md"]), used)})

    exs = []
    for ex in doc["exercises"]:
        rubric = [md_inline(l.strip()[2:]) for l in ex.get("rubric", []) if l.strip().startswith("- ")]
        if ex["kind"] == "rubric" and not rubric:
            raise BuildError(f"{path}: exercise {ex['id']}: kind=rubric needs a @@rubric list of '- item' lines")
        if ex["kind"] not in ("code", "rubric"):
            raise BuildError(f"{path}: exercise {ex['id']}: unknown kind {ex['kind']}")
        exs.append({
            "kind": ex["kind"], "rubric": rubric,
            "id": ex["id"], "level": ex["level"], "title": ex["title"], "lesson": ex.get("lesson"),
            "prompt": md_to_html(join(ex["prompt"])),
            "starter": strip_code_fence(join(ex.get("starter", []))),
            "hints": [md_to_html(join(h)) for h in ex["hints"]],
            "solution": md_to_html(join(ex.get("solution", []))),
            "check": strip_code_fence(join(ex.get("check", []))),
        })
    out["exercises"] = exs

    qs = []
    for q in doc["quiz"]:
        opts, answer = [], []
        for line in q["options"]:
            if not line.strip():
                continue
            mark, text = line[:2], line[2:]
            if mark not in ("- ", "+ "):
                raise BuildError(f"{path}: quiz {q['id']}: option lines must start with '- ' or '+ '")
            if mark == "+ ":
                answer.append(len(opts))
            opts.append(md_inline(text))
        accept = [a.strip() for a in q["accept"] if a.strip()]
        if q["type"] == "input":
            if not accept:
                raise BuildError(f"{path}: quiz {q['id']}: input question needs @@accept")
        elif len(answer) != 1 or len(opts) < 2:
            raise BuildError(f"{path}: quiz {q['id']}: needs >=2 options and exactly one '+'")
        if not join(q["explain"]):
            raise BuildError(f"{path}: quiz {q['id']}: missing @@explain")
        qs.append({"id": q["id"], "type": q["type"], "lesson": q.get("lesson"),
                   "prompt": md_to_html(join(q["prompt"])), "options": opts,
                   "answer": answer[0] if answer else None, "accept": accept,
                   "explain": md_to_html(join(q["explain"]))})
    out["quiz"] = qs
    return out


# --------------------------------------------------------------------------- stages

def build_stage(curriculum: dict, skey: str, roadmap: dict, all_ids: dict) -> int:
    """Compile one stage: content-src/stageN/<module>/*.md -> data/stageN/<module>.js."""
    errors = 0
    stage = curriculum[skey]
    n = stage["id"]
    if skey != f"stage{n}":
        print(f"ERROR {skey}: id must be {skey[5:]}"); return 1
    if n != 1:
        stage.pop("parts", None)   # legacy fallback, Stage 1 only
    print(f"Stage {n}: {stage.get('title')}")
    rm = roadmap.get(n)
    if rm and stage.get("title") != rm["title"]:
        print(f"ERROR {skey}: title {stage.get('title')!r} differs from roadmap {rm['title']!r}"); errors += 1
    src_dir, out_dir = SRC / skey, OUT / skey
    for module in stage.get("modules", []):
        mid = module["id"]
        for ident in [mid] + [l["id"] for l in module["lessons"]]:
            if ident in all_ids:
                print(f"ERROR {skey}: id {ident} already used in {all_ids[ident]}"); errors += 1
            all_ids[ident] = skey
        if n != 1 and not re.fullmatch(rf"s{n:02d}-m\d\d", mid):
            print(f"ERROR {skey}: module id {mid} should look like s{n:02d}-m01"); errors += 1
        mdir = src_dir / mid
        bundle = {"id": mid, "stage": n, "lessons": {}, "exam": None}
        ready = 0
        for lesson in module["lessons"]:
            if n != 1 and not lesson["id"].startswith(mid + "-l"):
                print(f"ERROR {skey}: lesson id {lesson['id']} should start with {mid}-l"); errors += 1
            f = mdir / f"{lesson['id']}.md"
            if f.exists():
                try:
                    data = compile_doc(parse_source(f), f, "lesson")
                except BuildError as e:
                    print("ERROR", e); errors += 1; continue
                if data["id"] != lesson["id"]:
                    print(f"ERROR {f}: id mismatch"); errors += 1; continue
                if len(data["quiz"]) < 5:
                    print(f"ERROR {f}: quiz needs >=5 questions"); errors += 1
                if len(data["exercises"]) < 3:
                    print(f"ERROR {f}: needs >=3 exercises"); errors += 1
                bundle["lessons"][lesson["id"]] = data
                lesson["ready"] = True
                lesson["minutes"] = data.get("minutes")
                lesson["quizCount"] = len(data["quiz"])
                lesson["exerciseIds"] = [e["id"] for e in data["exercises"]]
                ready += 1
            else:
                lesson["ready"] = False
        exam_f = mdir / "exam.md"
        if exam_f.exists():
            try:
                bundle["exam"] = compile_doc(parse_source(exam_f), exam_f, "exam")
                module["examReady"] = True
                module["examExerciseIds"] = [e["id"] for e in bundle["exam"]["exercises"]]
            except BuildError as e:
                print("ERROR", e); errors += 1
        else:
            module["examReady"] = False
        module["ready"] = ready == len(module["lessons"]) and module.get("examReady", False)
        if ready or bundle["exam"]:
            out_dir.mkdir(parents=True, exist_ok=True)
            js = "ACADEMY.registerModule(" + json.dumps(bundle, ensure_ascii=False) + ");\n"
            (out_dir / f"{mid}.js").write_text(js, encoding="utf-8")
        print(f"  {mid}: {ready}/{len(module['lessons'])} lessons, exam={'yes' if bundle['exam'] else 'no'}")

    # topics: the roadmap topic tree used for display; every lesson must appear exactly once
    if stage.get("topics"):
        placed, tids = [], []
        def walk(ts):
            for t in ts:
                tids.append(t["id"])
                placed.extend(t.get("lessons", []))
                walk(t.get("children", []))
        walk(stage["topics"])
        for tid in tids:
            if tid in all_ids:
                print(f"ERROR {skey}: topic id {tid} already used in {all_ids[tid]}"); errors += 1
            all_ids[tid] = skey
            if n != 1 and not tid.startswith(f"s{n:02d}-t-"):
                print(f"ERROR {skey}: topic id {tid} should start with s{n:02d}-t-"); errors += 1
        known = [l["id"] for m in stage.get("modules", []) for l in m["lessons"]]
        dup = sorted({x for x in placed if placed.count(x) > 1})
        missing = sorted(set(known) - set(placed))
        unknown = sorted(set(placed) - set(known))
        for label, items in (("duplicated", dup), ("missing", missing), ("unknown", unknown)):
            if items:
                print(f"ERROR {skey}.topics: {label} lessons: {', '.join(items)}"); errors += 1
        if not (dup or missing or unknown):
            print(f"  topics: {len(stage['topics'])} groups, {len(placed)} lessons placed")
        # the tree must not drift from the roadmap: top-level non-extra titles, in order
        if rm and rm.get("topics"):
            want = [t["title"] for t in rm["topics"]]
            have = [t["title"] for t in stage["topics"] if not t.get("extra")]
            if want != have:
                print(f"ERROR {skey}.topics: top-level titles {have} differ from roadmap {want}"); errors += 1
            for t in stage["topics"]:
                rt = next((r for r in rm["topics"] if r["title"] == t["title"]), None)
                if rt and rt.get("children"):
                    kids = [c["title"] for c in t.get("children", []) if not c.get("extra")]
                    if kids != rt["children"]:
                        print(f"ERROR {skey}.topics: children of {t['title']!r} {kids} differ from roadmap {rt['children']}"); errors += 1

    final_f = src_dir / "final-exam.md"
    stage["finalExamId"] = "final" if n == 1 else f"stage{n}-final"
    if final_f.exists():
        try:
            fe = compile_doc(parse_source(final_f), final_f, "exam")
            fe["stage"] = n
            out_dir.mkdir(parents=True, exist_ok=True)
            (out_dir / "final.js").write_text(
                "ACADEMY.registerFinal(" + json.dumps(fe, ensure_ascii=False) + ");\n", encoding="utf-8")
            stage["finalExamReady"] = True
            print(f"  final exam: {len(fe['quiz'])} questions, {len(fe['exercises'])} challenges")
        except BuildError as e:
            print("ERROR", e); errors += 1
    else:
        stage["finalExamReady"] = False
    return errors


# --------------------------------------------------------------------------- main

def main() -> int:
    OUT.mkdir(exist_ok=True)
    curriculum = yaml.safe_load((SRC / "curriculum.yaml").read_text(encoding="utf-8"))
    projects_path = SRC / "projects.yaml"
    projects = yaml.safe_load(projects_path.read_text(encoding="utf-8")) if projects_path.exists() else {}

    errors = 0
    stage_keys = sorted((k for k in curriculum if re.fullmatch(r"stage\d+", k)), key=lambda k: int(k[5:]))
    roadmap = {r["id"]: r for r in curriculum.get("roadmap", [])}
    all_ids: dict[str, str] = {}
    for skey in stage_keys:
        errors += build_stage(curriculum, skey, roadmap, all_ids)

    # projects: projects.yaml (stage defaults to 1) plus optional projects-stageN.yaml files
    all_projects = []
    for p in projects.get("projects", []) if projects else []:
        p.setdefault("stage", 1)
        all_projects.append(p)
    for extra in sorted(SRC.glob("projects-stage*.yaml")):
        n = int(re.search(r"stage(\d+)", extra.name).group(1))
        data = yaml.safe_load(extra.read_text(encoding="utf-8")) or {}
        for p in data.get("projects", []):
            p.setdefault("stage", n)
            all_projects.append(p)
    seen_p = set()
    for p in all_projects:
        if p["id"] in seen_p:
            print(f"ERROR projects: duplicate id {p['id']}"); errors += 1
        seen_p.add(p["id"])
        for key in ("overview", "body"):
            if key in p:
                p[key + "_html"] = md_to_html(p.pop(key))
        for ms in p.get("milestones", []):
            if "detail" in ms:
                ms["detail_html"] = md_to_html(ms.pop("detail"))
        for mid in p.get("after", []):
            if mid not in all_ids:
                print(f"ERROR project {p['id']}: unknown module in after: {mid}"); errors += 1
    known_keys = {"id", "stage", "label", "title", "tagline", "after", "draws", "required", "requirements", "milestones",
                  "acceptance", "review", "overview_html", "body_html"}
    for p in all_projects:
        if set(p) - known_keys:
            print(f"ERROR project {p['id']}: unknown fields {sorted(set(p) - known_keys)}"); errors += 1
        if "required" in p and not isinstance(p["required"], bool):
            print(f"ERROR project {p['id']}: required must be true or false"); errors += 1
        for k in p.get("draws", []):
            if f"stage{k}" not in curriculum:
                print(f"ERROR project {p['id']}: unknown stage in draws: {k}"); errors += 1
    for skey in stage_keys:
        n = curriculum[skey]["id"]
        # a stage of projects only (no modules): its project titles are the roadmap's topics, in order
        if not curriculum[skey].get("modules"):
            own = [p for p in all_projects if p["stage"] == n]
            want = [t["title"] for t in roadmap.get(n, {}).get("topics", [])]
            have = [p["title"] for p in own]
            if want != have:
                print(f"ERROR {skey}: project titles {have} differ from roadmap {want}"); errors += 1
            if any("required" in p for p in own) and not any(p.get("required") for p in own):
                print(f"ERROR {skey}: no project is required"); errors += 1
        cnt = sum(1 for p in all_projects if p["stage"] == n)
        print(f"  {skey}: {cnt} projects")
    projects = {"projects": all_projects}

    curriculum["projects"] = projects.get("projects", [])
    (OUT / "curriculum.js").write_text(
        "window.ACADEMY_CURRICULUM = " + json.dumps(curriculum, ensure_ascii=False) + ";\n", encoding="utf-8")
    print("Build", "FAILED" if errors else "OK", f"({errors} errors)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
