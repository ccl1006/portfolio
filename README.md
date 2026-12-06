# Portfolio

個人作品集網站（純 HTML / CSS / JS，可直接用 GitHub Pages 發布）。

## 檔案

- `index.html`：所有內容（姓名、作品、經歷、技能、聯絡方式）
- `style.css`：樣式；最上方 `:root` 可改顏色與字體
- `main.js`：選單、作品篩選、捲動動畫
- `assets/`：放照片（`me.jpg`）與履歷（`resume.pdf`）

## 新增一個作品

在 `index.html` 複製一整個 `<article class="case">…</article>`，改標題與內容。
`data-tags` 決定它出現在哪個篩選分類：`usc`（USC case studies）、`research`（Consumer research）、`strategy`（Brand & strategy）。

## 發布到 GitHub Pages

1. 在 GitHub 建立一個 repo（例如 `portfolio`），上傳所有檔案。
2. 進入 repo 的 **Settings → Pages**。
3. Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
4. 約 1 分鐘後網址會出現：`https://你的帳號.github.io/portfolio/`
