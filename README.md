# GoBuid 生物辨識打卡互動原型

這是一個無後端依賴的高擬真 UI 原型，涵蓋員工管理、臉部資料註冊、共用手機／平板現場打卡，以及出勤異常覆核。介面支援英文與繁體中文，首次使用預設英文並記住上次選擇。

## 預覽

直接開啟 `index.html`，或在此資料夾啟動任意靜態檔案伺服器。

## 可操作項目

- 左側與行動版底部導覽可切換四個主要流程。
- 側欄底部與行動版頁首可使用「繁中／EN」即時切換語言。
- 員工與出勤列表支援關鍵字搜尋；點擊資料列可開啟詳情 Drawer。
- 新增員工提供基本資料、工作資料與臉部資料三步 wizard，包含逐步驗證、返回編輯、草稿恢復與新增至員工列表。
- 現場打卡可啟動工作階段、模擬成功辨識與四種失敗狀態。
- 失敗狀態可進入人工打卡；覆核 Drawer 支援核准、修正與拒絕示範。
- 響應式斷點涵蓋 390px、768px 與桌機，並支援 `prefers-reduced-motion`。
- 品牌標誌使用專案內 `assets/gb-logo.svg`，不依賴外部本機路徑。

## 設計決策

- Surface：SaaS operational dashboard + mobile task flow。
- 視覺：GoBuid branded product-led，使用既有 Primary、Positive、Warning、Negative tokens。
- 互動：functional motion budget；僅保留狀態、Drawer、Modal 與辨識進度回饋。
- 現場 UI 不顯示精確辨識分數，只顯示可執行的狀態與復原路徑。
