// 輕盈計畫 (Lighten Plan) — 進入點：初始化各分頁。
// module script 在 HTML 解析完才執行，不需要等 DOMContentLoaded。

import { initTabs } from "./tabs.js";
import { initProfileTab } from "./tab-profile.js";
import { initTodayTab } from "./tab-today.js";
import { initExerciseTab } from "./tab-exercise.js";
import { initWeekTab } from "./tab-week.js";
import { initFoodsTab } from "./tab-foods.js";
import { initRecipesTab } from "./tab-recipes.js";
import { initSkinPicker } from "./skin.js";

// 電腦外層只放手機框（index.html <head>，decisions #162），App 在框裡的 iframe 才啟動
if (!document.documentElement.classList.contains("desk")) {
  initSkinPicker();
  initProfileTab();
  initTodayTab();
  initFoodsTab();
  initExerciseTab();
  initWeekTab();
  initRecipesTab();
  initTabs();
}
