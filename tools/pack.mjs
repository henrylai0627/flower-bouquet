// 將 tools/img/*.webp 同 credits.json 包成 ../data.js(內嵌圖片,雙擊 index.html 都用得)
import fs from "fs";import path from "path";import {fileURLToPath} from "url";
const d=path.dirname(fileURLToPath(import.meta.url)),o={};
for(const f of fs.readdirSync(d+"/img").sort())if(f.endsWith(".webp"))o[f.slice(0,-5)]="data:image/webp;base64,"+fs.readFileSync(`${d}/img/${f}`).toString("base64");
const c=JSON.parse(fs.readFileSync(d+"/credits.json","utf8"));for(const k of ["mum","hydrangea2","tulip","solidago","aspi","willow2","goldenrod2"])delete c[k];
fs.writeFileSync(d+"/../data.js","window.FLOWER_IMG="+JSON.stringify(o)+";\nwindow.FLOWER_CREDITS="+JSON.stringify(Object.values(c))+";\n");
console.log(Object.keys(o).length,"images");
