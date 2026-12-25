#!/usr/bin/env bash
# Runs every test against index.html as it is now. Takes about a minute. Needs Google Chrome (or Chromium), node and python3.
#   tests/run.sh              everything
#   tests/run.sh hints run    only these page tests (names in tests/pages)
here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); export here
export tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
export chrome=${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}
[ -n "$chrome" ] || { echo "No Chrome found. Set CHROME=/path/to/chrome"; exit 1; }
python3 - "$here" "$tmp" <<'P' || exit 1
import sys,glob,os
here,tmp=sys.argv[1:]; s=open(here+'/../index.html').read()
a=s.index('<script>')+8; open(tmp+'/game.js','w').write(s[a:s.index('</script>',a)])
base=s[:s.index('</body>')]+'<script>\n'+open(here+'/common.js').read()
for f in glob.glob(here+'/pages/*.js'):
    n=os.path.basename(f)[:-3]; t=open(f).read()
    for i in (range(4) if n=='controller' else [None]):
        open(f"{tmp}/{n}{'' if i is None else f'-{i}'}.html",'w').write(base+(f'const PART={i};\n' if i is not None else '')+t+'</script></body></html>')
P
node --check "$tmp/game.js" || exit 1
page(){ # a page passes only if every result is PASS and none are missing
  local n=$1 f=$here/pages/${1%-[0-3]}.js want got out
  [ -f "$f" ] || { echo "FAIL $n: no such test"; return 1; }; want=$(sed -n '1s/[^0-9]//gp' "$f")
  out=$(timeout 120 "$chrome" --headless=new --no-first-run --user-data-dir="$tmp/p-$n" --dump-dom "file://$tmp/$n.html" 2>/dev/null | sed -n '/<pre>/,/<\/pre>/p' | sed 's/<[^>]*>//g')
  got=$(grep -c '^PASS' <<<"$out")
  if grep -qE '^(FAIL|ERROR)' <<<"$out" || [ "$got" -ne "$want" ]; then echo "FAIL $n: $got of $want passed"; grep -E '^(FAIL|ERROR)' <<<"$out"; return 1; fi
  echo "PASS $n: $got"; }
export -f page
if [ $# -gt 0 ]; then for n in "$@"; do [ "$n" = controller ] && printf '%s\n' controller-{0..3} || echo "$n"; done; else (cd "$tmp" && ls *.html | sed 's/\.html$//'); fi > "$tmp/list"
xargs -P 5 -I{} bash -c 'page "$1"' _ {} < "$tmp/list"; bad=$?
[ $# -gt 0 ] || { printf '%s\n' 0 2 4 6 | xargs -P 4 -I{} node "$here/walls.js" {} || bad=1; }
[ $bad -eq 0 ] && echo "All good" || { echo "Something failed"; exit 1; }
