# Jackpot 監控

> 這份是 `CLAUDE.md` 的 Product Features 章節拆出來的。維護規則不變：功能有新增或修改，要同步更新這裡。

---

## 9. OSM Tools — Jackpot 監控（JackpotPage）

**路由**：`/api/osm/jackpot*`

### 功能說明
背景每 15 秒拉取各遊戲的獎池金額（Grand/Major/Minor/Mini/Fortunate），偵測異常時推送 Lark 告警。

### 輪詢總開關（v5.95.0）

頁首「暫停輪詢／恢復輪詢」整個停掉後端輪詢：暫停時不抓獎池、不刷 list.json、不推 Lark，畫面保留暫停前最後一次的數據並標「輪詢已暫停」（誰、何時）。

- 狀態存 DB `settings.jackpot_poll_paused`（JSON：paused／at／by），**重啟後維持暫停**；API `POST /api/osm/jackpot/polling {enabled: boolean}`，`/api/osm/jackpot/state` 多回 `paused`、`pausedAt`、`pausedBy`
- 只擋開頭不夠（CodeX）：暫停當下正在跑的那一輪也要丟掉 → 輪次代號 `jpGen`，暫停／切 channel 遞增，每次 await 回來、推 Lark 前都比對；已送出的 webhook 無法撤回
- 恢復：清 `prevValues`（停很久後第一輪不會被「單次暴增／位數異常」誤報，絕對門檻照判），`notified` 保留不重送持續中的異常；剛好有一輪在跑時排補跑（`jpRerun`），不會被 `jpPolling` 吞掉
- 重複送同一個狀態不動作；DB 與歷史紀錄（feature `jackpot`）同一個 transaction
- 權限（v5.95.1，CodeX P1／P2）：端點自己驗 `jackpot` 頁權限（全站 middleware 只驗登入，停的是全站監控）；操作者只認登入 session（`getAuthAccount`），不用 `getUser(req)`——那是客戶端 header，可冒名
- 「重新讀取」（watch-refresh）暫停中仍可用，但只更新 list.json 門檻，不代表獎池有刷新

**操作**：Jackpot 監控 → 頁首「暫停輪詢」（會跳確認）→ 要恢復按「恢復輪詢」。

### 使用者操作
| 操作 | 說明 |
|------|------|
| 查看獎池金額 | 顯示所有遊戲的即時獎池數值 |
| 設定 Channel ID | 指定要監控的渠道 |
| 設定閾值 | 每遊戲每獎池等級設定 min/max 合理範圍 |
| 設定告警開關 | 各等級異常是否推 Lark 告警（可獨立關閉）|
| 手動觸發告警 | 立即對目前數值進行閾值檢查 |

---
