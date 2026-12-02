# 操作歷史紀錄

> 這份是 `CLAUDE.md` 的 Product Features 章節拆出來的。維護規則不變：功能有新增或修改，要同步更新這裡。

---

## 10. 操作歷史紀錄（HistoryPage）

**路由**：`GET /api/history`

### 功能說明
記錄所有使用者在工具中執行的重要操作，可依功能模組和時間篩選查詢。

### 記錄的操作（feature key → 觸發來源）
| Feature Key | 觸發來源 |
|-------------|---------|
| `jira` | Jira 批次開單 |
| `jira-comment` | Jira 批次評論 |
| `jira-edit` | Jira 批量修改欄位 |
| `testcase` | TestCase 生成（Lark / PDF / Google Docs）|
| `imagerecon` | ImageRecon 週報解析 |
| `osm-components` | OSM 元件版本同步 |
| `jackpot` | Jackpot 監控暫停／恢復後端輪詢（v5.95.0）|
| `luckylink-components` | LuckyLink 元件版本同步 |
| `luckylink-protocol-versions` | LuckyLink SAS/MML/G2S 版本統計 |
| `toppath-components` | Toppath 元件版本同步 |
| `osm-sync` | OSM 全渠道同步 |
| `osm-alert` | 版本告警（手動 / 排程）|
| `osm-config-compare` | Config 比對 |
| `meter-reconcile` | Performance Meter 對帳查詢 |
| `egm-daycount` | Egm DayCount 對帳查詢 |
| `meegle-account` | Meegle 個人綁定／解除綁定、管理員設定／刪除身分對照 |
| `meegle-batch-create` | Meegle 批次開單（一批送完寫一筆：開單／待確認／失敗筆數；明細有來源 Sheet 連結與每列的名稱、單號連結、關聯需求、處理階段、回填結果，歷史頁顯示成表格） |
| `meegle-batch-comment` | Meegle 批量評論（一批送完寫一筆：完成／待確認張數；明細有來源 Sheet、每列的單號、列號、代理身分、各步驟結果） |
| `meegle-batch-status` | Meegle 批量更新狀態（一批送完寫一筆：完成／日期待確認張數；明細有來源 Sheet、每列的單號、列號、目標狀態、日期模式、各步驟結果與日期原值→預計值） |
| `meegle-batch-edit` | Meegle 批量修改（一批送完寫一筆：完成張數；明細有來源 Sheet、每列的單號、列號、改了哪些欄位（含清空）、各步驟結果） |
| `meegle-backfill` | Meegle 補回填（每次按「補寫回」寫一筆：寫回 N／M 筆；明細有每列的工具、單號、成功與否、原因）。v5.12.0 起「移出清單」也記在這個 key，標題「Meegle 補回填：移出清單」、明細 `action: dismiss`、移出的人與每列（重複移出不重複記）。v5.26.0 起「補回 Sheet 上被清掉的回填」也記在這裡，標題「Meegle 補回填：補回被清掉的回填」、明細 `action: restore-cleared` 與每列結果 |
| `osm-releases` | OSM 版本更新紀錄：新增／修改（第幾版）／刪除一筆、從 Lark 匯入（每個頁籤新增幾筆） |
| `osm-verify` | 版本驗證表：新增／修改／刪除批次、刪除項目、綁定／解除版本紀錄、標記已上正式、開單（幾列成功、空間）、遠端查到結果不明的單、從 Lark 匯入、修改平台對應、重新產生事件 API 金鑰（不記明文） |
| `lark-notify` | Lark 通知設定（儲存設定：記改了哪幾項，**不記 Secret 內容**；試發：送到哪個群、成功與否） |
| `machine-test` | 機台自動化測試結果 / 設定檔儲存 |
| `autospin` | AutoSpin session 結束 |
| `gs-stats` | Game Show 500x 機率統計 |
| `gs-imgcompare` | Game Show 圖片比對 |
| `gs-logchecker` | Game Show Log 攔截 |
| `weekly-report` | 週報彙整送出 |

### 使用者操作
| 操作 | 說明 |
|------|------|
| 依功能篩選 | 選擇特定 feature key 的紀錄 |
| 依天數篩選 | 7 / 14 / 30 / 90 天 |
| 展開詳情 | 查看完整的 detail JSON |
| 下載 JSON | 下載單筆紀錄的 detail 資料 |

---

## 頁面名稱表（v5.27.2）

操作歷史頁（`src/pages/HistoryPage.tsx`）原本「篩選按鈕清單、型別、名稱、顏色」各寫一份，新功能只補了這份文件的對照表、沒補頁面，
結果 meegle-batch-status／-edit／-backfill／-account、autospin、live-ledger、weekly-report、lark-notify、meter-reconcile、egm-daycount
的紀錄顯示成原始代號、也沒有篩選按鈕（使用者 10/06 回報）。

- 現在**只有 `FEATURE_LABELS` 一份**：篩選按鈕照它的順序產生，顏色沒給用預設灰
- **新增歷史 key 時要加進 `FEATURE_LABELS`**（除了這份文件的對照表）
- `npm run build` 會跑 `scripts/ui-checks/history-feature-labels.mjs`：掃 server 的 `addHistory('key'…)`／`feature: 'key'`，頁面沒有名稱就 build 失敗（注入驗過：拿掉 meegle-backfill 會紅）

