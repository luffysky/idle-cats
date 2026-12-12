# Development handover
2026-12-12: Added per-cat persistent IDs, care migration, hunger/mood decay, feeding (20 coins), petting cooldown, bond and individual care panel. Care does not penalize idle earnings. Merge retains surviving cat care. Added three care tests, execution pending. Previous daily rewards, offline income, audio, art and UI retained. Next: localization, economy balance, browser QA, monetization and cube1 integration. Vercel deployment not yet verified.


## V2 P00 2026-12-12
新增 docs/v2 六份規格與研究登錄。3款已查公開來源，12款待查；所有文件初稿，P00 未驗收。未修改 public/ 或部署設定。下一輪補競品證據、架構 spike、舊版測試。

## 第二輪
原15款公開玩法證據累計7款；另新增 Battle Cats Quest 旁系參考。新增 feature-matrix、MIGRATION、SPIKE。尚未執行測試、安裝依賴或修改遊戲程式。

## 第三輪
新增 public/v2/ 獨立原生 Canvas 行為實驗室，兩貓自主選擇食盆、水盆、床、玩具，家具互斥預約、移動、需求恢復、摸頭。暫不引入未驗證依賴；尚無尋路、存檔、正式場景、動畫狀態素材。新增4項測試，未執行。舊入口未改。

## 第四輪
新增10px網格A*、桌子靜態障礙、四種性格需求權重、家具使用次數、行為冷卻、獨立localStorage存檔。存檔重載重置位置及行為，保留需求、性格、親密、次數；不讀寫舊存檔。新增4測試，未執行。動態避讓、偏好學習、離線模擬未完成。