"""Generate static route entry pages. Requires Python 3 and Node.js only if rebuilding.
The included prebuilt pages need neither to run on GitHub Pages.
"""
import json
import subprocess
from pathlib import Path
from html import escape

BASE = Path(__file__).resolve().parent
config = json.loads(subprocess.check_output(['node','-e',"global.window={};require('./assets/config.js');process.stdout.write(JSON.stringify(window.DEMO))"],cwd=BASE,text=True))
routes = ['home']
for org in config['organizations']:
    oid = org['id']
    routes += [oid, oid+'/study']
    routes += [f'{oid}/tools/{tool}' for tool in org['tools']]
    routes += [f'{oid}/study/{test["id"]}' for test in org['tests']]
for route in routes:
    target = BASE / route / 'index.html'
    target.parent.mkdir(parents=True,exist_ok=True)
    root = '../' * len(route.split('/'))
    target.write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Space Education</title><link rel="stylesheet" href="{root}assets/style.css"><script defer src="{root}assets/config.js"></script><script defer src="{root}assets/app.js"></script></head>
<body data-root="{root}" data-route="{escape(route,quote=True)}"><noscript>This demonstration requires JavaScript. <a href="{root}home/index.html">Home</a></noscript></body></html>\n''',encoding='utf-8')
(BASE/'index.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Space Education</title><script>location.replace(location.protocol==='file:'?'home/index.html':'home/');</script></head><body><a href="home/index.html">Open the educational platform</a></body></html>\n''',encoding='utf-8')
(BASE/'.nojekyll').touch()
print(f'Generated {len(routes)} routes plus root redirect.')
