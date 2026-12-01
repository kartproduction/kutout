#!/usr/bin/env bash
# Builds the offline files into www/: the AI model (www/models) and the background-removal library (www/vendor/rb.js).
#   bash bundle-offline.sh web   -> keeps the standard model and the "Best quality" model (website: size does not matter)
#   bash bundle-offline.sh app   -> keeps only the standard model (keeps the Android app smaller; Best quality downloads once when used)
# If anything here fails, the site and app still work: they fall back to loading these from the internet.
set -e
MODE="${1:-app}"
mkdir -p www/models www/vendor
npm i --no-save @imgly/background-removal@1.5.5 @imgly/background-removal-data@1.5.5 esbuild
cp -r node_modules/@imgly/background-removal-data/dist/. www/models/
[ "$MODE" = "web" ] && DROP="isnet_quint8" || DROP="isnet_quint8,isnet"
node -e '
const fs=require("fs"),p="www/models/",r=JSON.parse(fs.readFileSync(p+"resources.json","utf8"));let n=0;
for(const [k,v] of Object.entries(r)){ if(process.argv[1].split(",").some(d=>k==="/models/"+d)){ for(const c of (v.chunks||[])){ try{fs.unlinkSync(p+c.hash);n++}catch(e){} } } }
console.log("removed",n,"unused model files")' "$DROP" || true
echo "export { removeBackground } from '@imgly/background-removal';" > rb-entry.mjs
npx esbuild rb-entry.mjs --bundle --format=esm --platform=browser --minify --outfile=www/vendor/rb.js
du -sh www/models www/vendor || true
echo "Offline files ready ($MODE)"
