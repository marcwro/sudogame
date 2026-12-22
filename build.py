#!/usr/bin/env python3
"""Builds dist/sudokrok.html (page body only) and www/index.html (full PWA page).

Source files: src/app.html (markup), src/style.css (styles), src/app.js (UI logic),
src/engine.js, src/i18n.js, src/story.js, src/shop.js (Premium purchase), src/map.js and the art/saga modules.
Everything is inlined into one file, so the game runs from a single HTML page.

  python3 build.py            test build (Admin button visible)
  python3 build.py --release  store build (DEV = false, Admin button hidden)
"""
import pathlib, shutil, subprocess, sys
root = pathlib.Path(__file__).parent
# Syntax check of every JS source (a quote in a story text can break the whole game).
if shutil.which('node'):
    for f in sorted((root / 'src').glob('*.js')):
        r = subprocess.run(['node', '--check', str(f)], capture_output=True, text=True)
        if r.returncode:
            sys.exit(f'Syntax error in {f.name}:\n' + (r.stderr.strip().splitlines() or [''])[-1] + '\n' + r.stderr)
release = '--release' in sys.argv
app = (root / 'src/app.html').read_text(encoding='utf-8')
css = (root / 'src/style.css').read_text(encoding='utf-8')
appjs = (root / 'src/app.js').read_text(encoding='utf-8')
if release:
    assert 'const DEV = true;' in appjs
    appjs = appjs.replace('const DEV = true;', 'const DEV = false;')
app = app.replace('/*STYLE*/', css.rstrip('\n')).replace('/*APP*/', appjs.rstrip('\n'))
engine = (root / 'src/engine.js').read_text(encoding='utf-8')
engine = engine.split("if (typeof module")[0]
i18n = (root / 'src/i18n.js').read_text(encoding='utf-8')
story = (root / 'src/story.js').read_text(encoding='utf-8')
shop = (root / 'src/shop.js').read_text(encoding='utf-8')
mapjs = '\n'.join((root / f).read_text(encoding='utf-8') for f in ['src/map.js', 'src/detail.js', 'src/art-fantasy.js', 'src/art-kids.js', 'src/art-cyber.js', 'src/saga-cyber.js', 'src/saga-fantasy.js', 'src/saga-kids.js', 'src/saga.js'] if (root / f).exists())
body = app.replace('/*ENGINE*/', engine).replace('/*I18N*/', i18n).replace('/*STORY*/', story).replace('/*MAP*/', mapjs).replace('/*SHOP*/', shop)
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist/sudokrok.html').write_text(body, encoding='utf-8')
full = ('<!doctype html>\n<html lang="pl">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<link rel="manifest" href="manifest.json">\n<meta name="description" content="Sudoku Ascent: sudoku from 4×4 to 25×25.">\n<link rel="icon" href="icon.svg">\n'
        '<link rel="apple-touch-icon" href="icon.svg">\n</head>\n<body>\n' + body + '\n</body>\n</html>\n')
(root / 'www/index.html').write_text(full, encoding='utf-8')
print('ok (release)' if release else 'ok')
