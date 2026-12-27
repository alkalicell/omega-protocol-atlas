# 歐米茄絕境驗證戰

P1 至 P6 八人走位、Lily Doll／莫古力／Tuufless 對照與一圖流。預設以 1.5× 播放，進度條和逐格操作使用遊戲時間。可切換中、英、日招式名稱。

## 本機預覽

在專案目錄執行 `python3 -m http.server 8000 --directory docs`，然後開啟 [本機首頁](http://localhost:8000/)。網站沒有伺服器端相依套件。

## GitHub Pages

保持儲存庫為 **Private**。在 Settings → Pages 選 **Deploy from a branch**，分支選 `main`，資料夾選 `/docs`。個人帳號需有 [GitHub Pro 或符合資格的方案](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) 才能用私人儲存庫發佈。發布後讀者可直接瀏覽網頁、下載長圖，也能查看提供給瀏覽器的前端程式和素材。各頁均有 `noindex`，此設定無法限制持有網址者的存取。

## 維護

- `docs/guide.js` 包含攻略、判定時間和說明。`docs/arena.js` 處理每位隊員的座標、線與場地判定。
- `docs/effects.js` 控制減益與斷線提示。`docs/app.js` 處理播放和介面。`docs/names.js` 處理招式名稱。
- 一圖流沿用動畫的定位函式。來源與素材說明見站內「攻略來源」及 [credits.txt](docs/credits.txt)。

動畫依原攻略、選定影片畫面和示例腳本整理。隨機點名、非指定距離及連續走位採用其中一種可行示例。
