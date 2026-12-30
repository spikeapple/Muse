# 每日單字 PWA

每天一個中文意思對照的日文＋英文單字，附例句（日文例句漢字標平假名）與發音。
iPhone 用 Safari 開啟網址 → 分享 → 加入主畫面，之後點圖示使用；離線可用。

- 部署：GitHub Pages 公開 repo `spikeapple/Muse`，網址 https://spikeapple.github.io/Muse/
- 注意：不要與舊專案 `spikeapple/iPhone-DailyWord`（Scriptable 小工具）混用或覆蓋。
- 更新方式：開啟 App 時抓相對路徑 `version.json` 比對版本，有新版才下載 `words.json` 並驗證格式，失敗或損壞保留舊版。程式與單字庫都用相對路徑，不寫死網域。
- 單字庫擴充：往 `words.json` 後面追加新單字（不可重排舊的，每日選字依 2026-12-30 起算天數取第 N 筆），同時把 `version.json` 的 version 加 1。
- 目前單字庫：60 個（2026-12-30 至 2027-02-27），生活常用＋JLPT N4 左右。
