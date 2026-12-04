#!/usr/bin/env python3
"""Builds dist/sudokrok.html (page body only) and www/index.html (full PWA page)."""
import pathlib
root = pathlib.Path(__file__).parent
app = (root / 'src/app.html').read_text(encoding='utf-8')
engine = (root / 'src/engine.js').read_text(encoding='utf-8')
engine = engine.split("if (typeof module")[0]
i18n = (root / 'src/i18n.js').read_text(encoding='utf-8')
story = (root / 'src/story.js').read_text(encoding='utf-8')
mapjs = '\n'.join((root / f).read_text(encoding='utf-8') for f in ['src/map.js', 'src/detail.js', 'src/art-fantasy.js', 'src/art-kids.js', 'src/art-cyber.js', 'src/saga-cyber.js', 'src/saga-fantasy.js', 'src/saga-kids.js', 'src/saga.js'] if (root / f).exists())
body = app.replace('/*ENGINE*/', engine).replace('/*I18N*/', i18n).replace('/*STORY*/', story).replace('/*MAP*/', mapjs)
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist/sudokrok.html').write_text(body, encoding='utf-8')
full = ('<!doctype html>\n<html lang="pl">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<link rel="manifest" href="manifest.json">\n<meta name="description" content="Sudoku Ascent: sudoku from 4×4 to 25×25.">\n<link rel="icon" href="icon.svg">\n'
        '<link rel="apple-touch-icon" href="icon.svg">\n</head>\n<body>\n' + body + '\n</body>\n</html>\n')
(root / 'www/index.html').write_text(full, encoding='utf-8')
print('ok')
