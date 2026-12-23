# 輕盈計畫 — 交接

更新：2026-12-23。最新 commit 用 `git log -1` 看。規則在 `docs/CHARTER.md`，決策在 `docs/decisions.md`。

## 現況

- 線上：https://tongxiaooppo-boop.github.io/Lighten2/ ，push 到 master 就發布（GitHub Pages）。
- 電腦手機框已發布。設計整理（decisions #163）在分支 `ui-design-pass`，等使用者看過才合併發布。

## 手機框（decisions #162）

- 程式在 `index.html` 的 `<head>` 行內，樣式在 `css/style.css` 前段。套框時 `<html>` 有 `desk`，`js/ui/app.js` 看到就不啟動；框裡的頁面有 `in-desk`。
- 網址加 `?app=1` 不套框；桌機尺寸的自動測試要用這個網址。
- 外框底色的選擇器要帶 `[data-skin]`，不然會被粉彩風的背景圓點蓋過。

## UI 修改紀錄

### 2026-12-23 設計整理（分支 `ui-design-pass`，decisions #163）

- 字級收成 5 種（`--fs-xs`～`--fs-xl`，大數字另計），圓角收成 `--radius-ctl`、`--radius-card`，色碼收進變數。新樣式請用這些變數。
- 按鈕、輸入框跟著各風格的字型；加鍵盤焦點框；收合區塊統一用右邊的箭頭（`details > summary::after`）。
- 經典風 5 張時段圖（`images/gemini/`）裁掉畫在圖裡的白框。
- 使用說明讀同一個 `lighten2.skin` 設定，三種風格各有一組顏色。
- 沒資料時才碰 `#today-recs`、`#today-toolbar`、`#today-go-profile`（`showEmptyDay`），否則畫面快照會多出行數。
- 截圖與量測：`D:/g/claude/tmp/lighten-preview`（`shots.mjs` 三種風格同時跑約 30 秒、`cmp.py` 對照圖、`snapcmp.py` 核對快照差異）。

### 2026-12-23（caf151d、c5ec54e）

- 電腦打開只看到手機框。
- 經典：次要字 `#8A7A63`→`#796B57`，主色 `#C1652F`→`#A85829`；使用說明同步。
- 粉彩：次要字 `#7D7090`→`#6F627F`（壓在背景圓點上也過 4.5），未選分頁改用次要字色，今日熱量大數字 `#F08A6C`→`#D67B60`。
- 觸控區補到 44px：「順便不要」、「營養素明細」、補記日期。最小字 12px。

### 2026-11-21～22

- 三種外觀風格與插圖（decisions #160、#161），可安裝到手機。
- 77559b1：手機分頁列改 3×2、不換行。f7344d4：分頁名稱與日期切換列字放大。6f573f6：經典改宋體。

## 改 UI 時要注意

- 三種風格都要看，只看預設的運動風格會漏掉問題。
- 改了 `js/`、`css/`、`data/` 要跑 `node tools/stamp-version.js` 再一起 commit。
- 測試：`node tools/smoke-browser.mjs`、`node tools/mobile-walkthrough.mjs`；pre-commit 約 1～3 分鐘。
- worktree 會把資料檔取成 CRLF，`check-data` 會誤報，換回 LF 即可。
- 用 Playwright 測「舊版換新版」時，手機框偶爾（約 5%）空白；純 Chrome 測 116 次都沒發生，判斷是測試工具造成，確切原因未找到。使用者若回報空白框，先從 service worker 查。
- 工作目錄有別人未 commit 的檔（`collab/recipes-gen/`、`prototype/`、餐型文件等），只 add 自己的檔。
