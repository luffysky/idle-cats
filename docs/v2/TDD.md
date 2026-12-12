# V2 技術架構初稿
保留 public/ 舊版，先於獨立路徑 /v2/ 開發；TypeScript + Phaser 3 為候選，先做依賴及手機效能 spike，不直接替換部署。純邏輯 simulation 與 renderer 分離；固定步長、seed RNG、事件匯流排、命令驗證。模組 core, life, world, render, persistence, economy, i18n。貓咪持久 ID 與合成單位分離；版本化存檔、遷移前備份、失敗回滾。IndexedDB 候選；舊 localStorage 不覆寫。離線模擬有上限，避免重複入帳。雲端及 Identity 後置，付費權益由伺服器驗證。CI 單元、整合、瀏覽器 smoke；Vercel 預覽驗收後才切正式入口。
