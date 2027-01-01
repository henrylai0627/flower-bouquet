# 襯花：花束預覽

用真花相砌花束，買花前睇效果。冇後端，雙擊 `index.html` 或者放上任何靜態網站都用得。

- `app.js`：花材資料（最頂 `FLOWERS`）、配色建議、排位、繪圖
- `data.js`：自動產生，內嵌晒花材圖片同版權資料，唔好手改
- `tools/build.py`：由去背相調色，輸出 `tools/img/*.webp`（要原相同 `cut/` 去背檔）
- `tools/cut.py`：去背（onnxruntime + isnet-general-use.onnx）
- `tools/leaves.py`：葉材描邊、轉正（行 build.py 之前）
- `tools/roses.py`：庭園玫瑰品種相（淨留一朵花）
- `tools/roses2.py`：Juliet、Patience、Keira、Miranda（Flickr 相；Miranda 前面嘅花蕾用同一朵花嘅花瓣補）
- `tools/pack.mjs`：`node tools/pack.mjs` 重新產生 `data.js`

加花：放 `品種-顏色.webp` 入 `tools/img`，行 `pack.mjs`，再喺 `FLOWERS` 加一行。

相片來自 Wikimedia Commons（CC BY / CC BY-SA / 公有領域）同 Flickr（CC BY / CC BY-NC；Juliet、Patience、Keira 係 BY-NC，只限非商業用途），作者見 `tools/credits.json` 同 app 內版權頁。改過嘅相沿用原授權。

## 包裝紙同絲帶
- 包裝紙材質喺 `app.js` 嘅 `PMATS` / `tile()` / `sheet()`，用 canvas 即時畫。
- 絲帶：`tools/ribbon.py` 出 `img/bow-<綁法>-<材質>.webp`（灰階，左明暗、右反光），`app.js` 嘅 `tint()` 上色。加顏色只需改 `RIBBONS`。
- 配材 `filler:1` 要有 `h`（高度，多過一個即一枝幾串）。
