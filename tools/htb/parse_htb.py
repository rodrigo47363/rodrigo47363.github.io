import re
import json
import sys

if len(sys.argv) != 2:
    sys.exit("Uso: python3 parse_htb.py <archivo.html>")

with open(sys.argv[1], 'r', encoding='utf-8') as f:
    html = f.read()

# Nuxt payload is usually in <script id="__NUXT_DATA__" type="application/json">
match = re.search(r'<script id="__NUXT_DATA__"[^>]*>(.*?)</script>', html, re.DOTALL)
if match:
    data = json.loads(match.group(1))
    print("Found NUXT_DATA")
    # Pretty print first few elements to understand structure
    print(str(data)[:500])
else:
    print("No NUXT_DATA script found")
