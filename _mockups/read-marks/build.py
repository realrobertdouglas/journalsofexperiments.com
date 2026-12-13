#!/usr/bin/env python3
"""Writes data/site.js for the read-marks mock-up.

The mock-up pages are plain HTML that stand in for what Jekyll would build, so they need the site's own
material: the list of entries (from the front matter in _posts), the sidebar, the audio card and the foot of an
entry (lifted from the live page, where Jekyll has already rendered them), and the full text of three entries so
there is something real to read. Run from anywhere:

    python3 _mockups/read-marks/build.py

It reads _posts and _includes/young in this checkout and fetches four pages from the live site.
"""
import json
import re
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
LIVE = "https://journalofexperiments.com"
WITH_TEXT = ["the-sixteenth-torpedo", "ship-twenty-nine", "seven-feet"]


def fetch(path):
    req = urllib.request.Request(LIVE + path, headers={"User-Agent": "read-marks-mockup"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8")


def front_matter(text):
    head = text.split("---", 2)[1]
    out = {}
    for line in head.splitlines():
        m = re.match(r"^([a-z_]+):\s*(.*?)\s*$", line)
        if not m:
            continue
        value = re.sub(r"\s+#.*$", "", m.group(2)) if not m.group(2).startswith('"') else m.group(2)
        if len(value) >= 2 and value[0] == value[-1] == '"':
            value = value[1:-1].replace('\\"', '"')
        out[m.group(1)] = value
    return out


def words(markdown):
    text = re.sub(r"<figure>.*?</figure>", " ", markdown, flags=re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    return len(text.split())


def between(html, start, end, include_end=False):
    a = html.index(start)
    b = html.index(end, a)
    return html[a:b + (len(end) if include_end else 0)]


def local_links(html):
    html = html.replace('src="/static/', 'src="../../static/')
    return html.replace('href="/', 'href="' + LIVE + '/')


def main():
    entries = {}
    for post in sorted((REPO / "_posts").glob("*.md")):
        text = post.read_text()
        fm = front_matter(text)
        y, m, d, slug = re.match(r"(\d{4})-(\d\d)-(\d\d)-(.+)\.md", post.name).groups()
        body = text.split("---", 2)[2].split("\n## Sources")[0]
        young = REPO / "_includes" / fm.get("young", "")
        entries[slug] = {
            "slug": slug,
            "title": fm["title"],
            "subtitle": fm.get("subtitle", ""),
            "url": f"/experiments/{y}/{m}/{d}/{slug}.html",
            "date": fm["date"][:10],
            "words": words(body),
            "wordsYoung": words(young.read_text()) if fm.get("young") and young.is_file() else 0,
            "audio": fm.get("audio", ""),
            "audioLength": fm.get("audio_length", ""),
            "duration": fm.get("audio_duration", ""),
            "audioYoung": fm.get("audio_young", ""),
            "audioYoungLength": fm.get("audio_young_length", ""),
            "durationYoung": fm.get("audio_young_duration", ""),
        }

    # The order of the list is the live front page's (newest first, same-day entries by their hour).
    home = fetch("/")
    order = re.findall(r'<li><a href="(/experiments/[^"]+)">', between(home, '<ol class="posts">', "</ol>"))
    by_url = {e["url"]: e for e in entries.values()}
    listed = [by_url[u] for u in order if u in by_url]
    listed += [e for e in sorted(entries.values(), key=lambda e: e["date"], reverse=True) if e not in listed]

    texts = {}
    sample = None
    for slug in WITH_TEXT:
        page = fetch(entries[slug]["url"])
        sample = sample or page
        full_at = page.index('<div class="post" id="reader-full">')
        young_at = page.index('<div class="post post--young" id="reader-young" hidden>')
        end = page.find('<section class="go-deeper"')
        if end < 0:
            end = page.index('<section class="improve"')
        full = page[full_at:young_at]
        young = page[young_at:end]
        texts[slug] = {
            "full": local_links(full[full.index(">") + 1:full.rindex("</div>")]),
            "young": local_links(young[young.index(">") + 1:young.rindex("</div>")]),
        }

    sidebar = between(sample, '<div class="col-sm-3">', '<div class="col-sm-8 col-offset-1 main-layout">')
    sidebar = sidebar[sidebar.index(">") + 1:sidebar.rindex("</div>")]
    sidebar = sidebar.replace('<a href="/" class="site-wordmark">', '<a href="list.html" class="site-wordmark">')
    sidebar = sidebar.replace('href="/about/"', 'href="' + LIVE + '/about/"')

    card = between(sample, '<div class="audio-card" id="js-audio-player"', '<script src="/static/js/audio-player.js"')
    card_ui = card[card.index('<div class="audio-card__ui" hidden>'):card.rindex("</div>")]

    improve = between(sample, '<section class="improve"', "</section>", include_end=True)
    improve = re.sub(r"<script[^>]*></script>", "", improve)
    improve = re.sub(r"<template.*?</template>", "", improve, flags=re.S)
    improve = re.sub(r'data-endpoint="[^"]*"', 'data-endpoint=""', improve)      # the mock-up posts nothing
    improve = improve.replace('id="js-improve-poll" hidden', 'id="js-improve-poll"')
    improve = local_links(improve)

    site = {"entries": listed, "texts": texts, "sidebar": sidebar, "audioCardUi": card_ui, "improve": improve}
    out = HERE / "data" / "site.js"
    out.parent.mkdir(exist_ok=True)
    out.write_text("/* Written by build.py from _posts and the live site. Do not edit. */\nwindow.MOCK_SITE = "
                   + json.dumps(site, ensure_ascii=False).replace("</", "<\\/") + ";\n")
    print(f"{out.relative_to(REPO)}: {len(listed)} entries, text for {', '.join(texts)}, {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
