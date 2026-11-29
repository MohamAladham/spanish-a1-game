#!/usr/bin/env python3
"""Inline all src files into dist/index.html (recorded voices live next to it in dist/audio/)."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'src'
ORDER = json.loads((root / 'tools' / 'srclist.json').read_text())   # build order, shared with coverage.js / speech_lines.js
js = '\n'.join((src / f).read_text(encoding='utf-8') for f in ORDER if (src / f).exists())
css = (src / 'style.css').read_text(encoding='utf-8')
html = (src / 'index.template.html').read_text(encoding='utf-8')
html = html.replace('/*CSS*/', css).replace('/*JS*/', js.replace('</script', '<\\/script'))
out = root / 'dist' / 'index.html'
out.write_text(html, encoding='utf-8')
print('built', out, round(len(html) / 1024), 'KB')
