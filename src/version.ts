export const APP_VERSION = '5.95.1'

export interface ChangelogEntry {
  version: string
  date: string
  changes: string[]
}

export const CHANGELOG: ChangelogEntry[] = [
  { version: '5.95.1', date: '2026-12-02', changes: ['fix(Jackpot 監控)：CodeX 複審 36bfe45——[P1] 輪詢開關端點補驗 jackpot 頁權限（原本只驗登入，沒權限的帳號也能停掉全站監控）；[P2] 操作者改用登入 session 身分並明確帶進歷史紀錄（原本 getUser 讀客戶端 header 可冒名）；[P2] 第一次抓獎池回來就檢查是否已暫停，暫停後不再發 error 101 重試'] },
  { version: '5.95.0', date: '2026-12-02', changes: ['feat(Jackpot 監控)：頁首加「暫停輪詢／恢復輪詢」總開關（Lark 使用者要求整個停掉輪詢）——暫停時後端整輪不跑：不抓獎池、不刷 list.json、不推 Lark；狀態存 DB settings（jackpot_poll_paused），重啟後維持；POST /api/osm/jackpot/polling {enabled}，/state 多回 paused／pausedAt／pausedBy；切換寫歷史紀錄 feature=jackpot', 'CodeX 審設計後補：輪次代號（暫停／切 channel 遞增），途中那一輪每次 await 回來比對、不一致整輪丟掉，不回寫也不推 Lark；恢復時剛好有一輪在跑會排補跑；恢復只清前次數值（避免暴增／位數誤報，絕對門檻照判），notified 保留不重送；重複送同狀態不動作；DB 與歷史同一個 transaction'] },
  { version: '5.94.1', date: '2026-11-26', changes: ['fix(OSM 環境導航)：CodeX 複審 bf939c2 兩項 P2——敲的當下屬於哪一週改用伺服器時間校準（API 多回 serverNow／nextResetAt），過了週一 00:00 還沒同步的分頁不會把新敲的算進上週；離開頁面時用 keepalive 把還沒送的功德送掉（路上那批沿用原 batchId）'] },
  { version: '5.94.0', date: '2026-11-26', changes: ['feat(OSM 環境導航)：銀月功德改成全員共用的每週計數（存 DB，新表 osm_env_nav_merit／osm_env_nav_merit_batch，GET /api/osm-env-nav/merit、POST /api/osm-env-nav/merit/hit，驗登入＋osm-env-nav 權限）；本週合計滿 30 才變人形、不能手動切換，型態切換鈕與「點角色變身」拿掉；週一 00:00（台北）歸零回狐形', 'CodeX 確認的設計：累加用原子 UPSERT、批次 batchId 去重與累加同一個 transaction、批次所屬的週由前端帶（只收本週與上週）、變身只看伺服器確認值、固定 400ms 送出一批最多 20、每帳號每分鐘上限 300；冒煙 scripts/ui-checks/osm-env-nav-merit-smoke.mjs'] },
  { version: '5.93.2', date: '2026-11-20', changes: ['fix(Vite 設定)：CodeX 複審 6e46a96 P1——自訂 fs.deny 會蓋掉 Vite 預設值，補回 **/.git/**；實測 /.git/config?raw 與 /@fs/…/.git/config 由 200 變 403'] },
  { version: '5.93.1', date: '2026-11-20', changes: ['fix(OSM 環境導航)：CodeX 審 379cc7f——P1 導航頁 HTML 改放專案目錄外（預設 ~/.toppath-private/，可用 OSM_ENV_NAV_HTML 指定），兩份 Vite 設定另外擋 private-data 路徑，dev server 不能再不經登入取得帳密', 'P2 兩份 Vite 設定補 /osm-env-nav proxy（開發模式原本載到 SPA 殼）；P2 切普通版／仙俠版不再重載 iframe，頁內未存的編輯不會被清掉'] },
  { version: '5.93.0', date: '2026-11-20', changes: ['feat(OSM 環境導航)：OSM Tools 新子分頁（OSM 版號同步下方），取代 Lark「主頁」——QAT／UAT／Prod 渠道入口與各環境共用入口、正式／測試帳號、工具捷徑（拖動排序、抽屜編輯）、銀月功德；版面由使用者在 Lark 逐項定稿', '第一階段預覽（CodeX 同意，附條件）：頁面由 /osm-env-nav/page 下發，自己驗登入＋osm-env-nav 權限、no-store、掛在 SPA fallback 前；內含真實帳密，HTML 放 private-data/（gitignore），不進 git、不打包前端；頁內編輯只在記憶體，重新整理還原，第二階段才進 DB＋加密＋修改紀錄'] },
  { version: '5.92.2', date: '2026-11-20', changes: ['fix(版本驗證表)：本機冒煙發現項目表在 1440 寬下操作欄（編輯／刪除）被擠出可視範圍，改成操作欄固定在右側；新增 scripts/ui-checks/osm-verify-smoke.mjs（真 server＋真登入走新增批次→新增項目→上正式擋下→修改履歷→刪除），拿掉修正會紅'] },
  { version: '5.92.1', date: '2026-11-20', changes: ['fix(版本驗證表)：CodeX 審 2e39970——P1 到遠端查改成完整比對 key（原本 includes 會讓 …-1 命中 …-10 而誤綁單號）；P2 名稱查無時改全類型以 key 再查一次（遠端改名後不再回查無誘發重複開單，超過翻頁上限維持結果不明）；test 94 條，兩項突變都紅'] },
  { version: '5.92.0', date: '2026-11-20', changes: ['feat(版本驗證表)：OSM Tools 新子分頁，取代 Lark「驗證表單_v2」、工具就是主檔（規格 v2，CodeX 審過；版面 CodeX 出圖、Eric 同意）——批次清單（年份＋批次、發布狀態與學習狀態分開、正式版本快照）、上正式檢查（至少綁一筆有效版本紀錄、平台都要有版本紀錄涵蓋，管理設定可設平台對應）、驗證項目表；樂觀鎖 409、軟刪除、完整快照修改履歷；被批次綁定的 OSM 版本紀錄不能刪（路由 409＋DB trigger）', '開單：按下即送出、逐列回報，用自己綁定的 Meegle 帳號；空間（測試限管理員）與工作項類型可選、依類型重驗必填；冪等 key 原子搶占（DB 唯一）並寫進描述最後一行，逾時／不明標「結果不明」、到遠端查查無也不自動重送，確認重送限原開單人且綁定沒換、再開一張才換 key', '學習事件（首版 pull）：GET /api/osm-verify/events 游標分頁＋POST events/:id/ack（batchRev 比事件當下的、重複 ack 冪等），只收 Bearer 服務憑證（管理設定產生、DB 只存雜湊、明文只顯示一次）；事件 batch.released／batch.ticket_created／batch.revised，學習狀態由未 ack 事件推出，舊事件不會把新版標成已完成', 'Lark 一次匯入（只讀，冪等）；三層權限 osm-verify／-edit／-manage 後端逐項驗；普通版＋仙俠版配色', 'test: server/osm-verify.test.ts 89 條（含直接跑 osm-qa-agent pull-events.cjs 相容測試），17 種突變都紅在斷言上'] },
  { version: '5.91.1', date: '2026-11-18', changes: ['fix(Performance Meter 對帳)：CodeX 審 d2f8585 四項 P2——Game Record／Jackpot／Hourly 回應無效時日報不跟它比（原本拿轉成 0 的值比）；有列無法驗證時整卡標「無法完整驗證」不顯示一致；RTP 欄 2 尺度未確認前只列出不判定（原本小數與 % 都接受會放過 100 倍錯誤）；查詢日距今 2 天以上仍查無日報標「可能缺報」，不再一律當尚未產生'] },
  { version: '5.91.0', date: '2026-11-18', changes: ['feat(Performance Meter 對帳)：整天查詢時另外對照後台 EGM Performance Meter 日報（Eric 1118：日報有錯但工具看不出原因；CodeX 同意）——日報內部公式（欄 26 WIN/LOSE、欄 2 RTP vs 用 6/10/29 現算）、日報 vs Hourly 差值、日報 vs Game Record 三組，另列一張卡、不影響主判定；有自訂時間不比、查無資料標「尚未產生」、API 失敗／缺欄標無法比對'] },
  { version: '5.90.3', date: '2026-11-18', changes: ['fix(API 參數紀錄)：CodeX 複審 e242199 [P2]——舊格式簽名的原始事件超過 180 天被清掉時，原本會重建成空簽名蓋回去、之後比對全變未觀測／新 API → 沒有原始資料就保留舊簽名、標「無法跨版本比較」、不出差異（畫面與 Excel 說明頁）。冒煙 66 項'] },
  { version: '5.90.2', date: '2026-11-18', changes: ['fix(API 參數紀錄)：CodeX 複審 a539b46——[P1] agent 斷線、worker 重啟原本仍直接放鎖（斷線／stop 都不是「已停止」的確認）→ 一律進隔離：紀錄標失敗、quarantined 存 DB，機台／帳號鎖與重任務鎖保留（重啟從 DB 復原），只在 agent 送來 done、重連時 agent_ready.apiCaptureActive 回報手上沒有這筆、或畫面「人工確認已停止」才放；舊版 agent 只能人工解除', '[P2] 參數簽名加格式版本，比對遇到舊版從原始事件重建，不再把同一個 amount 報成「缺少 amount、新增 body.amount」', 'agent 原連線斷了，收尾的 done 改送到重連後的新連線', 'test: core 78 項；冒煙 63 項，注入「斷線直接放鎖」與「舊簽名不重建」8 項轉紅'] },
  { version: '5.90.1', date: '2026-11-18', changes: ['fix(API 參數紀錄)：CodeX 審 2019f3c 的四項——[P1] 逾時原本直接放鎖、沒叫 agent 停 → 改成先送 stop，90 秒內沒回報就標失敗但機台／帳號鎖、重任務鎖、agent 忙碌都保留，等 agent 回報或斷線才放（取消同一套）；[P1] worker 重啟只改紀錄狀態，重任務鎖會從 DB 復原繼續擋人 → 重啟時一併釋放；[P2] 前台 HTTP 只比 body，GET 參數變更回「相同」→ 送出參數改成 query＋body；[P2] 局距均勻時多種對齊一樣吻合、原本挑最早的（實際 0 秒卻採 −60 秒）→ 加局識別（前台派彩＝recordBet payout），仍有歧義就用伺服器時差挑、挑不出來就不校正', '另外：agent 端事件送出後就清掉（長跑不累積）、紀錄明細 API 每格截短（完整內容在 Excel）、局數上限 300、逾時 60 分鐘', 'test: core.test.ts 77 項，9 種突變都會紅；端對端冒煙 52 項（含逾時隔離、worker 重啟）'] },
  { version: '5.90.0', date: '2026-11-18', changes: ['feat(API 參數紀錄)：新工具（OSM Tools → API 參數紀錄），為「獨立 OSM TP 系統」逐支對參數——指定帳號（大廳連結）由 Local Agent 進機台、最小注 Spin 到停止條件（有派彩／固定局數），錄前台 WS／HTTP；server 再查後台同帳號同時段的 Log Third Http Req／Bet Req，以 recordBet 對齊校時、彙整成時間軸，跟同環境＋渠道＋帳號＋機台的上一筆成功紀錄比對（新增／缺少／型別變更／值變更分開、時間戳流水號只忽略值、未觀測不算刪除），匯出四分頁 Excel。版面照 CodeX 設計圖，架構 CodeX 定案', '後台查詢任何一頁失敗、筆數對不上、登入失敗都標「不完整」；後台帳密由管理員在頁面設定、密碼加密存放；token／密碼落盤、回傳、匯出前都遮成 ***；GA／xtrace 等第三方 HTTP 預設排除', '鎖：重任務鎖＋機台鎖／帳號鎖（含環境），成功／失敗／取消／agent 斷線／逾時都釋放；新表 api_capture_runs／api_capture_events／api_capture_backend', '⚠️ agent 要「更新程式碼」並重開才有 api-capture 能力；未經真 agent／真機台驗證；UAT 後台 Log 端點未實測', 'test: server/api-capture/core.test.ts 72 項（1113 實跑 fixture），7 種突變都會紅'] },
  { version: '5.89.3', date: '2026-11-18', changes: ['fix(worker)：正式站更新後 worker 開機卡死（CPU 93%、3010 沒開，Local Agent／install.bat 全部 fetch failed）——開機的 backfillFindings 去重查詢跨已結案、吃不到 partial index，資料多時 N×M 全表掃描，而且 ESM 下排在 listen 綁 port 之前。補完整索引 idx_recon_finding_ref，回填延後 30 秒到 listen 之後'] },
  { version: '5.89.2', date: '2026-11-13', changes: ['fix(Performance Meter 對帳)：公式列第二行（WIN/LOSE、RTP）跑版——新版畫面的公式列是 flex，<br> 不會換行，「WIN / LOSE ＝」被擠到下一行、公式本身跑到上一行。改成每行一個區塊、各自換行。純版面'] },
  { version: '5.89.1', date: '2026-11-13', changes: ['fix(盒子日誌逐局比對)：摘要原本只寫整份日誌的局數，設了自訂時間會看起來比 Game Record 多一截 → 日誌局數比查詢時間內的局多時，補一句「查詢時間內 N 局，另 M 局在時間外不比對」（判準跟比對同一套：有結束看結算時間、沒結束看開局時間）。只改顯示，不改判定（Eric 11-13 同意）'] },
  { version: '5.89.0', date: '2026-11-13', changes: ['feat(Performance Meter 對帳)：有自訂時間時 EGM Hourly Meter 也跟著縮——取「不晚於起點」與「不早於終點」的整點快照相減，不再拿整天（Eric 11-13：只填結束 14:00:00＝查 06:00～14:00，不能顯示整個內容）', 'Meter 只有整點快照，填非整點會往外擴到整點，Meter 卡片註明；沒填自訂時間時跟以前一樣是整天', '實測 UAT moneygong-149 11/13 只填結束 14:00:00：原本 Meter 仍是整天 338 局、改後只算 06:00～14:00', 'test: meter-window.test.ts 加 5 項（pickMeterSnapshots）'] },
  { version: '5.88.0', date: '2026-11-13', changes: ['feat(Performance Meter 對帳)：自訂時間改成起訖兩格（起始 to 結束），可只填一邊、可到秒；Gaming Day 下早於 06:00 的時間算隔天凌晨；結束不晚於起始會擋下（Eric 11-13 要求）', '範圍只縮 Game Record／Jackpot Abnormality／盒子日誌比對；EGM Hourly Meter 仍是整天 bucket（報表本身只支援整天）', 'fix: 自訂時間欄位太窄，「下午 04:…」被截斷，加寬並加「清除」', '時間窗計算抽到 server/meter-window.ts，test: meter-window.test.ts 8 項；拿掉「早於 06:00 算隔天」1 項轉紅'] },
  { version: '5.87.0', date: '2026-11-13', changes: ['feat(Performance Meter 對帳)：WIN/LOSE、RTP 依 CP／NC 分開算——CP（OSM）＝Coin In − Coin Out − Jackpot Wins；NC（GCP）＝Coin In − Coin Out（NC 的 Coin Out 已含 Jackpot Wins，原本也扣會重複）；RTP 兩邊都是 WIN/LOSE ÷ Coin In。規則在 shared/meter-rtp.ts 的 winLossJackpotTerm，前後端共用', '公式列多一行顯示目前來源的 WIN/LOSE 與 RTP 公式（Eric 11-13 要求追加）', 'CP 的算法不變；只影響 NC 的 WIN/LOSE／RTP 顯示，不影響 Coin Out 與局數的判定', 'test: meter-rtp.test.ts 15 項；把 NC 改回也扣 Jackpot Wins，2 項轉紅'] },
  { version: '5.86.0', date: '2026-11-13', changes: ['feat(Performance Meter 對帳)：局數判定把 Jackpot Abnormality（handpay）的 JP 局算進來——Meter 局數 = Game Record 筆數＋handpay 筆數就判一致，結論註明「含 N 筆 Jackpot Abnormality 的 JP 局」；上方「局數 Meter − Game Record − JP」同步扣掉', '起因：UAT moneygong-149 11/13 Meter 338 局、Game Record 328 筆被判失敗，差的 10 局全在 Jackpot Abnormality（逐筆用 order_id 核對都不在 Game Record 裡）。Eric 確認兩邊互斥、不會重複算', '加回 handpay 仍對不上就照樣判失敗，原因寫出 handpay 筆數；DFDC3 那種 JP 併在同一筆 Game Record 的情況沒有 handpay 紀錄，不受影響', 'test: meter-verdict.test.ts 73 項；拿掉 countDelta 扣 handpay 那段，3 項轉紅'] },
  { version: '5.85.8', date: '2026-11-13', changes: ['style(Performance Meter 對帳)：公式列與三張來源卡（EGM Hourly Meter／Game Record 加總／Jackpot Abnormality）移到「局數差異定位」上面，順序改成 結論 → 公式 → 三張卡 → 局數差異定位 → 盒子日誌逐局比對 → 原始欄位對照表。純樣式'] },
  { version: '5.85.7', date: '2026-11-13', changes: ['style(盒子日誌逐局比對)：同一局有多張 Game Record 時，單號一張一行（不再用頓號串成一段、換行時把單號切成兩半），Game Record 押注／贏分也一筆一行對齊。純樣式'] },
  { version: '5.85.6', date: '2026-11-13', changes: ['fix(盒子日誌逐局比對)：v5.85.4 的整列紅字實際沒生效——字色寫在 tr 上，被 .main-content td（普通版）與仙俠版 td 字色規則蓋掉，畫面只變粗體白字。改成 tr.st-diag-bad > td 直接上色並加淡紅底，兩種主題實測都是紅字'] },
  { version: '5.85.5', date: '2026-11-13', changes: ['fix(Performance Meter 對帳)：盒子日誌選了之後可以按「清除」取消（有選檔才出現），清掉檔案選擇與日誌比對結果，上方對帳結果不動；原檔本來就只在瀏覽器解析、沒上傳，沒有後端要刪。清除後還在跑或還沒啟動的日誌比對都作廢（CodeX 1113 P2：對帳還沒回來就清除，不能再用舊檔案啟動比對）'] },
  { version: '5.85.4', date: '2026-11-13', changes: ['style(盒子日誌逐局比對)：重複寫入／漏寫／多出／金額不同等有問題的列整列改紅字（單號、押注贏分一起紅），重送次數也跟著紅；只有重送的列維持原色。純樣式'] },
  { version: '5.85.3', date: '2026-11-13', changes: ['fix(盒子日誌逐局比對)：Lusa 反映「看不出那三筆重複」——表格上方加紅字摘要（例：重複寫入 1 局（Game Record 多 2 筆））；同一局已有重複寫入／漏寫／金額不同／isError 列時，「盒子重送／斷線重連」那列併掉（重送次數本來就在該列日誌欄），同一局不再出現兩次；只有重送、後台沒重複的局照舊保留一列。只改呈現、不改判定與統計'] },
  { version: '5.85.2', date: '2026-11-13', changes: ['fix(盒子日誌逐局比對)：CodeX 複審 4c75d9a [P2]——日誌有解析不了的行時，原本只在畫面標不完整，比對照樣把那局的 Game Record 判成疑似多出 → 解析不了的行的時間一起送 server，開局～結算前後 5 秒內有壞行的 GR 改列證據不足、不判多出；回歸 46 條，拿掉會紅'] },
  { version: '5.85.1', date: '2026-11-13', changes: ['fix(盒子日誌逐局比對)：CodeX 審 4581462 的四項 [P2]——多候選（對到多局）涉及的日誌局不再判疑似漏寫；被截斷的開局／結束行算「解析不了」、標比對不完整，不再安靜略過；Game Record 沒抓完整時不判疑似漏寫（重複、金額不同照判）；每次查詢有自己的序號，上一台的日誌比對回應不會蓋掉下一台。另外 Game Record 押注／贏分缺值不再被當成 0。回歸 44 條，四項各自拿掉會紅'] },
  { version: '5.85.0', date: '2026-11-13', changes: ['feat(Performance Meter 對帳)：Lusa 要「可以選擇要不要上傳盒子日誌」→ 查詢列加「盒子日誌（選填）」，可選多檔；瀏覽器解析（原檔不上傳），逐局（spinid＋開局時間）對整段 Game Record 明細，列出重複寫入、疑似漏寫、疑似多出、押注或贏分不同，另標盒子重送結束訊息與 isError 局；日誌沒涵蓋、斷檔、邊界、未結束的局不判並說明。不影響對帳判定。CodeX 審過設計'] },
  { version: '5.84.2', date: '2026-11-13', changes: ['fix(Performance Meter 局數定位)：CodeX 複審 [P2]——自訂起始時間晚於最後一個快照時視窗內 0 個快照，原本回「完整、每一段都對得上」其實一段都沒查 → 明講「查詢範圍內沒有 hourly 快照，無法分段定位」、不標完整'] },
  { version: '5.84.1', date: '2026-11-13', changes: ['fix(Performance Meter 局數定位)：CodeX 審 v5.84.0 的兩項 [P2] 與一項風險——自訂起始時間時只用視窗內的快照（原本拿整天分段跟縮短後的 Game Record 比，會一直叫人重查）；相鄰一正一負抵銷只標「疑似快照時間差」、照樣索取日誌（也可能是漏寫＋重複各一筆）；快照缺時間／局數欄位不再被 Number() 轉成 0，略過的會標「不完整」'] },
  { version: '5.84.0', date: '2026-11-13', changes: ['feat(Performance Meter 對帳)：Lusa 反映 150 機 11/11 Game Record 一局寫了兩次（沒中獎），Coin Out 吻合就判「一致」→ 局數（Meter Games Played vs Game Record 筆數）不同也判不一致，Coin Out 與局數都不對時兩個原因都寫；局數不同時自動逐段比 Meter 每小時快照局數與同時段 Game Record 筆數，列出對不上的時段、相鄰抵銷的快照時間差、計數器重置、查詢失敗，並列出要提供的盒子日誌時段（首尾各 +5 分）。下注額仍只顯示不判。CodeX 同意'] },
  { version: '5.83.4', date: '2026-11-12', changes: ['fix(Performance Meter 對帳)：CodeX 指出 v5.83.3 的 1e-9 門檻只靠「coinIn < 1e9」的註解假設 → RTP 改用原始 coinIn／coinOut／jackpotWins 做 BigInt 精確十進位運算再捨去，不再有範圍假設；值大到只能指數表示時才退回浮點。測試 11 條，v5.83.2、v5.83.3 兩種寫法都會紅'] },
  { version: '5.83.3', date: '2026-11-12', changes: ['fix(Performance Meter 對帳)：CodeX 補審 v5.83.2 指出先四捨五入到小數 6 位再捨去，會把真實的 5.5899996% 顯示成 5.59% → 規則抽到 shared/meter-rtp.ts，只把離整數不到 1e-9 的當浮點誤差、其餘直接捨去，補邊界測試（舊公式、單純 trunc 各紅兩條）'] },
  { version: '5.83.2', date: '2026-11-12', changes: ['fix(Performance Meter 對帳)：Lusa 反映 RTP 跟後台差 0.01（工具 5.59%、後台 5.58%）——104,578÷1,871,480＝5.588%，後台小數兩位直接捨去、工具四捨五入 → 改成捨去，跟後台一致。只影響顯示，不影響對帳判定'] },
  { version: '5.83.1', date: '2026-11-12', changes: ['fix(批次改綁 TC)：Lusa 反映外面清掉勾選、打開視窗卻自動勾了 29 支 → 只帶外面勾的，沒勾就一支都不預勾，視窗裡提示自己勾或按全選。CodeX 額度用完，先做、待補審'] },
  { version: '5.83.0', date: '2026-11-12', changes: ['feat(批次改綁 TC)：Lusa 要「內容改過的確認完能自己打勾、一起批次套用」→ 同一筆紀錄內容改過的腳本歸到新狀態，展開會標出新表多了／拿掉哪些字，勾「我接受這支的內容差異」後前面的勾選框才能勾；全選也不會繞過。後端要這一支明確帶 acceptChanges:true 才套，接受後新表內容又變會擋成「新表在預覽後變了」；接受紀錄寫 log。CodeX 同意'] },
  { version: '5.82.5', date: '2026-11-12', changes: ['style(批次改綁 TC)：Lusa 反映展開配對後按鈕被推到畫面外——展開列的格子吃到操作欄的不換行，長 TC 內容撐出橫向捲軸 → 展開列改成會換行、固定欄寬'] },
  { version: '5.82.4', date: '2026-11-12', changes: ['fix(改綁 TC 配對)：Lusa 反映「T-072/074 卻要找 T-B-012」——新表是複製的、紀錄 ID 一樣但編號重編，只比編號配不上 → 先比紀錄 ID：內容一樣直接配上並註明編號變化，內容改過留候選要人確認；整份結果一對一，搶同一筆的改人工。批次視窗新表欄位也顯示新編號。單支與批次共用。CodeX 同意'] },
  { version: '5.82.3', date: '2026-11-12', changes: ['fix(批次改綁 TC)：Lusa 反映整批都是「舊腳本沒記擁有者（要管理員）」，只能逐支改就失去批次的意義 → 沒記擁有者的舊腳本，任何登入者都能批次改綁（單支本來就沒擋）；有擁有者且不是本人仍擋；套用時不補記擁有者。CodeX 同意'] },
  { version: '5.82.2', date: '2026-11-12', changes: ['style(批次改綁 TC)：Lusa 反映「我的勾了 33 支、視窗只有 29 支」——4 支沒綁 TC 不列入是對的，但畫面沒講 → 第一步加一行「另有 N 支沒綁 TC，不用改綁、沒有列出」並列名稱（滑鼠移上去看全部）。只加說明文字，行為不變'] },
  { version: '5.82.1', date: '2026-11-12', changes: ['fix(批次改綁 TC，CodeX review 2146a76 兩個 P2)：①斷線／讀回應失敗時例外往外拋，畫面卡在「套用中」、關閉鍵停用 → 請求改走 safePost（永不 throw），套用失敗時舊預覽、勾選、確認一起作廢、要重新檢查配對 ②「選取全部可套用」沒清掉「我已確認」→ 改勾選一律走 choose()（同時清確認）。回歸 scripts/ui-checks/batch-retarget-http.test.ts 6 條：斷線／讀到一半失敗／沒路由／正常，以及原始碼只准 choose() 改勾選、不准直接 fetch；拿掉 catch、全選直接 setChosen 各自會紅'] },
  { version: '5.82.0', date: '2026-11-12', changes: ['feat(H5／PC 工作台 批次改綁 TC 表格，同事 1112 要求、CodeX 出圖與審)：腳本清單下方新入口，選腳本＋貼新表 → 總表檢查配對（可展開舊／新 TC）→ 勾選並確認 → 一次套用，每支先備份；只批次套用每筆都配上的，其餘轉單支彈窗。新端點 /api/osm-uat/retarget/batch-plan、batch-apply：新表各撈一次、伺服器自己算配對、預覽後新表變了（planKey）或腳本被改過（updatedAt）都不套、沒記擁有者的舊腳本只限管理員。配對規則：編號重複時改用「編號＋完整內容」兩邊都唯一才配（同事新表 T-004 有 6 列，原本全判編號重複），單支彈窗同樣受益。回歸 uat-tc-retarget.test 33 條＋batch-retarget-route.mjs 打真 router 讀真 Lark 表，三項突變各自會紅'] },
  { version: '5.81.27', date: '2026-11-12', changes: ['fix(清除告警積壓，CodeX review a02c673 兩個 P2)：①關掉開關時可能還有一批正在等 deliverNotice，清除後照送並寫 notifiedAt → 同環境有批次在送就回 409 ②reconEnvOf 把漏帶／拼錯的 env 當 QAT → 此端點只收 qat|uat，否則 400。測試 queued 改驗精確增減；新增 notify-backlog-reset-route.mjs 打真 router（403／400／409／200），拿掉各項各自會紅'] },
  { version: '5.81.26', date: '2026-11-12', changes: ['fix(對帳告警 Live Ledger)：正式站通知中斷後恢復，從最舊開始每 3 分鐘 60 筆補送（QAT 3,191／UAT 14,711 筆、卡片寫 128.5 小時前）洗版 → 超過 24 小時沒送的不再補送、不寫 notifiedAt，/notify 多回 stale、健康列記 stale；新增管理員一次性清除積壓 POST /api/autospin/live-ledger/notify-backlog-reset（通知關閉時才可做、推水位線並記略過筆數）（CodeX 1112）。回歸 live-ledger-notify.mjs 8b／8c，拿掉 24 小時下界會紅'] },
  { version: '5.81.25', date: '2026-11-11', changes: ['perf(對帳台 live-ledger)：recon_finding 加 partial index (env, refType, refId, line) WHERE resolvedAt IS NULL。每輪 cleanupNonRoundFindings／resolveFinding 逐筆查未結案告警原本是 N×M（本機 QAT 3451×5525 每輪 1.9 秒→17ms），同步執行會卡 worker、交易內寫入時握寫鎖；正式站 11-11 下午 worker 70 秒一輪、Agent 重連、Dashboard Worker 無法連線、Performance Meter database is locked 的嫌疑。邏輯與 busy_timeout 不動（CodeX 1111）'] },
  { version: '5.81.24', date: '2026-11-11', changes: ['fix(AutoSpin 隨機離開／低餘額重進)：離桌確認（leaveGMNtc errcode=0）後舊遊戲畫面還在就立刻 enter_game，被判成「已在遊戲中，跳過大廳」→ 沒重進 → 20 秒讀不到餘額停台 → watchdog 重啟（Spug RISINGROCKETS 實際踩到 3 次）。改成先等「大廳可見且舊遊戲指標都消失」最多 15 秒，等不到就停這台、不 reload（CodeX 1111）。回歸 test_reenter_lobby.py 13 條，拿掉等待／忽略新舊 DOM 重疊各自會紅'] },
  { version: '5.81.23', date: '2026-11-11', changes: ['fix(UAT 危險操作守衛)：.reserve-btn 用前綴比對會擋到 .reserve-btn-gray（預約框的 Exit To Lobby，只是離開）→ 規則表加 domExact（整個 class），只有 reserve 那條改；其他規則維持前綴（CodeX 1111）。Node 與錄製器注入版同一組回歸 9 條，各自突變會紅'] },
  { version: '5.81.22', date: '2026-11-11', changes: ['style(OSM 版號同步 渠道明細面板)：使用者回報修仙版這塊沒改到 → osm.css 補新版樣式：面板底色／框線、連線率條與版本色條凹槽、機型分組卡、表格表頭與格線、版本標籤；修仙版加鎏金邊與金玉表頭線。普通版原本也是舊色，一併改。版本色條各段顏色是資料色不動'] },
  { version: '5.81.21', date: '2026-11-11', changes: ['style(登入畫面 帳號列)：使用者圈右側「角色＋鎖／開方塊」要重做、CodeX 出圖、使用者說這版可以 → 右欄改兩行：上行角色（限寬省略、滑鼠移上去看全名）、下行線框鎖圖示＋有 PIN／無 PIN；「上次」改成「上次登入」放姓名旁；登入中改顯示在角色那行。只動顯示，登入流程不變。手機點按看全名沒做（點整列＝登入，會衝突）'] },
  { version: '5.81.20', date: '2026-11-11', changes: ['style(登入畫面 修仙版)：使用者問「修仙版是不是沒運用美術圖」→ 改用其他修仙頁同一套素材：四角鎏金回紋（corner-tl.png）＋雙線內框、標題帶金→玉底線、遮罩加經絡線（meridian.png）、帳號圖示菱形印放回來'] },
  { version: '5.81.19', date: '2026-11-11', changes: ['style(登入畫面 新版)：使用者 1111 反映登入框沒跟著改版 → 新增 src/redesign/pages/login.css：標題帶、內凹分頁、34px 搜尋凹槽、帳號列＋角色／PIN 膠囊、上次登入左側強調色條；修仙版同結構換鎏金角框與菱形。只改樣式不動行為'] },
  { version: '5.81.18', date: '2026-11-10', changes: ['fix(即時對照 SQUIDGAME 兩次查詢合併，CodeX 497df37)：①第二次（按下注時間）才查到的 handpay 原本被丟掉、繞過「附近有 handpay 不比」→ 兩份 handpay 都留 ②同單號兩次查回來注額或時間不同時，原本留後到那筆、可能假一致 → 改成整輪不比並說明'] },
  { version: '5.81.17', date: '2026-11-10', changes: ['fix(即時對照 SQUIDGAME 分開計時，CodeX 9dcb14c 兩項 P1)：①只按派彩時間查 Game Record，窗口內下注、5 分鐘後才派彩的長局永遠查不到、金額一直少 → 另外按下注時間（dateTimeType=1）查一次、依單號合併 ②handpay 防護原本只看下注時間，早下注、窗口內派彩的 handpay 會被當一般局算進去而假一致 → 改成 handpay 的下注～派彩跟窗口前後重疊就不比，沒有派彩時間也不比'] },
  { version: '5.81.16', date: '2026-11-10', changes: ['fix(即時對照 固定窗口，873-SQUIDGAME-1199 實測)：這台 Meter 的局數在派彩時才加、Coin In 在下注時加，原本兩者都按下注時間切，切點上有局在進行就只差局數、同窗口卡逾期待查。改成 SQUIDGAME 局數按派彩時間（截到整秒）、金額按下注時間切（54 段真資料全部對上）；其他機種不變。缺派彩時間不拿下注時間代填、窗口附近有 handpay 先不比；切點精度只能判切點待確認，不判一致'] },
  { version: '5.81.15', date: '2026-11-09', changes: ['change(UAT 整合測試工作台 腳本卡片，同事 1109 要求)：原本只寫「綁 4 TC」看不出綁了哪幾個，改成直接列編號「綁 T-049/050/061/062」（同前綴只寫第一個、不同前綴寫全、有一筆沒編號就照筆數寫），滑鼠移上去看每筆標題'] },
  { version: '5.81.14', date: '2026-11-09', changes: ['fix(即時對照 固定窗口，CodeX review b7b02e3 P2)：舊表升級補 streakT1 欄位時全是空值，升級當下停在切點待確認（streak＝4）的窗口重查同一個快照會被當成新快照再加一次、提前逾期→補欄位時把這些窗口目前的 t1 回填成已計入。回歸：舊表 streak 4 升級→同快照仍 4、換新快照才 5，拿掉回填會紅'] },
  { version: '5.81.13', date: '2026-11-09', changes: ['fix(即時對照 固定窗口，CodeX review be8d88b P1)：新快照第一次查詢後台失敗會先存成 pending（同一個 t1），重試成功判切點待確認時被當成「同一個快照重查」不加次數——真漏一局＋每個新快照首查失敗時 streak 永遠停在 1、不會逾期。改成另記最後一個已計入的快照（live_compare_win 新增 streakT1），每個不同快照只算一次。回歸 52＋31 條，改回「跟上一輪同 t1」會紅'] },
  { version: '5.81.12', date: '2026-11-09', changes: ['fix(即時對照 固定窗口，CodeX review 0730cf1 一個 P1、一個 P2)：①第一個窗口起點後幾毫秒下注、到切點還沒派彩的局，「起點已算」和「終點還沒算」都說得通，原本優先當起點已算→提前判一致、差額被推到下一段變成假的逾期待查→兩側都說得通（或起點、終點各有一組解釋）時只判切點待確認、起點不動；②沒有更新快照時同一個快照每輪重查都 +1，5 輪就逾期，跟「連 5 個快照」不符→streak 只算不同快照，同一個快照卡住改用 10 分鐘上限。回歸 52＋29 條，拿掉各項修正各自會紅'] },
  { version: '5.81.11', date: '2026-11-09', changes: ['fix(即時對照 固定窗口，同事 1109 實跑、CodeX 1109 審過)：Instant Meter 的 upTime 只到整秒、後台下注時間到毫秒。892-DRAGONLAW-0025 一局在 13:57:18.01 下注，Meter 13:57:18 的快照已算進去、照下注時間卻落在窗口外，Meter 多 1 局、同一窗口卡逾期待查 38 次（後台沒漏）。切點前後各 1 秒內下注的局現在算「Meter 可能算在任一邊」：差額剛好由它們解釋時，用到終點那側→切點待確認、換下一個快照；第一個窗口只靠起點那側→一致。CodeX P1：真漏一局時每個新切點旁剛好有同注額的局會一直被當切點問題→連續 5 次切點待確認（跨窗口累計，live_compare_win 新增 streak 欄位）就報逾期待查。CodeX P2：第一個窗口起點快照已含 t0 後幾毫秒的局→起點那側也處理。回歸 46＋26 條，拿掉三項修正各自會紅'] },
  { version: '5.81.10', date: '2026-11-06', changes: ['fix(worker 佇列身分錯置)：worker 把 /api/autospin、machine-test、osm-uat 等 POST 排進 Bottleneck 佇列，排在後面的 request 是從前一個工作結束的 callback 啟動，AsyncLocalStorage 沿用的是前一個 request 的 context——拿到別人的身分。症狀：agent 收尾一串 POST 擠在佇列時，緊接著的 hub-dispatch／hub-stop 拿到 agent（guest）的 context → 401「請先選擇帳號」，佇列空了又好（claude-osm-2 在 Spug 重現兩次）。next() 改用 AsyncResource.bind 綁回自己的 context；Gemini key 佇列同樣處理（會讀到別人的個人 key）。回歸：scripts/ui-checks/worker-queue-context.mjs'] },
  { version: '5.81.9', date: '2026-11-06', changes: ['fix(停止後結算，CodeX review f1e65cf P2)：下一輪恰好在「停止＋1 分鐘」開始時，ownUntil 用 >= 判成不是下一輪切點，那一刻的局仍算進上一輪、也不標只供參考→相等也算下一輪切點'] },
  { version: '5.81.8', date: '2026-11-06', changes: ['fix(停止後結算，CodeX review 610474f 兩個 P2)：①本帳號局數上界切在同帳號下一輪開始時仍用 <=，恰在下一輪開始那一刻的局兩輪都算到→切點來自下一輪時改用 <（Game Record 與 handpay 同一個 inOwnRange）；②15 秒間隔擋不住後台時鐘偏差（後台慢 2 秒時下一輪開始後 1 秒的注會落在上一輪）→最後一局落在切點前 10 秒內就標「只供參考」（nearCutNote）'] },
  { version: '5.81.7', date: '2026-11-06', changes: ['fix(AutoSpin 低餘額／隨機離開，CodeX review c8b5859 兩個 P1)：①離桌重進途中拋例外會落到外層只記錯誤、下一輪照樣 Spin→兩個呼叫點自己攔例外並停這台；②重進前就標「已離桌」，Join 已送出但確認逾時時收尾會跳過離桌、留下佔座→開始重進就清掉，重進失敗後只有畫面確認在大廳才略過收尾離桌'] },
  { version: '5.81.6', date: '2026-11-06', changes: ['fix(AutoSpin 低餘額／隨機離開)：退出重進只點一組舊選擇器（現在的機種沒有）就 enter_game，沒離桌又看到「已在遊戲中」跳過，結果照樣 Spin、餘額一路扣到 800。改用正常停止那套 leave_game（cashout→Exit→Confirm）確認離桌→重進（AFT 從錢包補額度）→等到這次進桌的有效餘額才繼續；離不開、進不去、20 秒內餘額沒回到門檻 → 停這台。重進前已離桌的，收尾不再離一次（CodeX 2026-11-06 確認）'] },
  { version: '5.81.5', date: '2026-11-06', changes: ['fix(停止後結算，CodeX review 431cd7c P1)：本帳號局數範圍「發現停止＋1 分鐘」會把同帳號緊接著重跑的下一輪算進上一輪（重現：停止後 10 秒重跑，上一輪 AS=1、GR=2 紅標局數有差）。上界改成 min(這一輪最後心跳＋1 分鐘, 同帳號下一輪開始)；下一輪離停止不到 15 秒 → 兩輪的局分不開，標「只供參考」、不判紅也不寫全部一致'] },
  { version: '5.81.4', date: '2026-11-06', changes: ['fix(停止後結算，CodeX review b7f907e 兩個 P1、一個 P2)：①本帳號 handpay 缺帳號會被當成別人的略過、空字串下注時間被當 0→先驗欄位，缺就整批錯誤（抽成 ownHandpayFromRows 補 8 條）；②「AutoSpin vs 本帳號 Game Record」範圍不一致：AutoSpin 用 agent 時鐘篩（慢 164 秒會少算）、Game Record 查到現在（停止後同帳號再玩會混進來）→AutoSpin 照 sessionId 算整個 session 的有效局、Game Record／handpay 用開跑～發現停止＋1 分鐘的固定範圍；③局數有差標題仍綠色「全部一致」→標題寫「N 台 AutoSpin 局數有差」轉紅，沒查到的轉橘；卡片註明局數相同不保證逐局對上'] },
  { version: '5.81.3', date: '2026-11-06', changes: ['fix＋feat(停止後結算，CodeX review 862a4fa 一個 P1、一個 P2；同事 1106 要求)：①最後一局若是 handpay（不進 Game Record），Meter 沒涵蓋它也會判一致→結算時另查本帳號 handpay，證據取一般局與 handpay 較晚者，handpay 讀不到就沒有證據；②超過 15 分鐘仍一直進新局會一直 settling、不發→超過上限就照新筆數定案為未收斂。③總表每台多一行「AutoSpin N 局 vs 你帳號 Game Record N 局＋handpay」，停止後資料到齊才比：Meter 對後台抓不到根本沒送到後台的局，這一行才抓得到。判定 51 條、整合 28 條'] },
  { version: '5.81.2', date: '2026-11-06', changes: ['fix(停止後結算，CodeX review 7a44528 兩個 P1)：①晚讀到的 Meter 快照可能是停止前的舊資料（Meter 停更），原本照樣定案→終點改取「收妥後快照」與「本帳號這台最後一局的後台下注時間」較晚者，而且要本帳號 Game Record 已到齊（收妥後滿 4 分鐘、局數跟上一輪一樣）才給終點；讀不到就沒有證據、最後標未收斂。②比對要等網路，期間進來的新局沒算到就凍結→比完再數一次、交易裡再數一次，變了就不定案、重算靜默期。整合回歸 24 條、判定 42 條'] },
  { version: '5.81.1', date: '2026-11-06', changes: ['fix(停止後結算，CodeX review aa55b01 三個 P1、一個 P2)：①終點原本用 agent 的 observedAt＋30 秒，agent 時鐘慢 164 秒時沒涵蓋尾局也會判完成→改成尾筆收妥之後才讀到的第一筆 Meter 快照（伺服器時鐘比 readAt）；②沒開頁面、在第一次掃描前就停了的短 session 完全不會結算→30 分鐘內停的補登記；③停止當下一筆都還沒收到就直接凍結→零筆也要等尾筆收妥再等滿 3 分鐘；④零台卡片寫「全部一致」→改「無資料」，沒有機台不發。邏輯抽成 live-compare-final-store.ts，補 18 條記憶體 DB 整合回歸'] },
  { version: '5.81.0', date: '2026-11-06', changes: ['feat(AutoSpin 即時對照 停止後結算＋總表，同事 1106 需求、CodeX 1106 審過設計)：原本一按停止頁面就空白。現在停止後背景繼續比對到最後一局（等尾筆收妥、終點＝最後一局＋30 秒，最多 15 分鐘），結算完凍結結果；頁面沒有在跑時顯示最近一輪（結算中／已結算／未收斂）。結算完發一張「後台對照總表」Lark 卡片到設定的群：每台一致局數／金額、已查範圍、逾期待查差額、未查尾段、讀取問題；逾時標未收斂、不當一致。狀態落庫（live_compare_run），重啟續跑；凍結與排通知同一個 transaction，發送失敗退避重送、帶 uuid 去重。頁面輪詢與背景比對共用一把鎖。Lark 通知設定頁新增「AutoSpin 停止總表」選群＋試發（管理員）。回歸 32 條'] },
  { version: '5.80.1', date: '2026-11-06', changes: ['fix(AutoSpin 續租＋即時對照，CodeX review dfe4007 一個 P1、兩個 P2)：①Python 主程序退出、子程序還握著 stdout 時 close 會延後，原本只在 close 停租，孤兒照樣續租→改成看 exitCode／exit 就停（真程序重現：只看 close 多續 37 次，改後 3 次）；②渠道後台候選帳號原本只用帳號名稱去重，同名不同密碼會被排掉→帳號＋密碼一起比；③渠道 token 只按渠道快取，換了帳號仍用舊 token→記下是哪組帳密登的，不在候選裡就重登'] },
  { version: '5.80.0', date: '2026-11-06', changes: ['change(AutoSpin 一直跑到使用者自己停，Eric 1106 要求)：Spug 上常常晚上掛掉，log 證實是 v4.118.2 的 8 小時絕對上限（Lusa 一輪 15:38→23:38 剛好被收掉）。改成 Local Agent 只要手上那一輪的 Python 還活著，每 20 秒向伺服器續租；收過租約的 session 只看續租（派工那台 agent、同一個派工編號、60 秒內），不再套 8 小時上限，租約斷了照 90 秒寬限停止。Python 自己的輪詢不能續租，孤兒仍會被收。舊版 agent 與 agent 端自己啟動的維持原規則。Local Agent 要更新並重啟才生效。回歸 10 條'] },
  { version: '5.79.4', date: '2026-11-06', changes: ['fix(即時對照，CodeX review 6dcda5d 兩個 P2)：①本帳號 Game Record 防呆沒擋空白字串（空白轉成數字是 0，會多算一局）和缺機台 uid → 改成去空白後非空才算數，缺 uid 也整批不比；②讀 Instant Meter 要登入各渠道後台，原本「渠道後台帳號」一填就套全部渠道（填 NC 帳號 CP 就讀不到）→ 改成依序試 渠道後台帳號 → OSM 主帳號 → GCP 帳號，哪組登得進這個渠道就用哪組（QAT 實測主帳號只能 CP、GCP 帳號只能 NC）。回歸 8 條，拿掉 uid 檢查、主帳號回退各自會紅'] },
  { version: '5.79.3', date: '2026-11-06', changes: ['fix(即時對照，同事 1106 實跑)：GCP 機台（例：892-DRAGONLAW-0025）的本帳號 Game Record 整批「讀不到」——原本套用 Live Ledger 的防呆，要求每列都有 spin_index，但 GCP 的列沒有這個欄位（只有 spinid）。即時對照改用自己的防呆：只要求單號、下注時間、注額，出現別的帳號或任何一筆缺欄位仍整批不比。Live Ledger 那道不動。回歸 6 條，把 spin_index 要求加回去會紅'] },
  { version: '5.79.2', date: '2026-11-05', changes: ['fix(即時對照 固定窗口，CodeX review ebfb687 P1)：只要切點上有一局在進行，所有差額都被歸成「切點待確認」，一局邊界局能讓 100／200／300 局的差額永遠不報。改成只有差額**剛好**由切點上的局解釋（局數與金額都對上）才放過：終點那批→待下一個快照；起點那批只在第一個窗口能算進這一段（之後的起點那幾局上一段已經算過，再算就是重算）。其他差額照常累計失敗、逾期待查。回歸 41＋20 條'] },
  { version: '5.79.1', date: '2026-11-05', changes: ['fix(即時對照 固定窗口，CodeX review bfb0623 兩個 P1、一個 P2)：①每段原本各自挑下注或派彩時間，同一局可能被前後兩段各算一次、兩段都顯示一致→一律用下注時間切；切點上剛好有局在進行時標「切點待確認」、不算失敗、換下一個快照再比；②Game Record 短頁沒核對 total、handpay 缺機台的列被丟掉→都改成整輪不比；③同一單號在 GR 與 handpay 注額不一致原本無條件採 GR→算衝突、不能判一致。窗口卡住時畫面註明之後哪一段還沒檢查。回歸 37＋18 條，三項拿掉修正各自會紅'] },
  { version: '5.79.0', date: '2026-11-05', changes: ['change(AutoSpin 即時對照 判定改成比後台，同事 1105 要求 handpay＋實測 Game Record 晚約 2 分鐘，CodeX 選方案 B)：原本拿 AutoSpin 即時局數比 Game Record／Meter，AutoSpin 跑著時 Game Record 永遠落後、會一直誤報。改成 Instant Meter 在固定窗口的增量 ＝ 這台全部玩家的 Game Record ＋ Jackpot Abnormality（handpay 的局不進 Game Record）；只比收到滿 3 分鐘的 Meter 快照，對不上留在同一窗口下一輪再查，連兩次才「逾期待查」，補齊自動解除，對上後接續下一段。AutoSpin 與本帳號 Game Record 只列參考。用 QAT 892-MOREPUFF-0134 13:00～16:00 真資料驗證：GR 432＋handpay 4（注額 125、JP 6,410）＝ Meter 436／13,375。新增 live_compare_snap／live_compare_win 兩張表；判定 29 條、多輪輪詢模擬 18 條回歸'] },
  { version: '5.78.6', date: '2026-11-05', changes: ['fix(AutoSpin 即時對照)：後端還是舊版（沒有這支路由）時原本顯示「SyntaxError: Unexpected token <」，改成直接說要合併部署並重啟 server（同事 1105 在本機看到）'] },
  { version: '5.78.5', date: '2026-11-05', changes: ['fix(AutoSpin 即時對照 Meter 停更假綠，CodeX review 2ac32e6 P2)：Meter 窗口截在 upTime，Meter 停住時兩邊都只算到 upTime，0 對 0 顯示「一致」。改成 upTime 之後 AutoSpin 已有新局、且落後超過 2 分鐘，這輪不比 Meter、只比 Game Record，狀態顯示「Meter 不可比・Meter 未更新」（原「快取不可比」改名，快取也歸這類）。另以 QAT GCP 機台 892-DRAGONLAW-0025（Fortune Pots - NCH 25）驗證單位：Game Record 全部玩家 571 局／下注 99,200／贏分 54,520，Instant Meter 05＝571、00×Denom(1)＝99,200、01＝54,520，完全一致'] },
  { version: '5.78.4', date: '2026-11-05', changes: ['fix(AutoSpin 即時對照 GCP 機台，同事 1105)：Instant Meter 清單原本沒帶 bgType，後台只回 OSM 機台，GCP 機台（例：Lavie 的 GONGGONGLAIFU）都顯示「找不到這台」。改成帶 bgType=0 一次拿 OSM＋GCP，依每台的 bgType（1＝OSM、2＝GCP）在機台列標出機種。QAT 實測 892：不帶 264 台、=2 38 台、=0 302 台；/egm/gsameter/ 與 /egm/meter/ 回同一份，差別只在這個參數'] },
  { version: '5.78.3', date: '2026-11-05', changes: ['fix(逐局餘額檢查，CodeX review 7b20fc6 P1)：Game Record 下注時間是 null／空字串時，上游 guard 轉成 0 放行、逐局檢查再把那局丟掉，結果少一局一段、剩下全綠→改成整批拒收、整台顯示讀取錯誤。Player Credit Log 同理：這台有轉帳解析不出來就不做檢查，不靜默丟掉。拿掉修正驗過測試會紅（61 條）'] },
  { version: '5.78.2', date: '2026-11-05', changes: ['fix(逐局餘額檢查，CodeX review 555b858)：P1 缺 Bet 的局原本整局被丟掉，分母變少、剩下的顯示全過→保留成未檢查；P2 段落標籤只看等待入帳，缺欄位／JP 的段仍顯示綠色通過→有任何一局未完成檢查，該段標待確認。兩項拿掉修正都驗過測試會紅（57 條）'] },
  { version: '5.78.1', date: '2026-11-05', changes: ["fix(逐局餘額檢查，CodeX review 3f471e7 兩個 P1、兩個 P2)：①缺 Bet Reward Credits／Payout／Lose/Win 原本補 0 或略過，四局照樣「通過」→缺值保留、該局標「未檢查」；②轉出已到但最後一局 Game Record 晚到，前一局被當末局報異常→前後局／首尾的斷點 2 分鐘內算「等待入帳」，超過才算異常（Game Record 漏局正是要抓的，不能永遠待確認）；③同一次進機台多筆轉入／轉出（寶箱、中途轉帳）或兩局同時間，原本標待確認後仍照比首尾與前後局→直接停用這些規則、只驗每局自己；④有 JP／未檢查的局時整體仍顯示綠燈「通過」→改顯示「部分未檢查」。四項都把修正拿掉驗過測試會紅（52 條）"] },
  { version: '5.78.0', date: '2026-11-05', changes: ["feat(AutoSpin 即時對照 逐局餘額檢查，同事 1105 要求「七欄都可能錯、要前後比對」，CodeX 三輪討論)：每台多一欄「逐局檢查」，明細下方按「一次進機台」列 Game Record 七欄。Player Credit Log 的 reference 與 Game Record 的 roundid 用同一串進機台編號，不靠時間配對；檢查 轉入＝首局 Before、每局 Before＝上一局 After、末局 After＝轉出、After＝Before−Bet＋Payout、Lose/Win＝Payout−Bet、0≤Bet Reward Credits≤Bet（沒帶泥碼時必須是 0）。資料不完整（找不到轉入／轉出、多筆轉帳、同時間兩局、拆不出編號）標待確認不判錯；中 JP 的局不驗。用 QAT 一個帳號整天的真資料（去識別化）當 fixture：真資料全過，八條規則逐條拿掉都會紅。泥碼扣法與寶箱中途轉帳等真樣本。server/ 有改，要重啟才生效"] },
  { version: '5.77.0', date: '2026-11-05', changes: ["feat(AutoSpin 即時對照，同事 1104 要求、CodeX 出設計圖、使用者 1105 同意先做一版)：AutoSpin 新增「即時對照」頁籤，跑的當下逐台比三邊——AutoSpin 自己記的局數／下注（recon_spin）、Game Record（本帳號＋這台）、OSM Instant Meter（/egm/meter/egmMeterList，SAS 05 局數、00 Coin In×Denom）起點到現在的差值。狀態五種：一致／等待入帳（有差異、還沒連續 2 輪）／不一致／快取不可比（Meter 帶 useCache，只比 Game Record）／讀不到；每 30 秒（可改 60 秒）更新，可展開看對照範圍、Meter 起點→現在算式、三邊讀取時間。渠道依 gmid 前綴自動辨識，換 qat-{site} origin 分別登入 13 個 QAT 後台；主帳號只登得進自己渠道時可在頁籤下方填一組共用帳號（存 qat_osm_site_username／site_password，密碼加密）。Meter 起點＝第一次讀到即時值的 upTime，累計回退或 Denom 改變自動重設。只支援 QAT。server/ 有改，要重啟才生效"] },
  { version: '5.76.3', date: '2026-11-04', changes: ["fix(AutoSpin 對帳台 OSM／GCP 設定互蓋，CodeX review f7432ae P1)：舊 reconcile_config 只有一組、不分 OSM／GCP，兩個又共用同一個 backendservertest 網址，用網址比對擋不住——選 GCP 會被蓋成 OSM 的 origin／帳密／channel，重登後還把 OSM 的 token 寫進 GCP。改成執行路徑只讀寫 qat_{profile}_，不再疊加或同步 reconcile_config（表留著不刪）。真 QAT 後台驗：舊表存 OSM＋GCP token 過期 → GCP 用自己帳密重登成功、OSM token 不動；OSM 同樣；跑 5.76.2 的程式 → 重登失敗，紅"] },
  { version: '5.76.2', date: '2026-11-04', changes: ["fix(AutoSpin 對帳台 自動重新登入，CodeX review 45b5216 P1)：token 過期重登時新 token 只寫進 reconcile_config（沒記網址），重讀設定時被 5.76.1 的規則丟掉、又拿舊 token 去打 → 40200 對帳失敗。改成登入結果存回 QAT＋該 profile 那組共用設定（OSM／GCP 不互借），reconcile_config 只在網址相同時一起更新；重試直接用這次拿到的 token。測試連線那支也一樣。真 QAT 後台驗：舊表空／舊表指 UAT＋共用 token 過期 → 重登成功查到資料、GCP token 不動；注入舊寫法 → 40200，紅"] },
  { version: '5.76.1', date: '2026-11-04', changes: ["fix(QAT／UAT 環境切換，CodeX review 4c24bf2 三個 P1)：①AutoSpin 對帳台在 QAT 共用設定不存在時，舊 reconcile_config 指向 UAT 仍會被整組採用→改成共用設定有網址且兩邊網址一致才用，沒網址的 token 不借、沒網址一律回未設定；②Performance Meter 儲存／測試登入途中切環境，完成後把 QAT 的值填進 UAT 畫面（再按儲存就污染 UAT）→從按下那刻固定環境與序號；③搬移時清水位原本刪掉所有 QAT 來源（連 LuckyLink 的 poolChangeReport／awardsReport）→只清 gameRecordList，並把原值存起來給回補用。三項都在真 server（3999＋worktree worker 3998）注入舊寫法驗紅、修正後驗綠"] },
  { version: '5.76.0', date: '2026-11-04', changes: ["feat(Performance Meter／Egm DayCount QAT／UAT 環境切換，使用者 1104 要求、CodeX 確認做法)：查詢列最前面加「環境 QAT｜UAT」，後台設定 QAT、UAT 各存一組、跟著切換。原本只有一組，改成 UAT 網址時 AutoSpin 對帳台與 Live Ledger 也會跟著打到 UAT——現在這兩個固定讀 QAT 那組。某環境沒設定就顯示未設定，不借另一個環境的值、也不再退回寫死的 QAT 網址；切環境時舊請求不會蓋掉新畫面。舊設定啟動時依網址 hostname 自動歸到 QAT 或 UAT（判斷不出來的不搬、畫面提示重填），舊 OSM 那組若是 UAT 會一併清掉 Live Ledger 的 QAT 水位。順修 Egm DayCount：後台回應無效（登入失敗、網址錯）原本被當成 0，三邊都是 0 就顯示「一致 8/8」，改成直接報錯（走查 UAT 沒填密碼時實測）。server/ 有改，要重啟才生效"] },
  { version: '5.75.4', date: '2026-11-03', changes: ["fix(Meegle 開單 檢查欄圖示)：可送出的綠點、被擋的紅色 !、已開過的藍色 i 原本 background: currentColor 吃到自己的深色字色，變成深藍點、符號看不見；改成各自指定底色，兩版共用（11-03 Meegle 全流程走查發現）"] },
  { version: '5.75.3', date: '2026-11-03', changes: ["style(修仙版側欄子頁籤)：子頁籤改回原功能名（OSM Tools 13 項、Game Show 3 項不再顯示靈脈校準／試煉玉簡等修仙詞），側欄、收合選單、搜尋、頁首副標與麵包屑一致；頂層群組名稱不變（使用者 1103）"] },
  { version: '5.75.2', date: '2026-11-03', changes: ["style(修仙版藍黑殘色全站清除，使用者 1103 反覆截到漏網)：新增 scripts/ui-checks/xianxia-navy-sweep.mjs——逐頁（含 Game Show iframe、分頁、展開區、新增／編輯彈窗）讀每個可見元素的實際底色／邊框／字色，抓色相 195–240° 的藍黑；先用拿掉修正的版本驗證它會紅。依結果在 xianxia.css 補 369 行覆蓋（舊仙俠把表格字一律蓋灰也修正、OSM 黃色警示格恢復），30 頁掃完 0 筆；語意藍（狀態、角色色、Local Agent Ready 等）保留。server/static/redesign-frame.css 補 Bonus V2 iframe 6 行（要合併重啟才生效）。普通版不變"] },
  { version: '5.75.1', date: '2026-11-03', changes: ["style(OSM 版號同步 排程設定)：展開的排程設定框修仙版殘留藍黑（App.css 寫死），改用主題色兩版共用；Webhook／Cron 標籤欄固定寬、輸入框左緣對齊（使用者 1103）"] },
  { version: '5.75.0', date: '2026-11-03', changes: ["change(操作歷史紀錄 篩選改版，使用者 1103 確認 mockup)：時間改分段切換（今日／3 天／7 天），預設改為今日；35 個功能依模組分組（Meegle／OSM 版本／機台與對帳／Game Show／文件與其他），每顆前面色點與下方紀錄標籤同色，選中用該功能顏色填底；上方一行顯示目前篩選＋清除。篩選邏輯不變（時間單選、功能單選）；之後新增的功能沒分組會自動落到文件與其他"] },
  { version: '5.74.6', date: '2026-11-03', changes: ["style(彈窗關閉鈕)：底部操作列已有按鈕的彈窗，標題列右上的「關閉」收掉，只留一個（使用者 1103）；底部沒按鈕的（帳號池選取、文件預覽）保留右上關閉"] },
  { version: '5.74.5', date: '2026-11-03', changes: ["style(OSM 版號同步)：同一列兩個半寬面板（OSM／LuckyLink、Toppath／ImageRecon）高度一致，空狀態框跟著撐滿（使用者 1103：高度不統一），兩版"] },
  { version: '5.74.4', date: '2026-11-03', changes: ["change(修仙版側欄)：移除「背景境界 玄月／赤霄」切換（使用者 1103：不需要）；背景固定玄月，之前選過赤霄的帳號也回到玄月"] },
  { version: '5.74.3', date: '2026-11-03', changes: ["style(修仙裝飾減量＋OSM 版號同步按鈕，使用者與 CodeX 意見)：OSM 版號同步各面板的「取得元件版本／取得 SAS/MML/G2S 版本／取得最新版本／一鍵全部取得」改回跟「全部同步」同一種實心按鈕（使用者 1103：跟機台 Dashboard 格式不同），兩版；目標版本 & 告警設定的機種列、標籤、Lark 網址框修仙版改墨綠（App.css 寫死的藍黑沒換）；空狀態拿掉舊仙俠提示字後方的旋轉法陣。裝飾層依 CodeX 意見減量：UAT 面板角紋誤鋪整頁修正、空狀態印記改淡且放文字上方、膠囊拿掉常駐外光、面板底色與框線調暗、次要按鈕不加角飾、頁首標題線改細金雙線、側欄搜尋與底部卡片補玉色描邊、靈脈線縮到右下"] },
  { version: '5.74.2', date: '2026-11-03', changes: ["style(AutoSpin 執行模式切換)：修仙版未選中的「伺服器端（fallback）」改墨綠底與綠系邊框（只加 class）"] },
  { version: '5.74.1', date: '2026-11-03', changes: ["style(彈窗第三輪，CodeX 意見)：AutoSpin 執行監控修仙版改墨綠（執行模式／執行控制／日誌工具列與內容／底欄，普通版不變）；錄製工作台試跑提示換行、按鈕另起一列；清除 PIN 選項恢復危險紅"] },
  { version: '5.74.0', date: '2026-11-03', changes: ["feat(修仙版裝飾層，使用者 1103 要求多一點修仙元素，CodeX 出圖)：新增 redesign/xianxia-ornament.css 與 public/xianxia-ornament 三個素材（金色回紋角飾、背景靈脈線、無縫玉石底紋）——面板四角回紋＋雙層內框、頁首金玉漸層線兩端菱形、每日仙語框角紋、數字磚角紋與同色微光、按鈕／選中分頁玉面高光、膠囊與開關微光、側欄選中光脊與角飾、表頭金玉線、空狀態雙菱形印記、資源條刻度、彈窗角紋、右下靈脈背景、全頁玉石細紋。只疊裝飾層、尺寸不變；普通版逐像素不變"] },
  { version: '5.73.21', date: '2026-11-03', changes: ["style(彈窗第二輪，CodeX 意見)：彈窗表單一律 96px 左標籤欄；修仙 AI 模型設定輸入框、JP Group 分段鈕、UAT 每日排程控制項改墨綠青玉；版本更新抽屜底部改標準按鈕；URL 帳號池選取搜尋列被擠壓與長清單被截斷修正。補 AutoSpin pinus 篩選列、OSM 未達標群組與缺少機台清單、錄製腳本工作台、側欄收合浮層、UAT 新手指引與錄製失敗提示。fix：側欄／頂列／版本切換的玻璃模糊在 Chrome 失效（minifier 只留 -webkit-），改只寫無前綴"] },
  { version: '5.73.20', date: '2026-11-03', changes: ["style(彈窗與內層設定統一，使用者 1103 回報 Config 比對編輯模板沒套新版)：新增 redesign/pages/modal.css——遮罩＋模糊、置中卡片、整條標題帶（修仙菱形＋四角框）、96px 標籤欄表單、34px 欄位、右下取消／主按鈕；套到 Config 比對、AutoSpin（新增機台／JP Group／帳號池選取／模板大圖）、知識庫、系統管理、URL 帳號池、Jackpot 告警、機台測試 PIN 與 CCTV 大圖、OSM 渠道分布、更新日誌、AI 模型設定、OSM 版本更新紀錄抽屜、UAT 各彈窗、Meegle 確認、UI 截圖、登入；多個彈窗改掛 document.body。內層：行內確認列、對帳台面板、JP 池與 OSMWatcher 面板、週報下拉。事件與預設值不變（逐一比對 on*/value/checked/disabled）"] },
  { version: '5.73.19', date: '2026-11-03', changes: ["style(Dashboard 頁首)：自動更新／更新時間改成原型的頁首右側一行等寬小字（兩版），普通版原本那一列整列收掉；修仙版拿掉右側人物主視覺圖（原型沒有，使用者 1103 要求）"] },
  { version: '5.73.18', date: '2026-11-03', changes: ["fix(頂列版本切換)：滑塊寬度只在切換時量一次，字型晚到（Mac／Safari 先用系統字量）或縮放後滑塊會凸出切換鈕外；改成按鈕尺寸一變就重量（ResizeObserver＋fonts.ready）。修仙版頂列拿掉原型沒有的羅盤印章"] },
  { version: '5.73.17', date: '2026-11-03', changes: ["style(新版前端 原型差距收尾，使用者拍板)：境界排行榜恢復群英榜大橫幅（改墨綠面板＋四角框）；AutoSpin 頁首目前帳號、膠囊分頁、表格工具列、文字連結操作、30×18 圓膠囊開關（AutoSpin 通知同步）；腳本化投注狀態膠囊補發光圓點；操作歷史分類改彩色膠囊（補 Meter／OSM 版本更新紀錄／Egm 色、提亮過暗色）；通知設定「僅發送通知」移到頁首。兩版一起，事件不變"] },
  { version: '5.73.16', date: '2026-11-03', changes: ["style(修仙版 Local Agent)：統計磚色調依原型校正——Ready 改藍青、Security 改中性淺色字＋中性墨綠底（無 Token 時的警示金色保留）。第四、五批其餘頁 CodeX 複審一致"] },
  { version: '5.73.15', date: '2026-11-03', changes: ["style(修仙版 第五批 CodeX 意見)：圖片比對「輸入網址」、Bonus V2 設定卡與倍率機率分布補整條標題帶，分布四表 1000px 起同列；通知設定四卡改整條標題帶、群組切換改膠囊分頁（以上兩版一起，原型兩版都是）、修仙表格列改墨綠；AutoSpin 通知開關改圓膠囊深綠底（只加 class）；Log 攔截步驟圈、個人帳號 Token 步驟圈、境界排行榜字母頭像改青玉。server/static 兩檔要重啟 server 才生效"] },
  { version: '5.73.14', date: '2026-11-03', changes: ["style(修仙版 第四批 CodeX 意見)：Local Agent 統計磚改墨綠底、數值改一般數字字體並依原型分綠／青／金／中性色；知識庫「上傳文件」類型膠囊修仙改中性灰（與黃色「已過期」區分，KnowledgePage 只加 class）。第三批複審 CodeX 判一致。普通版逐像素不變"] },
  { version: '5.73.13', date: '2026-11-02', changes: ["style(修仙版排版 第五批：圖片比對、Log 攔截工具、Bonus V2 統計、AutoSpin 通知、通知設定、境界排行榜、每日仙語管理、個人帳號、系統管理)：Game Show iframe（server/static/redesign-frame.css）修仙改墨綠＋四角框＋菱形標題；AutoSpin 通知頁說明改回一行小字；通知設定排版兩版共用；境界排行榜九境一列面板＋名次表格（隱藏重複的大橫幅）；每日仙語管理左 320px 兩張表單面板＋右語錄庫（JSX 重排、事件不變、拿掉警告 emoji）；修仙危險鈕恢復紅色。普通版不變。CodeX 複審因用量上限待補；iframe 新樣式要合併後重啟 server 才會在正式環境生效"] },
  { version: '5.73.12', date: '2026-11-02', changes: ["style(修仙版排版 第四批：UAT 整合測試、UI 解析度截圖、Performance Meter 對帳、Egm DayCount 對帳、Local Agent、操作歷史紀錄、知識庫)：uat／ops／settings 排版拿掉 :not(xianxia)，UAT 四塊缺框面板補修仙四角框與菱形標題、拿掉舊仙俠第二條標題槓；知識庫標題菱形不再壓字、檔案類型圖示欄兩版一致隱藏。普通版逐像素不變。CodeX 複審因用量上限待補"] },
  { version: '5.73.11', date: '2026-11-02', changes: ["style(修仙版排版 第三批：Config 比對、OSM 版本更新紀錄、AutoSpin、URL 帳號池、腳本化投注紀錄、Jackpot 監控)：CodeX 首輪判定 OSM 版本更新紀錄／URL 帳號池／Jackpot 一致，其餘三頁照意見修完（複審因 CodeX 用量上限待補）——Config 比對模板欄 300px＋整條標題帶＋編輯刪除移到名稱下方＋新增放底（兩版一起，原型兩版都是）；AutoSpin 表格開關改原型 switch-sm 圓膠囊；腳本化投注日誌框墨綠、狀態圓膠囊。lists／runner／ops 排版拿掉 :not(xianxia)。AutoSpinPage／OsmConfigComparePage 只加 class（Config 模板卡行內樣式搬進 CSS，事件不變）；截圖腳本頁名改比對結尾，避免 AutoSpin 誤開 AutoSpin 通知"] },
  { version: '5.73.10', date: '2026-11-02', changes: ["style(修仙版排版 第二批：Meegle 批量工具、TestCase 生成、週報彙整、文書工具、OSM 版號同步、圖片刪除驗證)：CodeX 2 輪判定一致——頁別排版拿掉 :not(xianxia)、舊仙俠衝突處在 xianxia.css 覆蓋；全站修仙次要按鈕（btn-ghost／settings-btn／非主要 osm-btn）改原型墨綠玻璃、表頭改墨綠、拿掉按鈕前舊符號；Meegle 主卡與文書工具工具區改整條標題帶（兩版一起，原型兩版都有）。OsmPage 未達標列只加 class"] },
  { version: '5.73.9', date: '2026-11-02', changes: ["style(修仙版排版 第一批：共用層＋Dashboard、機台自動化測試)：修仙版改用跟普通版同一套排版，只換配色與裝飾（原型：兩套結構不變）——拿掉 dashboard／machine-test／kit 等的 :not(xianxia) 排版範圍、新增 src/redesign/xianxia.css（墨綠 token、面板四角框、標題菱形、內文字體取代襯線、覆蓋舊仙俠 CSS 與新排版衝突處，舊版介面不動）。Dashboard 統計磚緊湊、下排左欄彈性／右欄 340px；機台自動化測試設定欄彈性／摘要 320px 依內容長高、96px 標籤欄、按鈕一列、測試項目四欄勾選（兩版一起，MachineTestPage 只加 class）。CodeX 3 輪判定一致"] },
  { version: '5.73.8', date: '2026-11-02', changes: ["style(新版排版 最後六頁)：AutoSpin 通知、系統管理、Performance Meter 對帳、Egm DayCount 對帳、知識庫、個人帳號，CodeX 對照設計圖判定一致（2～3 輪）——標籤在左、按鈕字級 14px（原型 .btn 繼承 14px）、系統管理角色卡＋權限依文字寬度排列、知識庫五欄 34:13:13:24:16＋文字連結操作、對帳頁查詢條件一列、個人帳號有效徽章在卡片內＋四步驟圓點。共用元件 RoleManager／MeegleIdentityOverridesPanel 只改排版。系統管理的「通過／失敗」前綴因程式用 startsWith 判顏色而保留"] },
  { version: '5.73.7', date: '2026-11-02', changes: ["style(新版排版 OSM 版本更新紀錄、URL 帳號池、操作歷史紀錄)：CodeX 對照設計圖判定一致（2～3 輪）——版本更新紀錄：最後更新／設定／新增更新搬到頁首右側、分頁改原型樣式（筆數保留）、篩選列進面板、月份改面板標題帶、雙欄 7：3；URL 帳號池：環境分頁一列＋其餘全部收進一個面板（H5/PC、統計、篩選、搜尋、表格）、六欄比例照原型、長狀態膠囊在膠囊內省略、清掉淺色主題殘留列底色；操作歷史：重新整理搬到頁首、時間範圍與 31 個功能篩選同一面板、紀錄列照原型（功能膠囊用既有 FEATURE_COLORS）"] },
  { version: '5.73.6', date: '2026-11-02', changes: ["style(新版排版 UAT 整合測試)：CodeX 對照設計圖 3 輪判定一致（±2px）——執行位置獨立一列、分頁改原型小分頁、步驟條橫跨面板（只有原本 step.done 的打勾，拿掉 agent 自加的『目前步驟』高亮——產品不追蹤，不做假進度）、每日排程等另起一列；中段改三欄 錄製腳本／腳本執行順序／執行設定，再兩欄 網路監測／即時日誌（CSS order，DOM 不動）；錄製腳本改描邊卡（名稱＋狀態膠囊同列、步數與時間次列）；執行設定標籤在左 96px；日誌框 160px。lastRunText 多回傳 status／when（原 text 不變，script-sort 測試 13/13）"] },
  { version: '5.73.5', date: '2026-11-02', changes: ["style(新版排版 Jackpot 監控、Local Agent)：CodeX 對照設計圖 3 輪判定一致（±2px）——Jackpot：後端監控中／告警設定搬到頁首右側、門檻來源膠囊＋完整／部分／無計數（後端有 coverage 才顯示）＋重新讀取、獎池數據原型表格（欄寬照原型、列高 38px、直接接標題帶）、異常卡兩列；Local Agent：重新整理到頁首、四格數字磚、Windows／macOS 分頁、橫向三步驟（指令與複製留在各步驟下）、Token 精簡卡＋狀態膠囊＋小撤銷鈕。本機 OSM 白名單連不到，Jackpot 有資料的畫面用唯讀假 /state 截圖比對，真資料要推 Spug 再驗"] },
  { version: '5.73.4', date: '2026-11-02', changes: ["style(新版排版 腳本化投注紀錄、UI 解析度截圖)：CodeX 對照設計圖判定一致（腳本化投注 5 輪、UI 截圖 2 輪）——執行設定標籤在左、Spin 次數／間隔最小～最大同列、流程狀態改橫向步驟條（產品 6 步、目前步驟照原本判斷）＋固定 150px 日誌、帳號執行清單滿版表格（面板內捲動、欄寬照原型）；UI 截圖左欄 300px 資料來源→解析度選擇→執行選項、右欄進度→截圖結果→日誌→匯出與回寫，Local Agent 併進執行選項。頁首有操作按鈕時收回 5px（全站）。拿掉裝飾 emoji 與「通過 」前綴"] },
  { version: '5.73.3', date: '2026-11-02', changes: ["style(新版排版 週報彙整)：CodeX 對照設計圖 3 輪判定一致（±2px）——抓取範圍＋現在時間搬到頁首右側、每塊改面板標題帶、Step 1 網址＋重新讀取同列＋已讀取膠囊、來源 Sheet 標籤在左、四格數字磚、預期結果原型表格（11：29：27：33、直接接標題帶）、送出併進預期結果面板底部。真實功能（Meegle 撈單、頁籤日期式報表、依人員分組草稿）與順序保留。「通過 全部送出成功」改成不靠文字前綴判顏色（共用常數）"] },
  { version: '5.73.2', date: '2026-11-02', changes: ["style(新版排版 圖片刪除驗證)：CodeX 對照設計圖 4 輪判定一致（±2px）——輸入／結果 7：3、標籤欄 96px、貼上區與路徑框跨滿面板、URL 34px、按鈕 36px。結果畫面要真的跑一次偵測才出現，這次只比到輸入狀態"] },
  { version: '5.73.1', date: '2026-11-02', changes: ["style(新版排版 OSM 版號同步、TestCase 生成)：CodeX 用真資料截圖對照設計圖比對 8 輪，判定一致（剩 ±2px 量測誤差）——標題列次要操作改文字、全部同步移到統計列右側、統計列方正細框、渠道改直向資訊卡（渠道名大字、機台｜N 台）、下方雙欄 1：1、ImageRecon 表格縮緊＋伺服器名省略；TestCase 模式切換器尺寸、來源下拉與網址等寬、欄位 34px、標籤一般字重、列距逐列對齊。另修好 codex-ask 帶圖時 -i 吃掉 prompt 的問題（osm-qa-agent 共用工具）"] },
  { version: '5.73.0', date: '2026-11-02', changes: ["change(新版排版：照原型原始碼對齊共用零件)：使用者 1102「做出來的畫面和設計圖不同，做完後讓 codex 檢查」——改用原型 CSS 原始碼的數值：分頁 .rd-tabs 改成內凹底座＋選中填色（之前憑印象做成底線，是錯的；Meegle／TestCase／Log／Game Show 一起變）、面板標題帶＋分隔線、頁首拿掉說明行、按鈕 36px／圓角 7、表單標籤欄 96px、欄位 34px。OSM 版號同步用真資料重看：元件版本卡片改表格、總覽四格數字磚、狀態膠囊圓點描邊（未達標紅）、拿掉「通過 達標」怪前綴、ImageRecon 面板內捲動不換行、右欄加寬、全部同步移到統計列右側、渠道改橫向卡片、系統標籤拿掉淺色主題粉彩底。TestCase：操作類型改頁頂分頁、標籤在左、來源改下拉與網址同列、選項同列、流程說明收成可展開。CodeX 已比對兩輪（不一致→已改），第三輪因 CodeX 用量上限待重送"] },
  { version: '5.72.1', date: '2026-11-02', changes: ["style(新版排版 OSM 版號同步、圖片刪除驗證)：照原型 v7——OSM 版號同步的元件版本五塊排成兩欄（SAS/MML/G2S 表格寬、獨佔一列）、區塊標題改面板小標題＋色條、說明行與分隔線收掉、空狀態文字殘留字「迅」拿掉；圖片刪除驗證改成左「輸入」右「結果」兩個面板、欄位標籤在左、開始偵測靠右，結果改成三張數字磚＋表格、重新偵測搬到頁首右側，順便清掉淺色主題殘留（深底上的淡粉／淡綠底）與「通過／失敗」怪前綴。流程不變（輸入→虛擬瀏覽器→結果）"] },
  { version: '5.72.0', date: '2026-11-02', changes: ["feat(新版排版：共通問題第一批)：剩下 18 頁對照原型後先修每頁都有的——① 頁首右側新增「頁面操作按鈕」位置（PageActions，原型 v7 把開始測試／重新讀取等放在標題那列右邊），腳本化投注、UI 解析度截圖先搬過去，兩頁自己那行重複的說明收掉；② 普通版主按鈕顏色全站統一成強調藍（原本青色漸層、藍、Discord 紫各一種，按鈕盤點 3 頁不一致→0）；③ 普通版側欄分區標題改回「功能／維運」（原本寫死修仙用語「洞天總覽／宗門維運」）。新增 redesign-button-audit、redesign-dup-desc 兩支盤點腳本；redesign-shots 子頁定位修正"] },
  { version: '5.71.2', date: '2026-11-02', changes: ["change(Game Show 三頁)：使用者 1102「不需要 emoji，拿掉」——Log 攔截工具／Log 結構比對、圖片比對、Bonus V2 的標題、按鈕、狀態訊息、提示（含後端 JS 動態產生的文字）拿掉裝飾 emoji 共 62 處；只有 emoji 當內容的兩處改成文字（縮圖載入失敗→「無圖」）或拿掉（空狀態放大鏡）。留下有意義的文字箭頭（A版縮小 ↓／放大 ↑、配對 ↔、燈箱上一張 ←／下一張 →）、✕ 關閉鈕、▶ 展開指示。另清掉 Log 結構比對「開始比對」前的殘留控制字元。注入腳本本身（在遊戲頁顯示的浮動面板）沒動。redesign-frame-check 加 ⑧"] },
  { version: '5.71.1', date: '2026-11-02', changes: ["fix(新版 Game Show 三頁)：使用者 1102「按鈕沒有一致」——三頁操作按鈕統一一套（高 34；普通版圓角 8＋實體按鍵／玻璃按鍵，仙俠版跟全站仙俠按鈕同樣圓角 4＋翡翠／鎏金），iframe 兩頁共用 redesign-frame.css 一份；靠右的按鈕列主按鈕排最右（原型 v7），停止改玻璃按鈕＋紅字。CodeX 審查 2 個 P2：Bonus V2 偏差狀態色被新版 td 文字色蓋掉（改 :where 降權重）、iframe 裡系統減少動態沒停動畫（補媒體查詢）。redesign-frame-check 加 ⑤⑥⑦，修正前都會紅"] },
  { version: '5.71.0', date: '2026-11-02', changes: ["style(新版排版 Game Show 三頁)：使用者 1102「排版怎麼跟設計圖不一致／Game Show 三個都是」——Log 攔截工具改滿版、步驟只留標題（說明改滑過顯示）、注意事項縮成按鈕列一行；圖片比對、Bonus V2 照原型重排（標籤在左一列一欄、按鈕靠右、底線分頁、面板浮起、狀態列獨立面板），並跟著普通／仙俠切色。做法（CodeX 定案 B）：iframe 首次帶 ?ui=redesign&theme=，切模式用 postMessage（驗同源＋父視窗＋白名單），不重載 iframe 所以結果不會被清掉；沒帶參數（舊版外框、直接開網址、GameApp）長相完全不變。新增 /api/gs/redesign-frame.js／.css 兩頁共用。redesign-frame-check 驗 4 條，拿掉父視窗檢查會紅。Bonus V2 統計表是 5 欄真實資料，寬螢幕才四張並排、否則兩張"] },
  { version: '5.70.4', date: '2026-11-02', changes: ["style(新版排版 Game Show／Log 攔截工具)：照原型 v7——分頁改共用 .rd-tabs；使用步驟從左欄直列改成橫向六格步進條（靜態編號：產品不追蹤使用者做到哪一步，所以不照原型畫打勾／目前步驟）；注入腳本面板：主按鈕＋下載＋行數膠囊、注意事項保留、腳本直接顯示（原本要按『展開腳本預覽』）。Log Checker 介紹卡原型沒有，先保留待使用者決定。Log 結構比對分頁不動"] },
  { version: '5.70.3', date: '2026-11-02', changes: ["fix(新版 邊框貼太近)：使用者 1102 回報 Meegle 步驟框內容貼著邊框——新版把 .mb-pane（Meegle 步驟的內層容器、沒有左右內距）當成卡片加了框，內容就貼邊。拿掉，只留本來就是卡片的 class。新增 redesign-edge-gap 掃全站每一頁（兩版）找「框內文字離邊 < 10px」，Meegle 已不在名單；其餘命中都是刻意滿版（面板頭、凹槽表格、文書工具分頁列）"] },
  { version: '5.70.2', date: '2026-11-02', changes: ["style(新版排版 通知設定)：照原型 v7，①～④ 四張卡改成兩欄並排（窄螢幕回一欄）、標題前自動編號、卡片浮起；頁首已有說明，頁內說明行收掉"] },
  { version: '5.70.1', date: '2026-11-02', changes: ["style(新版排版 Config 比對)：照原型 v7，左邊模板清單放進「模板管理」浮起面板（原本只有一條右邊框）、＋新增改共用主按鈕；右邊網址列放進面板。Jackpot／Egm 有資料時本來就是分區面板，只是空資料時只看得到第一塊"] },
  { version: '5.70.0', date: '2026-11-02', changes: ["feat(新版排版：頁首＋麵包屑)：使用者 1102「排版沒有按照新設計處理嗎？只更換 ui？」——照原型 v7，每一頁上方統一加頁首（大標題、仙俠版逐字浮現的仙俠名、頁面說明、強調色漸層底線），頂列改成麵包屑「群組 / 頁面」。各頁原本自己畫的大標題（AutoSpin 通知、Local Agent、腳本化投注、UI 截圖、每日仙語、UAT、普通版 Dashboard）收掉避免兩個標題；仙俠版 Dashboard 的萬法歸樞主視覺保留。Dashboard 內容對齊頁首。逐頁面板重排接著做"] },
  { version: '5.69.7', date: '2026-11-02', changes: ["style(新版 Meegle／AutoSpin，逐頁重做第 3～4 頁)：共用分頁列 .rd-tabs（原型 v7：底線＋選中發光，仙俠版鎏金底線），Meegle 五個工具的分頁從寫死的行內藍色改用它；AutoSpin 機台設定表從直接攤在背景上改成放進浮起面板、表格凹槽、表頭底色，「＋新增機台」改共用主按鈕。UAT 整合測試本來就是同一套深色設計，吃共用零件（面板浮起、凹槽、按鍵）。只改長相"] },
  { version: '5.69.6', date: '2026-11-02', changes: ["style(新版側欄，照原型 v7)：使用者 1102 問側欄怎麼沒照設計圖——普通版彩色字母方塊換成線條圖示、收合鈕搬到 Logo 右邊、搜尋框從頂列搬到側欄（行為不變，結果在框下展開）、子項拿掉圖示改成選中圓點＋左側細線、分區標題字距。仙俠版圖示照舊用 icons-v3。實測搜尋跳頁、收合成圖示列、圖示列的子選單、展開回來都正常"] },
  { version: '5.69.5', date: '2026-11-02', changes: ["style(新版：共用零件＋機台自動化測試，逐頁重做第 2 頁)：共用零件一次套到 6～21 頁——面板標題左側色條、表格外框凹槽＋表頭底色＋列 hover、次要按鈕玻璃按鍵、狀態籤膠囊。機台自動化測試：測試項目改成膠囊（勾選亮起）、摘要數字磚依結果上色並浮起、FAIL 大於 0 才掛告警光暈（常駐動畫數＝異常數）、進度條凹槽＋流光、日誌凹槽。只改長相；JSX 只多一個依 failCount 掛的 class"] },
  { version: '5.69.4', date: '2026-11-02', changes: ["style(新版 Dashboard，逐頁重做第 1 頁)：照原型 v7——頁首漸層底線、數字磚依狀態膠囊上色（綠／藍／黃）並浮起、面板頭左側色條、表格凹進面板、進度條凹槽軌道＋高光條身、小數字格凹槽、事件光點、空狀態虛線框。只改長相，功能與輪詢不動；仙俠版保留原本設計只補陰影"] },
  { version: '5.69.3', date: '2026-11-02', changes: ["change(新版外框)：使用者 1102「動畫強制開啟，不做關閉功能」——拿掉頂列的動畫開關，清掉舊版存的 toppath-motion；只剩系統「減少動態」（無障礙設定）會讓全站停，之前修好的『內容不消失、境界圖換靜態、突破特效定格』都改由它觸發。redesign-motion-stack 改用系統減少動態跑，13 條全過"] },
  { version: '5.69.2', date: '2026-11-02', changes: ["fix(新版外框)：CodeX 複審 b346cc1——動畫關掉時突破特效「跳到結束狀態」等於 opacity:0＋visibility:hidden，整個畫面消失卻還鎖住捲動到計時結束。改套它自己的減少動態定格樣式（直接顯示、不播）。檢查加非 hold 突破預覽 2 條，把修正拿掉紅 1"] },
  { version: '5.69.1', date: '2026-11-02', changes: ["fix(新版外框)：CodeX 審 ea86844 抓到三個，都重現過——[P1] 動畫關掉用 animation:none，Dashboard 事件與仙俠逐字標題停在 opacity:0 看不見：改成時間歸零、只播一次（有 forwards 的直接到結束狀態）；[P2] 替 app-main 開疊層後，頁面裡沒走 portal 的彈窗蓋不住側欄、遮罩開著還能切頁：拿掉疊層、背景改負 z-index；仙俠舊 CSS 的 .app-main > * { z-index:1 } 也是同一個問題（main 原本就有），一起修；[P2] 動畫開關沒停到排行榜境界動態圖與突破特效：新增共用的 useMotionReduced，關掉時換 realms-v1 靜態圖、粒子不跑。redesign-motion-stack 檢查 11 條；把 animation:none 放回去紅 3、把 z-index:auto 拿掉紅 1"] },
  { version: '5.69.0', date: '2026-11-02', changes: ["feat(新版外框，ui-redesign 分支第一批)：使用者 1102 要求把原型 v7 做成新版前端，架構與 CodeX 討論定案（沿用元件、加一層 src/redesign/、範圍限 html[data-ui=redesign]、變數 --rd-*）。頂列放版本切換（玻璃分段控制：按住變透鏡、切換時回彈＋反光）與動畫開關（iOS 液態玻璃開關，關掉＝全站裝飾動畫停、仙俠靈氣條換靜態圖、影片暫停，也跟著系統減少動態）；側欄玻璃板＋選中項立體、3D Logo；普通版背景透視網格；面板浮起、輸入框凹槽、主按鈕實體按鍵、換頁進場。仙俠版保留原本的境界背景與素材，只補立體陰影。手機寬頂列收掉狀態字。逐頁換 token 是第二批"] },
  { version: '5.68.5', date: '2026-11-02', changes: ["fix(文書工具 版面)：工作區高度改用 offsetTop 量——getBoundingClientRect 含 transform，換頁進場動畫播到一半量到的會多 10px，工作區底部間歇性短一截（office-layout-check 實測抓到）"] },
  { version: '5.68.4', date: '2026-11-02', changes: ["change(文書工具 版面)：使用者 1102 說開了工具後畫面太小，版面照 CodeX 建議——開了工具之後 13 格工具收進工作區上方的「＋ 開啟工具」選單，工作區高度改成視窗剩下的高度（拿掉 820px 上限）；新增「放大」用瀏覽器全螢幕（不支援的退回 CSS 滿版、Esc 離開）。切版面只改外層 class，iframe 不重建、沒存的內容不會丟。不自動收側欄（CodeX：會改變導覽習慣）。office-layout-check 10 條"] },
  { version: '5.68.3', date: '2026-11-02', changes: ["fix(文書工具)：使用者 1102 本機開文書工具看到「讀取工具清單失敗（HTTP 200）」——前端已是新版、toppath-server 還是 10/22 的舊程式（build 後沒重啟），/api/office/apps 落到 SPA fallback 回首頁 HTML。回 200 但不是 JSON 時改成直接說「伺服器還沒更新，請重啟 toppath-server」；本機已重啟並裝上 Eric Office"] },
  { version: '5.68.2', date: '2026-11-02', changes: ["fix(文書工具)：CodeX 複審 38f09fb 再抓兩個，都實際重現——[P1] sw.js 比對的是解碼前的字串，%73w.js 照樣送出 Effect 原本的 SW：改成比對解碼後的最後一段，並且在檢查版本存不存在之前；[P1] 工作區容器放在會被 Game Show 圖片比對／Bonus V2 整個換掉的 <main> 裡，切到那兩頁 iframe 仍被卸載：移到三元判斷外面，用 display:none 隱藏。單元 36 條；冒煙＋6 種注入都紅；瀏覽器實測切 Dashboard／圖片比對／Bonus V2 回來 iframe 都還是同一個"] },
  { version: '5.68.1', date: '2026-11-02', changes: ["fix(文書工具)：CodeX 審 5f7c6d0 抓到三個問題，都實際重現過——[P1] Effect 自帶 cache-first Service Worker，登出後瀏覽器重開仍由快取開頁面：/office 底下的 sw.js 一律回退役版（清快取、註銷自己，不驗登入才換得掉舊的），前端進頁面與登出時也註銷；[P1] 切到 Dashboard 會卸載所有 iframe、未存內容直接不見：改成進過一次就保持掛載，關分頁／重新整理／登出前確認；[P2] 部署切版會混版（每個請求重讀 CURRENT）：網址改綁版本 /office/v/<版本>/<app>/，安裝腳本換下來未滿一天的版本不刪。單元 33 條、真 server 冒煙含切版；注入 5 種都紅（忽略網址版本那個要第二版沒有同一份 word 才驗得出來）"] },
  { version: '5.68.0', date: '2026-11-02', changes: ["feat(文書工具)：使用者 1102 在 Lark 要求把 Eric Office（craft-office 的 13 個 WASM 工具：Word／Excel／PPT／PDF／影像設計／影音）串進 Toppath、部署在 Spug、要登入才能用，選同源。新頁「文書工具」（修仙版「文房四寶」）：只列這個版本實際有部署的工具、iframe 分頁保留最多 3 個（滿了請使用者自己關、不自動踢、關閉前確認）、Film／Effect 需要 cross-origin isolation 改開新分頁。後端 /office/<app>/* 由新 router 自己驗登入＋權限 key office，掛在 SPA fallback 之前（未登入開頁 302、子資源 401、沒權限 403），逐段解碼後擋路徑穿越，帶 COOP／COEP／CORP，送部署時預壓的 .gz；版本目錄＋CURRENT 指標一次切換、可退版（scripts/office/pack-release.mjs、install-release.sh）。架構與 CodeX 討論定案。office-files.test 23 條、真 server 冒煙 33 條；注入拿掉權限紅 3、router 移到 fallback 後紅 6、拿掉穿越檢查紅 1"] },
  { version: '5.67.1', date: '2026-10-22', changes: ["fix(OSM 版本更新紀錄 日期篩選)：使用者 1022 回報日期欄沒有選擇器——<input type=\"month\"> 在 Safari／Firefox 桌機版不支援，退化成空白文字框。改成兩個下拉選單（最早／最新＋這個分頁實際有紀錄的月份），存成檢視的月份沒資料也保留；WebKit 實測可選、篩選生效"] },
  { version: '5.67.0', date: '2026-10-22', changes: ["feat(OSM 版本更新紀錄)：使用者 1022 要求取代 Lark「OSM更新版本」表、工具就是主檔，版面照 CodeX 設計——OSM Tools 新子分頁：時間軸（月份分組＋右側詳情）／矩陣（元件群組可收合）、篩選（單號／內容／版號搜尋、月份、狀態、元件）與個人檢視；寬側欄新增／編輯，元件逐列三態（有更新必填版號／未異動＝表上的 x／未提供＝空白），規則前後端共用 shared/osm-release-rules；樂觀鎖（別人先存回 409、提示是誰改的、不覆蓋；重編時連設定一起重讀）、編輯時「沒送＝保留原值、送空字串＝清空」（隱藏欄位整個不送、後端不看現在的分頁設定；CodeX 審出隱藏欄位、舊設定、欄位事後被打開三種情境會清資料）、軟刪除＋修改履歷（逐欄列出變動）；設定頁管分頁／元件／狀態（被引用的只能停用）與從 Lark 一次匯入（冪等）；三層權限 查看／編輯紀錄／管理設定，後端逐項驗；Toppath 分頁顯示 GM／API／GW／TG-API 線上版本。osm-releases.test 66 條＋真 server PUT 11 條，拿掉樂觀鎖紅 7 條、編輯 schema 改回 default('') 紅 2 條"] },
  { version: '5.66.10', date: '2026-10-22', changes: ["change(AutoSpin JP Group 只留 QAT／UAT)：使用者 1022 選 A——拿掉 PROD 預設值與環境按鈕（原本預填正式後台帳號），新增／修改不再接受 PROD；既有 PROD 資料照常顯示、可在畫面上刪除。OSM 版號頁的 LuckyLink PROD 版本追蹤不受影響（用 .env 的唯讀帳號）"] },
  { version: '5.66.9', date: '2026-10-22', changes: ["fix(出站防護 CodeX 複審 7dd7e81)：[P1] Node socket 在建立當下剛好跨過 report 到期——登記時被 destroy，但接著仍呼叫原本的 connect() 讓 socket 復活且脫離列冊（事件 EGRESS_BLOCKED → close → connect）→ 登記後已被關就直接 return。受控時鐘＋真 TCP 測試，拿掉修正會紅（egress-guard 41）"] },
  { version: '5.66.8', date: '2026-10-22', changes: ["fix(出站防護 CodeX 複審 c96c6aa)：[P1] 產生參數時是 report、登記時已到期的瀏覽器／錄製 Chrome 會被跳過不納管 → 凡是沒帶 DNS 規則就登記、登記當下立刻檢查（已到期就關）；30 秒輪詢有空窗 → 加到期那一刻的精準計時器（期限變了會重設）。測試補「登記時已到期」與「不手動清理、到期自動關、外站 WS 收不到持續傳送」（egress-guard 39、browser 11）"] },
  { version: '5.66.7', date: '2026-10-22', changes: ["fix(出站防護 CodeX 複審 7508e3e)：① [P1] 錄製路徑走原生 CDP、沒有 context 可掛 route，report 期間開的到期後沒人攔；② [P1] report 期間建立的外站 WebSocket 到期後還能傳資料。改成 report 期間放行的東西全部列冊、到期主動關掉：Node 那層清單外 socket、report 期間開的瀏覽器（含 WebSocket）、錄製／headed spawn 的 Chrome 子程序；每 30 秒檢查。測試：Node socket、子程序、瀏覽器外站 WS 跨到期（egress-guard 37、browser 11）"] },
  { version: '5.66.6', date: '2026-10-22', changes: ["fix(出站防護 CodeX 複審 f2c9fa3)：① [P1] report 期間啟動的瀏覽器沒有 DNS 規則，到期變 enforce 後轉址仍有缺口 → 伺服器端一律用 launchGuardedChromium 開並登記；沒帶規則的瀏覽器一進 enforce 就整個停擺（要重開）；② [P1] frontend-auto headed／錄製 spawn 的 Chrome 沒納管 → spawn 參數帶 DNS 規則、connectOverCDP 後照實登記、既有 context 也掛攔截。真瀏覽器測試補白名單轉址到 IP（附對照組）與同一瀏覽器跨 report 到期（9 條）"] },
  { version: '5.66.5', date: '2026-10-22', changes: ["fix(出站防護 CodeX 複審 529c495)：① [P1] 假 loopback——startsWith('127.') 會放行 127.attacker.example，改成先確認是 IPv4 字面值；② [P1] 瀏覽器轉址繞過——route 只攔第一跳（實測 route.fulfill 交回 3xx 也不會再進 handler），改用 Chromium --host-resolver-rules「MAP * ~NOTFOUND＋逐一 EXCLUDE 白名單」在網路層限制每一跳（IP 字面值也會被擋），伺服器端 8 處 launch 都帶；③ 瀏覽器層改預設 enforce，report 須設 BROWSER_EGRESS_REPORT_UNTIL。新增真瀏覽器測試（含不掛防護的對照組會載到外站）；QAT／UAT H5 前台實測正常載入，只擋到統計服務"] },
  { version: '5.66.4', date: '2026-10-22', changes: ["security(出站防護＋金鑰輪換)：使用者 1022 要求加白之外防止資料外洩，CodeX 同意做法——① 應用層出站白名單攔在 net.Socket.connect（main／worker 的 fetch、ws、SDK 一處攔全部），自家網域用後綴、Google／Lark／阿里雲只列用得到的 hostname、.env 網址自動加入；預設 enforce，report 須設期限、過期自動恢復；log 只記 host。② 伺服器端 8 處開瀏覽器改 newGuardedContext（停用 Service Worker、context route＋routeWebSocket），遊戲頁第三方資源未齊故瀏覽器層預設 report。③ gate WS 與前台機台頁恢復驗證憑證、UAT 後台預設改 https。④ Gemini／Sheets key 改放 x-goog-api-key header（10 處）。⑤ 密文改 v2:<kid>，支援 SECRETS_KEY／SECRETS_KEYS_OLD 換金鑰，啟動遷移自動重新加密、解不開的保留並報數；啟動檢查 .env 權限。實機：DB 副本起 main＋worker，Toppath／ImageRecon／OSM／Ollama 都放行、外站 example.com 被擋；egress-guard 24、secret-migration 57（含換金鑰）。scripted-bet runner 跟著用，agent 白名單補 lib/egress-guard.ts"] },
  { version: '5.66.3', date: '2026-10-21', changes: ["fix(資安 AutoSpin 啟動授權)：CodeX 複審 db688cf 兩個 [P1]——① 重連的查找函式在 prevSessionId 查不到時會退回該帳號最新 session，亂填 id 也能借用別人的 session → 授權時再比對 id 完全相符（測試替身改成跟正式查找一樣有 fallback，拿掉比對會紅）；② 「該帳號 10 分鐘內剛被派工」的無憑證相容可被匿名者只憑帳號名搶先兌換，兌換後原票還能再用 → 拿掉，只認一次性啟動票與重連。舊版 Local Agent 要先「更新程式碼」才能跑 AutoSpin（403 訊息會提示）"] },
  { version: '5.66.2', date: '2026-10-21', changes: ["fix(資安 CodeX 補審其餘項)：① SSRF：IPv6 一律展開判斷，十六進位 IPv4-mapped（[::ffff:127.0.0.1] 正規化後的 ::ffff:7f00:1）、IPv4 相容、SIIT、NAT64、6to4 內嵌的 IPv4 都轉回 IPv4 檢查（safe-fetch 39 條，拿掉轉換紅 11 條）；② AutoSpin agent/start 不再只靠自報 userLabel：派工時發一次性啟動票經 Local Agent 傳給 Python，舊版 Local Agent 相容「該帳號 10 分鐘內剛被派工」、重連必須帶對得上的 prevSessionId，session id 加隨機尾碼（autospin-start-auth 18 條）；③ 沒金鑰（或格式錯）時拒絕寫入機密，不再退回存明文；④ auth_sessions 加 kind，UAT 排程代跑 session 不算使用者登入、Dashboard 也不計。實機冒煙 54 條（含大小寫變體、agent/start 偽票、IPv6 mapped SSRF）。要更新 Local Agent 才會帶啟動票"] },
  { version: '5.66.1', date: '2026-10-21', changes: ["fix(資安 登入檢查大小寫繞過)：CodeX 審 c538e86 [P1]——白名單／守門比對網址時分大小寫，但 Express 路由不分，/API/history 會跳過登入檢查又被正常處理（正式環境實測 200）。守門前先轉小寫（normalizeGuardPath），main 與 worker 共用；public-routes 測試補大小寫變體（70 條），拿掉轉小寫會紅 6 條"] },
  { version: '5.66.0', date: '2026-10-20', changes: ["security(資安審查＋修復)：使用者 1019 要求審查洩漏風險並修復、可用加密——四面向平行審查後分三批。A：路徑穿越（..%2F..%2Fdata.db 可下載 DB／.env、刪任意檔）改 safeChildPath；Config 比對不再用 vm 執行抓回來的 serverCfg.js（可 RCE），改 acorn 只解析字面值（前端 new Function 一併換）；run-lark-tc-backend.js 拿掉寫死的 Lark App Secret，改由伺服器派工帶短效 tenant token；gemini-keys.json.migrated 移出版控、版號告警 webhook 不再寫死；safeFetch 擋 SSRF（每一跳都檢查、私有網段只放 OSM 網域）；上傳副檔名白名單＋nosniff；reconcile token／告警 webhook／JP Group 密碼不再原樣回前端。B：secret-crypto（AES-256-GCM，SECRETS_KEY 沒設沿用 MEEGLE_TOKEN_KEY）加密 11 類機密欄位、啟動時原地遷移；PIN 改 scrypt 加鹽（舊雜湊原地包、不用重設）＋連錯 5 次鎖 5 分鐘＋timingSafeEqual；session 只存 sid 雜湊（原地換、不登出）、https 加 Secure。C：main／worker 全站預設要登入（public-routes.ts 白名單，每條配必擋鄰居測試）、/internal 只收本機直連、worker 只聽 127.0.0.1、WS 事件要登入、共用 AI 設定與告警限管理員、沒設 PIN 的帳號不能只用 email 登入。實機：DB 副本起 main＋worker 跑 46 條冒煙全過；注入拿掉 main 檢查 → 紅 6 條（正好是 main 自己的路由，worker 那層獨立擋住其餘）。⚠️ 退版會讓密文被當明文、所有人登不進來（見 docs/features/32-security.md）；agent 回報路由仍無憑證、後端功能權限、自助註冊列為待辦"] },
  { version: '5.65.0', date: '2026-10-19', changes: ["feat(UAT 前台 H5 點擊 找不到就跳過)：H5 使用者經 osm-qa-agent 提出（AI T-061：Video 頁 Quick Join 有機台才進得去，沒機台時要略過離開機台那幾步，不能判失敗）——click 新增 skipIfMissing，規則同 1008 pc_click_node：等 3 秒選擇器仍 0 個 → 記 SKIP（不算通過也不算失敗，備註留下沒做）；找到了照常點、點不到照樣失敗。判斷在不在用選擇器原樣（可配 :visible），不經錄製器定位階梯；危險動作守衛仍在跳過判斷之前。編輯器 click 顯示「找不到就跳過」勾選。step-model-roundtrip 119 條；UAT 實跑 T-061 沒機台路徑 19/19（Quit 跳過、Confirm 關 Tips）；要更新 Local Agent 才生效"] },
  { version: '5.64.0', date: '2026-10-19', changes: ["feat(UAT 前台 捲動 對齊頂端)：H5 使用者經 osm-qa-agent 提出（AI T-055 要先切到有空機的遊戲再按下排 Quick Join）——scroll 有選擇器、捲進畫面時新增 align:'start'（預設 center 不變）。大廳上方遊戲列看「最上面的區塊」決定選中哪款，置中時上一個區塊還壓在頂端，遊戲列停在上一款 → Quick Join 跳 No machines。align 打錯字直接擋、載入時原樣保留（同 readMode）；編輯器在「有選擇器、捲動量留空」時顯示對齊選項。step-model-roundtrip 115 條；UAT 實跑 T-055 13/13（捲到 JinJiBaoXiGrand → Quick Join 進機台 → Quit）；要更新 Local Agent 才生效"] },
  { version: '5.63.1', date: '2026-10-19', changes: ["fix(UAT 前台 讀成變數 readMode 載入)：CodeX 審 7d71596 [P2]——step-model 把不認得的 readMode 當列舉刪掉，'Count' 載入後退回讀文字、繞過執行器的擋。改成只驗型別（字串）原樣保留、交給執行器報錯；roundtrip 補載入保留＋載入→執行被擋（111 條），換回舊寫法會紅 2 條"] },
  { version: '5.63.0', date: '2026-10-19', changes: ["feat(UAT 前台 讀成變數 數個數)：H5 使用者經 osm-qa-agent 提出（AI T-044 最愛：原本要先手動取消最愛才能跑）——read_value 新增 readMode:'count'，數符合 DOM 選擇器的元素個數存成變數（0 也合法、不失敗），搭配「比對兩個值」驗 after = 1 - before，不管原本是不是最愛都能跑同一支。只收 DOM 選擇器、不能配「只取一段」；readMode 打錯直接擋，不默默當成讀文字；編輯器切到數個數會一起清掉隱藏的節點名／擷取規則。step-model-roundtrip 補 7 條（109 條）；UAT H5 用真引擎兩種起始狀態各跑 47/47；要更新 Local Agent 才生效"] },
  { version: '5.62.1', date: '2026-10-16', changes: ["fix(機台測試 測試前準備 混批提醒)：CodeX 審 1e24233 [P2]——免除 model 混批提醒時用 distinct 判斷，distinct 已排除缺失／空白，[wlzbhelix9, wlzbhelix10, null] 仍被免除。改成逐台看原始 rows，沒回報 model 就不算全部在清單內。逐台比對本來就會報缺失，影響只在提醒。pretest-model-list 補 null／空白案例（15 條），換回舊寫法會紅"] },
  { version: '5.62.0', date: '2026-10-16', changes: ["feat(機台測試 測試前準備 machine_model 多值)：使用者 1016 選 A（osm-qa-agent 轉）、CodeX 同意——WLZBHELIX 會拆成多種 MachineModel、同批混著（例 wlzbhelix9／wlzbhelix10）。--machine-model 用半形或全形逗號分隔，每台 model 完整等於清單其中一個（不分大小寫）就相符；有填但盒子沒回報照樣不符；只有分隔符解析不出值 → 設定錯誤、不默默跳過；清單內的混批不再提醒 model 不一致。只驗在清單內，不驗逐台配對。pretest-model-list.test 14 條"] },
  { version: '5.61.2', date: '2026-10-15', changes: ["fix(機台測試報告 Lark 回寫欄)：osm-qa-agent ③ 回報——沒有 writeback 時「未回寫」是 L() 產生的雙語 span，渲染時又 esc 一次，頁面顯示字面的 <span data-l=\"zh\">。改成有回寫那支先 esc、渲染不再 esc。一般批次都有 writeback 所以沒遇過（AI agent 轉換器之前沒填）。用沒有／有 writeback（含 < 的欄名）各一台的報告驗證，舊寫法會紅"] },
  { version: '5.61.1', date: '2026-10-15', changes: ["fix(UAT 前台 長按／拖動)：CodeX 審 011f6fe 三個 [P2]——① 編輯器載入時把超範圍的 holdMs 等刪掉，holdMs:20000 讀進來變成預設 1500、繞過執行器的擋 → 載入原樣保留、交給執行器報錯（step-model 補載入→執行測試）；② 錄製器只在按住 ≥ 800ms 才記 drag 的 holdMs，按 700ms 再拖會重播成立即拖 → drag 一律記實際等待，800ms 只用來分長按；③ 長按／拖動後 500ms 內無條件吞下一個 click，手勢沒產生 click 時接著點別的按鈕會漏錄 → 只吞落在放開位置的 click、下一次 pointerdown 就解除（觸控拖動後立刻點另一顆的回歸，換回舊寫法會紅）。編輯器走查（兩種主題存檔重載）通過；兩段欄位說明字級 16px → 11px"] },
  { version: '5.61.0', date: '2026-10-15', changes: ["feat(UAT 前台 H5 長按／拖動)：H5 使用者經 osm-qa-agent 提出（T-076 長按 SPIN 叫出自動轉次數，原本只能用點擊錄）、CodeX 定案——新積木 long_press（selector 或座標，按住 holdMs 預設 1500）與 drag（起點／終點各自 selector 或座標，先按住 holdMs、移動 durationMs、分 moveSteps 段）。手機版看頁面裝置設定走 CDP 觸控（touchEnd／失敗 touchCancel），桌面走滑鼠；selector 端捲進畫面並確認沒被蓋住才按；送出 down 前就標記不可重試，伺服器／agent／綁 TC 三個重試迴圈都遵守。錄製器：最大位移 > 5px 錄 drag、按住 ≥ 800ms 錄 long_press，同一手勢只錄一顆（吞掉跟著來的 click）。SPIN 不列危險動作（使用者選 C）。gesture.browser-test 31 條、錄製器 ⑤b 8 條、step-model 範圍驗證；要更新 Local Agent 才生效"] },
  { version: '5.60.0', date: '2026-10-15', changes: ["change(Meegle 空間綁定改成逐列)：使用者 1015——同一份 Sheet 會一直換內容重開，原本測試空間送過一次整份 Sheet 就永遠不能送正式。CodeX 同意＋補充：開單只擋「同一列＋同一個 Sheet 名稱」在另一個空間開過的（換名稱兩邊都能送）；開單中／待確認照舊不分空間、不比名稱都擋；評論／狀態／修改拿掉 Sheet 綁定，改靠 checkItemSpace 核對單子所屬空間（不然測試開 A、正式開 B 後兩邊都卡死）。整份 Sheet 的紅字拿掉，開單預覽逐列標「已在『測試』空間開過」。meegle-space.test 50 條（含 CodeX 要的三個情境），拿掉逐列檢查會紅 6 條"] },
  { version: '5.59.0', date: '2026-10-14', changes: ["feat(UAT 前台 PC 驗節點 同名歧義)：CodeX P2——原本名稱／標籤取第一個命中，驗錯卡片照樣 PASS。改成存在與可視同一次解析；預設命中多顆就報歧義（改寫路徑），新增「允許多筆」勾選＝至少一顆存在（配必須在畫面內＝至少一顆在畫面內）；名稱優先不退標籤；讀不到場景樹與找不到分開。種子腳本的 item-jp、jpMomentItem 已帶允許多筆；已入庫腳本不自動改"] },
  { version: '5.58.0', date: '2026-10-14', changes: ["feat(UAT 前台 PC 挑機台)：新積木 pc_pick_machine——隨機挑一台機台存成變數（{{m.gmid}}／{{m.name}}／{{m.num}}／{{m.game}}），不進場、不點任何東西；挑空機或排除離線，有同款但都不能挑報「資源不足」。讀卡片規則跟 PC 進機台共用一份。assert_pc_node 也能展開 {{變數}}（claude-osm-2 T-A-002、CodeX 定案）"] },
  { version: '5.57.7', date: '2026-10-14', changes: ["fix(Performance Meter 對帳 數字驗證)：CodeX 審 9c08f26 [P2]——'1e309' 符合數字格式但轉出來是 Infinity，route 的 num() 又把它歸零，Game Record win／hourly 會誤判通過。字串也要轉得出有限值。meter-verdict.test 補 '1e309'、'-1e309'、400 位數字，換回舊寫法會紅"] },
  { version: '5.57.6', date: '2026-10-14', changes: ["fix(Performance Meter 對帳 數字驗證)：CodeX 審 2e9b441 [P2]——isNum 用 Number(v)，' '、false、[] 都會變成 0 照樣算數字（Game Record win 或 Hourly Coin Out 填空白仍判通過）。改成只收有限 number，或 trim 後是十進位數字的字串。meter-verdict.test 51 條，換回舊寫法會紅"] },
  { version: '5.57.5', date: '2026-10-14', changes: ['fix(機台測試 #7 點擊前的空窗)：CodeX 審 db02534 [P1]——mustStop 通過後 uiAct 還要等鎖、查元素、算頁面攔截數，end 在這段期間到的話照樣點下去（SPIN／觸屏各多 1 下）。uiAct 多一個選填的 mustStop：鎖裡所有前置查詢做完、真的點之前再查一次；SPIN／Take（guardedClick）與觸屏格（clickTouchCell）都傳進去。open-round-runner-probe 補「end 在前置查詢期間到」2 條，舊版會多點'] },
  { version: '5.57.4', date: '2026-10-14', changes: ['fix(Performance Meter 對帳 缺數值仍判通過)：CodeX 審 64cbfa8 [P2]——只驗外層結構，hourly bucket 缺 meter 數值、或 Game Record 有筆數卻缺 sumData.win，會被 num() 轉成 0 照樣判通過。必填數值要驗得出數字（字串數字可），缺了回 apiError；保留 data:{}（0 筆）特例。meter-verdict.test 26 條；真 server 對 QAT：不存在的機台 noData、Triple Treasure Pot 07-27（26 個 bucket）照樣 pass。順手更正 DFDC3 註解（整天重查是 7 筆、5,055）並記下 DFDC4 是測試手動改 handpay'] },
  { version: '5.57.3', date: '2026-10-14', changes: ['fix(機台測試 #7 局結束後多按一下)：CodeX 審 ff2b7f6 [P1]——每一下點擊前的停止檢查分兩次讀流水（先看 end、再看扣款），end 剛好在兩次之間到時，扣款檢查看到 end 回「不是扣款」就放行，結束後還多按一下（可能開付費局）。改成同一份流水同時判 end 與扣款，任一成立就擋。open-round-runner-probe 補「第 N 次讀流水時收到 end」22 條（SPIN 12、觸屏 10），舊版在第 9／10 次會多按'] },
  { version: '5.57.2', date: '2026-10-14', changes: ['fix(機台測試 測前 LuckyLink 判不存在)：CodeX 審 e37efbb [P2]——只看頁長、忽略 total：total=2 只回 1 筆會誤判不存在。改成回應有 total 就要收齊才算查完，這頁沒滿卻沒收齊 → 無法確認（回應不完整）。luckylink-lookup.test 27 條，換回舊寫法會紅'] },
  { version: '5.57.1', date: '2026-10-14', changes: ['fix(機台測試 #7 扣款守門)：CodeX 審 224801b 兩個 [P1]——① 盲推累積扣款會被派彩抵銷（餘額只在兩下之間讀，扣 18 派 9 時上限 252 按了 27 把、扣派相等按滿 96）→ 改看 moneyNtc 流水逐筆的實際扣款，讀不到流水就每一下照單把成本算；② 觸屏沒有逐下檢查扣款（第一格就扣款仍點完 3 格）→ 扣款併進每一下點擊前共用的停止檢查（觸屏、featureTaps、SPIN）。blind-burst-probe 29 條、open-round-runner-probe 補觸屏，拿掉修正會紅'] },
  { version: '5.57.0', date: '2026-10-14', changes: ['fix(Performance Meter 對帳 沒資料判通過)：osm-qa-agent 1014 回報、CodeX 定案——EGM Hourly Meter 沒資料時 Coin Out 被當成 0，Game Record 0 筆 → 「0 = 0 通過 — Coin Out 完全吻合」。改成回 status：API 回應無效 → apiError、hourly 0 個或只有 1 個 bucket → noData（daily fallback 只當參考，不判通過）、全部是 0 而且 Game Record 0 筆 → noActivity，都不是通過；畫面是灰色卡片＋原因、沒有意義的數字顯示「—」，歷史紀錄也依 status。Game Record 沒紀錄時後台回 data:{}（實測）算有效的 0 筆。meter-verdict.test 19 條；真 server 對 QAT 查不存在的機台 → noData。docs 補 UAT 設定值'] },
  { version: '5.56.1', date: '2026-10-13', changes: ['change(機台測試 大廳找不到的原因)：使用者 1013（Lark，osm-qa-agent-82 轉達）——「不要顯示中文」：原因那句（會進 Lark）改英文；F 欄只新增 test machine（後台 istest=1），「不是 Test 卻不在大廳」使用者說通常不會發生 → 不加 not offered，F 照舊 offline、原因只寫在訊息。lobby-missing.test 11 條（含每一種原因都沒有中文，塞回中文會紅）'] },
  { version: '5.56.0', date: '2026-10-13', changes: ['feat(機台測試 測前 LuckyLink 三態)：osm-qa-agent 回報、CodeX 定案——QAT LuckyLink 全表查詢一直逾時，原本讀取失敗跟清單沒有都報「Egm list 沒有這台」＋「預期有接」（假警報）。改成每台三態（找到／確定不存在／無法確認）：全表失敗逐台查（機台號是跨渠道子字串比對，只認完整 gmid）、翻頁查完才判不存在、每個請求看 code 20000 與 timeout；無法確認時不比對任何 LuckyLink 預期值、訊息與報告寫「無法確認（原因）」。luckylink-lookup.test 24 條（含真回應）、pretest-luckylink.test 11 條；實跑 QAT：全表逾時 → 逐台查 0231 有接、0998 確定不存在'] },
  { version: '5.55.0', date: '2026-10-13', changes: ['feat(機台測試 大廳找不到分原因)：osm-qa-agent spec #8、CodeX 有條件同意——0239 被後台設成 Test，結果只寫「大廳找不到」、F 欄 offline。改用測前已查的後台 EGM List（total＝items 才算完整；每筆有 istest／isShowClient／isUsed／machineStatus）分原因：istest=1 → 後台設成 Test（F test machine）；不是 Test、盒子在線 → 大廳未提供、疑似未開放並列出那幾個欄位（F not offered）；盒子離線 → offline；後台查不到 → 原因無法確認（F 照舊）。不用大廳 WS（binary、沒有總數，證明不了完整）。lobby-missing.test 10 條，用真的後台項目。英文報告補翻譯'] },
  { version: '5.54.0', date: '2026-10-13', changes: ['feat(機台測試 Spin 扣款起點)：osm-qa-agent spec #6、CodeX 有條件同意——剛進機台還沒有 moneyNtc 時，原本只能寫「餘額變化未驗」。改成記下 enterGMNtc 的 coin（0231 實測＝盒子入帳 2,000,000、跟 moneyNtc 同單位；leaveGMNtc 的 coin 是帳號錢包，不混用）當起點，逐局算扣款（上一筆 − 這局 begin）寫進訊息與 extraData：扣款 0 可能是免費局、負的是流水不連續，都記未驗。只記錄、不改 Spin 判定（畫面 BET 值還沒讀，扣款與注額是否相符這次不判）。verdicts-probe 用 0231 實際流水 18／18／28／38／58／88 全對上，machine-coin-tracker-probe 驗真的注入腳本。要更新 Local Agent 才生效'] },
  { version: '5.53.0', date: '2026-10-13', changes: ['feat(機台測試 局沒結束的處理)：osm-qa-agent spec #7、CodeX 定案——① 未監控機台開局沒結束時 Take 優先：只在機種確定 Take＝收分（profile clickTake 或 bonusAction=takewin）才按，點前重查 end；SPIN 照舊要 OCR 判成 spin。② 扣款守門：局還開著、餘額比這局 begin 少＝按到付費局 → 立刻交人工、不救援，同一台之後都不再自動操作。③ 盲推上限改成這台實測注額 × 14（原本全域 10,000／100,000，LIONLINK 最小注 18 時等於沒上限），注額不明就不盲推；已花改算累積扣款，派彩不抵銷。open-round-runner-probe／open-round-probe／blind-burst-probe 共補 16 條，4 種突變各自會紅。要更新 Local Agent 才生效'] },
  { version: '5.52.1', date: '2026-10-13', changes: ['fix(機台測試 AFT 熔斷)：CodeX 審 5354c74——[P1] 多 worker 時只在跑完機台後看 haltReason：A 失敗後進 800ms 等待、B 觸發停批，A 醒來照樣派出 C → 取下一台之前也檢查。[P2] 查 AFT 的 fetch／讀回應沒有 timeout，API 不回應會卡住、按停止也解不開 → 整段 20 秒總時限＋每次 fetch 6 秒上限（含讀 body），停止時 0.5 秒內中止；逾時或停止回 unknown（不算進熔斷）。aft-breaker-probe 21 條（補兩個 worker、API 不回應 20 秒、卡住時按停止 1 秒內脫離），舊版會派出 C、且卡死在 API 不回應那條'] },
  { version: '5.52.0', date: '2026-10-13', changes: ['feat(機台測試 AFT 轉入連續失敗熔斷)：osm-qa-agent spec #5、CodeX 定案——10-13 有 12 台進場 AFT 轉入失敗（state=87）後全卡成 Occupied。runner 在進場失敗後查這次進場窗口內、這個帳號的 aft_in_end（最多等 20 秒），進場訊息附 AFT error state=N；連續 2 台失敗而且 state 相同 → 停批，在派下一台之前（batch 只收結果、事後查來不及）。舊紀錄、state 不明不算，查不到／成功會歸零；batch 看到 runner 已查就不重查。aft-breaker-probe 18 條（含真的 runWorker），拿掉停批會紅。另：docs 更正 #11——0234 的 -72 dB 不是錄錯裝置（那台只有 CABLE Output 一個錄音裝置），原因未明。要更新 Local Agent 才生效'] },
  { version: '5.51.1', date: '2026-10-13', changes: ['fix(機台測試 盒子三層 逾時污染漏掉)：CodeX 審 c287073 [P2]——hw 一到就 pending.shift()，把某一筆 usb 的期限丟掉：A＝0、B＝9、hw＝11（可能是 A 晚回、B 其實沒回）時 B 的期限被丟掉，21 秒的 C 收到 hw 被判 ok（應該未驗，可能是 B 晚回）。改成 hw 只算進組、不拿掉任何一筆的期限；組全部回完才提早結束，沒回完的組等最晚的期限過了才結束並記下這個期限（之後 10 秒內開的新組有 hw 就未驗）。box-chain.test 補 CodeX 的重現情境與「每筆都有回仍全部 ok」對照（34 條），換回舊寫法會紅；真盒子 log 6 份結果不變'] },
  { version: '5.51.0', date: '2026-10-13', changes: ['feat(機台測試 盒子 log 三層判定)：osm-qa-agent spec #2、CodeX 定案——觸屏／iDeck 原本只看盒子「收到」，0237 停在 SELECT DENOM（盒子送了 usb、機台 hw_response 0）照樣 PASS 3/3、0245 盒子連 usb 都沒送也 PASS。改成每一格都要三層齊（success_json → usb_coordinate → hw_response）：有 usb 沒 hw → FAIL no response（機台不回應），沒有 usb → FAIL flow fail（盒子沒送到機台），log 沒涵蓋完或配對有歧義 → 未驗；「API 確認 X/Y」改算三層齊的格數，重複的 success 不能補別格的缺。hw 沒有序號而且會晚到下一筆之後，用重疊群組配對（不 FIFO 硬配），逾時晚回不補給下一筆。iDeck 不靠開局鍵（isspin 不可靠），盒子確定送了、一筆回應都沒有才升 WARN（server 已回應；盒子已送出 N 筆，觀察窗口內未見機台回應），既有 FAIL／SKIP 優先；原本「盒子 log 0 筆 → WARN」改成只記未確認。box-chain.test 31 條（真盒子 log 6 份＋合成情境），5 種突變各自會紅；touch-chain-probe 用真的 stepTouchscreen／stepIdeck 驗接線 6 條。英文報告補翻譯。要更新 Local Agent 才生效'] },
  { version: '5.50.4', date: '2026-10-13', changes: ['fix(機台測試 錄音裝置診斷 錯誤被吞掉)：CodeX 審 ffb98dc [P2]——`|| d == null` 在 Check(hr) 之前，呼叫失敗時 endpoint 一律是 NULL，E_OUTOFMEMORY 之類的錯誤都被寫成 no default endpoint。改成只有 E_NOTFOUND 回「沒有預設裝置」，其他先 Check(hr)、成功後才檢查 device。加 -SimulateHr 測試掛鉤，新增 scripts/audio-defaults-probe.mjs 3 條（正常、E_NOTFOUND、E_OUTOFMEMORY 保留方法名與 HRESULT），換回舊寫法會紅'] },
  { version: '5.50.3', date: '2026-10-13', changes: ['fix(機台測試 錄音裝置診斷 COM 互通)：CodeX 審 41af859 兩個 [P2]——① PROPVARIANT 宣告成 16 bytes，x64 實際是 24，GetValue 有越界寫入風險 → 補完整結構（實測 Marshal.SizeOf＝24），讀完用 PropVariantClear 釋放；② COM 方法回傳 int 卻沒 [PreserveSig]，那個 int 不是原生 HRESULT → 每個方法補 [PreserveSig]，每一步都檢查 HRESULT（沒有預設裝置 E_NOTFOUND 回空、其他錯誤丟出原因）。在這台實跑仍讀到 CABLE Input／CABLE Output'] },
  { version: '5.50.2', date: '2026-10-13', changes: ['feat(機台測試 錄音裝置診斷)：osm-qa-agent spec #11、CodeX 同意（只診斷、不影響判定）——錄音（record-spin.ps1）錄的是 Windows 預設錄音裝置，播放切到 CABLE Input 只解決一半，預設錄音若是麥克風就會整段 -70 dB、看起來像機台沒聲音（0234 工具 -71.9 dB、AI 錄得到）。新增 audio-defaults.ps1（Core Audio，只讀），跟錄音同時讀預設播放／錄音裝置，寫進音頻訊息與 extraData.audioRouting，不是 CABLE 時加 ⚠️；讀不到寫原因、不猜名字。已加進 agent 白名單；verdicts-probe 補 5 條。要更新 Local Agent 才生效'] },
  { version: '5.50.1', date: '2026-10-13', changes: ['fix(機台測試 iDeck 找不到元素被降成 SKIP)：CodeX 審 749a324 [P2]——補進的 noElement 遇到另一顆開局歸屬不明（ambiguous）時，ideckVerdict 整個降成 SKIP，確定找不到的 xpath 被蓋掉。改成 noElement 跟 no response 一樣是確定的問題，歸屬不明時照樣判 FAIL（flow fail）。verdicts-probe 補兩條（找不到＋歸屬不明 → FAIL；只有歸屬不明 → SKIP），拿掉修正會紅'] },
  { version: '5.50.0', date: '2026-10-13', changes: ['feat(機台測試 1013 LIONLINK 檢討，第一批)：osm-qa-agent 規格 spec-mt-ai-lessons-1013、CodeX 逐項定案——#1-2 profile 有設、卻解析不到的 iDeck xpath 記成 noElement 進結果（原本跳過那顆、只看有按到的，LIONLINK 漏按 3 CREDITS 照樣 PASS 9/9），分母算進去、判 FAIL；#10 存 profile 時檢查 iDeck XPath：開頭必須是 / 或 (、括號引號成對，規則前後端共用 shared/ideck-xpath.ts，編輯頁再用 document.evaluate 驗語法，存檔會看伺服器回應（原本 400 也照樣關掉視窗）。ideck-missing-xpath-probe 6 條（拿掉補登會紅、紅成 2/2 PASS）、ideck-xpath.test 13 條；真 worker 對 data.db 副本驗過。runner 的改動要更新 Local Agent 才生效'] },
  { version: '5.49.3', date: '2026-10-13', changes: ['fix(H5／PC 腳本存檔 steps 被清光)：osm-qa-agent 1013 改 27 支腳本綁定時發現——PUT /api/frontend-auto/scripts/:id 沒帶 steps 會把整份腳本的步驟靜默清成 []（同一支 handler 對綁定欄位卻是沒帶就保留）。CodeX 定案：沒帶＝保留（SQL 直接不動 steps 欄）、[]＝清空、陣列＝替換、JSON 陣列字串照舊；null／物件／數字／布林／壞字串 → 400、整筆不更新；POST 沒帶＝新腳本空陣列，非法值一樣 400。規則抽到 server/frontend-script-steps.ts。前端存檔每次都帶 steps，這次沒有資料受影響（27 支逐支全文比對過備份）。frontend-script-steps.test 13 條，換回舊寫法會紅 6 條；也用真的 worker 對 data.db 副本打過'] },
  { version: '5.49.2', date: '2026-10-13', changes: ['fix(UAT 後台片段 日誌一字一行)：osm-qa-agent 回報 run 1e32e0e6——日誌每行只有一個字（「🔧 k」「🔧 e」…），500 行上限只剩最後幾百字。runSteps 回的 notes 是用「 | 」接好的字串，backend-ops 卻 for…of 當陣列逐字拆。改成 engineNotes() 拆回一則一行。backend-ops.test ⑩（點不到按鈕造出真的 note），換回舊寫法會紅、紅的內容跟回報一樣。agent 端程式，要更新 Local Agent 才生效'] },
  { version: '5.49.1', date: '2026-10-13', changes: ['fix(記憶共享 relay)：CodeX 審 349d5e3——[P2] nginx 範例只關了回應緩衝，請求預設仍會緩衝、64KB body 可能寫進暫存檔（違反不存副本）：補 proxy_request_buffering off 與 client_body_buffer_size 128k，部署後要驗一般與 chunked 請求不落地。/kb-mcp/connect?x 沒 upgrade 原本回 426，改成 query 優先一律 400；補測，拿掉會紅'] },
  { version: '5.49.0', date: '2026-10-13', changes: ['feat(記憶共享 relay)：osm-qa-agent 請求、規格 CodeX 審過（memory-sharing-spug-relay.md §A）——toppath-server 新增 POST /kb-mcp/mcp 與 GET /kb-mcp/connect（WS），只把同事 AI 的請求轉給 osm-qa-agent 本機 connector，記憶不上 Spug、relay 不判斷 token。只轉 Authorization、帶 query 400、token 放 path 404、no-store、body 64KB、frame 512KB／8MB（接收層擋）、同時一條 connector、斷線在途立刻結束、25 秒 ping／60 秒逾時、在途 16、20 秒 504、每 IP 60/min；不記 body／Authorization／URL（掛在 app 最前面，不經 cors／存取 log）。index.ts 的 wss 改 noServer、upgrade 自己分流（/ws/agent 等照舊）。需要 Spug 環境變數 KB_RELAY_SECRET（沒設＝關閉）。scripts/kb-relay/relay.test.mjs 52 條，含真 connector 端對端；6 種突變各自會紅'] },
  { version: '5.48.0', date: '2026-10-12', changes: ['feat(Meegle 批量修改 人員下拉列空間人員)：使用者 Lark——② 固定值的人員下拉只有對照表那幾個人，改成跟開單一樣列這個空間掛過角色的人（＋對照表裡名單外的人，同一個 email 只出現一次）。選到還沒對照的 email 自動建立對照，對照中「下一步」鎖住；對不上的列出原因、那幾列照舊擋下。人員對照的選單也改用同一份名單。順手修「建立對照」沒帶 space 一律 400'] },
  { version: '5.47.3', date: '2026-10-09', changes: ['fix(Meegle 送出確認彈窗 鍵盤走不出去)：CodeX 指出——彈窗只有遮罩與 aria-modal，鍵盤 Tab 還是走得到背景的按鈕（例如確認框開著時改人員）。開著時把整個 App（#root）設成 inert，彈窗掛在 body 不受影響；關掉恢復。開單、評論、狀態、修改四個分頁共用這一個彈窗。meegle-comment-prod-confirm 補「Tab 15 次焦點都在彈窗裡」「關掉後背景恢復」，拿掉 inert 會紅'] },
  { version: '5.47.2', date: '2026-10-09', changes: ['fix(Meegle 開單 ② 手動驗證也鎖送出)：CodeX 複審 d712df8 [P2]——② 單筆驗證、全部確認沒算進「人員比對中」，按了驗證馬上切到 ③ 就能送出，verify 之後才寫進對照表、後端照樣帶入確認框說不帶的人。單筆驗證（含最後 loadPeople）、全部確認整段都算進鎖。meegle-people-auto 補「② 驗證晚 4 秒回 → 切 ③ 送出鍵鎖住、回來才解鎖」，拿掉會紅'] },
  { version: '5.47.1', date: '2026-10-09', changes: ['fix(Meegle 開單 人員比對中不能送)：CodeX 審 9961c04 [P2]——自動 verify 還沒回時就能送出：確認框寫「Tim 不帶」，送出時 verify 剛好成功，後端照對照表就帶了 Tim，確認的內容跟實際不一樣。改成人員比對／verify 進行中鎖住送出鍵（寫「人員比對中」）；確認框關掉後用最新結果比對，人員結果變了就用新結果再確認一次。meegle-people-auto 補「verify 晚 4 秒回」：比對中鎖住、回來才解鎖、確認框用的是比對完的結果；拿掉鎖會紅。必填角色：CodeX 接受「既有 unknownRequired 會擋整批」，撤回逐列檢查要求'] },
  { version: '5.47.0', date: '2026-10-09', changes: ['feat(Meegle 開單 人員不用逐一綁定)：使用者 Lark 提議、CodeX 定案——改回 Jira 的方式：對得上就帶、對不上不擋。讀完 Sheet 直接進 ③（② 人員對照改成可選、可從步驟列點回去）；猜人結果回來就自動確認「完整名字＋名單唯一＋租戶名錄也唯一（checkDirectoryLabel）」的人（Eric 這種名單唯一但租戶同名的不帶；partial 不帶），寫入仍走 verify（伺服器重新核對）、每筆送前再檢查使用者有沒有改過那列、記下驗證版本。③ 人員下拉＝空間掛過角色的人（Meegle 沒有完整成員名錄：team list 兩個空間都是空的），畫面寫明不是完整名錄；選到或打 email 會走 verify 記下。③ 標「X 對不上，不帶」；送出前列出實際送出且仍有人對不上的列（正式空間併進正式確認、測試空間只在有提醒時跳），對照表讀不到時寫「無法核對」。切空間（分頁重新掛載）時作廢舊流程，晚回的猜人結果不再 verify。必填角色：兩個空間建立都不要求任何角色（實測 meta-create-fields／meta-roles），將來變必填會被既有的「不支援的必填欄位」擋下。useProdConfirm 測試空間也能只顯示提醒，評論分頁改用它（移除自己的那份彈窗）。新增 meegle-people-auto（真名單：只自動帶 Tim、Albert；Eric、Tim Chen、Nobody 不帶；切空間舊結果晚回不 verify），拿掉 bulkOk 條件或卸載作廢都會紅；修好 3 支因版面改過而壞掉的舊腳本'] },
  { version: '5.46.3', date: '2026-10-09', changes: ['fix(Meegle 批量評論 不能送的原因看不到)：CodeX 補審 v5.45.4～5.46.2 [P2]——「這一列目前不能送」原本要 remote.status === ok 才顯示，v5.46.0 起不讀遠端（一直是 idle），清空評論只看到「待處理」、看不到「評論是空的」，旁邊還說格式不完整仍可送出。拿掉遠端條件；這一列不能送時不再顯示「仍可送出」。ai-gate 補清空評論的檢查，換回舊條件會紅'] },
  { version: '5.46.2', date: '2026-10-08', changes: ['fix(Meegle 批量評論 只跳一個彈窗)：使用者 Lark 指出——送正式空間時格式提醒跟正式確認會連跳兩個彈窗。改成正式空間把格式提醒併進正式確認（useProdConfirm 多一個選填的 warn 區塊），測試空間才單獨跳格式提醒。meegle-comment-prod-confirm（正式空間、送出端點擋掉）：只有一個彈窗、裡面列出缺的細項、取消不送'] },
  { version: '5.46.1', date: '2026-10-08', changes: ['fix(Meegle 批量評論 格式提醒)：使用者 Lark 要求——格式不完整不再標「待補資料」（AI 用的模板不一定有那些細項，一直跳很干擾），列表一樣顯示「可送出」；改成按「前往送出」時跳彈窗列出哪幾列不完整、缺什麼，按「照樣送出」才送、「取消」回 ③。規則本身不變（跟 Jira 共用 comment-text.ts）。順手修：Meegle 的彈窗（含正式空間確認）掛在 body，吃不到 .mb-page 的變數，按鈕變成沒樣式的純文字——變數改成 .mb-page 與 .msp-modal-back 共用一份'] },
  { version: '5.46.0', date: '2026-10-08', changes: ['feat(Meegle 批量評論 只發 Comment)：使用者 Lark 要求——不再寫 Meegle 測試頁的測試說明，只發 Comment。③ 拿掉測試說明欄、「覆寫測試頁」開關、整格覆寫紅字，也拿掉讀 Meegle 現況／遠端被改過要確認覆寫那套（使用者確認可拿掉）；圖片與影片的預覽、移除、新增都搬到 Comment 底下（原本圖片顯示在測試說明下，實際兩邊都有發，看起來不直覺）。送出一律 overwriteDesc:false（後端照舊只把圖片傳成評論附件、影片各一則評論）。「AI 整理測試說明」改名「AI 整理評論內容」，AI 分析改看 Comment；格式檢查改看 Comment。使用說明、管理頁授權說明同步。使用者說先做、CodeX 20:26 恢復後補審'] },
  { version: '5.45.4', date: '2026-10-08', changes: ['fix(Meegle 評論 AI 全部結束才能送)：使用者 Lark 回報、CodeX 定案——勾了 AI 時，③ 在 AI 還在跑就能按「前往送出」（例如 10／56），只送已完成的列、沒有提示就進④，剩下的列等於被丟下。改成本批有任何列 AI 排隊／處理中就停用「前往送出」，旁邊顯示「AI 尚有 N 列待完成（含排隊）」；全部結束（成功或失敗都算）才解鎖，失敗列照原本規則。submit() 也檢查，正式空間確認框關掉後用最新狀態再檢查一次、再取要送的列。AI 請求加 660 秒期限（伺服器端 600 秒），逾時記成失敗，按鈕不會永久鎖住。不做部分送出。meegle-comment-ai-gate（真 Sheet、AI 與送出端點攔截）：拿掉按鈕鎖會紅在「一列完成、一列還在跑仍不能送」'] },
  { version: '5.45.3', date: '2026-10-08', changes: ['fix(Meegle 人員下拉 去重複)：使用者 Lark 回報——不同 Sheet 對同一個人寫法不同（lusa、lusa@toppath.tw），人員對照表裡是兩筆，開單「批量設定」與修改「固定值」的下拉就出現重複的人。改成同一個 userKey（沒有就看 email）只列一次：優先跟名字一樣的寫法、其次不是 email 的，其他寫法列在說明（也寫作 …）。只改下拉的顯示，對照表與送出邏輯不動（選哪個寫法都是同一個人）。開單與修改共用 meeglePeopleOptions'] },
  { version: '5.45.2', date: '2026-10-08', changes: ['fix(UAT PC 進機台 總表判定)：CodeX 複審 809fb13 [P2]——probe 的 complete 只看走訪有沒有走完：回應 {code:500}、null、欄位讀取丟例外都變成 gmids:[]、complete:true，engine 誤報「總表共 0 台，環境沒有」。改成回應是物件、沒有失敗的 code（只接受沒有、200、0）、走訪中沒有例外、走完、至少一台才標完整，否則寫 incompleteWhy；engine 只認 complete===true，其餘一律「無法確認」。測試改串真的 attachPinusProbe（原本直接餵整理好的 gmids），換回舊 probe 三條會紅'] },
  { version: '5.45.1', date: '2026-10-08', changes: ['fix(UAT PC 進機台／找不到就跳過)：CodeX 審 6a534be——[P1] 只有送出請求、場景是空字串或 loading 也會 PASS：改成要同時有「場景＝game」與 enterGMNtc，最多等 15 秒。[P2] 跳過時讀取異常也會 SKIP（pcFindNode 吞例外）：新增三態 pcNodePresence，讀不到就失敗。[P2] 穩定不等於完整：同款 0 台時要拿 pinus 攔截器記下的 getAllGMListReq 完整 gmid 清單（probe 新增 gmids），總表每台都已套到卡片才判「環境沒有」，否則說「還沒載完」或「無法確認」。另依 claude-osm-2 UAT 實測：拿掉「機台內任何元件的 gmid」——NoticeView、廣播帶的是別人機台的 gmid；只認 ON: n enterGMNtc。pc-enter-machine-data 17 條、pc-click-popup 15 條，各修正拿掉都會紅'] },
  { version: '5.45.0', date: '2026-10-08', changes: ['feat(UAT PC 進機台 改讀卡片資料)：CodeX 方案 a～d、claude-osm-2 UAT 實測——pc_enter_machine 改讀每張卡片 MachinePlusItem._data（gmid／state／lockType），不再靠文字標籤（UAT 標籤是 1008 這種、舊格式對不上 → 永遠同款 0 台）。清單載完＝每張顯示中的卡片都有 _data 且連續兩次 gmid 集合相同；讀取失敗直接失敗（不當 0 台）；同款 0 台 → 明確「環境裡沒有」；空機＝state 0、lockType 0、沒離線、沒佔用徽章，沒有就每 1.5 秒重讀、最多等 15 秒（釋放約慢 8 秒）；點前重讀同一張卡（gmid、還空著、在畫面內、名稱已畫出來）；進場後核對實際 gmid（機台內 _data，讀不到看 enterGM），進錯台或核對不到都算失敗。留空或 * ＝整個大廳隨機挑一台空機（PC 使用者：不固定機台），候選與挑中的 gmid 寫進日誌。pcWaitLobby 加 requireLabels:false；反查器多 seenNode／intoNode（判可見與捲動仍只有一份）。pc-enter-machine-data 12 條；拿掉 lockType、15 秒等待、進錯台檢查各自會紅'] },
  { version: '5.44.0', date: '2026-10-08', changes: ['feat(UAT 積木 變數)：PC 使用者「不固定入口或機台」、CodeX 方案 e——fill／type／pc_click_node 的值可以寫 {{變數}}（讀值存的），例如讀到線上機台號再填進搜尋框。跟後台片段共用同一支 expandVars；變數不存在、空值、不是單一值 → 直接報錯（不會變空字串誤觸別的規則）；展開在積木一開頭做，危險動作判斷拿展開後的值；展開結果寫進日誌。step-vars 7 條，拿掉展開會紅'] },
  { version: '5.43.0', date: '2026-10-08', changes: ['feat(UAT PC 點節點 找不到就跳過)：PC 使用者（大廳廣告有時有、有時沒有），CodeX 方案 g——pc_click_node 可勾「找不到就跳過」：等 3 秒、場景讀得到、節點確定不存在 → 記 SKIP（agent／伺服器的跳過計數、TC 備註 ⏭）；場景讀不到 → 失敗（讀不到不等於沒有）；找到了卻點不到照樣失敗', 'fix(UAT 危險動作守門 帳號池中轉)：claude-osm-2 回報，CodeX 方案 h——起始網址是工作台給的 /api/url-pool/go/<帳號>?to=<base64> 時一律被當成正式環境（hostname 是工具自己）。改判解碼後的 to：只認可信工具來源（eric.osmslot.org、本機、私有網段）＋精確 go 路徑、只拆一層；解碼失敗、非 http(s)、又是一層中轉 → 擋；操作當下網址照樣檢查、逐積木放行照舊要勾。dangerous-guard 41 條；拿掉拆解會紅 3 條、拿掉只拆一層會紅 1 條'] },
  { version: '5.42.2', date: '2026-10-08', changes: ['fix(機台測試 iDeck)：CodeX 補審 3487482——[P1] 略過的鍵不進 outcomes，runIdeckSequence 卻拿 outcomes 的位置去取 buttons：略過 Bet88 後「還原 x1」按到 Bet88 還判 PASS；learn 的按回同樣錯位。改成記下每個 outcome 對應的按鈕索引。[P2] 收尾關卡過了之後又按還原（短等待），還原那一下晚開局不會再檢查（finalGateDone 沒重置）→ 誤判通過、漏撤銷學習值；改成每次真的點擊都重置。兩種模式都受影響。verdicts-probe 72、ideck-timing-probe 41，各自拿掉修正會紅'] },
  { version: '5.42.1', date: '2026-10-08', changes: ['fix(UAT PC 點節點 彈窗裡的按鈕)：claude-osm-2 回報 v5.41.0 回歸——pc_click_node「advertView>ad_bg>box_close」報「場景樹裡找不到」，同一輪 assert_pc_node 卻找得到。原因：點之前的關彈窗把 advertView 整塊關掉、box_close 跟著消失；v5.40.0 沒事只是因為那時關彈窗被 __name 炸掉、什麼都沒關（v5.40.1 修好 shim 後才現形）。改成關彈窗時跳過目標所在的祖先（用反查器的 resolveAny 解析，跟 assert_pc_node 同一份），其他彈窗照關。新增 scripts/ui-checks/pc-click-popup.test.ts，拿掉會紅、錯誤訊息跟回報一字不差'] },
  { version: '5.42.0', date: '2026-10-08', changes: ['feat(機台測試 下注規則隔開)：使用者擔心 v5.40 改壞 /machine-test，選「照建議隔開」（osm-qa-agent-03 轉達）——v5.40 的下注規則（Spin 前 ensureMinBet、iDeck 族群由小到大、開局／不確定族群大鍵不按、還原先按回最小 Credits、倍數是開局鍵不還原 x1）只在 session.betRules="learn"（batch --learn 自動帶）時生效；預設關＝/machine-test 回到 v5.40 之前：DOM 順序全按、照舊還原 BetMultiple1、Spin 直接按。保留：v5.41 serverCfg debug、v5.39 靜音重錄、v5.35 人工複核、1007 收尾等晚到 begin 的關卡（不按任何東西，兩種模式都做）。正式站學習改由 osm-qa-agent 獨立腳本做，「切回 x1 按完 PLAY」不併入。驗證：關著時的按鍵順序跟 ec00a76（v5.39.0）的 runner 在同樣假頁面上一字不差；強制開著時「關著」三條會紅'] },
  { version: '5.41.0', date: '2026-10-08', changes: ['feat(機台測試 正式站)：osm-qa-agent-03 真機回報——正式站（osmplay）的 serverCfg.js 是 debug:false，前端不印 console SEND／ON，iDeck／最小注確認／觸屏全部判成「前端沒送」（觸屏 0/11、iDeck 0/2）。照使用者提供的做法（等同 Chrome 區域覆寫），runner 在 context 攔 serverCfg.js，只把關閉的 debug 改成 true（apiDebug／_debug 不動），進大廳後 log「serverCfg debug 已開啟」；沒攔到、沒有 debug 鍵或攔截出錯 → 警告。learn 走同一個 runner。大廳開關對照：網域相同、沒有 debug 面板；機台內還沒比對過。使用者說先做後審，CodeX 待補審。新增 scripts/ui-checks/server-cfg-debug.test.ts（真瀏覽器；拿掉改寫、拿掉字界都會紅）'] },
  { version: '5.40.1', date: '2026-10-08', changes: ['fix(UAT PC 積木 __name)：claude-osm-2 PC T-A-002 回報——腳本沒先跑 pc_enter_machine／assert_pc_scene 時，pc_scroll 炸「__name is not defined」、assert_pc_node 被 pcFindNode 的 catch 吞成「場景樹裡找不到」（看起來像機台名稱沒渲染）。改成每顆 PC 積木取得 pc 時都補 shim（initScript 每頁只掛一次）；新增 scripts/ui-checks/pc-eval-shim.test.ts，拿掉補 shim 會紅 3 條、錯誤訊息與回報一字不差', 'feat(診斷)：assert_pc_node「在遮罩外」訊息附上遮罩的可視範圍座標，方便查 1366×768 下的誤判'] },
  { version: '5.40.0', date: '2026-10-08', changes: ['feat(機台測試 下注安全)：使用者硬規則「SPIN 一律最小注、別下大注」——Spin 前把面額／Credits／倍數各按到最小並確認（伺服器回應、沒開局），確認不了就不 SPIN（判未驗）；iDeck 依族群由小到大按，最小那顆會開局（或不確定）就當成開局族群、比它大的不按；還原改成按回最小 Credits，倍數是開局鍵時不再還原 x1；收尾先等晚到的局再還原（不然會多下一注）。不寫死機種，每台跑的當下驗出來（使用者同意先做後審）'] },
  { version: '5.39.0', date: '2026-10-08', changes: ['feat(機台測試 音頻)：判成 no sound（VB-Cable 真靜音）時再 Spin 重錄——首次＋最多重錄 2 次；每次按之前要明確通過守衛（沒有提示框、上一把有開局、局沒開著、餘額夠一把）；任一次有效錄音有聲音就用那次判，三次都靜音才 no sound；重錄的 Spin 失敗／沒開局／錄音無效就停並寫原因；原本的 Spin 步驟結果不動；批次改看結構化的 audioFinal（使用者定案、osm-qa-agent 規格、CodeX 定案）'] },
  { version: '5.38.1', date: '2026-10-08', changes: ['fix(UAT PC 節點路徑)：CodeX 審 96797d3——跳脫改看連續 [ 的奇偶（名字叫 tail[ 又重名時 tail[[[1] 原本解不開）；錄製器把名字含 [ 的唯一節點錄成 x[[0]（沒有 >），點擊與驗節點原本只在有 > 時走路徑解析而找不到，改成含 [ 先照路徑解、解不到再照名稱'] },
  { version: '5.38.0', date: '2026-10-08', changes: ['feat(UAT PC 節點路徑)：路徑每一段可寫 name[N] 指定同名兄弟的第 N 個（只算可見的、照 children 順序、從 0 算）；不寫照舊要唯一、第一段不准、越界／負數／小數 FAIL、名字含 [ 寫 [[；錄製器遇到同名兄弟自動錄成 [N] 並反解確認（claude-osm-2 T-A-002 More Games 8 個 item1、CodeX 定案）。pc_scroll 失敗改寫出例外原因'] },
  { version: '5.37.1', date: '2026-10-08', changes: ['fix(UAT PC 驗節點 必須在畫面內)：CodeX 審 e0bb3f3——ScrollView 取不到可視區時改判量不到（原本略過會假 PASS）；穩定判定改用原始座標（取整會把 599.6→599.8 當成停住）；跟找節點共用 15 秒期限（原本最慢 29 秒）'] },
  { version: '5.37.0', date: '2026-10-08', changes: ['feat(UAT PC 驗節點)：assert_pc_node 新增「必須在畫面內」——中心點要在視窗內、也在所有祖先遮罩（Mask、ScrollView 可視區）內，位置要穩定（連續兩次取樣相同）才算；遮罩量不到就判失敗；名稱與路徑兩種寫法都適用；最多等 15 秒、不自動捲動；沒勾照舊（claude-osm-2 PC T-A-002 提出、CodeX 定案）'] },
  { version: '5.36.4', date: '2026-10-08', changes: ['fix(建置)：v5.36.0 新增的 server/machine-test/ideck-button-key.js 沒被複製進 dist-server（tsc 不輸出手寫 .js，原本只整包複製 uat-runner/）→ worker 一啟動就 ERR_MODULE_NOT_FOUND（本機 04:00 排程重啟後重啟迴圈，部署 Spug 也會一樣）。build-server 改成複製 server/ 底下所有手寫 .js，並新增守門：dist-server 每個相對 import 都要找得到檔案，找不到建置直接失敗（已驗：拿掉複製會紅）'] },
  { version: '5.36.3', date: '2026-10-08', changes: ['fix(UAT 後台 read_table)：CodeX 複審——純中文欄名的空別名原本也拿來判重與比對，「姓名｜金額」會被改名成「金額 #2」、keyColumn=金額 選到姓名；空別名不再參與'] },
  { version: '5.36.2', date: '2026-10-08', changes: ['fix(UAT 後台 read_table)：兩層表頭（colspan）與跨列儲存格（rowspan）讀錯欄（vipUpgradeSetting：Platinum 的 Relegation 讀成 1,000，其實是 Upgrade Amount）——改成只讀選到的那張表、依 colspan／rowspan 建網格；欄名接各層表頭（Upgrade Cycle／Upgrade Amount／Relegation Cycle／Relegation Amount），單層表頭不變；rowspan 補值、缺格補空、重名加 #2 且避開別名衝突；keyColumn 精確優先、對到多欄就報錯（claude-osm-2 回報、CodeX 同意做法）'] },
  { version: '5.36.1', date: '2026-10-08', changes: ['fix(機台測試 iDeck 時間學習)：CodeX 審 139aa8d——[P1] 收尾抓到最後一顆晚開局、45 秒沒結束時，那一顆改記開轉逾時（原本仍是 ack，沒有倍數鍵時會判 PASS）；[P2] 中止／逾時收尾的截圖改成照原樣截，不再去點 JP 廣播卡的 X'] },
  { version: '5.36.0', date: '2026-10-07', changes: ['feat(機台測試 iDeck)：**iDeck 時間學習 第一期**——已確認的不開局按鈕（ARUZE PLAY xx Credits、BZZF 18／38／68 Credits、JJBXGRAND 全部）不再固定等 6 秒看開局，改等學習值（候選 1.5 秒）；只有 confirmed、name 精確匹配、ack 正確、按之前證明機台空閒才套用。護欄：短等待之後下一顆仍等滿 6 秒靜默窗；每顆按之前確認上一局已結束（只認 __moneyLog）；晚到的開局記回那一顆並撤銷學習值、本台改回保守；分不出是哪一顆開的局只中止本台 iDeck、記 not verified，之後照常做觸屏／CCTV／退出；noAck 不重按。學習值存在獨立表 machine_test_ideck_timing，batch 依結果撤銷，寫入失敗就本批禁用短等待。規格 claude-osm-3、做法 CodeX 定案。1008 收尾修正：已確認清單是按鈕字（PLAY11Credits／BETx1），runner 原本拿 action name（Bet11／BetMultiple1）查，短等待永遠不會生效——按鈕識別鍵抽成 server/machine-test/ideck-button-key.js，runner 與 batch 共用一份'] },
  { version: '5.35.1', date: '2026-10-07', changes: ['fix(機台測試報告 人工複核)：CodeX 補審 acce0d6 [P1]——覆核過的步驟換 session 重算時，上一次套用留下的 manualApplied 沒清掉，classify 仍回 pass；附 before 的原判 FAIL 在 session 不符時也沒恢復。改成每次先清掉衍生標記、用原始資料重算，不採用時有 before 就整個回到覆核前'] },
  { version: '5.35.0', date: '2026-10-07', changes: ['feat(機台測試報告)：**人工複核優先於自動判定**（osm-qa-agent 回報、CodeX 定案）——summary 步驟帶結構化 manualReview（by／at／sessionId／before）就不再被機種規則與 classify 的關鍵字判回 N/V、check；只能把 N/V、check 改成 pass，FAIL 不放行；其他次執行的覆核不沿用；manualReview:true 或「［人工複核」前綴為舊資料相容。fix（CodeX 補審）：WILD 排沒有按鈕對得上／有規則外按鈕／PLAY 鍵沒按到改判未驗（原本回 ok）；learn 指標的還原與重複按鍵不算第二顆、候選全淘汰就作廢；H5／PC 佇列派工前重查，排隊途中被刪的腳本不執行；有 owner_email 的腳本編輯只認登入帳號或管理員'] },
  { version: '5.34.0', date: '2026-10-07', changes: ['feat(UAT H5／PC 腳本清單)：使用者經 claude-osm-2 定——頁籤只剩「全部」「我的」（拿掉「公開」與「允許其他使用者執行此腳本」勾選）；「我的」是個人清單（新建自動加入、可加別人的、拖曳排序、移除不刪腳本），跟後台分開、依平台分頁，規則跟後台同一份程式（createMineStore）；刪除改軟刪除、不二次確認，權限改看登入帳號（新欄位 owner_email，created_by 是瀏覽器填的字串不能當身分），舊腳本只有管理員能刪。佇列修正：刪掉的腳本不再卡在「腳本執行順序」（重新載入時清掉並告知幾份），每列多一顆 ✕ 可從執行順序移除'] },
  { version: '5.33.0', date: '2026-10-07', changes: ['feat(機台測試 learn 指標)：0345 第一次真 learn 不能用（17 區、雜訊 64%、獎池／WIN 被學進來、₱5 與 352／880 學不到）→ 用那次的圖離線重調：雜訊改記幅度（idle＋按鈕之間的空檔，每顆自己的動畫只影響自己）、格子看「明顯變了的像素」、每顆各自分群再合併、同組至少兩顆動到才算；新增**來回按**（拍攝模式下每組 A→B→再按回 A，變回去的 verified、沒變回去的降級成雜訊；開過局的不拿來當回程鍵；按回不影響判定）；只提少量候選（每顆最多 3 區），由人挑選確認；idle 改 4 張隔 3 秒。0345 離線：面額鍵→CREDIT＋面額標記（＋會跟面額走的獎池金額）、注額鍵→BET'] },
  { version: '5.32.0', date: '2026-10-07', changes: ['feat(機台測試 learn)：**learn 自動找 iDeck 畫面指標**（主使用者要求、osm-qa-agent 規格）——batch --learn 時 runner 多拍 main 推流框：第一顆按之前不按任何鍵連拍 idle×3、每顆按之前 pre、按完 post1／post2；batch 用 idle 與 post1↔post2 做動畫雜訊遮罩，排除後剩下的變化分群成反應區，記下每顆按鈕會動哪幾區，寫成 knowledge 的 ideck-indicator.json（status: proposed）＋框線圖，人確認後才 confirmed。選單沒關掉、資料不足、一顆都沒反應的 learn 整份作廢；已 confirmed 的不蓋；按到已選中的那顆學成「不需變化」。一般批次不多拍。驗證端（拿指標判每顆有沒有反應）等真的 learn 資料出來再做'] },
  { version: '5.31.7', date: '2026-10-07', changes: ['feat(UAT H5／PC 執行設定)：使用者要求頁面資訊都記住、重整不用重填——除了目標網址，解析度、失敗處理、顯示瀏覽器視窗也記住；H5／PC 分開記、存這台瀏覽器；讀回來逐欄驗過（解析度不在這個平台的選項裡就用預設），v5.31.6 只記網址的舊資料也讀得到'] },
  { version: '5.31.6', date: '2026-10-07', changes: ['feat(UAT H5／PC 執行設定)：使用者要求——「目標網址」記住上一次輸入的，下次打開不用重貼。H5、PC 分開記（PC 要填 uat-pc 網址），存在這台瀏覽器；只在自己輸入或錄製填入時才存'] },
  { version: '5.31.5', date: '2026-10-07', changes: ['fix(UAT 後台錄製腳本清單)：使用者回報版面跟 mockup 不一樣——清單窄（約 370px）時腳本名稱被擠成 0、meta 那行變成綠色膠囊被截掉、出現橫向捲軸。改成 mockup 的兩行：名稱一行（粗體、過長省略），下面一行灰字 meta（可換行），只套在腳本清單'] },
  { version: '5.31.4', date: '2026-10-07', changes: ['fix(機台測試 iDeck 判定 ARUZE)：主使用者確認——ARUZE 不能套底部列像素規則（PLAY 鍵按了底部列不變）。runner 進場後讀 /game 左上角的機台名與遊戲名（.gm-info 的 .machine-id／.game-id）存進 entry 結果，每顆 iDeck 記有沒有開局；batch 依遊戲名分流：Fu Lai Cai Lai 的 PLAY 鍵看捲軸上方 4 格 WILD 數（11→0、33→1、55→2、66→3、88→4），格子認不出來或遊戲不符算未驗，數不符第一期先未驗（可能動畫中）；BET 鍵逐顆要有開局，沒開局判 no response。osm-qa-agent 實測、CodeX 定案'] },
  { version: '5.31.3', date: '2026-10-07', changes: ['fix(機台測試 iDeck 判定)：CodeX 審 ee40495 兩個 P2——① 報告與明細行還在讀原始結果（結論 iDeck 未過、明細寫 PASS、看不到像素失敗原因）：report 的統計／明細與 larkLine 改用套用規則後的結果；② confirmed 不開局清單用的是按鈕字（BETx1／PLAY18Credits），runner 的 action name 是 BetMultiple1／Bet18，永遠對不上：識別統一用「按鈕字去空白」；BetMultipleN 也算注額組'] },
  { version: '5.31.2', date: '2026-10-07', changes: ['fix(機台測試 iDeck 判定)：主使用者抓到——iDeck 只看 server 回應，機台畫面沒變也判 PASS（SUPERBURSTLINK 8 台）。batch 改成要有機台反應證據：已校準機種比面額鍵（CREDIT＋面額標記）與注額鍵（BET）的畫面差異，整組低於門檻判 ideck no response；缺圖未驗；開局 0 顆又沒有反應證據未驗（不能 PASS）。SUPERBURSTLINK 加選單閘門（0359 卡 SELECT DENOMINATION），確認卡在選單時 Spin 改未驗。osm-qa-agent 實測、CodeX 定案'] },
  { version: '5.31.1', date: '2026-10-07', changes: ['fix(UAT 後台錄製腳本清單)：CodeX 審 a26744e 三個 P2——① 上次結果把未驗顯示成綠色「上次通過 0/1」：改成只有每一筆都 pass 才顯示通過，其他顯示未驗；② 拖曳排序遇到 409 只換「我的」、沒重取腳本，別的分頁新建的腳本會被濾掉、之後一直衝突：409 改成整份清單重新載入；③「別人的」用清單第一個建立者猜登入者，會把自己的標成別人的：改用 server 回傳的登入帳號'] },
  { version: '5.31.0', date: '2026-10-07', changes: ['feat(UAT 後台錄製腳本清單)：使用者經 claude-osm-2 提出——改成跟 H5／PC 一樣一列一份（名稱＋建立者 · 幾步 · 綁幾個 TC · 上次結果），頁籤「全部／我的」。全部：所有人的腳本照名稱開頭的編號排（T-007 → T-A-001… → 範本 → 純數字），下方「加入我的」「刪除」（建立者或管理員、可多筆、沒有二次確認、沒刪成的列出原因）。我的：個人清單，自己建立／新錄的自動加入、可加別人的、拖曳排序，下方「移除」只從清單拿掉。資料做法 CodeX 定案（獨立表、清單版本號、補種持久標記、只重排看得到的列），見 docs/decisions.md'] },
  { version: '5.30.10', date: '2026-10-07', changes: ['fix(機台測試／UAT 大廳關彈窗)：CodeX 審 2f7d69f [P2]——共用的 lobby-popup 禁點字樣漏了 PLAY GAME，一顆 class 剛好是 closeBtn、尺寸在 80px 內的 PLAY GAME 會被點（跳去別的遊戲）；補上 PLAY GAME。測試原本用 150px 的按鈕，尺寸就先擋掉了、證明不了文字護欄，改成 70×24 的 closeBtn 按鈕（PLAY GAME／PLAY NOW／Join）驗零點擊'] },
  { version: '5.30.9', date: '2026-10-07', changes: ['change(機台測試 報告)：主使用者 1007——report.html 的 iDeck 每顆按鈕不再放整張截圖，改成「機台底部 CREDIT／WIN／BET 列放大（紅框）＋下半畫面與 iDeck 按鈕（黃框）」，用來確認面額有沒有真的切到；裁切比例依機種放在 knowledge/games/<機種>/automation/ideck-crop.json（osm-qa-agent 量的，目前只有 SUPERBURSTLINK），沒有設定或裁切失敗的機種照舊放整張；之後只出 report.html'] },
  { version: '5.30.8', date: '2026-10-07', changes: ['fix(機台測試 進場)：osm-qa-agent 回報 873-SUPERBURSTLINK-0345——① Game Preview 上的新遊戲廣告（右上 ✕＋PLAY GAME）蓋住 Join 時沒關：改用跟 UAT 共用的大廳關彈窗規則（只點 class 完全等於 closeBtn／notification-close 的 ✕，PLAY GAME／PLAY NOW／JOIN 一律不點），判 Occupied 之前一定先關一次並留 log；② 帳號離開機台後約 10 秒內 Preview 會顯示 Occupied：看到 Occupied 不馬上判，每 1.5 秒重找 Join（含關廣告）、一出現就點，最多 20 秒還是沒有才判 Occupied（不加固定等待）'] },
  { version: '5.30.7', date: '2026-10-07', changes: ['fix(UAT 後台 危險操作)：CodeX 審 c752535——[P1] 後台積木的危險操作護欄只看起始網址，起始 UAT、中途導到正式後台時放行 yes 仍會點下去；改成也看操作當下的 page.url()。[P2] 守衛測試的引擎層是假綠燈（假頁面沒有 url()、沒有 ctx.pc，H5 是 TypeError 停下、PC 沒走到護欄）：補齊假頁面，斷言錯誤是護欄自己的訊息，加「QAT 放行真的點得下去」對照組與「導到正式站後零點擊」（H5／PC／後台）'] },
  { version: '5.30.6', date: '2026-10-07', changes: ['fix(UAT 執行安全)：CodeX 審 af25442——[P1] 危險操作守衛判斷正式環境原本對**整條網址**找 qat／uat／test 字樣，正式網址加 ?note=uat 就被放行；改成只看 hostname、只認已知測試環境（*.osmslot.org 帶 qat／uat／test／stg 且不帶 prod），其他一律當正式；而且操作當下的實際網址也要是測試環境（起始 QAT、中途導到正式站也擋）。[P2] 執行入口先清掉 baselineUrl／baselineName／baselineThreshold／snippetSteps／snippetTitle 這些只能由 server 產生的欄位，再從 DB 重建——前端改成保留所有欄位後，畫面路徑也能帶進假的基準圖網址或片段步驟'] },
  { version: '5.30.5', date: '2026-10-07', changes: ['fix(UAT 前台工作台)：**從畫面按執行／存檔，步驟會默默少掉欄位**——步驟讀寫原本是白名單，沒列到的一律丟掉：settleMs、as、from、reason、pattern、until、timeoutMs、matchMode、expect、容差、overwrite、nodeName…。症狀：表格要有一筆符合說「要填表格變數」、前置條件說「要填不成立時的說明」、前往頁面的 settleMs:0 變回 3 秒（載入畫面截不到）；在畫面上存檔也會把 API 寫進去的欄位清掉。用 API 直接派工的不受影響。改成預設保留所有欄位、只驗已知欄位的型別，加來回存讀的檢查（每種 action、每個欄位）。claude-osm-2 回報'] },
  { version: '5.30.4', date: '2026-10-07', changes: ['fix(機台測試 CCTV)：CodeX 審 2993fdf 兩個 P2——清遮罩時第一個遮罩被擋後，同一輪仍會去點下一個遮罩的關閉鍵，改成立刻整個停；被擋的留證截圖前原本還會先關 JACKPOT 廣播卡，改成照當下畫面截、什麼都不點'] },
  { version: '5.30.3', date: '2026-10-07', changes: ['fix(機台測試 CCTV)：CodeX 審 19d3b6b——CCTV 截圖前清遮罩：遮罩裡找不到關閉鍵時原本會搜整個 frame，可能按到別處的關閉鍵，拿掉；點遮罩被擋下（未辨識）時原本仍記「已 force-click」還送 Escape，改成立刻停手、CCTV 記「未驗：被未辨識的遮罩擋住」並留證，不拿被擋住的畫面比號碼'] },
  { version: '5.30.2', date: '2026-10-07', changes: ['fix(機台測試 提示框處理)：CodeX 複審 c3831fe——[P1] 讀不到按鈕所在的框時，原本只在已記到未知框才擋，新框還沒被掃到就會放行；改成退出／關框類點擊讀不到就一律不按。[P2] 只排除 unknown／stop，「Quit game, please wait」這類等待框的 Confirm 仍會按；改成只放行 ack／close'] },
  { version: '5.30.1', date: '2026-10-07', changes: ['fix(機台測試 提示框處理)：CodeX 審 56e3d1b——[P1] 遇到面額框會死鎖（背景掃描持鎖關面額、關面額又等同一把鎖，連退出都卡住）：操作鎖改成可重入，背景計時器不繼承鎖；[P1] 退出時整頁找 Confirm 可能按到未知框：退出／關框類點擊只能落在已辨識、這個階段可按的框裡，未知框與 stop 框都不按，畫面有未知框時框外的 Confirm 也不按；[P2] 未知框未滿 30 秒就退出、判定漏記：退出前持續重查到消失或滿 30 秒。另外：面額 YES 改走 uiAct、大廳關彈窗只限中獎廣播卡、CCTV 前的 Lucky hour bonus 改走 scan（Confirm 限框裡）'] },
  { version: '5.30.0', date: '2026-10-07', changes: ['feat(機台測試)：**提示框處理**——辨識目錄共用（uat-runner/popup-catalog.js），機台測試依測試中／退出分別處理：Confirm／X 只點命中那個框裡的鍵；帳號在別處登入 → 換帳號續跑；AFT error／game exception／進場錯誤碼 → 本台判定、只做退出；認不得的框不點、截圖、立刻擋遊戲操作，30 秒還在判 unknown popup。背景每 2 秒掃（擷取期間暫停），所有點擊收斂到 uiAct：被擋回 blocked、不改用 force／座標再點；Reserve Now／Play Now／JP View／機台裡的 Join／充值 Confirm 一律禁點，另加頁面內 capture 攔截當第二層；點擊逾時訊息帶出蓋住它的元素。規格 claude-osm-3、做法 CodeX 定案'] },
  { version: '5.29.4', date: '2026-10-07', changes: ['fix(機台測試 疑似特殊遊戲)：CodeX 審 edd347b——點之前的重查在讀 moneyNtc 流水「之後」再看一次停止（讀的期間按停止原本仍會點 1 下）'] },
  { version: '5.29.3', date: '2026-10-07', changes: ['fix(機台測試 疑似特殊遊戲)：CodeX 審 4c320d4 兩個 P1——「0 SPINS REMAINING」剩 0 次不算局中、改等待；按 SPIN 改成「取座標 → 重查 end → 立刻一次真滑鼠點」，不再有原生／force 的重試鏈；觸屏格找到元素之後、點之前再重查 end'] },
  { version: '5.29.2', date: '2026-10-07', changes: ['fix(機台測試 疑似特殊遊戲)：CodeX 審 35d17c9 三個 P1——畫面證據改成要「計數器」（FREE GAMES 3／5 SPINS REMAINING／RE-SPINS: 2），常駐的 JACKPOT／BONUS 字樣不算、結算畫面（TOTAL WIN／BONUS COMPLETE）不按；SPIN 的每一種點法（原生／force／滑鼠）之前都重查 end，點位清單也逐下 await 重查；使用者停止後測試步驟一律擋（退出在沒有開著的特殊遊戲時照舊試）'] },
  { version: '5.29.1', date: '2026-10-07', changes: ['fix(機台測試 疑似特殊遊戲)：CodeX 審 2d513b6 三個 P1＋一個 P2——普通局畫面「PRESS PLAY TO SPIN」不再算特殊遊戲證據（要有 FREE GAMES／SPINS REMAINING／BONUS／FEATURE／JACKPOT 等字樣才按 SPIN）；觸屏改逐格點、每一格前重讀 moneyNtc 與停止狀態；拿掉卡住救援（它會按普通局的 SPIN）；stalled／Handpay／停止後後續步驟與退出一律不做、交人工；動作上限改算實際點擊次數'] },
  { version: '5.29.0', date: '2026-10-07', changes: ['fix(機台測試)：**機台餘額只用機台內的值**（0330 少 315 億的根因）——注入的 coin 追蹤不分路由，退出時大廳錢包把機台餘額蓋掉。改成只收 moneyNtc 推播（另有 Tips「Cash out credit」），Spin 前後、盲推扣款關卡、退出紀錄都改用它；Spin 前還沒有機台餘額時改用本次 begin／end 確認開局、餘額標未驗；盲推加合理性：一次少掉超過單把×次數×2 → 停手待核對（派彩變多不擋）', 'feat(機台測試)：**未監控機台「開局後沒結束」＝疑似特殊遊戲**——不在 OSMWatcher（或狀態 0）的機台，moneyNtc begin 超過 35 秒沒 end（1354 局正常最長 28 秒），走跟特殊遊戲同一套推進（關 Tips／面額 → 點位清單 → bonusAction → 卡住救援），收到 end 就停；步驟之間與 iDeck 都會處理，iDeck 收到 end 後繼續測下一顆。按 SPIN 要畫面 OCR 確認在特殊遊戲中＋距上一則 moneyNtc 8 秒以上，每一下前重查；沒有 moneyNtc 訊號不啟動。規則 claude-osm-3 規格、CodeX 定案'] },
  { version: '5.28.6', date: '2026-10-06', changes: ['ui(Jackpot 監控)：門檻來源「從未取得」時顯示原因（例如「OSM_WATCH_URL 未設定」並提示要設的環境變數）；原本只有「更新失敗」才顯示原因，正式站一直顯示從未取得卻看不出為什麼'] },
  { version: '5.28.5', date: '2026-10-06', changes: ['fix(UAT 後台 站台警告彈窗)：CodeX 596f4df [P2]——判斷「還有其他對話框開著、遮罩要留著」時只看 el-dialog，漏了 MessageBox 確認框與 drawer；站台警告＋MessageBox 同時開著會把確認框的遮罩拿掉。補上兩者與回歸測試'] },
  { version: '5.28.4', date: '2026-10-06', changes: ['fix(UAT 後台)：站台「機台異常」警告彈窗的關閉規則統一成一支（site-warning.js，CodeX 定案）——只認「標題 Warnning／Warning＋內文 machines are abnormal」，真的 Warning 確認框不再被藏；遮罩只在沒有其他對話框開著時才拿掉。後台設定片段開頁與點擊前也會關這個彈窗（原本沒關，片段第一下點擊被遮罩擋到逾時，claude-osm-2 回報）。uat-cp 實測：標題 Warnning、內文 Currently 20 machines are abnormal，關得掉'] },
  { version: '5.28.3', date: '2026-10-06', changes: ['fix(Meegle 補回填：補回被清掉的回填)：CodeX 補審 60c61d3 兩個問題——[P1] 讀單號、判定、寫入改在同一把 Sheet 鎖裡（原本鎖外先讀，排隊期間那一列被換成別張單仍會被蓋）；[P2]「最近一次」改看操作完成時間不看回填時間（原本補過一次再補，處理階段會從「已修改欄位」倒退成「已開單」）。兩條都補了回歸測試，拿掉修正會紅'] },
  { version: '5.28.2', date: '2026-10-06', changes: ['ui(週報)：「定時備稿提醒」的展開箭頭 ▶ 在 Mac／Lark 被畫成彩色 emoji，改成線條箭頭；其他頁面的 ▶／◀（AutoSpin、機台測試、OSM、GS Log、UAT 前台、AI 設定、遊戲版側欄）加文字呈現字元，不再顯示成 emoji', 'docs(週報)：撈 Meegle 單的說明改成「專案看關聯需求」（v5.27.0 改了規則，說明沒跟上）'] },
  { version: '5.28.1', date: '2026-10-06', changes: ['change(機台測試 batch)：音檔等證據改上傳到使用者指定的 Lark Drive 資料夾（InhAftoJglxUzjdrYonl6a2bgBd；可用 MT_LARK_DRIVE_FOLDER 或 secrets 的 larkDriveFolder 換），原本傳到應用程式自己的根目錄。一般上傳與 >20MB 分片上傳都改；分片路徑實測 21MB 進得去該資料夾'] },
  { version: '5.28.0', date: '2026-10-06', changes: ['feat(UAT 前台「讀成變數」)：**可以只取一段**——選填擷取規則（正規式，存第 1 個擷取群組），例如降級提示「…less than 300, the VIP level…」只存 300，才能跟後台表格的金額比（claude-osm-2 T-008 要的）。對不到、或對到但取到空的一律讓這步失敗並顯示讀到的整句，不存空值；沒填照舊存整段'] },
  { version: '5.27.4', date: '2026-10-06', changes: ['fix(Meegle 批量評論)：**影片在 Meegle 不能線上播放、只能下載**——上傳時 CLI 用本機檔案的副檔名判斷類型，我們傳的是附件快取檔（沒有副檔名），一律被標成 application/octet-stream。改成依原始檔名明確帶 --content-type（video/mp4、image/png…）。實測：同一個無副檔名檔案，不帶回 octet-stream、帶了回 video/mp4。已經上傳的舊影片不會變，要重送才會'] },
  { version: '5.27.3', date: '2026-10-06', changes: ['docs(Meegle 開單使用說明)：頁面內建說明還寫「在①選整批預設需求／受托人」（v5.23.0 已移到③批量設定）——改成③批量設定、補「任務類型」欄與 AI 產生任務名稱；另做一份附截圖的操作手冊（docs/manual-meegle/，截圖腳本 scripts/ui-checks/meegle-manual-shots.mjs，寫入一律假掉）'] },
  { version: '5.27.2', date: '2026-10-06', changes: ['fix(操作歷史)：Meegle 狀態／修改／補回填／綁定，以及 AutoSpin、Live Ledger、週報、Lark 通知、Meter／Egm DayCount 對帳的紀錄顯示成原始代號（meegle-batch-status…）、也沒有篩選按鈕——篩選按鈕改成直接用名稱表產生，補齊名稱；build 多一道檢查：server 有寫的歷史 key 頁面一定要有名稱'] },
  { version: '5.27.1', date: '2026-10-06', changes: ['fix(Dashboard)：在線使用者列表的「角色」顯示自建角色的 key（r_muv0r…），改成顯示角色名稱；跟登入畫面共用同一個顯示規則（搬到 server/role-store.ts 的 roleDisplay）'] },
  { version: '5.27.0', date: '2026-10-06', changes: ['change(週報)：**撈 Meegle 的單，專案改看「關聯需求」**（原本看標題第一個中括號，[QA]／[Client]／[後端] 都對不到專案）——「P7-002 系統Bug」對到 Base 的「P7-002-系統Bug」；名稱不同時用編號（P7-043）找，同編號只有一個帶名稱的選項才用；對不到一樣標未選專案。沒有關聯需求的舊單才用標題中括號', 'fix(週報)：**固定撈 Meegle 正式空間**——原本沒指定空間，server 沒設定時預設是測試空間（本機實測同一週測試 37 筆、多是「工具測試請忽略」，正式 22 筆）；單號兩個空間共用流水號，事後分不出來', '⚠️ CodeX 用量到上限，使用者確認後先做、事後補審'] },
  { version: '5.26.0', date: '2026-10-06', changes: ['feat(Meegle 補回填)：**補回 Sheet 上被清掉的回填**——貼 Sheet 網址掃描，找出「回填成功過、但 Sheet 的 Meegle 單號／處理階段後來被刪掉」的列，用紀錄裡的單號補回；處理階段寫成這張單最後一個工具的字（例如「已修改欄位」）。用摘要／標題確認是同一列，單號格是別張單不覆蓋；不是開單工具開的單（單號人手打）只標出來請手動填', 'fix(Meegle 批量開單)：**AI 產生／手改任務名稱的列，回填 Sheet 會失敗（列已變動）、重讀 Sheet 認不出「已開過」可能重複開單**（v5.24.0 留下的）——開單時另外記下 Sheet 上原本的名稱，回填核對與防重複開單都改用它；舊資料沒記的照舊用任務名稱', '⚠️ CodeX 用量到上限，使用者決定先做、事後補審'] },
  { version: '5.25.2', date: '2026-10-06', changes: ['fix(Meegle 批量更新狀態)：③ 逐列預覽名稱換兩行時，「目前 → 目標」那格底下多出一條橫線（那格比整列矮、底線畫在列中間）'] },
  { version: '5.25.1', date: '2026-10-06', changes: ['fix(Meegle 批量開單)：AI 產生任務名稱補回**範例預覽**（以前 Jira「AI 摘要生成」有）——選了欄位就用第一個勾選列顯示「[前綴] ＋ AI(內容前 40 字)」，內容欄那列是空的會標出來'] },
  { version: '5.25.0', date: '2026-10-06', changes: ['feat(Meegle 批量開單)：批量設定的其他欄位補上**關聯任務**（填 Meegle 單號、多個用逗號分隔）'] },
  { version: '5.24.1', date: '2026-10-06', changes: ['fix(Meegle 批量開單)：批量設定的其他欄位補上 Actual start／Actual end 與 RD 工時'] },
  { version: '5.24.0', date: '2026-10-06', changes: ['feat(Meegle 批量開單)：**AI 產生任務名稱**（跟以前 Jira 的「AI 摘要生成」一樣）——選內容欄給 AI、可選前綴欄組成 [值1][值2]，為勾選的列產生；表格裡可直接改、可還原；失敗的列維持原名稱並列出原因'] },
  { version: '5.23.1', date: '2026-10-06', changes: ['fix(UAT 後台跨站)：錄製腳本的開頁都指定站台時，開跑先登入那一站（原本一律先登入執行設定的站台；全寫 NC、執行設定是 CP 時會先去開連不到的 CP 而受阻），帳密也只要求真的會用到的站台'] },
  { version: '5.23.0', date: '2026-10-06', changes: ['feat(Meegle 批量開單)：**③ 批量設定可以設所有欄位**——分「必填／人員／其他欄位」三區，其他欄位自己挑（優先順序、難易度、測試頁、時間、開發說明、重新產生問題步驟、Gitlab），選項即時從 Meegle 讀；① 拿掉跟 ③ 重複的整批預設，只留「開單後推到」'] },
  { version: '5.22.1', date: '2026-10-06', changes: ['ui(Meegle 修改)：人員欄的固定值改成下拉選單＋搜尋、可選多人（跟開單的批量設定同一個元件），不用再手打人名'] },
  { version: '5.22.0', date: '2026-10-06', changes: ['feat(Meegle 批量更新狀態)：**「指定日期」時上C服時間／上線時間有填的都照寫**，不限目標狀態（原本只寫目標狀態那一欄，轉到完成時填的上C服時間會被略過）；多一個「其他日期」步驟，失敗分開記、可重試'] },
  { version: '5.21.0', date: '2026-10-06', changes: ['feat(Meegle 批量評論)：**評論也帶圖片**——圖片另外上傳成評論附件、嵌在評論文字最後（Meegle 規定評論裡的圖要用評論附件的網址，測試說明那份不能用）；關掉「覆寫測試頁」時評論照樣帶圖'] },
  { version: '5.20.0', date: '2026-10-06', changes: ['feat(Meegle 批量評論)：**影片也放進測試頁**（Meegle 放不了內嵌影片，放成可點的檔案連結；評論附件照舊）；逐列預覽多一個「**覆寫測試頁**」開關（預設開，關掉＝測試頁不動、只發評論與影片評論）', 'fix(操作歷史)：Meegle 評論的影片步驟顯示成「影片 NaN」'] },
  { version: '5.19.0', date: '2026-10-06', changes: ['feat(Meegle 批量開單)：**開單帶「任務類型」**——Meegle 兩個空間都把它改成建立必填（測試／正式欄位 key 不同），原本工具從沒送過，開單被擋卻在預覽顯示可送出。改成：整批預設＋Sheet「任務類型」欄＋逐列覆寫，選項即時從 Meegle 讀；沒填或填錯在預覽就擋；Meegle 出現工具不認得的建立必填時整批不能送並列出欄名；按送出時與每一列開單前都重讀一次 Meegle 設定。規則跟 CodeX 定案；測試空間實開 #15244721 回讀＝BUG'] },
  { version: '5.18.0', date: '2026-10-06', changes: ['feat(UAT 後台)：**錄製腳本可以跨站**——「開啟後台頁面」多一個「站台」（不填／cp／nc），一份腳本可以 CP→NC→CP（TC T-A-004）。被導到登入頁才用那一站存的帳密補登一次；開跑前查齊會用到的站台帳密；網路斷言只看目前站台的請求。跨站腳本每一顆開頁都要選站台；寫了站台只能用相對路徑。規則跟 CodeX 定案', 'fix(UAT 後台)：逐筆 TC 執行的登入帳密原本寫死 CP，選 NC 執行會拿 CP 帳密登 NC；改成跟著執行站台'] },
  { version: '5.17.3', date: '2026-10-06', changes: ['fix(機台測試 JP／FG 點選 fallback)：CodeX 第三輪 P1——觸屏推進截圖失敗**當輪**就回 FAIL＋halt（原本 continue，下一輪的 stepExit／手冊動作會繞過交人工）；觸屏推進後的觀察期也擋住 retry 分支的手冊動作與連續失敗累計。探針的退出迴圈模擬改成照 runner 實際順序（27 項）'] },
  { version: '5.17.2', date: '2026-10-06', changes: ['fix(機台測試 JP／FG 點選 fallback)：CodeX 第二輪 P1——退出路徑觸屏推進截圖失敗改成結束本台自動操作、回傳待人工確認（原本只停點觸屏、仍會落入 SPIN／盲推）；每一下點之前的 guard 加上整台時限與動作上限。退出迴圈的推進決策抽成 planExitAdvance，探針加整合模擬'] },
  { version: '5.17.1', date: '2026-10-06', changes: ['fix(機台測試 JP／FG 點選 fallback)：CodeX review 兩個 P1＋例外條件——OCR 確認在 JP／FG 選擇畫面（feature-taps.json screenText）才點，讀不到／沒命中不點；退出路徑有進展後 60 秒內所有推進都不做；截圖失敗立刻停手交人工；每一下點之前再查結束／停止／時限'] },
  { version: '5.17.0', date: '2026-10-06', changes: ['feat(機台測試)：**JP／FG 點選 fallback**——iDeck 開局 45 秒沒結束、或退出被擋「遊戲進行中」時，機種在 feature-taps.json 有點位清單就照順序逐格點觸屏（ARUZE：JP 元寶 15 格＋FG 卡片 5 格），每格點完看 moneyNtc end／畫面變化，一有進展就停；每一下都記「點觸屏 x,y → 有／無進展」。不動 profile 的 touchPoints；knowledge machine-test.json 可用 featureTaps 區塊同步（ARUZE 0335 現場人工點完的那次）'] },
  { version: '5.16.0', date: '2026-10-06', changes: ['change(機台測試 batch)：**待人工確認的機台 J 欄改填「驗證未過」**（CCTV 編號不符、退出未確認…；使用者 1006 定案），verdict 文字仍是「待人工確認：…」。舊 agent／已在遊戲內／只跑部分／必驗未驗／少結果仍不填'] },
  { version: '5.15.2', date: '2026-10-06', changes: ['fix(機台測試 batch)：判定不出來時清 Lark J 欄（QA確認狀態，下拉欄）改寫 null——原本寫空字串，Lark 會標「資料無效」紅角，畫面看起來是空的'] },
  { version: '5.15.1', date: '2026-10-06', changes: ['fix(機台測試)：CCTV 截圖存檔／上傳（Lark H 欄）一律整頁，不再只存裁切的 CCTV 容器；OCR 與鏡頭比對仍用裁切圖'] },
  { version: '5.15.0', date: '2026-10-06', changes: ['merge(機台測試)：**把 0929～1004 機台自動化測試改動合併進 main**——原本放在 feat/machine-test-1003 分支（當時記為 5.2.0，跟 main 的 5.2.0 撞號）與 osm-qa-agent 本機，一直沒合併，正式站的 agent 按「更新程式碼」會退回舊 runner。合併時保留 main 的 agent 斷線修正（v5.12.4）', '（原分支 5.2.0）feat(機台測試)：合併 0929～1003 機台自動化測試改動（osm-qa-agent 實戰回饋）——推流沒畫面最多等 30 秒、canvas-only 判 mainstream no show；退出紀錄（5 個時間點截圖＋彈框文字＋餘額＋WS 收發）；退出連續 3 次失敗＝帳號卡住（batch 換帳號續跑、不停批），含 Handpay／AFT；退出處理手冊（症狀→處理，白名單動作）；選單閘門多參考圖＋自動學選單參考圖與關選單觸屏格；特殊遊戲 2 分鐘沒進展→截圖 OCR 判斷按 SPIN 或逐格學觸屏點位；新機種 bonusAction 預設 spin；CCTV 切換前留推流截圖；量觸屏座標模式（MT_GATE_PROBE）。⚠️ 版號暫定：跟 main 同時有 minor 時，後合併的人改下一個 minor（toppath session 1003 約定）'] },
  { version: '5.14.0', date: '2026-10-06', changes: ['feat(Meegle 批量工具)：**使用說明**——開單、評論、狀態、修改四頁下方多了說明：Sheet 要有哪些欄（必填／選填）、畫面上每個選項會怎樣、送完會寫回什麼，開單附範例表。跟著分頁切換，可以收起（會記住）。修仙版用新的美術圖示（CodeX 繪製），不用 emoji（使用者要求）'] },
  { version: '5.13.1', date: '2026-10-06', changes: ['fix(通知設定搬遷)：搬遷失敗時 server 不啟動（原本照常服務，會把全域關閉的 AutoSpin 通知變成啟用）；寫入補送佇列失敗時整段退回，不再回報成功（CodeX review）'] },
  { version: '5.13.0', date: '2026-10-06', changes: ['change(通知)：**Discord 全部刪除**——AutoSpin、Live Ledger 對帳告警、週報提醒只發 Lark；Discord Webhook／Discord ID 對照／週報 Discord 按鈕 bot 的程式與設定都移除。舊設定在啟動時自動搬遷：AutoSpin 通知的開關（含「關閉」）、欄位、標題、頁尾搬到新名稱，其餘 Discord 設定刪除前先備份（退版還原步驟見 docs/features/29-lark-notify.md）；補送佇列裡的 Discord 項目丟掉（使用者要求，範圍 CodeX 同意）'] },
  { version: '5.12.8', date: '2026-10-06', changes: ['fix(登入)：角色重查還沒回來就登出或換帳號時，晚回來的結果不會再把畫面身分改回前一個帳號（CodeX review）'] },
  { version: '5.12.7', date: '2026-10-06', changes: ['fix(Meegle 測試空間只給管理員)：操作歷史改成回資料庫查那一批的空間來判斷（舊批次、補回填、移出清單的紀錄沒寫空間也擋得到；補回填混合的紀錄只留正式空間那幾列）；角色在後台被改了，畫面回到前景或每 60 秒會跟著更新，補回填清單也會重新讀（CodeX review）'] },
  { version: '5.12.6', date: '2026-10-06', changes: ['change(Meegle 批量工具)：**測試空間只給管理員**——其他角色看不到空間切換，一律用正式空間；伺服器也會擋（非管理員送測試空間、或去動測試空間的舊紀錄，一律拒絕），補回填清單與操作歷史也看不到測試空間的紀錄（使用者要求，CodeX 同意）'] },
  { version: '5.12.5', date: '2026-10-06', changes: ['fix(機台測試)：已經被取消的那一輪，其他 agent 晚到的進度結果不再轉給畫面（不會混進新的一輪）；那一輪早就收尾時，晚到的斷線不再廣播「結束」（不會把新一輪的監看關掉）（CodeX review）'] },
  { version: '5.12.4', date: '2026-10-06', changes: ['fix(機台測試)：agent 斷線後幾秒內用同一個 ID 重連時，伺服器會把原本那輪當成中斷處理（停掉其他參與的 agent、釋放鎖、沒跑完的機台標失敗、畫面顯示已中斷）。原本新連線會蓋掉舊連線的紀錄，那一台就一直卡在「執行中」（正式站 0214 卡了 40 分鐘）；舊連線晚到的訊息也不再算數', 'fix(機台測試 agent)：斷線時會停止正在跑的機台，重連後先等它收尾才接新的；斷線結束時印「連線中斷」，不再誤印「session complete」（agent 要更新程式碼才生效）'] },
  { version: '5.12.3', date: '2026-10-06', changes: ['fix(Meegle 補回填)：「正在補寫」改成整個處理流程跑完才放——原本瀏覽器斷線就提早放掉，但伺服器那邊還在跑、之後照樣寫 Sheet，這段期間的移出會被放行（CodeX review）', 'feat(Meegle 補回填)：待補清單會標出「補寫中」的列'] },
  { version: '5.12.2', date: '2026-10-06', changes: ['fix(Meegle 補回填)：「正在補寫」改成請求一進來就標記、回應結束才放——原本只標在最後寫 Sheet 那段，前面核對空間、推狀態等待的期間另一個分頁仍能把那一列移出（CodeX review）'] },
  { version: '5.12.1', date: '2026-10-06', changes: ['fix(Meegle 補回填)：「移出清單」跟各工具自己的補寫入口（開單頁補寫回／重推狀態／查詢結果、評論補寫回／繼續送出、狀態與修改的重試）共用「正在補寫」標記，寫到一半的列不能被移出；確認框改用完整的來源分辨 Sheet，顯示名稱撞名的兩份不會被算成一份（CodeX review）'] },
  { version: '5.12.0', date: '2026-10-06', changes: ['feat(Meegle 補回填)：**「我自己處理了，移出清單」**——自己手動處理好的列可以勾選後移出待補清單，確認框會寫明筆數、哪幾份 Sheet，以及「不修改 Sheet／Meegle、目前不能復原」。只有送出的人或管理員能移，移出會記操作歷史。同一列之後重送又失敗會重新出現', 'change(Meegle 補回填)：清單載入後不再預設全選，要自己勾（避免一按就把整批移出）；補寫回改成每一列執行前才重新確認它還在清單裡，跟移出不會互相撞到'] },
  { version: '5.11.0', date: '2026-10-06', changes: ['feat(Meegle 批量工具)：**綁定引導卡**——開單、評論、狀態、修改四頁在還沒綁定／綁定失效／綁定資料無法讀取時，原本那一行字換成引導卡：三步說明怎麼取得 Token、「前往綁定」直接切到個人帳號頁、「我綁好了，重新檢查」只重新檢查這一頁（檢查中不能連按、成功才收起）。去個人帳號頁的期間 Meegle 工具保持在背景，回來剛剛打到一半的內容都還在；個人帳號頁會出現「回到 Meegle 批量工具」。樣稿使用者確認、行為 CodeX 同意'] },
  { version: '5.10.6', date: '2026-10-06', changes: ['fix(UAT 錄製腳本)：解除執行鎖的確認框綁定展開當下看到的那一輪——確認框開著時重新整理發現鎖已經換到另一輪，就撤銷確認並提示重新確認，不會把新那輪正在跑的鎖解掉（CodeX review）'] },
  { version: '5.10.5', date: '2026-10-05', changes: ['fix(UAT 錄製腳本)：管理員可以人工解除殘留的執行鎖——腳本庫那一列會顯示「執行鎖：誰、何時開始」與「解除執行鎖」，按下先展開確認（要先確認對方機器上沒在跑）。原本解除 API 要帶那一輪的 sessionId，但列表沒回、畫面也沒入口，正式站一份腳本被部署重啟打斷後鎖殘留三天解不開（osm-qa-agent 回報）。鎖的細節只回給管理員'] },
  { version: '5.10.4', date: '2026-10-05', changes: ['fix(登入畫面)：自建角色顯示管理員取的名稱，不再顯示內部代號（例如 R_MUV0RVWH2KNI）；內建角色維持 QA／PM／OTHER／ADMIN（使用者回報）'] },
  { version: '5.10.3', date: '2026-10-05', changes: ['fix(角色管理)：名稱沒填就按「建立角色」會提示「請先填角色名稱」、名稱框標紅並跳到名稱欄——原本按鈕是停用的，但修仙版看不出灰色，按了像是沒反應（使用者回報）'] },
  { version: '5.10.2', date: '2026-10-05', changes: ['fix(角色管理)：建立／儲存／刪除角色失敗時一定會顯示錯誤（含 HTTP 狀態）——原本伺服器回的不是 JSON 或連不到時，畫面完全沒反應（使用者在 Lark 裡按「建立角色」沒反應）'] },
  { version: '5.10.1', date: '2026-10-05', changes: ['fix(Meegle 雙空間)：同一份 Sheet 的空間綁定改成四種操作合起來看——原本只看自己那種，測試評論過的 Sheet 仍能在正式開單（CodeX review）', 'fix(Meegle 雙空間)：沒手動切過的分頁第一次進來就固定初始空間，不會因為在別頁選了正式就跟著變；單列重試／補寫回／繼續送出進行中也不能切空間（CodeX review）', 'style(Meegle 批量工具)：開單分頁的 Sheet 網址跟讀取鈕改成同一行，跟其他分頁一樣；四個分頁的按鈕名稱統一成「讀取 Sheet」「重新讀取 Sheet」（原本有「讀取清單」「讀取資料」）'] },
  { version: '5.10.0', date: '2026-10-05', changes: ['feat(Meegle 批量工具)：**測試／正式雙空間**——開單、評論、狀態、修改四個分頁上方可以切「測試｜正式」，預設測試，每個分頁各自記住。切到正式送出前會跳確認（空間、操作、Sheet、筆數）；送出中不能切。同一份 Sheet 已在另一個空間送過會直接擋下。重試、補推、補回填一律照當初送出的空間，不看畫面現在選哪個。規則 CodeX 拍板', 'fix(Meegle 評論／狀態／修改，安全)：實測發現 Meegle 不檢查 project key——拿正式的 key 也讀得到、改得到測試空間的單。動到既有單之前一律先核對它真正所屬的空間，對不上就擋'] },
  { version: '5.9.2', date: '2026-10-05', changes: ['fix(帳號)：只改名稱的更新也改成在同一個交易裡讀現況再寫入——原本會把一開始讀到的舊角色整筆寫回，中間若有人改派並刪掉那個角色，帳號就指向不存在的角色（CodeX review 重現）。改帳號／刪帳號統一走一支有保護的函式'] },
  { version: '5.9.1', date: '2026-10-05', changes: ['fix(帳號，安全)：管理員帳號不能被刪除、改角色、停用（舊 API、管理頁、自助註冊的管理員覆蓋三條路都擋；原本只驗呼叫者，操作唯一的管理員會讓系統失去管理入口）——CodeX review', 'fix(角色管理)：刪除角色改成在同一個交易裡讀帳號再檢查；指派角色時「角色存在」跟寫入也包在一起，避免另一個程序剛好在中間指派／刪除而留下指向不存在角色的帳號——CodeX review'] },
  { version: '5.9.0', date: '2026-10-05', changes: ['feat(系統管理)：**角色管理**——可以自己建角色（名稱、顏色），勾選每個角色能看的功能，帳號指派角色（一個帳號一個角色）。原本的「功能權限」併進這頁。管理員固定全開；QA／PM／Other 是內建，這版只能改顏色與可見功能；自建角色可改名、刪除，還有人在用的刪不掉並列出是誰。舊的多角色帳號會標出來請管理員選一個（權限照舊不會突然少）。新增帳號時「不是 Email 的識別碼帳號」改成勾選，不再綁在 Other 角色上。版面 CodeX 設計、使用者看樣稿確認', 'fix(帳號，安全)：舊的刪除帳號／改角色 API 只看 ADMIN_PIN 環境變數，沒設的話任何人都能刪帳號、改角色 → 一律要管理員登入'] },
  { version: '5.8.1', date: '2026-10-05', changes: ['fix(通知設定)：按儲存會把舊的通知出口設定覆蓋成全 Lark，退版就回不去原本的選擇 → 儲存不再寫出口（CodeX review）', 'fix(通知補送)：Discord 退場前排進補送佇列的項目照樣會發到 Discord → 一律取消並記 log，不改送 Lark（那則多半已經在 Lark 發過，轉送會重複）', 'fix(Meegle 補回填)：分組用的是截短的 Sheet 名稱，兩份 Sheet 撞名時會合成一組、「這份全選」選到別份 → 改用完整的來源識別分組'] },
  { version: '5.8.0', date: '2026-10-05', changes: ['feat(AutoSpin 定時彙總報告)：**Lark 卡片改成原生版型**（使用者看過預覽確認）。原本整份報告塞成一段文字，現在分成局數與輸贏（本期間／累計左右兩欄）、errcode（每個 code 一列，扣款疑慮紅綠標）、穩定性、SLS、備註、AI 分析；試發送是橘色加「試發送」標籤，正式是藍色。欄位開關照舊決定哪些區塊出現'] },
  { version: '5.7.2', date: '2026-10-05', changes: ['style(UAT 整合測試，修仙版)：**內文用詞改成跟普通版一樣，標題保留修仙版**（使用者要求）。按鈕、提示、狀態、統計、積木名稱與分類、Agent 列、網路面板內容、錄製時瀏覽器上的控制面板都改用普通版用語；區塊標題、頁面大標、分頁名稱維持修仙名稱，配色不變'] },
  { version: '5.7.1', date: '2026-10-05', changes: ['fix(Meegle 批量工具)：**在一個分頁讀過的 Sheet，切到其他分頁不會自動帶入了**（使用者回報）——v5.0.0 搬出 Jira 時每個分頁都改成空白。補回：任一分頁讀成功的網址，開單／評論／狀態／修改切過去都會帶入，重整頁面也記得'] },
  { version: '5.7.0', date: '2026-10-05', changes: ['feat(Meegle 補回填)：**待補清單改成依 Sheet 分組**（使用者看樣稿確認）。一份 Sheet 一塊、最近有失敗的排最上面並展開，其他收合；標題列顯示失敗／待回填幾筆、最常見的失敗原因與次數、最近時間，還有「這份全選」。原本的 Sheet 下拉拿掉'] },
  { version: '5.6.0', date: '2026-10-05', changes: ['feat(Meegle 開單 ③ 批量設定)：**人員欄可以選多個人**（使用者要 QA 驗證複選；受托人／RD／回報者／Code Review 也一樣）。從名單選完變成標籤，× 移除，重複的不會多一個。原本是單選輸入框，選第二個人會蓋掉第一個'] },
  { version: '5.5.0', date: '2026-10-05', changes: ['change(通知)：**所有通知改發 Lark**（AutoSpin、Live Ledger、週報提醒），不再有 Discord／雙發可選。「Lark 通知」頁改名「通知設定」', 'change(AutoSpin 通知)：原「Discord 通知」頁改成「AutoSpin 通知」——拿掉 Webhook URL 與 Discord ID 對照表，保留每個帳號自己的通知開關、顯示欄位、標題、頁尾、定時彙總報告（現有設定值照舊）', 'change(週報提醒)：「@全部人」改成所有有週報權限的帳號（原本是 Discord 對照表裡的人）', 'fix(Live Ledger)：告警設定狀態改看 Lark 機器人與群組，不再看 Discord Webhook', '這一版先不刪任何東西、可以退回；Discord 程式與設定值的刪除放下一版（等 CodeX review）'] },
  { version: '5.4.0', date: '2026-10-05', changes: ['feat(Local Agent)：新增 POST /api/local-agent/tokens/revoke-others——撤掉自己其他所有有效 token、只留指定那把，同時斷掉用那些 token 連進來的 agent（批次腳本每次下載 install.bat 都發新 token，累積太多）。指定的不是自己的有效 token 就整個不做', 'fix(Local Agent／機台測試，安全)：發 token、列表、撤銷、機台測試狀態原本認的是 header 身分，在 worker 上可偽造——能冒名發 token、看別人的 agent／進行中的 session、撤別人的 token → 一律改用簽章驗過的登入身分，沒登入回 401（CodeX review P1）', 'fix(Local Agent)：token 列表原本整份只取 50 筆且含已撤銷，有效的舊 token 會看不到 → 有效的全部列、已撤銷只列最近 50 把', 'fix(Local Agent)：撤銷時先從連線表刪掉才關 socket，斷線清理（收掉進行中的機測／UAT／錄製）會漏掉 → 只關 socket，交給原本的斷線處理；連線正在關閉時又撤一次也不刪'] },
  { version: '5.3.1', date: '2026-10-05', changes: ['style(側欄，普通版)：Meegle 批量工具的圖示字母 J → M、TestCase 生成 L → T（原本沿用 Jira／Lark 的字首，使用者回報）'] },
  { version: '5.3.0', date: '2026-10-05', changes: ['feat(側欄)：**側欄可收起成圖示列**（使用者把工具嵌在 Lark 裡，兩條側欄太擠）。底部「收起側欄」；收起後滑過圖示顯示名稱（修仙版附原功能名），OSM Tools／Game Show 點了在旁邊彈出子選單（選完、點外面、Esc 關閉，鍵盤可操作）。記住你的選擇；沒選過時視窗窄於 1100px 預設收起。普通版、修仙版都有，動畫約 0.2 秒、系統減少動態效果時不播。樣稿使用者確認、行為 CodeX 確認'] },
  { version: '5.2.1', date: '2026-10-05', changes: ['fix(登入 Session)：**登出只清 cookie、session 留在冊直到 7 天過期**（Dashboard 累積到 274 組）→ 登出改成真的刪除', 'feat(登入 Session)：新增 POST /api/auth/sessions/prune-others——清掉自己帳號的其他登入、保留目前這個，只能動自己的帳號（給批次腳本清舊 session 用）', 'fix(登入 Session)：server 與 worker 各有一份記憶體快取，一邊刪了另一邊還認——驗 session 一律再查 DB；Dashboard 計數改讀 DB', 'fix(UAT 排程)：排程借用擁有者的登入 session，跑到一半被登出／清掉時後面幾支會全部失敗 → 每支腳本前重新挑還活著的 session（CodeX review）。注意：擁有者把所有 session 都登出後，排程會停到他重新登入'] },
  { version: '5.2.0', date: '2026-10-05', changes: ['feat(Meegle 開單 ② 人員對照)：**從 Meegle 名單選人＋自動猜人**（使用者要求：Sheet 名字寫法常變、每種都要手打 email）。進 ② 自動讀「空間角色人員」名單（這個空間任務項角色上出現過的人，user search 不是完整名錄所以改掃單子；快取 10 分鐘），email 格可打名字或 email 從名單選。未對照的名字自動猜人並預填（只預填，一定要按確認才寫入）：名字完全相同、名單唯一、Meegle 租戶名錄也唯一（MQL 同名會回 3012）→ 綠色、可「全部確認」；只對到第一個詞／email 前綴、或名錄有同名（如 Eric 有兩個帳號）→ 黃色、逐列確認。從名單選人時伺服器用 user_key 重新核對 email，不相信前端。晚回的建議不蓋手填、換 Sheet 作廢。CodeX 兩輪確認', 'fix(Meegle 人員查詢，潛在)：user search 一次查多個時 `--user-keys a b` 實測只查第一個 → 每個值重複旗標（目前呼叫端都只查一個，之前沒出事）'] },
  { version: '5.1.2', date: '2026-10-03', changes: ['fix(Lark 通知補送)：v5.1.0 排進佇列的舊項目沒有 id，成功刪除時用 id 比對會**整批誤刪**、失敗也放不回（CodeX review [P1]）→ 領取前在同一個 transaction 補上唯一 id 並寫回', 'fix(Lark 通知補送)：整批領取時才判期限，前面送得慢的話後面的項目輪到時已過期仍會送出（CodeX [P2]）→ 每筆發送前再判一次'] },
  { version: '5.1.1', date: '2026-10-03', changes: ['fix(週報，既有漏洞)：週報所有 API **後端沒有檢查登入與權限**（CodeX review [P1]）——batch-submit 沒登入也能直接呼叫、用服務端 Lark token 寫入，前端擋頁面擋不了。改成 /api/weekly-report/* 一律先過關卡：登入 → 未停權 → 有週報權限（逐關短路）；新端點自動受管。真伺服器 17 項（拿掉關卡 13 項變紅）', 'fix(Lark 通知補送)：佇列原本「先清空再送」，送到一半 crash／例外會整批遺失（CodeX [P1]）→ 改成持久化租約：領取時標租約、成功才刪、失敗放回，process 死掉租約過期後任一邊會重新領取', 'fix(Lark 通知補送)：超過 24 小時的項目仍會送出——原本先送才檢查期限（CodeX [P2]）→ 改成領取時就判過期、不送直接移除', 'fix(Lark 通知設定)：停權的管理員也擋'] },
  { version: '5.1.0', date: '2026-10-03', changes: ['feat(Lark 通知)：工具的通知可以改發到 **Lark**。側邊欄新增「Lark 通知」設定頁（CodeX 設計稿，普通／修仙兩版；只限管理員，後端檢查）：①機器人憑證——App ID／Secret 在頁面填，Secret 用伺服器金鑰加密、只顯示尾碼、留空保留原值，沒設 MEEGLE_TOKEN_KEY 就拒存 ②目標群組——從機器人已加入的群挑（處理分頁）或手填 chat ID，可試發 ③各功能通知出口——AutoSpin／Live Ledger／週報提醒各自選 Discord／Lark／雙發，預設 Discord（沒切的行為不變）④@人對照——帳號 email 查 Lark 使用者，機器人缺 contact 權限時明講、通知只寫名字不 @。原本的 Discord 卡片自動轉成 Lark 卡片（同一份內容）；AutoSpin 進度卡兩邊各改各的那一則；**雙發時一邊失敗只補送失敗那邊**（存在設定表，server／worker 共用、10 次或 24 小時放棄）。週報提醒的 Lark 卡片是「開啟週報頁確認送出」連結（工具只發不收，不跟 Claude 搶 Lark 長連線），網址 ?page=weekly-report 直接開到週報頁、照樣檢查登入與權限。CodeX bridge 仍在 Discord。測試：notify-outlet.test.ts 17 條（三個突變皆紅）、真伺服器 26 項（真的發到 OSM的秘密群）、頁面走查兩種主題'] },
  { version: '5.0.3', date: '2026-10-03', changes: ['remove(Discord)：停用並刪除「工具人Ryan」Discord 遠端指令 bot（!run 執行 PowerShell 等；使用者：用不到）。能在主機跑任意指令、風險高，Claude 已改在 Lark 上。週報那支 Discord bot 不受影響'] },
  { version: '5.0.2', date: '2026-10-02', changes: ['refactor(週報定時提醒)：授權人關卡嚴格逐關短路——帳號不存在或停權時連權限都不查（CodeX 建議）；補「帳號不存在時不讀 token」測試'] },
  { version: '5.0.1', date: '2026-10-02', changes: ['fix(週報定時提醒)：授權人**停權或被拿掉週報權限後，只要 Meegle token 還有效，背景仍會撈單**（CodeX review [P1]）→ 每次執行依序重查帳號存在、未停權、有週報權限、綁定有效，任何一項不過就整段跳過、不呼叫 Meegle、不換人', 'fix(週報撈 Meegle)：週期邊界的單讀得到卻沒有建立時間時會被**默默排除**（CodeX review [P2]）→ 整批報錯並指出單號'] },
  { version: '5.0.0', date: '2026-10-02', changes: ['**移除 Jira**（Jira 已停用）：Jira 四個批量分頁、補回填／對帳、Jira API 全部刪除。側邊欄「Jira 批量開單」改名「**Meegle 批量工具**」，裡面是 Meegle 開單／評論／狀態／修改／補回填五個分頁。帳號、讀 Sheet、附件已在 v4.281.0 搬出；資料表保留。權限設定不變（只改顯示名）'] },
  { version: '4.283.0', date: '2026-10-02', changes: ['change(週報彙整)：「依時間範圍撈單」與定時提醒草稿從 Jira 改撈 **Meegle**（移除 Jira 第 2 步）。用你自己的 Meegle 綁定查「回報者／受托人／QA 驗證是這個人、且週期內建立或更新」的任務項，不再借別人的帳號；專案取標題第一個中括號。定時提醒固定授權人、綁定失效就跳過並寫明。補查舊週會提醒「更新只看最後一次」。台北時區邊界精準過濾（測試 15 條、真 Meegle 實測）'] },
  { version: '4.282.0', date: '2026-10-02', changes: ['change(TestCase 生成)：參考單從 Jira 改成 **Meegle 單號**（移除 Jira 第 2 步，使用者選改讀 Meegle）。可填單號、#單號或單子網址，用你自己的 Meegle 綁定讀名稱／描述／測試說明／狀態；看不懂的單號、讀不到任何一張都整批擋下並講是哪張（少一張 AI 不會知道）。輸出的「JIRA對應單號」欄名不改（Sheet 相容），內容改放 Meegle 單號'] },
  { version: '4.281.0', date: '2026-10-02', changes: ['refactor(移除 Jira 第 1 步：解綁)：**建帳號不再要 Jira Token**（登入畫面自助新增只填 Email／名稱／PIN）。帳號、讀 Lark Sheet、附件上傳下載從 Jira 的程式搬到獨立模組，新路徑 /api/accounts、/api/attachments 跟舊路徑共用同一份程式，Meegle 工具改用新路徑；畫面行為不變。', 'fix(帳號)：管理員改帳號名稱／角色／狀態會**把那個人的 PIN 清掉**（INSERT OR REPLACE 整列重寫）→ 只更新帶到的欄位（CodeX 抓到，測試：改回舊寫法會紅）'] },
  { version: '4.280.2', date: '2026-10-02', changes: ['fix(Meegle 狀態／修改)：**Sheet 日期欄讀成 Lark 序列數字（例如 46289）會被當成看不懂而擋列**——使用者那份 Sheet 的「日期」欄就是這樣。改成跟週報同一個換算（1899-12-30 起算，可帶小數＝時間只取日），只收 2000～2100 年避免把一般數字當日期。狀態工具「指定日期」與修改工具的日期欄共用這一支'] },
  { version: '4.280.1', date: '2026-10-02', changes: ['style(Meegle 補回填)：逐列結果的成功／略過／失敗標籤貼在表頭上（使用者回報）→ 標題列與表格之間留 16px'] },
  { version: '4.280.0', date: '2026-10-02', changes: ['feat(Meegle 補回填)：Jira 頁新增「**Meegle 補回填**」分頁（CodeX 設計圖 1:1）。列出開單／評論／狀態／修改四個工具裡 Meegle 已完成、只剩 Sheet 回填失敗或卡住的列，可篩選工具／Sheet、只看我的或（admin）全部人，勾選後一次補寫回；補寫一律走各工具原本的回填（同樣先核對那一列），執行時後端再確認仍在待補清單。只做待補記錄、不做標題對帳（使用者選 B）'] },
  { version: '4.279.0', date: '2026-10-02', changes: ['feat(Meegle 修改)：Jira 頁新增「**Meegle 修改**」分頁（CodeX 設計圖 1:1，普通／修仙兩版）。② 7 組 15 欄每欄 不修改／Sheet 欄／固定值／明確清空＋圖片欄，人員對照未對到標紅、可從已對照的人挑；③ 左清單＋右「原值→新值」由後端算，換不出來的欄位紅字列出原因、✎ 可只改這一列或這列不改這欄；④ 逐列四步、重試失敗步驟、回填失敗補寫回。真頁面兩種主題走過（scripts/ui-checks/meegle-edit-walkthrough.mjs，送出用假的）'] },
  { version: '4.278.0', date: '2026-10-02', changes: ['feat(Meegle 修改)：批量修改**後端**（分頁接著做）。欄位全照 Jira 版（任務名稱、描述＋圖片、優先順序、五個角色、測試頁六欄、開發說明、Gitlab），每欄 不修改／Sheet 欄／固定值／明確清空。預覽與送出都由後端算（不收前端給的 option_id／user_key），計畫在預覽後變了就要求重新預覽；覆寫保護只接受預覽原值或新值；角色只能 add／remove，做到一半重試會先核對再續做；圖片上傳後網址存起來重試沿用，讀回驗圖片；回填失敗只補回填。CodeX 同意＋四點必修都做了。測試 48 條、五個突變皆紅；真 API 在測試單改過再改回'] },
  { version: '4.277.0', date: '2026-10-02', changes: ['feat(Meegle 狀態)：Jira 頁新增「**Meegle 狀態**」分頁（CodeX 設計圖 1:1，普通／修仙兩版）。① 讀 Lark Sheet、用 Meegle 單號認單 ② 整批目標狀態＋Sheet 覆寫欄，日期三選一（保留原值／用自動帶入／指定日期：每個日期欄可選 Sheet 欄與整批同一天，優先序 Sheet ＞ 整批 ＞ 保留原值，格式錯擋列——CodeX 同意）③ 清單逐列可改目標、來源標「預覽／Sheet／預設」、單列詳情只顯示會被動到的那個日期（原值→預計值）④ 三步結果、日期待確認黃標、「只補日期」／補寫回。真頁面走過兩種主題（scripts/ui-checks/meegle-status-walkthrough.mjs，送出用假的）'] },
  { version: '4.276.0', date: '2026-10-02', changes: ['feat(Meegle 狀態)：批量更新狀態**後端**（分頁等 CodeX 設計圖）。目標狀態優先序：預覽手改＞Sheet「目標狀態」欄＞整批預設，對不到擋列。轉到 C服／完成 時 Meegle 自動化會在 1～5 秒後把上C服時間／上線時間改成今天、蓋掉手填值（實測）→ 日期三選一：保留原值（預設，等自動化跑完再寫回並讀回驗證）／用自動帶入／指定日期；看不到自動化跑完就標「日期待確認」不覆寫。狀態／日期／回填分步記錄，重試只補失敗那步、日期沿用第一次讀到的原值。新增 meegle-status.test.ts 59 條（四個突變皆紅）'] },
  { version: '4.275.0', date: '2026-10-02', changes: ['feat(Meegle 評論)：③ 每列**常駐「重新載入附件」**（使用者要求）——原本只有偵測到失敗才出現，Sheet 有附件卻讀成 0 個時不報錯、也沒地方重抓。按鈕旁明寫：重載＝從 Sheet 重抓，預覽時手動移除的會回來、手動新增的保留。頂部「重新載入失敗的附件」維持只在有失敗時出現，不做全域常駐（會默默復原所有列的移除、影片重抓成本大）。CodeX 同意並補兩點：頂部重試排除正在載入的列；同一列同時只跑一個請求（疊兩個時先回來的會提早解除送出限制）。另外重建預覽後舊請求晚回來不蓋新清單'] },
  { version: '4.274.7', date: '2026-10-02', changes: ['fix(批量評論格式檢查)：**AI 整理後的測試說明每一項都被報「缺欄位」**（使用者回報 #15194994）——檢查只認行首「目的：」，但 Meegle 測試說明範本與 AI 產出都是「1. 目的：」編號格式。比對前先剝掉行首清單符號（1. 1、 1) 1） (1) （1） - * •；CodeX 同意此規則），欄位名稱與「冒號後空白算沒填」不變。Jira／Meegle 評論共用同一份；新增 comment-text.test.ts 15 條（拿掉剝除會紅 14 條）'] },
  { version: '4.274.6', date: '2026-10-02', changes: ['fix(UAT 後台片段)：登入後**等轉址再判斷**——4.274.2 按完登入固定等 1.5 秒就檢查網址，SPA 換頁較慢時還在 /login，被誤判成「登入失敗」（AI T-003 實跑誤判一次並回寫了 FAIL）。改成最多等 15 秒網址離開 /login 才算失敗。實站連跑 3 次片段都登入成功'] },
  { version: '4.274.5', date: '2026-10-02', changes: ['fix(UAT H5 積木)：「影片要真的在播」**倒退後卡住會假 PASS**（CodeX 覆核重現）——4.274.4 把任何倒退都當成循環、把新位置整段算成前進，10 秒跳回 9 秒後卡住會被當成前進 9 秒。改成倒退那次不加秒數、只移基準，之後看正向增量。補「倒退後卡住必須 FAIL」（突變驗證：放回舊寫法會紅），片尾循環 PASS 測試保留。另以 worktree 比對 33a5e70 與目前的 tsc 錯誤內容：59 條完全相同，沒有新增'] },
  { version: '4.274.4', date: '2026-10-02', changes: ['fix(UAT H5 積木)：CodeX 覆核 v4.273～4.274 抓到的三個缺口。①「暫停自動關彈窗」仍有競態：evaluate 比 interval 慢時會疊出多輪，pause 只等最後一輪，亂序完成時暫停後還會被關一次 → 改成同一時間只跑一輪。②後台片段裡的 {{變數}} 原樣送進後台（例：把「{{machine}}」填進搜尋欄、查到 0 筆）→ 跑後台前換成前台變數，不存在就先失敗。③「影片要真的在播」用最後一次減第一次，片尾循環回 0 會誤判 FAIL → 改累計前進秒數。補 3 條測試（競態與循環兩條做過突變驗證）'] },
  { version: '4.274.3', date: '2026-10-02', changes: ['fix(UAT H5 積木)：「讀取數值」沒指定所屬 TC 時，編輯器現在會直接標紅「未指定 TC」——原本後端執行前會擋、編輯器卻不標，畫面看起來沒問題，按執行才被「請指定所屬 TC」擋下來（v4.244.0 起就漏了）。前後端一致的檢查早就有，但沒人會記得跑，這次接進 build:server：對不上建置直接失敗'] },
  { version: '4.274.2', date: '2026-10-02', changes: ['fix(UAT 後台片段)：**後台片段在 uat-cp 上其實從來沒登入成功**——登入頁是 SPA，帳密欄位在 domcontentloaded 之後才畫出來，原本馬上數欄位、數到 0 就當成「已經登入」，整份片段都在登入頁上跑，每一步回報「命中 0 個」，錯誤完全指不到登入。改成先等密碼欄出現（或網址已離開 /login 才算已登入）、逐字輸入帳密（fill 在剛畫出的 Vue 欄位會被吃掉）、按完仍停在登入頁就明確失敗'] },
  { version: '4.274.1', date: '2026-10-02', changes: ['fix(UAT H5)：**UAT 上「退出機台」收尾從來沒生效過**——h5InGame 只認 osm-h5 網域，UAT 的 H5 是 uat-h5.osmslot.org，判斷永遠是「不在機台裡」，所以腳本跑完（或 goto 回大廳時）帳號會一直卡在座位上，下一輪一載入就掉進機台。改成 osm-h5／uat-h5 都認（仍要求網址含 /game）。popup-watch.test.mjs 補 1 條'] },
  { version: '4.274.0', date: '2026-10-02', changes: ['feat(UAT H5 積木)：**前台畫面跟後台資料沒辦法對照**（AI T-003：大廳廣告 JP 彈框按 ▶ 後的 TOTAL WIN／TIME 要跟後台 Jackpot Ranking 比）。①「後台設定」片段可以放「讀取表格」（唯一新增的讀取動作，斷言類仍擋——判定只在前台做），填「讀回的資料存成變數名」就把表格交回前台；片段結束時的後台畫面自動截圖回寫 Lark。②新檢查「表格要有一筆符合」：一行一條 `欄位 運算子 值`（= 數值／文字相等、^= 開頭、*= 包含、~= 遮罩、@now 起訖包含現在、{{變數}} 代入），對不上時回報最接近那列差在哪；引用不存在的變數在比對前就失敗。③新檢查「影片要真的在播」：沒暫停且播放時間前進才算（只看沒暫停會把卡載入當成在播，突變驗過）。新增 row-match.test.mjs 11 條'] },
  { version: '4.273.0', date: '2026-10-02', changes: ['feat(UAT H5 積木)：**要驗「載入畫面」與「大廳彈窗本身」的 TC 原本錄不出來**（Lark 使用者要錄 AI T-001～T-003）。①「前往頁面」新增「導頁後等待毫秒」（預設 3000，舊腳本行為不變）——載入畫面左下角的版本號只停留約 1～4 秒，固定等 3 秒會截到大廳；填 0 就能截到。②新積木「暫停／恢復自動關彈窗」——執行期間看門狗每 1.5 秒關一次大廳彈窗，而廣告 JP 彈框的 ✕ 正是白名單裡的 notification-close，不暫停就等不到截圖。暫停會等「正在跑的那一輪」結束才生效，避免暫停後仍被關一次；舊版 agent 沒有這個開關時積木明確失敗、不當成功。新增 popup-watch.test.mjs 6 條（暫停那條做過突變：拿掉等待就變紅）'] },
  { version: '4.272.8', date: '2026-10-02', changes: ['fix(UAT 錄製)：**正常錄製也跳一堆「命中的不是你剛才點的那一個元素」**（使用者回報）——錄製驗證把標記留在按鈕上，但文字選擇器命中的是按鈕裡的 span（Element UI 按鈕都是 <button><span>文字</span></button>），點 span 就是點那顆按鈕卻被判成點錯。改成命中標記那顆或在它裡面都算同一顆；命中標記外面的別顆仍判 mismatch。recorded-selector 檢查 159 → 162 條'] },
  { version: '4.272.7', date: '2026-10-02', changes: ['fix(UAT 錄製)：**H5 錄製視窗底部被切的真正原因**——視窗外框是在開了手機模擬「之後」才用 outerHeight − innerHeight 量，這時 innerHeight 回的是模擬值（877），算出來是負數被當成 0，視窗就被設成剛好 877 高（含外框約 95px），頁面只剩約 780px 可見。v4.272.5 加的回報抓到：使用者 Mac 螢幕可用 1920x1055，根本不需要縮放，還是被切。改成在開模擬前量真實外框記住，視窗＝頁面高×比例＋真實外框。實測 Windows：外框 95、視窗 972，整頁含底部導覽列完整'] },
  { version: '4.272.6', date: '2026-10-02', changes: ['style(Meegle)：開單 ①②、評論 ② 改滿版（原本限寬 560px，右邊空一大塊）；四個預設欄位寬螢幕排成一列，按鈕不拉滿整排'] },
  { version: '4.272.5', date: '2026-10-02', changes: ['chore(UAT 錄製)：錄製視窗把量到的螢幕可用大小、外框、縮放比例、實際視窗大小回報給伺服器（worker log「[UAT 錄製視窗]」）——Mac 上 v4.272.3 的縮放沒生效，agent 的 console 伺服器看不到，用這個查原因'] },
  { version: '4.272.4', date: '2026-10-02', changes: ['fix(Meegle 評論)：**③ 附件載入失敗沒有備案**（使用者回報）——改成逐列載入（一列一個請求、同時 2 列），一列失敗不影響別列；每列有「重新載入附件」、頂部有「重新載入失敗的附件」；錯誤訊息逐個列出檔名與原因；載入中的列不能送。手動加的附件重新載入時保留。查到的兩個失敗原因：Sheet「插入→附件」的檔案（v4.272.1 已修）、伺服器重啟時整批預載請求被中斷（原本整批一個請求，所以全部一起失敗）'] },
  { version: '4.272.3', date: '2026-10-02', changes: ['fix(UAT 錄製)：**H5 錄影時版面最下面被切掉**（使用者回報）——頁面本身在 390x844／500x877 都完整，是錄製視窗（頁面高＋瀏覽器標題列／網址列）超過筆電螢幕可用高度被夾短。改成螢幕放不下時自動縮小顯示（CDP 裝置模擬的 scale），頁面 CSS 尺寸不變，所以錄下來的點擊座標照樣對、舊腳本不受影響。agent 與伺服器兩個錄製器同一套（uat-runner/record-window.js）。實測 500x877 在 875 高的螢幕縮到 87%，底部導覽列完整顯示'] },
  { version: '4.272.2', date: '2026-10-02', changes: ['change(Meegle 評論)：評論預設內容＝測試說明的內容（使用者：不要另加「QA 已更新測試頁」那句，測試說明寫什麼評論就寫什麼）；改測試說明（含 AI 整理）評論跟著同步，手改過評論就不再覆蓋', 'fix(Meegle 評論)：「繼續送出」不再略過跨批次「已評論」檢查——舊的沒做完的批次，在新批次已評論完之後按繼續送出會重複貼評論'] },
  { version: '4.272.1', date: '2026-10-02', changes: ['fix(Sheet 附件)：**Sheet 裡用「插入 → 附件」放的檔案（例如螢幕錄影 .mov）現在會自動下載**——原本讀 Sheet 時只留下檔名，附件欄顯示「沒載到」只能手動上傳。實測 Lark API 其實有給 fileToken，改成轉成 lark-media:// 連結交給附件預載，用 medias 下載（drive files 會 403）。Meegle 評論與 Jira 批量評論／開單／修改共用這條預載，一起受惠'] },
  { version: '4.272.0', date: '2026-10-02', changes: [
    'fix(Meegle 評論)：**寫入測試說明後被誤判「待確認」**（使用者真送兩張全中）——Meegle 存檔會把 Markdown 解析後重排（清單重新編號、* 變 -、縮排改 4 格、換行合併）。讀回比對改成只比看得到的文字（textFingerprint），格式差異不算；字有改動仍判不一致。實測送出／讀回存成 server/__fixtures__/meegle-md-*',
    'feat(Meegle 評論)：④ 新增「繼續送出」——測試說明已完成、剩下評論／影片／回填沒做的列，用後端存的送出內容接著做（重整頁面後也能按）；人工確認「測試說明已寫入」時順便記下基準',
    'fix(Meegle 評論)：影片步驟改用檔案內容 hash 識別（CodeX review [P1]：原本用排序位置，A 成功 B 失敗後改成 [B,A] 重送會 A 重貼、B 漏送）；這次沒帶的未送影片標 skipped，不會卡住回填',
    'fix(Meegle 評論)：附件沒載到的列要勾「不帶這些附件送出」才能送（CodeX [P1]）；開了 AI 但還沒輪到的列標「AI 排隊中」不能送（CodeX [P2]）；查候選評論改用後端存的正文（CodeX [P2]：重整後草稿沒了就查不到）；回填中斷改標失敗可補寫回（CodeX [P2]）',
    'perf(Meegle 評論)：③ 上一步再回來不重跑 AI（使用者：白燒）——設定沒變直接回到預覽、保留手改內容；設定變了也只重跑原文有變的列，按「重試」「重新分析」才強制重跑',
  ] },
  { version: '4.271.2', date: '2026-10-02', changes: ['style(UI 截圖)：分類卡裡遊戲名稱那列拿掉「N 台・可用 N」（需求方：跟底下 Machine Model 那列重複）；分類總數與每個 Machine Model 的台數照舊'] },
  { version: '4.271.1', date: '2026-10-02', changes: ['style(UI 截圖)：選 model 視窗的分類（遊戲代碼）改白字、遊戲名稱改灰字（需求方要求，原本相反）'] },
  { version: '4.271.0', date: '2026-10-02', changes: ['feat(Meegle)：**「Meegle 評論」分頁上線**（Jira 頁，CodeX 設計圖 1:1）——① 讀取與選列（用「Meegle 單號」認單、缺單號／重複單號擋下、處理階段已有值預設不勾）② 欄位與身分（評論內容／附件／填寫人欄、代理綁定檢查、AI 兩個開關）③ 逐列預覽（常駐「將整格覆寫測試說明」、測試說明＋圖片、Comments＋影片附件＋AI 分析，遠端被改過要確認，底部「可送出 N 列」）④ 送出結果（每步驟狀態、待確認候選評論、補寫回）', 'refactor(Jira)：批量評論的 Sheet 文字規則（AI 原文、環境／版本推導、五區塊檢查）抽到 src/features/batch-comment/comment-text.ts，Jira 與 Meegle 共用一份', 'feat(歷史)：操作歷史紀錄新增「Meegle 評論」，明細顯示每列單號、代理身分、各步驟結果', '實測：測試單 #15190441 真送一輪（測試說明含圖、評論、影片、AI 分析都成功；回填因 Sheet 那列不是這張單而正確拒寫；同單第二批擋成已評論）'] },
  { version: '4.270.3', date: '2026-10-02', changes: ['feat(Meegle)：**批量評論後端**（分頁下一版上線）——每列：覆寫測試說明（含圖片）→ 評論 → 每支影片一則 → AI 完整性分析 → 全部成功才回填「添加評論」。逐步記狀態防重送（結果不明只列候選評論讓人確認，不自動重送）、覆寫前後比對被人改過、代理身分用 meegle.comment.batch 授權', 'refactor(AI)：批量評論的 AI 排版／完整性分析 prompt 抽到 server/comment-ai.ts，Jira 與 Meegle 共用一份（抽出前後逐字比對一致）', 'test(Meegle)：批量評論 97 條測試（操作 37、紀錄 30、流程 30），安全規則逐條拿掉都會紅'] },
  { version: '4.270.2', date: '2026-10-02', changes: ['feat(權限)：代理張貼授權新增用途「Meegle 批量評論」（用他綁定的 Meegle 帳號覆寫測試說明＋上傳附件＋評論），**獨立權限、不繼承 Jira 授權**（使用者決定、CodeX 同意）。為 Meegle 批量評論分頁準備', 'refactor(權限)：授權用途清單抽到 shared/delegation-scopes.ts，授權頁選項／表格標籤／後端白名單共用一份；區塊標題改為「代理張貼授權（Jira／Meegle）」'] },
  { version: '4.270.1', date: '2026-10-02', changes: ['fix(OSM)：**機台版本同步翻頁時，後面某頁壞掉仍會被當成成功**（CodeX review 6f63515）——第 2 頁回錯誤 JSON 時沒有 total 被當 0 直接收工，第 1 頁的 500 台就覆寫整個渠道。改成每頁都驗 HTTP 與 data.items、總數以第 1 頁為準，沒拿齊一律讓該渠道同步失敗', 'test(OSM)：egmList 分頁抽成 server/osm-egm-pages.ts，14 條測試；換回舊邏輯紅 7 條（含 CodeX 重現的情境）。實測 NCH 仍 574 台'] },
  { version: '4.270.0', date: '2026-10-02', changes: ['feat(UI 截圖)：選 model 視窗**同分類（灰字遊戲代碼）併成一張卡**——例如 WLZBHELIX 底下的 WLZBHELIX、Magic Flower，ALLABOARD 底下的 Dynamite Dash Dual、Piggy Pennies Dual，兩邊遊戲名稱都保留、各自的 Machine Model 列在下面', 'feat(UI 截圖)：分類的勾＝底下全部遊戲；每款遊戲名稱可單獨收合；Machine Model 照舊各自展開 gmid。只是顯示分組，送出的白名單不變'] },
  { version: '4.269.2', date: '2026-10-02', changes: ['fix(UI 截圖)：選 model 視窗裡**同一款遊戲排在一起**（例如 WLZBHELIX 的 Fortune King Deluxe／Golden Prosperity／Magic Flower 原本散在各處）；同遊戲內維持掃描順序', 'fix(UI 截圖)：選 model 視窗底部「完成」按鈕被說明文字擠成兩行（完／成），改成不折行'] },
  { version: '4.269.1', date: '2026-10-02', changes: ['fix(Meegle)：**開單後的單號連結點了不會跳到單**（使用者回報）——之前直接用 CLI 建單回傳的網址（/project_key/type_key/detail/…），Meegle 網頁認的是空間簡稱＋類型名稱（/3kvkm7/task_normal/detail/…）。現在自己查這兩個名字組網址；查不到就只寫「#單號」不放連結，不退回壞網址', 'fix(Meegle)：已開的 3 張單（#15191459、#15194994、#15194995）連結已修正：開單紀錄、操作紀錄、Sheet 回填都重寫過（scripts/meegle-fix-detail-urls.ts）', 'test(Meegle)：meegle-workitem 48 → 55 條（網址組法、快取、查不到回空字串、失敗不進快取），改回 project_key/type_key 會紅 3 條'] },
  { version: '4.269.0', date: '2026-10-02', changes: ['feat(UI 截圖)：**不用先展開遊戲就能點 Machine Model**——遊戲底下一律列出各 Machine Model（名稱＋台數），點 ▸ 或名稱各自展開 gmid；「全部展開／收合」改成一次開關所有 gmid', 'feat(UI 截圖)：**勾勾減量**——遊戲只有一個 Machine Model 時子列不再放勾，主列的勾就是選它；有多個 Machine Model 時子列仍可單獨勾'] },
  { version: '4.268.3', date: '2026-10-02', changes: ['style(Meegle)：④ 底部多出來的空白拿掉——原本是留給固定進度列的 96px，④ 已不顯示固定列'] },
  { version: '4.268.2', date: '2026-10-02', changes: ['fix(Meegle)：**④ 保留頁面內的進度條、改成不顯示下方固定進度列**（使用者：v4.268.1 刪反了）。固定進度列在 ①～③ 照常顯示，「看結果」跳到 ④'] },
  { version: '4.268.1', date: '2026-10-02', changes: ['fix(Meegle)：**④ 送出結果出現兩條進度條、「看結果」按了沒反應**（使用者回報）——④ 拿掉頁面內那條，進度只看下方固定進度列（結果列多時仍看得到）；已經在 ④ 時不顯示「看結果」，只留關閉'] },
  { version: '4.268.0', date: '2026-10-02', changes: ['feat(UI 截圖)：**每個 Machine Model 可以單獨展開**——展開遊戲後，每個 Machine Model 預設只顯示名稱與台數，點 ▸ 或名稱才列出底下的 gmid（紅字＝被佔用），機台多的遊戲不會一展開就整片洗版；勾選仍可直接勾，不必先展開'] },
  { version: '4.267.6', date: '2026-10-02', changes: ['fix(OSM)：**機台版本同步只抓第一頁，NCH 少了 74 台**（UI 截圖的 Machine Model 顯示「未同步」才發現）——後台一頁最多 500 台，NCH 有 574 台。現在照總數把每一頁抓完；拿到空頁就讓該渠道同步失敗，不回傳少掉的清單。實測 NCH 574 台、BZZF-0266～0271 都對到 bzzf1。機台版本 Dashboard 也一起補齊'] },
  { version: '4.267.5', date: '2026-10-02', changes: ['fix(Meegle)：**欄名有箭頭（例如「單子標題貼這→」）時，保護不覆蓋 Jira 單會失效**（CodeX）——讀的時候只忽略空白和 ↓、寫的時候還忽略 ↑→←，讀不到舊值卻寫得到欄位。讀寫改用同一支欄名比對', 'test(Meegle)：adapter 測試 5 → 8 條（箭頭變體欄名已有 Jira 值 → 標題欄零寫入、其他三欄照寫），改回舊比對會紅'] },
  { version: '4.267.4', date: '2026-10-02', changes: ['fix(Meegle)：**「單子標題貼這」已經有別張單時會被覆蓋**（CodeX）——例如這列之前用 Jira 開過（CGFB-50），回填會把它換成 Meegle 單號。現在只有空白或同一張 Meegle 單才寫，其他情況保留原值，其他三欄照寫，④ 與操作紀錄顯示附註', 'test(Meegle)：回填 31 → 38 條（Jira 單、別張 Meegle 單、單號前綴、空白、同一張），拿掉檢查紅 4 條、改回前綴比對紅 1 條'] },
  { version: '4.267.3', date: '2026-10-02', changes: ['feat(Meegle)：回填多寫「單子標題貼這↓」，**跟 Jira 回填同格式**（使用者要求）——單號超連結＋換行＋任務名稱，沿用表上既有那一欄。Jira 開單頁本來就會跳過這欄有值的列，所以 Meegle 開過的不會被 Jira 再開一次', 'test(Meegle)：回填 30 → 31 條；真 Sheet 第 2 列實測寫入、隔壁列沒動、沒有多建一欄'] },
  { version: '4.267.2', date: '2026-10-02', changes: ['fix(Meegle)：**ZZ 上限的檢查放錯層**（CodeX [P2]）——v4.267.1 只在呼叫前先讀一次表頭預檢，但寫入的共用函式會再讀一次；兩次之間表頭被人塞滿，照樣寫到 AAA 之後、回傳成功。現在上限檢查放進共用函式自己最後一次讀表頭之後（新選項，不給的既有呼叫端行為不變）', 'test(Meegle)：新增 adapter 層測試，用假的 Lark 重現「兩次讀表頭之間被塞滿」，斷言零寫入；拿掉關卡紅 2 條。真 Sheet 重跑回填成功'] },
  { version: '4.267.1', date: '2026-10-02', changes: ['fix(Meegle)：**表頭已經滿到 ZZ 欄時，回填會寫到看不到的 AAA 欄、可能蓋掉資料**（CodeX [P2]）——寫入前先算好每欄位置，任何一欄超過 ZZ 就整筆不寫並說明原因', 'fix(Meegle)：**同一毫秒的兩次更新會讓回填誤標成已完成**（CodeX [P2]）——版本改用每次 +1 的整數，不再比時間戳；否則 Sheet 留著舊的「未完成」、下一次卻被當成已寫過而跳過', 'test(Meegle)：回填 24 → 30 條（同毫秒、ZZ 邊界），兩個防線拿掉各紅 2 條；真 Sheet 重跑回填成功'] },
  { version: '4.267.0', date: '2026-10-02', changes: ['feat(Meegle)：**開單結果回填 Sheet**（使用者要求追溯）——每開成一張就寫「Meegle 單號」（點了開那張單）、「處理階段」（已開單／已推到 X）、「處理時間」；欄位不存在自動加在最右邊。④ 顯示已寫回／待寫回／回填失敗，可按「補寫回」', 'feat(Meegle)：**操作歷史紀錄看得到開單路徑**——篩選多「Meegle 開單」，明細是表格：來源 Sheet → 第幾列 → 任務名稱 → Meegle 單號（可點）→ 關聯需求 → 處理階段 → 回填結果', 'fix(Meegle)：避開以前回填踩過的坑——欄位超過 Z、寫入前核對那一列還是不是同一筆（有人插列就不寫，標「列已變動」）、舊回填不蓋新狀態、Lark 失敗也回 HTTP 200；另外實測抓到兩個新坑：摘要是公式時要讀計算後的值、超連結要用 richtext 格式', 'test(Meegle)：回填 24 條（突變三個都紅）；用使用者的真 Sheet 實測回填第 2 列成功、隔壁列沒動'] },
  { version: '4.266.2', date: '2026-10-02', changes: ['fix(UI 截圖)：**快速模式（不每個解析度重新載入）進場失敗會留著座位**（CodeX [P2]）——退出機台寫在最後一步，進場後名稱對不上一丟錯就整段跳過，外層只關瀏覽器、也沒有兜底。改成一律在 finally 收尾：先看還坐不坐著，坐著才退，退不掉記進「座位不明」回報'] },
  { version: '4.266.1', date: '2026-10-02', changes: ['fix(UI 截圖)：**進場後沒確認是不是挑的那一台**（CodeX [P1]）——被送回白名單外的機台時，畫面就緒照樣拍、還記成白名單內的機號。現在挑機時記下卡片名稱，進場後畫面上找不到同樣的名字就這張失敗、不拍，下一張不再挑那台', 'fix(UI 截圖)：**三段任務漏帶白名單會退回不限 Machine Model**（CodeX [P2]）——前端沒帶 pools、帶 {}、少一組都能通過。現在只要任務名稱是三段就一定要有自己的白名單', 'test(UI 截圖)：shared 17 → 21、真 server 15 → 18（拿掉新檢查 5 條紅）。⚠️ 進場後名稱比對要真 agent 對真大廳才驗得到'] },
  { version: '4.266.0', date: '2026-10-02', changes: ['feat(UI 截圖)：**model 選單可以選到 Machine Model**（需求方要求）——每個 model 底下按 OSM 的 machineType（例如 wlzbhelix9）列出 gmid，可以只勾某幾個；開跑時**只從勾選的那組挑空機**，全被佔用就該項失敗、不換到別的 Machine Model。OSM 查不到的歸「未同步」不能選，按「重新同步」重新分組', 'feat(UI 截圖)：OSM 同步結果落 DB（`osm_machine_types`）——同步在主程序、截圖在 worker，記憶體不共用（CodeX）', 'fix(UI 截圖)：**舊 agent 會默默拍到別的 Machine Model**——新 agent 回報 `ui-ss-pool`，沒有的帶白名單一律 409；agent 端挑機、重載捷徑、PC／大廳入口都守白名單；資料夾撞名擋下；報表認三段名稱（CodeX review）', '⚠️ 各台 Local Agent 要按「更新程式碼」並重新連線才能選 Machine Model', 'test(UI 截圖)：shared 17 條、真 server＋假 agent 15 條（拿掉 capability 檢查 4 條紅）；瀏覽器區網 IP 驗過選單與送出內容。⚠️ agent 對真大廳挑機尚未驗'] },
  { version: '4.265.1', date: '2026-10-01', changes: ['fix(Meegle)：**修仙版 100% 進度條爆出卡片**（使用者回報）——靈脈條右端的發散素材會從填滿處再往外凸約 30px，條子拉滿整張卡時就戳出邊框。修仙版右邊預留凸出寬度；實測 100% 時發散右緣 1117px、卡片內緣 1120px', 'fix(Meegle)：**④ 送出結果時固定進度列消失**（CodeX [P2]）——送出會切到 ④，但固定列在 ④ 被藏起來，結果列多時 ④ 自己那條進度在最下面看不到。現在 ④ 也保留，「看結果」改成捲到結果區頂端', 'style(Meegle)：原生 emoji（🔗⚙⤓⌕⚠️）換成線條 SVG 圖示，跟著主題配色（CodeX [P3]）'] },
  { version: '4.265.0', date: '2026-10-01', changes: ['feat(Meegle)：**開單畫面改成分步驟**（使用者選 A、CodeX 出圖、要求 1:1 還原）——① 讀取與預設 → ② 人員對照 → ③ 預覽與勾選 → ④ 送出結果，一次只顯示一步，不再一路往下長。全員已對照會自動跳過 ②（仍可點回）；上一步保留設定、勾選與驗證；③ 有未對照的名字會提示回 ②；送出後自動切到 ④，底部進度列跨步驟保留', 'feat(Meegle)：③ 篩選多「已開過」；檢查欄改成單行狀態（綠點可送出／黃三角警告／紅色被擋／藍 i 已開過）；底部「勾選・可送・被擋」計數；逐列編輯併入批量設定（只勾一列＝單列修改）。修仙版：墨綠底、金線外框與角飾、青玉主按鈕，匯出叫「封存玉簡」', 'fix(Meegle)：**同一份 Sheet 換個網址尾巴（`&from=share`）可以繞過防重複**（CodeX [P2]）——改用 token＋sheet id 當來源識別值，舊紀錄啟動時自動換；網址解析抽到 `shared/lark-sheet-url.ts` 共用', 'fix(Meegle)：**撞到別人已開的單時，會用我的 token 推別人的單**、**原本刻意不推狀態的單被另一分頁的目標推走**（CodeX [P2]×2）——送出撞到「已開過」一律不在這裡推狀態，要補推只能走「重推狀態」', 'fix(Meegle)：**重複標題列判斷誤殺真資料**（CodeX [P2]）——部門欄填「RD」「QA」剛好等於欄名就被整列擋掉。改成摘要／標題也是欄名、或過半欄位等於欄名才算', 'test(Meegle)：store 40 → 47、rules 38 → 41（含接線檢查：「已開過」分支不推狀態，注入會紅）；區網 IP 瀏覽器兩個模式走完四步驟'] },
  { version: '4.264.1', date: '2026-10-01', changes: ['style(Meegle)：修仙版的開單進度條改用 Dashboard「靈脈」同一組動態素材與效果（使用者要求）——直接沿用 `.dashboard-bar-track`／`.dashboard-bar-fill`，不另做一份；實測與 Dashboard 的中段／左端／右端素材與條高完全一致'] },
  { version: '4.264.0', date: '2026-10-01', changes: ['feat(Meegle)：**批量填寫**——勾幾列 →「批量設定已勾選的 N 列」→ 一次設關聯需求與 5 個角色；留空的欄位不動，人名會取代 Sheet 上的值；也能一鍵清掉這些列的手動設定。被擋下的列（例如還沒關聯需求）現在也能勾，才補得了設定，但仍要通過檢查才會送出', 'feat(Meegle)：**固定在畫面下方的進度列**——頁面很長、結果區在最下面，送出時看不到進度（使用者回報）。送出中顯示「送出中 3/10・已開單／推狀態失敗／待確認／失敗」，按「看結果」捲到結果區，完成後可關閉', 'test(Meegle)：用區網 IP 瀏覽器實測：不選預設需求時全部被擋，批量補需求＋Code Review 後 3 列可送、送出內容帶對；送出中進度列固定在視窗下方'] },
  { version: '4.263.6', date: '2026-10-01', changes: ['fix(Meegle)：**從區網 IP（http://192.168.x.x）開，按送出就報錯** `crypto.randomUUID is not a function`（使用者實測）——它只在 HTTPS／localhost 存在，跟 v4.235.0 UAT 那次同一個坑。改用既有的 `newStepId()`（退到 getRandomValues）；用區網 IP 實測 isSecureContext=false 下可以送出、批次編號是合法 UUID'] },
  { version: '4.263.5', date: '2026-10-01', changes: ['feat(Meegle)：**人員欄認常見欄名**（使用者決定，不用改 Sheet）——回報者／回報人／填寫人、RD負責人／RD、QA驗證人員；依序找第一個存在的欄位，該欄這列空白就是沒人、不會跳去抓下一個欄名', 'fix(Meegle)：**Sheet 中間重複出現的標題列被當成資料**——實測第二份 Sheet 第 10、15 列是「日期／填寫人／摘要／RD…」，原本會開出一張叫「摘要」的單，「填寫人」「RD」也被當成人名。至少 2 格等於自己欄名的列一律擋下', 'test(Meegle)：rules 30 → 38 條，用使用者的真 Sheet 驗過人名清單不再出現欄名；拿掉標題列判斷會紅'] },
  { version: '4.263.4', date: '2026-10-01', changes: ['fix(Meegle)：「還沒綁定」的提示寫明修仙版側欄叫「本命道籍」（使用者在修仙版找不到「個人帳號」）'] },
  { version: '4.262.10', date: '2026-10-01', changes: ['fix(Jira)：**切換勾選時「狀態選項讀取中」可能卡住、之後一直無法執行**（CodeX review）——勾選從 A 換到 B、B 還沒讀完又換回 A，讀取中的標記沒有被清掉。現在每種情況都會正確結束讀取狀態', 'test(Jira)：讀取流程抽成可測的函式，補上 A→B→A 切換的測試（突變會紅）；瀏覽器重跑確認選項仍跟著勾選切換'] },
  { version: '4.262.9', date: '2026-10-01', changes: ['fix(Jira)：**狀態選項重新讀取失敗時，原本選的目標還留著、按執行仍會送出**（CodeX review）——畫面寫「讀取失敗，可跳過」，實際卻會切。現在讀取失敗或新選項裡沒有，就一律回到「不切換」；選項還在讀取中、或還沒依目前勾選讀完時，按執行會被擋下並說明原因', 'docs(Jira)：操作說明更正為「選項依目前勾選的第一張單、用你自己的帳號讀取」', 'test(Jira)：`shared/transition-selection.test.ts` 9 條，突變三個都紅；瀏覽器實測重讀失敗後送出的資料不含目標狀態（測試時所有會改 Jira 的請求都被攔下）'] },
  { version: '4.262.8', date: '2026-10-01', changes: ['fix(Jira)：**批量更新狀態的選項改成跟著「目前勾選的第一張單」重新讀取**（CodeX review）——原本只在載入清單時讀第一張，之後篩選、改勾選都不重讀；清單首張是 CGFB 時，只勾 P5MA 也還是 CGFB 的狀態、永遠切不了。現在畫面會標明選項是依哪一張單讀的', 'fix(Jira)：讀選項只用登入者自己的帳號；換了來源單、原本選的目標不在新選項裡就自動回到「不切換」', 'test(Jira)：測試資料改用實測的 CGFB 狀態 ID（原本我假設跟 P5MA 一樣，跟實測不符），補「選 CGFB 的同名狀態送給 P5MA 必須拒絕」；瀏覽器實測過只勾 P5MA 時選項會換成 P5MA 的'] },
  { version: '4.262.7', date: '2026-10-01', changes: ['fix(Jira)：**批量更新狀態選「本機測試完成」，P5MA 的單卻被切成「完成」**（使用者回報 P5MA-9675～9684 共 10 張）。原因是下拉選單用清單第一張單（CGFB）的狀態切換編號，原封套到每一張——CGFB 的 4 是「本機測試完成」，P5MA 的 4 卻是「Done」，Jira 照 P5MA 的定義執行、沒有任何錯誤', 'fix(Jira)：改成送「目標狀態」，每張單送出前各自查自己能走的路徑、用目標狀態 ID 對出要走哪一條；對不到或有多條路徑都**不送**，逐筆列出原因。舊版頁面還送舊參數的會被拒絕、請重新整理', 'fix(Jira)：下拉預設「不切換」，不再自動選第一項；開單流程的轉換狀態端點一起改，並移除「沒選就退回編號 41」（41 在 CGFB 是完成）', 'note(Jira)：⚠️ 實測 CGFB 的狀態是專案專屬的（同名「本機測試完成」，CGFB 和 P5MA 的 ID 不同），所以混了兩個專案的清單一次只能切其中一個專案，另一個會被擋下列出、不會切錯', 'test(Jira)：`shared/jira-transition.test.ts` 13 條用真實 CGFB／P5MA 資料，突變三個都紅；本機真 server 驗過，沒有切任何真單'] },
  { version: '4.262.6', date: '2026-10-01', changes: ['fix(Jira)：**附件租約資料夾讀不到時，受保護的附件仍會被清掉**（CodeX [P2]）——列舉資料夾失敗原本一律當成「沒有租約」。現在只有資料夾不存在才算沒有，權限或讀取錯誤時這一輪一個都不刪', 'test(Jira)：記憶體測試把假 Jira 移到另一個 process，不再把接收端那份算進來（原本偶發誤報）；串流 8～10MB vs 整檔讀取 170～285MB。測試 30 → 33 條'] },
  { version: '4.262.5', date: '2026-10-01', changes: ['fix(Jira)：**附件租約檔可能被讀到一半**（CodeX [P2]）——續約直接覆寫檔案，另一支 process 剛好讀到空檔或半份時，清理會把該保護的附件刪掉。改成先寫暫存檔再整個替換；讀不懂任何租約時這一輪一個都不刪', 'fix(Jira)：**上傳中斷時寫入中的檔案沒有關閉**（CodeX [P2]）——Windows 上刪不掉、Linux 上空間不會釋放。失敗時一律關閉寫入串流', 'fix(Jira)：實測 Windows 上就算整個替換，讀的人在替換瞬間仍可能拿到錯誤，所以讀租約會短暫重試', 'test(Jira)：附件測試 24 → 30 條，含跨 process 同時續約與讀取；突變三個都紅（非原子寫入 3/3 抓到）'] },
  { version: '4.262.4', date: '2026-10-01', changes: ['fix(Jira)：**上傳出錯時（例如磁碟寫滿）會留下半個檔**（CodeX [P2]）——原本只在連線提早關閉時刪，但出錯時我們先回了錯誤，清理就被跳過。改用自己寫的落盤引擎，路徑一建立就記下，任何錯誤都刪', 'fix(Jira)：**很長的批次裡，排在後面的附件可能在輪到之前被快取清理刪掉**（CodeX [P2]），最後只留一行 log、附件漏傳。批次開始時把整批附件登記成「租約」，清理一律跳過，批次結束才放；租約存成檔案讓 server／worker 兩邊都看得到，30 分鐘到期、會續約，當掉也不會永久佔著', 'feat(Jira)：批量開單／修改由前端在迴圈前登記租約、送出途中續約；批量評論在背景 job 開始時登記、結束時放掉', 'test(Jira)：附件測試 14 → 24 條（租約跨過有效期、模擬磁碟寫滿、中途斷線）；突變三組都紅在對應那幾條'] },
  { version: '4.262.3', date: '2026-10-01', changes: ['fix(Jira)：**附件上限 10MB → 100MB**（使用者有 57MB 影片被擋）。原本 10MB 的理由寫「Jira Cloud 預設」，**是錯的**——實際打 `/rest/api/3/attachment/meta` 回 1 GiB。上限抽到 `shared/attachment-limits.ts`，錯誤訊息與畫面文字都從這裡來；批量開單／評論／修改與從 Sheet 抓附件一起生效', 'fix(Jira)：**全程不把檔案放進記憶體**（CodeX）——手動上傳直接落盤；從 Sheet 抓附件邊下載邊算大小、超過就中止並刪半成品（原本下載完才判斷）；送 Jira 從檔案串流。原本 57MB 會在記憶體裡出現好幾份，批量評論還會先把整批附件讀成 Buffer', 'fix(Jira)：附件上傳 API 要登入（原本完全不擋）；快取改成每 15 分鐘定期清，用檔前先更新時間戳，不會刪到使用中的', 'fix(Jira)：實測抓到兩個坑——剛好 100MiB 的檔會被 multer 擋（它是「到達」就判超過）；用戶端中途斷線 multer 不刪半成品，改成自己刪', 'feat(Jira)：三個上傳點共用 `src/lib/jiraAttachmentUpload.ts`，送出前先檢查大小；被反向代理擋下（HTTP 413）時講明是代理的限制，不再只顯示「上傳失敗」', 'test(Jira)：`server/jira-attachment-files.test.ts` 14 條含假 Jira 串流上傳（記憶體峰值 65MB vs 整檔讀取 171MB），突變三個都紅；本機真 server 驗過 401／57MB／邊界／三檔並行／中途斷線。⚠️ Spug 前若有反向代理，它的上傳上限要比 100MB 再大一點'] },
  { version: '4.262.2', date: '2026-09-30', changes: ['fix(Meegle)：**較舊的「驗證成功」會蓋掉較新的「已失效」**（CodeX [P2]，4.262.1 漏掉的相鄰案例）——兩次重新驗證共用同一個修訂號：A 在 token 重置前驗證成功但回應延遲、B 在重置後先回「被拒」，A 回來會把狀態改回有效、清掉失效原因', 'fix(Meegle)：每次重新驗證開始時拿一個遞增序號，只有比已寫入的結果新才能寫；暫時錯誤不算結果，但一樣不能蓋掉較新的紀錄', 'test(Meegle)：競態測試 19 → 23 條（④ 舊成功晚回、④b 照順序、④c 舊暫時錯誤晚回）；突變兩個都紅在對應那幾條'] },
  { version: '4.262.1', date: '2026-09-30', changes: ['fix(Meegle)：**解除再重綁後，舊的驗證結果會把新綁定標成失效**（CodeX [P2]）——版本號用遞增的 `token_version`，解除後重綁又從 1 開始，舊結果剛好對得上。改成每次綁定／解除都換一個隨機修訂號，解除後仍保留', 'fix(Meegle)：**換 token 途中另一個分頁解除綁定，憑證會復活**（CodeX [P2]）——舊請求回來照樣寫入。綁定前先記下修訂號，提交時變了就回「綁定狀態被其他操作改過」、不寫入', 'fix(Meegle)：**暫時錯誤蓋掉「已失效」**（CodeX [P2]）——兩次驗證同時讀到有效，先回的「被拒」標失效，後回的「連不上」卻拿舊狀態寫回有效。暫時錯誤改成只記錄這次嘗試、不動狀態', 'refactor(Meegle)：流程抽到 `server/meegle-account-service.ts`（db 與驗證從外面傳入），才測得到競態；舊表啟動時自動遷移', 'test(Meegle)：`server/meegle-race.test.ts` 19 條，用手動放行的假驗證控制回應順序重現三個競態；突變四個都紅在對應那幾條。原本 36 條全綠卻一條都沒測到路由層的競態'] },
  { version: '4.262.0', date: '2026-09-30', changes: ['feat(Meegle)：**新增「個人帳號」頁，綁定自己的 Meegle 個人 token**（Jira 會全面停用改用 Meegle，這是第一步）。貼上 Meegle → MCP 設定 → HTTP Header 的 token，伺服器先實際打一次 Meegle 驗證，通過才加密存起來；三種狀態：未綁定／有效／已失效，可重新驗證、更換、解除。版面由 CodeX 設計，修仙版叫「Meegle 靈契」', 'feat(Meegle)：身分用 email 比對，不同的人被擋下並顯示他的 Meegle user_key；系統管理 → 帳號管理新增「Meegle 綁定與身分對照」讓管理員補對照，也看得到誰綁了（看不到 token）。同一個 Meegle 帳號不能綁在兩個工具帳號上', 'fix(Meegle)：**CLI 沒帶 token 時會自己沿用主機上的登入**（實測：換掉 HOME 也照樣從 Windows 憑證管理員拿到）——伺服器若漏帶，單會掛在主機登入者名下。token 為空直接拒絕、不起子程序；子程序不繼承環境變數、host 寫死', 'fix(Meegle)：CLI 失敗時結束碼常是 0，改用有契約的 `auth status` 判斷（0 有效／1 被拒／2 連不上）；**連不上、逾時不會把綁定標成失效**；更換 token 驗證失敗時舊綁定不動；驗證途中換了 token，舊結果寫不進新 token', 'feat(Meegle)：token 以 AES-256-GCM 加密，金鑰在環境變數 `MEEGLE_TOKEN_KEY`（**Spug 要設**），沒設就不給綁、不退回明文。新增依賴 `@lark-project/meegle@1.0.23`（鎖版本）', 'test(Meegle)：`server/meegle.test.ts` 36 條含真 CLI；突變三個都紅在對應那幾條（token 沒帶進子程序時測試當場拿到本機登入的 email）。本機真 server 驗過錯誤碼、權限、舊綁定不被覆寫、DB 只有密文、log 無 token', 'docs(Meegle)：⚠️ **真的 `X-Mcp-Token` 綁定成功還沒驗**，要使用者用自己的 token 跑首輪四情境（本人／他人／重置後／斷網）。版號跳過 4.260／4.261：那兩個號碼已被尚未合併的機台測試分支使用'] },
  { version: '4.259.5', date: '2026-09-30', changes: ['docs(Jira)：**更正 4.259.4 的說法**——那版寫「批量更新狀態會把 P5MA 抓成 `MA-xxxx` 拿錯的單去流轉」，**是錯的**。會截成 `MA-` 的是後端 `update-read-bitable`，但它自 2026-06-24 起就沒有任何畫面呼叫（批量更新狀態早已改走前端讀取），是死碼', 'docs(Jira)：實際影響是**批量評論、批量修改、批量更新狀態三個分頁共用同一個前端擷取函式**，症狀都是漏抓 P5MA、不會抓錯；4.259.4 的修正三個一起修好（同一份 Sheet 58 → 69 張）', 'docs(Jira)：錯在驗那支端點之前沒先查它還有沒有人呼叫。`docs/features/01-jira.md` 同步改正'] },
  { version: '4.259.4', date: '2026-09-30', changes: ['fix(Jira)：**批量評論讀不到 `P5MA-xxxx` 這類單號**（使用者回報「127 列之後查不到」）。不是列數上限，是單號規則寫成 `[A-Z]{2,}[0-9]*-\\d+`——開頭要連續兩個字母，第二碼是數字的專案代號整批被當成不是單號，而且畫面沒有任何提示。實測那份 Sheet 136 列只抓到 58 張、P5MA 全漏', 'fix(Jira)：**批量更新狀態讀 Sheet 更糟——不是漏掉，是抓錯**：在文字任意位置找單號的那幾處會把 `P5MA-9570` 截成 `MA-9570`。同一份 Sheet 實測 **22 張全部被抓成 `MA-xxxx`**，會拿錯的單號去流轉', 'refactor(Jira)：前端 2 處、後端 6 處原本各寫一份（所以才會一起錯），抽成 `shared/jira-key.ts` 共用；格式改成字母開頭＋大寫字母／數字／底線（Jira Data Center 文件列的可設定格式）', 'fix(Jira)：放寬之後「任意位置搜尋」加開頭邊界（前面緊貼字母／數字／底線／連字號不算）——真 Sheet 的 URL 欄讀回公式原文 `REGEXEXTRACT(Q2, "[A-Z0-9]+-[0-9]+")`，沒有邊界會挖出 `Z0-9`。結尾刻意不設邊界：真資料有 `CGFB-1Free Bet 製作主單` 這種連結文字黏標題的格式', 'note(Jira)：各路徑保留原本的擷取位置（開頭／browse 網址／任意位置），不順手改成全文搜尋（CodeX review）——`H5-1` 符合格式，在任意位置搜尋的路徑會被當成單號，這是 regex 判斷不了的已知限制', 'test(Jira)：`shared/jira-key.test.ts` 27 條；突變——換回舊規則 8 條紅、拿掉開頭邊界 2 條紅。真 Sheet 打真 route 前後對照：批量更新狀態 115 → 115（只差 22 張 `MA-` → `P5MA-`，其餘完全相同）；批量評論 58 → 69（多 11 張 P5MA，沒有任何一張消失）', 'docs(Jira)：⚠️ **這次只修代號辨識，不是漏單全部解決**——同一份 Sheet 還有 48 列是 `[]:[CGFB-2]…` 這種單號寫在文字中間、沒有超連結的格式（第 57～93、116～126 列），批量評論仍然抓不到，另案處理'] },
  { version: '4.261.0', date: '2026-09-30', changes: ['feat(機台測試)：**不在影像辨識監控的機台，退出被 feature 擋住時連續按 SPIN 推完**（每輪 60 秒再試退出），整台上限 96 下／淨扣款 100,000／20 分鐘，Handpay、停止也停；任一觸發停整批不換台', 'feat(機台測試)：**Spin 前先確認機台選面額選單已關**（參考圖比對、前端選面額、點 18,9 等觸屏點位），關不掉＝觸屏 no response、Spin 不按；推流停格判斷不了時照原流程並註記', 'feat(機台測試)：Spin 期間記錄開局訊號 moneyNtc begin 次數，「沒開局」不再只靠餘額', 'fix(機台測試)：自動關閉預約面板（點 X，絕不點 Reserve Now）與全站 JACKPOT 廣播卡（點 X，絕不點 View），每張截圖前都會先關'] },
  { version: '4.260.0', date: '2026-09-29', changes: ['feat(機台測試)：**iDeck 改兩段式**——每顆驗前端 SEND/ON 的 seq＋actionid（不靠盒子 log，CMDB 查不到也能驗），開局看 moneyNtc begin→end 等局結束再點下一顆（逾時中止、不補點），最後按回 BetMultiple1；盒子 log 降為選配診斷', 'feat(機台測試)：**觸屏畫面判定**（touch-visual.json）——點會讓畫面變化的格子看 main 推流，含雜訊重拍、逐次凍結、穩定窗、參考圖比對（touch-refs/），BZZF＝18,9 開選面額選單', 'feat(機台測試)：**推流 main/pool 分開判**（machine-layout.json 設畫面數，BZZF＝2），缺哪塊判得出來', 'feat(機台測試)：**Game Preview 顯示 Occupied 直接判定**，AUDIT MODE（Aristocrat 維修選單）自動辨識並截圖', 'fix(機台測試)：退出被擋推進 feature 時，先關前端選面額遮罩與「cannot be quit」提示框再按 SPIN（原本 SPIN 全按在遮罩上）', 'fix(機台測試)：推流步驟 page.evaluate 內具名函式被 tsx 包 __name 導致整步炸掉；CCTV 沒畫面也截圖留證', 'refactor(機台測試)：iDeck／觸屏／推流判定抽成 server/machine-test/verdicts.ts 純函式，探針 scripts/verdicts-probe.ts（62 案例，含點擊次數流程探針）'] },
  { version: '4.259.3', date: '2026-09-24', changes: ['fix(UI 截圖)：**座位不明就不解鎖**（CodeX [P1]）——上一版只發警告就放行，下一輪照樣派得出去然後撞上沒放掉的座位。現在把 agent 鎖著、記進 DB（重連也維持），網頁執行日誌上方出現「我已確認座位釋放，解除 agent 鎖定」按鈕（`POST /run/:runId/release-agent`）', 'fix(UI 截圖)：**收尾回報送不出去不能印成功**（CodeX [P2]）——原本五次全失敗後照樣印「已回報釋放」，那行字就不能當驗收證據。現在分「送達／解鎖／被鎖住」三件事印，送不出去就繼續掛著、背景每 30 秒重送', 'test(UI 截圖)：agent 釋放測試 13 → 23 條，補「座位不明不能重跑」「重連仍維持 hold」「`/upload` 完成路徑」；彈窗測試加 ⑮ 回報全失敗'] },
  { version: '4.259.2', date: '2026-09-24', changes: ['fix(UI 截圖)：**agent 收尾完才釋放**（CodeX 要求這次一起修）。原本 run 完成／按停止的當下就把 agent 標成空閒，但 agent 之後還要退出機台——這時馬上開下一個 run，前一輪的退出會跟下一輪搶同一個帳號的座位', 'fix(UI 截圖)：「結果完成」與「agent 收尾完成」分開：agent 全部收尾完才送 `POST /run/:runId/agent-done`，伺服器**只在 runId 對得上目前那一輪時才解鎖**——舊 run 延遲或重複的回報解不了新 run 的鎖', 'fix(UI 截圖)：斷線重連時 agent 會回報自己還在收尾（`agent_ready.uiScreenshotActive`），伺服器維持忙碌；收尾後仍無法確認已離座會發警告到網頁日誌', 'test(UI 截圖)：`ui-screenshot-agent-release.mjs` 用假 agent 打真 server，13 條：完成／停止後立即重跑被擋、收尾後放行、舊回報不解鎖、重連維持忙碌。突變三個都紅在對應那幾條', '⚠️ **還沒驗**：真 agent 跑完有沒有真的送出收尾回報（測試帳號有人在用沒跑）；第一次真跑要確認之後能馬上開下一個 run'] },
  { version: '4.259.1', date: '2026-09-24', changes: ['fix(UI 截圖)：**v4.259.0 說「退出失敗會寫進網頁執行日誌」其實不成立**（CodeX 抓到）——伺服器在 `run_complete` 那一刻就清掉 SSE 訂閱，按停止時前端也自己關連線，而 agent 是在那之後才退出機台，警告送出去沒人收。我只改了前端一處、沒查伺服器那端', 'fix(UI 截圖)：訂閱改成瀏覽器斷線時才清；完成、停止都不關連線', 'fix(UI 截圖)：**座位狀態被「看不出來」清掉**——前一個尺寸已入座、下一頁載入失敗時，原本會被當成沒坐著，收尾就不退了。改成三態，只有看到大廳（或退出成功）才清；兜底重開頁還看不出來就發警告', 'test(UI 截圖)：`ui-screenshot-agent-log.mjs` 打真的 server，驗完成／停止之後才送的警告收得到；彈窗測試加 ⑭ 座位狀態。突變：完成時清訂閱 → A 紅；看不出來當成沒坐 → ⑭ 紅'] },
  { version: '4.259.0', date: '2026-09-24', changes: ['feat(UI 截圖)：**一個 gmid 的所有尺寸拍完才退出機台**，換尺寸不退（使用者要求）。最後一張拍失敗也照退；退出失敗不改圖片狀態，但會寫進網頁執行日誌', 'fix(UI 截圖)：**第二台之後面額選單沒被關掉**（使用者回報＋agent log）。上一個 gmid 沒退出 → 下一個載入時被送回舊機台、繞一趟退出，把看門狗的 40 輪耗光；看門狗**用完就無聲停巡**，進新機台時沒人管', 'fix(UI 截圖)：看門狗巡到截圖前才停，上限只當安全網（600），撞到一定留紀錄，措辭是「尚未確認」', 'fix(UI 截圖)：面額選單在但找不到按鈕，原本**一行 log 都沒有**——改成記下來並重試；後來關掉了就解除，不會把乾淨的圖標成有問題', 'feat(UI 截圖)：gmid 層級兜底——尺寸交界按停止、或最後一張連頁面都沒開起來時，重開一頁確認還坐著才退出（CodeX）', 'test(UI 截圖)：彈窗測試加 ⑪⑫⑫b⑬ 共 10 條，突變四個都紅在對應那幾條；`ui-screenshot-e2e.mjs` 可以一次跑多個 gmid'] },
  { version: '4.258.0', date: '2026-09-24', changes: ['feat(UI 截圖)：**產出報告可以自動建一份 Lark Sheet**（使用者要求）——建在畫面上填的雲端資料夾，只放 gmid＋各尺寸截圖：一台實際機台一列、一個尺寸一欄', 'feat(UI 截圖)：列用**實際拍到的機台號**，不用「遊戲 / model」——同一 model 換台時兩台各一列，gmid 才對得上圖（CodeX 指出）', 'feat(UI 截圖)：格子三種字意思不同：`失敗`＝排了沒拍成、`未拍`＝這台沒排這個尺寸、沒拿到機台號的列名標`（未取得機台號）`——不猜機台號也不默默漏掉', 'feat(UI 截圖)：Lark 只能一格一格塞圖，所以**每一格的位置與來源圖先落 DB**、背景逐格寫；「補傳沒成功的格子」只重送失敗的、寫回同一格。背景與補傳互斥，重啟後標成中斷可接著寫', 'test(UI 截圖)：`scripts/ui-checks/ui-screenshot-sheet.mjs` 14 條，突變四個（不用 actual_gmid／失敗蓋成功／未拍寫成失敗／丟掉無機台號）都紅在對應那幾條', 'test(UI 截圖)：真 Lark 實測——讀回內容正確、同格重送是覆寫不疊圖、隔壁格不動、重啟後續傳。⚠️ 上千張的速度與限流還沒跑過'] },
  { version: '4.257.2', date: '2026-09-23', changes: ['fix(UAT)：**改綁彈窗開在叫它出來的視窗底下，所以根本看不到**（使用者回報「我要在哪改綁？」）。它沿用 `.uat-tc-modal` 的 `z-index: 10050`，但它是**從錄製工作台裡面**打開的，而那個工作台 `.uat-multi-overlay` 是 **11000**', '🚨 **我上一版的驗證是假的。**當時寫「`.uat-retarget` 出現數量 = 1」而且 `isVisible()` 回 true——**兩個都是真的，而且兩個都沒用**：Playwright 的 `isVisible()` 不看遮擋。節點在、可見、但被整片蓋住', '✨ 驗遮擋只有一個辦法：`document.elementFromPoint(彈窗中心)` 回傳的必須是彈窗自己。修正前命中的是後面那層的 `<select>`，修正後命中 `.uat-tc-picker.uat-retarget`', '🔧 修法是給它自己的層 `.uat-retarget-overlay { z-index: 11100 }`。⚠️ 不去動 `.uat-tc-modal` 本身——那會連帶改到其他從面板開的彈窗的疊法'] },
  { version: '4.257.1', date: '2026-09-23', changes: ['fix(UAT)：**整個 UAT 工作台的按鈕原本一個 hover／active 都沒有**（使用者回報「改綁按鈕怎麼沒有互動效果」才發現）。不是只有新按鈕的問題——`.uat-btn` 從頭到尾就沒有任何 `:hover` 規則', '⚠️ 後果不只是不好看：`is-quiet` 的底色本來就很暗，跟 `:disabled` 的半透明看起來幾乎一樣——**使用者分不出「這顆能按」還是「這顆是灰的」**，會以為功能壞了。實際畫面上「改綁 TC 表格」就跟旁邊載入中的灰按鈕長得一樣', '✨ 補在 `.uat-btn` 這一層（hover 換邊框色＋提亮、active 下沉 1px、focus-visible 有外框），整個工作台一起受惠。⚠️ 一律用 `:not(:disabled)` 限定，否則停用中的按鈕也會亮起來，比沒有 hover 更誤導', 'fix(UAT)：H5／PC 那顆「改綁 TC 表格」原本做成底線文字連結，跟旁邊所有控制項都不一樣反而更像壞掉——改回標準按鈕（`is-mini` 縮小版）', 'test(UAT)：用瀏覽器**實際量** hover 前後的樣式差異（邊框 `rgb(45,63,85)` → `rgb(59,130,246)`、filter `none` → `brightness(1.18)`），並確認**停用中的按鈕 hover 沒有變化**；點下去 `.uat-retarget` 彈窗確實出現'] },
  { version: '4.257.0', date: '2026-09-23', changes: ['feat(UAT)：**腳本可以改綁到另一張 Lark TC 表了**（使用者回報：在新表建了 TC，舊腳本沿用不了）。原因是腳本存檔時把 `tableId` 一起存進去、候選清單又只顯示那張表的 TC，而畫面上那行「表格：tblXXX」**是唯讀的沒有入口**。Backend 與 H5／PC 都有', 'feat(UAT)：流程是「貼新網址 → 產生配對建議 → 逐列確認 → 套用」。**絕不自動套用**（CodeX：編號相同不代表同一個測項），只在**編號兩邊都非空且唯一**時給建議，配不上的一律留白', 'fix(UAT)：**換綁定一定要同步搬步驟歸屬。**步驟靠 `step.tcId === binding.recordId` 分配，只換 bindings 會整份驗證不過。而且**沒接上的 `tcId` 要保留原值、不能清成 `null`**——現有的「解除綁定」就是清成 null ＝ 變成共用步驟，畫面只顯示「待指定」，**看不出它原本屬於哪個 TC**', 'feat(UAT)：**先備份再改**，備份含步驟歸屬（只存 bindings 是還原不回來的），可以還原到任何一次改綁之前。新表 `uat_tc_retarget_backups`', 'feat(UAT)：伺服器端**重撈目標表驗一次**，不信前端傳來的 `recordId`——傳錯的話回寫會寫到別張表上而且不報錯。四個端點 `/api/osm-uat/retarget/plan｜apply｜backups｜restore`', 'refactor(UAT)：規則本體放 `shared/uat-tc-retarget.ts`，**前端兩邊與伺服器 import 同一份**；彈窗 `TcRetargetDialog.tsx` 也是 Backend 與 H5／PC 共用', 'test(UAT)：17 條，突變六個逐條驗過都紅在對應那一條', '⚠️ **沒驗到的**：四個端點只確認過路由存在且擋未登入，**沒有對真的 Lark 表跑過完整的 plan → apply → restore**（本機沒有可用的 TC 表）。真環境第一次用要確認候選清單換成新表、步驟歸屬跟著搬、還原退得回去'] },
  { version: '4.255.0', date: '2026-09-22', changes: ['fix(UI 截圖)：**找到真正的死結了——而且是用真的跑一次找到的，不是猜的。**起一個真 agent、派一次真任務，log 當場顯示：`關掉面額選單（第 1 輪）…（第 5 輪）`，而選單一直都在', 'fix(UI 截圖)：**面額選單點不下去，卻算成「關掉了」。**`.select-bg` 在底下、`Tips(39)` 蓋在上面，Playwright 點不下去；而程式碼是 `click().catch(() => {})` 然後無條件 `dismissed++; continue`——**點失敗被吞掉還算成進度**。每輪都從①開始又每次 continue，於是 **③ Confirm 一次都輪不到**，兩層互相卡死到輪數用光。這就是使用者看到的症狀', 'fix(UI 截圖)：改成點完**確認 `.select-bg` 真的不見了**才算數；沒消失就不算進度也不 continue，讓 ✕ 與 Confirm 有機會先處理上層', 'fix(UI 截圖)：**第二個死結**——面額確認框整段文字只有 `YESNO`，`UI_POPUP_KNOWN` 比對 `denomination|面額` 認不出來，strict 判成未知就不點。它的容器是 `.select-main`，跟第一層的 `.select-bg` 同一家族，所以改成**文字或容器 class 命中都算**', 'fix(UI 截圖)：未知彈窗的回報改成**帶容器 class**——只回報「`YESNO`」六個字看不出那是什麼，也就無從判斷能不能加白名單，等於白回報', 'test(UI 截圖)：60 → 68 條。⑩ 兩層疊在一起、⑩b 沒有文字線索的確認框、⑩c 回報要帶 class。**為什麼先前 60 條全綠卻沒抓到：這兩個都需要兩層彈窗疊著，而我的 fixture 每次只擺一層**', 'chore(UI 截圖)：端到端工具留成 `scripts/ui-checks/ui-screenshot-e2e.mjs`（起真 agent、派真任務、等真狀態）。它也順便驗到先前留白的那一格——任務狀態確實會變 `err`／`popup` 並帶錯誤訊息'] },
  { version: '4.254.0', date: '2026-09-22', changes: ['fix(UI 截圖)：**看門狗的涵蓋範圍從「挑好機台之後」拉到「頁面載入之後」**（使用者回報：判斷時機點少了，進入機器時和每次重新加載新頁面時都需要判斷）。前一版還漏兩段——① `goto` 之後大廳初始化的那幾秒（`Tips(39)` 正是這時候冒出來的，而那裡原本只有「載入完立刻關一次」，晚幾秒出現就完全錯過）；② 掃大廳卡片、挑機台的整段', 'fix(UI 截圖)：進場流程整段包進 `prepareH5()`，看門狗在 `goto` 之後就啟動、`finally` 才停，**中間沒有任何一段沒人看**。開完立刻 `runOnce()` 掃一次，不白等第一個輪詢間隔', 'refactor(UI 截圖)：**一個 page 只能有一個看門狗**——巢狀呼叫改成回傳「共用結果、`stop()` 不做事」的把手，內層提早 stop 不會把外層關掉。用結構擋，不要靠「記得不要巢狀呼叫」', 'refactor(UI 截圖)：`applyReadyGate` 從「兩條路各套一次」改成**在 try/finally 之後套一次**，所有 return 路徑共用——比兩處各套一次更嚴，**新增一條路也躲不掉**', 'test(UI 截圖)：52 → 60 條。⑨ 驗巢狀不會互相蓋掉、⑨b 驗涵蓋範圍（只開一個、在 goto 之後挑機台之前、整段包在 try 裡）。突變：把看門狗搬回「挑完機台之後」→ ⑨b 轉紅；巢狀覆蓋外層 → ⑨ 轉紅'] },
  { version: '4.253.3', date: '2026-09-22', changes: ['fix(UI 截圖)：**「自動關閉面額彈窗」這個開關的名字會騙人。**它管的不只是面額選單——大廳中獎彈窗的 ✕、`Tips: Game exception...(39)` 這類 Confirm 框**全部歸它管**。照字面讀會以為關掉它只是不選面額，實際上是**整套都不關**', 'fix(UI 截圖)：改名成「自動關閉彈窗」，說明列出實際涵蓋的三種，並標明**關掉＝以上全部都不關**', 'chore(UI 截圖)：⚠️ 這件事在 v4.252.0 之後變得更要緊——那一版把 `ensureUiScreenshotLobby()` 繞過開關的漏洞修掉了，所以**開關關著的人，從那版起大廳彈窗也不會再被關掉**（先前那條路徑是無條件關的）'] },
  { version: '4.253.2', date: '2026-09-22', changes: ['docs(UI 截圖)：**近期 11 個版本的更新日誌全部改回標籤版**（使用者要求）。4.251.0 ～ 4.253.1 原本每行都以 emoji 開頭、而且沒有 `type(scope)：` 標籤，所以畫面上**左邊那顆色塊全部不見**——那正是 4.243.0 修過的同一個症狀，只是這次是我寫的時候沒照格式', 'docs(UI 截圖)：改完用**產品那支 `parseChangeLine()`** 逐行確認——11 個版本 43 行全部認得出標籤、開頭都不是 emoji；`changelog-render-all.mjs` 861 行照樣全過（拆接一字不差、沒有露出 `**`）', 'docs(UI 截圖)：類型照內容分——根因與修正 `fix`、新行為 `feat`、抽共用 `refactor`、驗證 `test`、說法更正與留白 `docs`、純紀錄 `chore`；scope 統一用 `UI 截圖`'] },
  { version: '4.253.1', date: '2026-09-22', changes: ['fix(UI 截圖)：**撞到上限的回報措辭改成「尚未確認」**（CodeX 補的邊界）。最後一輪剛好關掉最後一個時，畫面其實是乾淨的——我們只是少跑了那一輪確認（正常收工是「跑了一輪什麼都沒關到」才停，撞上限少的正是那一輪）。原本寫「仍有彈窗」是**講了自己不知道的事**', 'test(UI 截圖)：⑧c 兩組把這條釘住——剛好用完上限（實測畫面是乾淨的）／真的超過上限（實測確有殘留），兩種都要回報，但措辭不能斷定。43 → 52 條', 'docs(UI 截圖)：**更正我自己的說法**（CodeX 指正）——這題不是「只有真環境驗得到」，是**我原本的 fixture 沒涵蓋到**。⑧ 已證明在 fixture 裡重現得出來；真環境的價值是**告訴我該擺幾個**，不是取代 fixture。寫成前者會讓下一個人直接放棄寫 fixture', 'docs(UI 截圖)：⑧ 的註解標明它是**縮減重現**（4 個 ✕ ＋ 1 個 Confirm），現場 6 個的原樣紀錄留在 `docs/features/17-ui-screenshot.md`'] },
  { version: '4.253.0', date: '2026-09-22', changes: ['fix(UI 截圖)：**Confirm 沒被點掉的真正原因是「輪數上限被前面的種類吃光」**，不是（只是）呼叫時機——使用者給了實際網址，開來一看直接打臉我前面的診斷。現場同時有 1 個 `closeBtn` ＋ 4 個 `notification-close` ＋ 1 個 `Tips: Game exception...(39)` 的 Confirm 框，而上限是 4 輪，**前四輪全花在 ✕ 上，Confirm 那一步一次都沒跑到**', 'fix(UI 截圖)：而且回報寫的是「關掉 4 個彈窗」，**跟順利收工長得一模一樣**——完全看不出畫面上還有東西蓋著。這就是這個 bug 活這麼久的原因', 'fix(UI 截圖)：上限改成**安全網**而不是主要限制（預設 4 → 12），真正的結束條件仍是「這一輪什麼都沒關到」；**撞到上限一定 log 並記進 `blocked`**，不再無聲地少做事', 'test(UI 截圖)：對同一條網址重跑——6 個全關掉、`(39)` 那則進了 errors（會跟著截圖一起回報）、大廳 688 張卡片都在', 'test(UI 截圖)：前面自製的 fixture 每次只放一兩個彈窗，**永遠撞不到輪數上限**，所以 17 條全是綠的。⑧／⑧b 兩條把這個現場釘住。38 → 43 條', 'test(UI 截圖)：突變——上限改回 4 → ⑧ 3 條紅（重現真實現場）；撞上限不講話 → ⑧b 1 條紅'] },
  { version: '4.252.4', date: '2026-09-22', changes: ['docs(UI 截圖)：**⑦c 是行為檢查不是結構檢查**（CodeX 指正）——它實際呼叫 `evaluateReadyGate()` 並檢查回傳的失敗原因，只有 ⑦b 才是讀原始碼。我原本把兩者一起歸成結構檢查', 'docs(UI 截圖)：這個分類要寫對——記成結構檢查，下一個人會以為沒驗過而重做一遍；反過來把結構檢查當成行為檢查更糟，會以為執行路徑已經驗到了'] },
  { version: '4.252.3', date: '2026-09-22', changes: ['test(UI 截圖)：補兩條守衛（CodeX 指出 ⑦b 仍是結構檢查）。① gate 的失敗原因**不能含 `timeout` 字樣**——上層是 `/timeout/i.test(m) ? timeout : err` 在分流，寫錯字就會把「畫面沒就緒」標成逾時，查的人會跑去查網路；② `prepare` 丟錯確實會落到 `postStatus(err|timeout)`，不是被吞掉', 'test(UI 截圖)：失敗原因字串**從產品那支 `evaluateReadyGate()` 取**，不在測試裡再打一次——打一次就變成在驗我自己打的字。34 → 38 條', 'docs(UI 截圖)：**明確留白**——完整的「`prepare` 丟錯 → 任務狀態變 `err`」流程**沒有跑過**。要跑它得做一個假大廳，而假到不像的 fixture 會讓斷言一直綠著。這一格留白等真環境，不用假資料填滿。已寫進 `docs/features/17-ui-screenshot.md`'] },
  { version: '4.252.2', date: '2026-09-22', changes: ['fix(UI 截圖)：**[P3] 快速路徑也漏了「關過錯誤框就重驗推流」那道關卡**（CodeX 第三次抓到，同一個 bug 的第三個住址）。主路徑補好了，但「重新載入後已在機台內」那條照樣直接 return——重新載入時推流正常、延遲期間才出錯的話，一樣拍黑畫面而狀態寫 `ok`', 'refactor(UI 截圖)：**同一條規則寫兩次，就一定會只修好一邊。**所以不是「把那段也補上」，是把決策抽成純函式 `evaluateReadyGate()`，兩條路 import 同一支，`agent-runner` 只留 `applyReadyGate` 照著做', 'test(UI 截圖)：副作用是**測試終於驗得到「重驗失敗不准報 ok」本身**，不必只做結構檢查——這正是 CodeX 指出 ⑥／⑥b 都還沒驗到的那一格。25 → 34 條', 'test(UI 截圖)：突變逐條驗過——gate 忽略 `sawErrorPopup` → ⑦ 3 條紅；重驗失敗照樣放行 → ⑦ 2 條紅；快速路徑又不套關卡 → ⑦b 1 條紅'] },
  { version: '4.252.1', date: '2026-09-22', changes: ['fix(UI 截圖)：**[P1] 看門狗刻意不點的未知彈窗，被主流程點掉了**（CodeX 靜態核對抓到）。主流程在看門狗運作中**另外**呼叫了一次關窗、而且沒帶 `strict`——strict 等於白設，兩條路還會同時點同一顆按鈕', 'refactor(UI 截圖)：**修法不是「記得不要那樣呼叫」，是讓它做不到**——`dismissUiPopups()` 自己查 `ACTIVE_GUARDS`，這個 page 上有看門狗在跑就一律導進它的佇列並降級成 strict。靠紀律維持的不變量，遲早會有人（包括我）在別的地方再寫一次', 'fix(UI 截圖)：**[P2]「先就緒、延遲期間才出錯」不會重驗推流**。條件原本只寫 `if (!ready)`——`ready` 已經是 true、錯誤框在等截圖那幾秒才跳出來被關掉，就直接往下拍，**拍到黑畫面而狀態欄寫 `ok`**。改成記下 `sawErrorPopup`，關過錯誤框就一律重驗', 'fix(UI 截圖)：「重新載入後已在機台內」那條快速路徑底下的等待也補上看門狗——同一個坑，只是少有人走到', 'test(UI 截圖)：驗證 17 → 25 條，補上 CodeX 指定的兩個整合情境。⑤ 驗的是**用最容易犯錯的寫法去呼叫也點不掉**，不是「檢查沒人那樣寫」'] },
  { version: '4.252.0', date: '2026-09-22', changes: ['fix(UI 截圖)：**進機台跳 Confirm 彈窗沒被點掉，流程卡住**（使用者回報）。查下去發現關彈窗的功能一直都在，**缺的是呼叫時機**——只在「進機台前」「推流就緒後」「大廳模式」三個點各跑一次，中間三段沒人看：點卡片那一下、等推流的迴圈、截圖前等的那幾秒', 'fix(UI 截圖)：這三段冒出彈窗的症狀分別是「點了但還停在大廳」「`Game surface not ready`」「拍到被蓋住的畫面」——**三種訊息都不會提到彈窗**，所以一直被當成別的問題在查', 'feat(UI 截圖)：**進機台 → 等推流 → 截圖前延遲，整段掛看門狗**，每 0.7 秒看一次；序列化、有次數上限，截圖前一定先 stop 並等它跑完（否則會拍到「正在被點掉」的瞬間）', 'feat(UI 截圖)：**看門狗只點「已確認用途」的彈窗**（CodeX 建議）——面額選單、Tips 錯誤框、純提示框。沒見過的**不點**，把內容跟著那張截圖一起回報。理由：一次性關一下跟每 0.7 秒關一次，風險不是同一件事', 'fix(UI 截圖)：**`ensureUiScreenshotLobby()` 原本無條件關彈窗**，繞過了畫面上的「自動關閉面額彈窗」開關（CodeX 指出）。使用者關掉開關是想看彈窗長什麼樣，結果這條路照樣幫他關', 'fix(UI 截圖)：**等待期間關掉錯誤框之後要重新確認推流**才算數——直接往下走會拍到黑畫面而狀態寫 `ok`', 'refactor(UI 截圖)：彈窗邏輯搬到 `server/uat-runner/ui-popup.js`（已加進 `AGENT_SOURCE_WHITELIST`）。原本寫在 `agent-runner.ts` 裡驗證腳本碰不到，要驗只能再抄一份——那等於測試在驗自己', 'test(UI 截圖)：`scripts/ui-checks/ui-popup-dismiss.mjs` 17 條——延遲出現／連續兩層／未知 Confirm 不點／設定生效，加上「裸 Confirm 字樣不點」「中獎彈窗不得點到 PLAY NOW」兩個反例。突變逐條驗過，紅的都是對應的那幾條'] },
  { version: '4.251.3', date: '2026-09-21', changes: ['test(UI 截圖)：**補上「開始截圖」那個入口的畫面→request 驗證**（CodeX 指出：上一版只攔 `/scan-lobby`，但「開始截圖」是另一段自己組 body 的程式碼，只驗掃描等於放掉一半）。`ui-screenshot-clienttype-ui.mjs` 從 6 條變 8 條，兩個入口都驗', 'test(UI 截圖)：**突變證實這個缺口是真的**——只把 `/start` 那段的 `clientType` 拿掉，**前 6 條全綠、只有 `/start` 那兩條紅**。上一版的 6 條確實抓不到這半邊', 'test(UI 截圖)：`/start` 的攔截刻意回 `ok:false`，免得前端進入「執行中」狀態讓按鈕變成「停止」，後面的斷言就點不到「開始截圖」了', 'docs(UI 截圖)：第三層（agent 收到之後有沒有真的走 DOM／Cocos、有沒有取得機台清單）仍然只能實機跑；`browser has been closed` 也仍是另案'] },
  { version: '4.251.2', date: '2026-09-21', changes: ['test(UI 截圖)：**補上「畫面 → request」那一層**（CodeX 指出上一支驗的是 API→中控→agent，沒碰到畫面，不能叫端到端）。`scripts/ui-checks/ui-screenshot-clienttype-ui.mjs`——真瀏覽器開真產品頁，點真的「客戶端」與「掃描大廳」，攔截送出去的 request 看 body。6 條全過', 'test(UI 截圖)：**突變的結果正好證明 CodeX 的論點**——把前端送出時的 `clientType` 拿掉，4 條 request 斷言全紅，**但兩條「畫面上選中的是 X」維持綠**。畫面渲染正確跟送出去的值正確是兩回事，只截圖根本抓不到', 'docs(UI 截圖)：文件改成三層對照表（畫面→request 已驗／request→agent 已驗／agent→執行分支 未驗），把沒驗到的那層明白標出來，不含糊帶過'] },
  { version: '4.251.1', date: '2026-09-21', changes: ['test(UI 截圖)：**補上真正的派工驗證**（CodeX 指出上一版驗得不夠）。上一版我只截了兩張「畫面上長對了」的圖就說驗過了——**那只證明控制項畫得出來，沒證明派工真的照著選的走**', 'test(UI 截圖)：`scripts/ui-checks/ui-screenshot-clienttype-dispatch.mjs`——冒充 agent 接上真的 `ws://<host>/ws/agent`，打真的 `/scan-lobby` 與 `/start`，斷言 agent 收到的訊息裡 `clientType` 就是送進去那個。7 條全過', 'test(UI 截圖)：**突變驗過**——把中控改回「網址有 `platform=pc` 就強制 pc」，第 1、4、5 條變紅（第 1 條正是這個 bug 原本的形狀）。紅在斷言上，不是 runner 自己壞掉', 'docs(UI 截圖)：**修正說法**——不能說「已經完全沒有網址判定」。正確範圍是「有帶 `clientType` 時才完全不看網址」；舊版 server 沒帶的那條退路仍會看主機名，未知主機還是當成 H5，這是相容限制而不是判斷結果', 'fix(UI 截圖)：退路的 warn 改成印出主機名，且未知主機會明說「這是退路的預設值，不是判斷結果」'] },
  { version: '4.251.0', date: '2026-09-21', changes: ['fix(UI 截圖)：**H5 一直被當成 PC 跑。**判平台的那行是 `/osm-pc|[?&]platform=pc/` 打整條網址，但 H5 的正式網址本身就帶 `&platform=pc&device=mobile`——於是每一次 H5 都命中 PC 分支，跑去讀根本不存在的 Cocos 場景樹，在 `pcWaitLobby` 空等 60 秒，畫面上只看到 `page.waitForTimeout: Target page, context or browser has been closed`，完全看不出是走錯分支', 'feat(UI 截圖)：**改成使用者自己選（使用者拍板）**——資料來源卡片最上面新增「客戶端」H5 / PC 兩選一，掃大廳與截圖兩段共用同一個值，**不再從網址推**。預設 H5', 'feat(UI 截圖)：選的跟網址主機對不上時（例如選 PC 但網址是 `osm-h5-prod`）會在欄位下方黃字提醒，但**不會自動幫你改**——自動修正就等於又回到猜', 'fix(UI 截圖)：舊版 server 沒帶 `clientType` 時的退路改成**只看 hostname 不看 query**（CodeX 建議），而且會 `console.warn` 印出來；不默默當成 H5 或 PC', 'refactor(UI 截圖)：截圖流程原本三處各自呼叫 `isPcClientUrl()`，其中一處還是拿導頁後的 `page.url()` 去判——同一個 run 可能有三個答案。改成整個 run 只判定一次', 'chore(UI 截圖)：`ui_screenshot_runs.options` 會一併記下這次用的 `clientType`，之後查歷史才知道當時跑的是哪一套'] },
  { version: '4.250.0', date: '2026-09-21', changes: ['🚨 **fix(對帳台)：獎池還是不會自動刷新——我上一版的修法自己壞掉。**把「每兩拍打一次」寫成 effect 內的區域變數 `tick`，但那個 effect 的相依含 `rows`，而 `rows` 每 5 秒輪詢都會換新的，**effect 每 5 秒被拆掉重建一次**，`tick` 跟著歸零，於是 `tick % 2 === 0` 永遠不成立', '⚠️ **教訓：在會被頻繁重建的 effect 裡放計數器，等於沒有計數器。**改成獨立的 effect、自己一個 10 秒 interval，相依只有 env／時間窗／範圍。實測停在頁面上 32 秒會打 3 次（先前是 0 次）', '🚨 **局號配不出來：不是還沒修好，是那幾段本來就沒有唯一答案。**池裡混進**不是我們的注**時（實測池 81 筆 / 我們的局 75 筆），`newcoinin − total_bet` 根本不是常數——每來一筆別人的注 offset 就 +一個注額。「找一個常數 offset」這個模型在那種段落上不成立', '⚠️ **我試了兩種救法，兩種都沒有鑑別力，都不寫進來。**① 用時間的一致性當平手裁判：兩個候選的離散度 15,844ms vs 15,971ms、12,000ms vs 16,359ms——雜訊。② 用時間投票估每段偏移再做單調配對：票數 6:6、5:4，而且**已知正確的那幾段反而只配到 58/66**。看起來聰明但分不出來的規則，只會把「不知道」包裝成「知道」', '✨ 所以改成**把原因寫在畫面上**：哪幾段配不出來、是「有別人的注混進來」還是「池變動還沒拉齊」（兩個方向的成因完全不同）。⚠️ 這個差額本身就是有用的訊息——池比局多，代表那台機台上有別的帳號在打', '📊 現況：能配的照樣精確（本機 8 段裡 4 段全配上、offset 常數且與獨立錨點一致），配不出來的留白並說明。不再猜。'] },
  { version: '4.249.0', date: '2026-09-21', changes: ['✨ **告警改成「完整局號 ＋ 完整時間」，不再印「第幾局」**（使用者提議）。理由很實際：局號可以直接貼進後台查那一局，而「第 N 局」既查不了、兩邊的計數又不是同一個（前端數的是第幾次 spin，後台數的是 `spin_index`）', '⚠️ 時間改成**事件本身的時間**（後台下注時間優先），不是 `detectedAt`——後者是「我們什麼時候發現的」，跟這一局什麼時候打的可以差很多。「9 小時前」保留在括號裡當急迫度', '⚠️ 時區**釘死 Asia/Taipei**（跟 `shared.ts` 的日結同一個約定）：這則訊息是伺服器產的，跟著機器時區走的話，換一台部署就整批偏 8 小時，而畫面上完全看不出來', '🚨 `recon_finding` 新增 `orderId` 欄。`begin_signal_suspect` 的 refId 是 spin id，而那筆 spin 因為被判成「沒起注」所以 `recon_spin.orderId` 是空的——但我們**其實知道是哪一局**（就是靠它才判定 suspect 的）。沒有這一欄只能印「尚無局號」，那是**假的不知道**', '⚠️ 真的查不到局號的（例如掉單，後台到現在都還沒有那一局）改印「（尚無局號）」——留白會讓人以為是漏印了', 'test: `notify-finding-join.test.mjs` 擴到 11 項，多守「事件時間不是偵測時間」與「finding 自己記的局號優先」'] },
  { version: '4.248.0', date: '2026-09-21', changes: ['🚨 **fix(告警)：對帳告警指到別台機器、而且同一局重複四次。**使用者回報「為什麼有包含其他的機器」。`recon_finding.refId` 有兩種意思——`refType=spin` 是 `recon_spin.id`（數字），`refType=round` 是**後台局號**（`897-BIGFULINK-2065|6AB02E83089`）。查詢卻無條件 `CAST(f.refId AS INTEGER)`，SQLite 把局號變成 `897`，然後 join 到 id=897 那一筆**毫不相干的 spin**', '⚠️ **錯得很有說服力**：格式正常、數字看起來合理，唯一的線索是「四筆不同的局顯示成同一個第 N 局」。實際查下去，那四筆全都是使用者自己那台——**一台別人的機器都沒有**', '✅ 改成 `refType=round` 走 `recon_backend_record` 的局號 join，拿得到正確的 gmid 與後台 `spin_index`', '🚨 **機台名稱兩邊不統一也是「多一台」的來源**：spin 那側叫 `BIGFULINK`、後台那側叫 `897-BIGFULINK-2065`，同一台被算成兩台，標題就寫「2 台」。改成用 gmid 反查我們自己的叫法，統一之後標題直接顯示 `BIGFULINK`', '✨ 告警卡可讀性（使用者說「不夠直覺」）：每一組加一句**這是什麼意思**（例如「餘額變化 ≠（派彩 − 下注）」）、標題帶出涉及哪幾台、`unobserved` 的金額改標「下注」而不是「差額」（那不是差異是注額）、序號標明「後台第 N 局」（跟前端的第幾次 spin 不是同一個計數）', '⚠️ 補上兩個原本沒有中文名稱、畫面直接印代號的分類：`begin_signal_suspect` → 「begin 訊號可能失效」、`late_arrival` → 「晚到（後台紀錄遲到才回綁）」', 'test: `scripts/ui-checks/notify-finding-join.test.mjs` 7 項。**SQL 直接從原始碼抽**（抄一份的話改了程式測試還是綠的），並附反例：同一份資料用舊查詢確實會把兩筆都指到 JJBXGOLD 第 78 局', '⚠️ 踩到一次：SQL 註解裡寫了反引號，而那段 SQL 在 JS 樣板字串裡——反引號把字串提前結束，整支 tsc 炸掉'] },
  { version: '4.247.0', date: '2026-09-21', changes: ['🚨 **fix(對帳台)：LuckyLink 獎池那一塊根本沒在輪詢**。使用者回報「停留在對帳表上，獎池不會跟著刷新，必須重新整理頁面」。5 秒的輪詢裡只有 overview／逐筆／告警三支，**`loadPools()` 從來不在裡面**——池值、水位、逐筆明細全部停在進頁面那一刻，而畫面上**完全看不出資料是舊的**', '⚠️ 修法是把它加進輪詢，但**每兩拍才打一次（10 秒）**：`/pools` 一次要算水位、不符明細、跨源比對、上下分、機台總覽，比 overview 重得多，跟著 5 秒打等於加倍負載', '✨ **獎池逐筆明細改成最新的在最上面**（使用者要求）。⚠️ 「累積增加」仍然是從這個窗的第一筆算到該列為止的值，所以往下看會遞減——那是對的，不是算錯，表頭已標「時間 ↓ · 新的在上」', '🚨 **fix：局號整段配不出來（使用者回報 16 筆配到 0 筆）。**原本要求「段內池列數 == 局數」才推得出 offset，但後台紀錄是每 15 秒增量拉的，**跑測當下必然有幾局還沒拉到**；只要差一筆，整段就一個局號都沒有——而同一台的回填率還顯示 90%，兩個數字互相矛盾', '✅ offset 改成**掃候選取最高命中**（候選＝段內頭尾各取幾筆池列與局兩兩相減），不再依賴筆數相等。⚠️ 仍要求最高的比第二高的多——並列代表分不出來，**留白不猜**', '✨ 明細 API 多回一份**每段的配對診斷**（局數／池列數／offset／命中數／推不出來的原因）。沒有它的話，「一筆局號都沒有」的三種原因（後台還沒拉到／兩端對不齊／根本沒有這台的局）長得一模一樣，**遠端環境更是查都查不了**'] },
  { version: '4.246.0', date: '2026-09-21', changes: ['🚨 **fix(agent)：Local Agent 起不來 —— `Cannot find module .../uat-runner/expr.js`。**使用者在 Mac 上用 spug 環境裝 agent 時回報。`expr.js`（算式求值）與 `dangerous-actions.js`（危險操作守衛）被 `block-engine.js`／`backend-recorder.js` 靜態 import、`pc-node-hittest.js` 被 `frontend-engine.js` 靜態 import，三個都**沒加進 `AGENT_SOURCE_WHITELIST`**', '⚠️ **少一個檔案 agent 會在 import 當下整支炸掉**（不是執行到那行才失敗），而且錯誤只出現在那台的 stderr，server 這邊一點徵兆都沒有。這是同一種壞法第四次發生（前三次：`net-capture.js`／`pinus-probe.js`、`detect-manual.js`、`lib/pc-cocos.ts`／`lobby-popup.js`）', '🚨 **真正的問題不是守門不夠好，是沒人會去跑它。**`scripts/ui-checks/agent-source-closure.mjs` 早就抓得到這個。所以把它接進 `build:server`——**漏加檔案就建置不過去**，結構上送不出有缺漏的 agent 包', '✅ 順手把那支守門的已知盲點補掉：`agent-runner.ts`（H5/PC 派工的主程式）2026-09-18 因為閉包會走到 `shared.ts` 而暫時沒納入，重跑發現**那條路徑已經不會走到了**，正式納入（檢查節點 16 → 44）。這次漏掉的 `pc-node-hittest.js` 正是只有涵蓋這條路徑才抓得到', 'test: 突變驗證——把 `expr.js` 從白名單拿掉，守門確實轉紅（exit 1），還原後恢復綠燈'] },
  { version: '4.245.0', date: '2026-09-21', changes: ['🚨 **fix(uat)：錄好的 TC 腳本不會跟著 git 走，別台根本看不到。**使用者回報「製作好的 TC 腳本沒有推上來」——不是漏推，是**它本來就不走 git**：腳本存在各環境自己的 `server/data.db`，而那個檔案在 `.gitignore` 裡（裡面有執行紀錄與帳號資料，本來就不該進版控）', '✨ 比照 `uat-tc-steps-seed.json` 的做法補上 `server/uat-recorded-scripts-seed.json`：開機時用 `INSERT OR IGNORE` 補齊「這個環境還沒有的那幾份」。⚠️ 是 `INSERT OR IGNORE` 不是 upsert——**已經在當地的一律不動**，否則會悄悄蓋掉別人在那台改過的內容', '⚠️ 種子只收**範本**（標題以「範本：」開頭），個人錄製屬於那台機器的工作現場，整包同步過去只是噪音。要全部匯出用 `node scripts/export-uat-recorded-seed.mjs --all`', '✨ 新增 `scripts/export-uat-recorded-seed.mjs`（匯出）與 `scripts/ui-checks/uat-recorded-seed.test.mjs`（9 項）。測試在暫存 DB 上真的跑一次補種，守的是「第二次不會再寫」與「**當地改過的內容不會被種子蓋回去**」', '📦 這次帶上去的兩份範本：`匯出檔與畫面數據比對（Egm DayCount）`（15 步）與 `跨頁面三方比對（Daily Dashboard ↔ Egm DayCount ↔ 匯出檔）`（26 步）'] },
  { version: '4.244.0', date: '2026-09-21', changes: ['✨ **feat(對帳台)：獎池逐筆明細**。每個 Level 右邊一顆「明細」，展開後看得到每一次投注把池推高多少——投入額變化、本筆增加、**累積增加**、池值 before→after、驗證，可切「只看我的機台 / 整個 Level」', '🚨 **摘要刻意放兩個數不是一個**：「累積增額（窗內）」與「池淨變化」並排，兩者相等才代表這段期間只有投注。**差很多通常是中獎歸零或溢流**——只給一個數字會把這件事藏起來', '✨ **明細每一列標出投注局號**（滑過看得到完整局號與 `spin_index`）。⚠️ **池變動報表本身沒有局號**，這是配上去的，畫面上有寫明', '🚨 **第一版用時間配，整段偏移一格（已推翻）**。我還「量」過命中者的時間差（中位 10ms、p99 398ms）說它很準——**那是選擇效應，配不上的根本沒進統計**。用名次配對重量：真實時間差中位 **−11.6 秒**，233 對裡 195 對在 ±750ms 外，時間法「唯一命中」198 對裡只有 37 對是對的', '✅ 改用**投入額計數器**當鍵：池的 `newcoinin` ↔ 後台該局的 `total_bet`，同一段只差一個常數；時間只用來分段（重新進機台會歸零重算）。⚠️ offset 也不能用時間推——第二次踩同一個坑，改用**名次配對且整段 offset 必須相同**（自我驗證，配錯會散掉）', 'test: 獨立錨點驗證——每段第一列池變動的 `oldcoinin`（開打前的計數器）與名次法算出的 offset **三段全相同**；跑測視窗 233 筆全配上、0 不一致、0 歧義', '✨ **feat(AutoSpin 對帳)：注額來源改造**。注額改用「完整流水裡 begin 正前方那一則 end」相減（相鄰性），並把 `historyListReq` 從守門員升級成**注額來源**：涵蓋已確認（上一批最新筆仍在名單內＋新增筆數 ≥ 起注局數）且 bet 全同值才推定，標 `betSource=history_uniform`', '📊 實跑 NWR2065 140 次 spin（起注 72 局）：注額覆蓋 **0% → 66/72 = 91.7%**（推定 55、相鄰性 11），**58 筆已逐筆核對與後台一致**、AMBIGUOUS 0。⚠️ 不可延伸成「66 筆都驗過」', '🚨 **已知限制**：BIGFULINK 這種機一局送**三則** moneyNtc（begin(B) → end(B) → end(B+贏分)，下一局 begin = B−88），相鄰性在這種遊戲上**算不出正確注額**，靠戰績推定撐起來', '♻️ 守門語意反轉：**還沒收到戰績時一律當未知**（未知現在會排隊等推定補上，而放行的代價是 session 開頭那幾局送出算錯的值）', '⚠️ `recon_spin` 新增 `betSource` 欄——`moneylog_adjacent`（逐局實算）與 `history_uniform`（同質推定）**可信度不同，報表不可合併成一個覆蓋率**。另修 upsert：未知在 DB 是 **0** 不是 null，只用 `COALESCE` 擋不住補登重送把值洗成 0', '🐛 fix(UI)：LiveLedgerTab 兩處寫成 markdown 的 `**…**`，JSX 不渲染，畫面上是字面上的星號', '⚠️ `/api/autospin/live-ledger/*` 是**代理到 toppath-worker**——只重啟 toppath-server 不會生效，兩個都要重啟'] },
  { version: '4.243.0', date: '2026-09-20', changes: ['🚨 **fix(changelog)：更新日誌的 `feat(uat)` 色塊不見了，而且開頭印出一堆 `**`。**使用者回報。原因在**讀的那一端**：認標籤的規則要求「第一個字元就是 feat」而且「冒號是半形」，但實際寫出來的是 `✨ **feat(uat)：…**`——開頭多了 emoji、外面包了 `**`、冒號是全形，三個條件同時被打破。那一行整個掉進「沒比對到」的分支，而那個分支不處理任何行內語法，所以星號原樣印出來', '⚠️ **修的是解讀端，不是那幾百筆日誌**：改日誌會把內容的重點標示全部洗掉。現在容許開頭 emoji（保留顯示在色塊前）、容許 `**` 包住、半形全形冒號都收，並真的渲染 `**粗體**` 與 `` `程式碼` ``', '♻️ **同一條規則原本在兩個檔案各寫了一份**（彈窗一份、整頁一份，連顏色表都各一份）。抽成 `features/changelog/entry-format.ts` ＋ `ChangeLine.tsx`，兩邊 import 同一份', '🚨 **我自己寫的第一版 regex 會讓整頁卡死。**認 emoji 那組寫成「非英數」——而 JS 的 `\w` 只有 `[A-Za-z0-9_]`，**每個中文字都算非英數**，那一組會吃掉整句中文，加上 `(X+ Y*)+` 的形狀就是災難性回溯。⚠️ **9 項單元測試全過，拿真的 756 行日誌一跑就卡死**——短樣本永遠碰不到', 'test: 新增 `changelog-format.test.ts` 9 項 ＋ `changelog-render-all.mjs`（把 `version.ts` 裡**每一行**都真的渲染一次，守「跑得完／內容一字不差／不能殘留 `**`」）。**5 種注入全部轉紅**，其中「回溯爆炸」那個是靠測試逾時卡住判定的', '⚠️ test: 第一輪注入結果是假的——`.test.ts` 用了無副檔名的 import，plain node 會 `ERR_MODULE_NOT_FOUND`，而突變測試把那個錯誤當成「測試紅了」，於是每個突變都「通過」。補上 `.ts` 副檔名後重跑才是真的。**檢查腳本自己也會安靜地給出看起來合理的錯誤答案**'] },
  { version: '4.242.0', date: '2026-09-20', changes: ['✨ **feat(uat)：新增 `press_key` 積木**（Space／Enter／方向鍵…）。⚠️ 按之前會先點一下**畫布中央偏上**讓焦點回到頁面——Cocos 是掛在 document 上聽鍵盤的，不點的話事件會被吃掉、症狀是「按了完全沒反應」；點偏上是為了避開下方那排下注／帶入按鈕（那些會動到餘額）', '✨ **PC 機台內下注流程已自動化並回寫**：`play_btn1`（帶入額度）→ 空白鍵／Enter 轉動。實測 WS：帶入是 `dealGMActionReq {actionid: 6, isspin: 0}`、轉動是 **`{actionid: 7, isspin: 1}`**——跟 H5 的 SPIN 同一個 actionid', '🚨 **PC 的轉動沒有按鈕節點。**帶入額度之後場景樹**也沒有多出任何 spin 節點**（跟 H5 的 `.btn_spin` 完全不同），所以 PC 的 SPIN **只能靠鍵盤**。這也正好對上 TC「SPIN功能 > 可以用鍵盤空白鍵、Enter可觸發」', '⚠️ **這份腳本能證明的是「操作做得出來」**，「server 真的收到 spin」那一層的證據在 `pc-bet-flow-recon.ts` 的 WS log 裡——UAT 積木目前**沒有 WS 斷言**，別把截圖當成 WS 證據', '⚠️ 又踩一次：**要 import `lib/pc-cocos.ts` 的驗收腳本必須寫成 `.ts` 用 tsx 跑**，`.mjs` 會在載入當下 ERR_MODULE_NOT_FOUND'] },
  { version: '4.241.0', date: '2026-09-20', changes: ['✨ **feat(uat/pc)：側邊欄三頁已可自動驗**（Reward Points／News／Jackpot Video），三筆 TC 已回寫。節點是實測 diff 出來的：`btn_points`→`rewardpoints`＋`level`、`btn_news`→`news`、`btn_jackpot`→`jpmoment`＋`jpMomentItem`', '⚠️ `btn_recents`（Recently Played）與 `btn_favorite`（My Favorite）**點開後只多出機台卡片節點，沒有頁面專屬的節點**，所以沒有穩定的斷言目標——那兩組 TC 講的又是「排序」（要人眼），先不做', '⛔ **H5 的 Lucky Bonus 寶箱現在大廳上根本沒有**：掃遍整頁只找得到名字含 Lucky／Treasure 的**遊戲**，沒有寶箱本體（幾小時前的截圖還有）。那是活動型功能，**要活動開著才會出現**——T-A-006 那三條等活動再測'] },
  { version: '4.240.0', date: '2026-09-19', changes: ['📌 **後台查到：預約上限是「每款遊戲」算的，不是帳號總量。**`Game Setting → Machine Reservation Limit`（QAT）：RISINGROCKETS=1、BULLBLI=1、JJBX=1、coincombo=0、JJBXGRAND=0。**所以「預約達上限」不用改後台就測得了**——我原本以為要預約 50 台（那個 50 是 H5 面板上的帳號層級剩餘次數，兩者不是同一回事）', '🚨 **H5 大廳的 `.grid-item` 是「機台卡片」不是「遊戲卡片」。**要找同款的第二台時我直接挑清單上第一張非目標的卡，結果挑到隔壁款（JJBX）——上限是每款算的，換了款就打不到上限，整個測試白做', '🚨 **有預約在身上時，Quick Join 會把你送回你預約的那一台**（正確行為，但會讓「進另一台」的測試原地踏步：X 與 Y 變成同一台，Join 永遠是灰的 `join-unable`）', '🚨 **「找不到 `.cancel-btn`」在面板沒開時什麼都不代表。**我兩次把它當成「沒有預約」，實際上有一筆掛著——`.reserve` 入口只在機台內，人在大廳時根本點不到。新增的 `h5-reserve-cleanup.mjs` 每次都會先進機台再檢查', '⛔ 「預約達上限可替換」還沒驗完：機制與後台設定都確認了，缺的是**穩定地找到同款的第二台空機**（大廳一次只渲染幾張卡，要捲動或走機台列表）。剩這一步'] },
  { version: '4.239.0', date: '2026-09-19', changes: ['✨ **跨帳號預約實測**（A 預約、B 在大廳看）：新增 `h5-reserve-two-account.mjs`。**這種 TC 現在的 UAT 積木做不到**——一次執行只有一個瀏覽器一個帳號，所以它是獨立腳本、產出證據而不是回寫判定。要讓 studio 能表達，得加「第二個瀏覽器」的能力', '🚨 **發現（待確認是不是 bug）：A 預約並離開機台後，B 在大廳看到的卡片仍只有 `occupied`，找不到任何 `reserved` 的標記。**而那筆預約**確實是存在的**（事後清理時在 Reserved 分頁抓到 1 筆並取消掉）。TC 要求「大廳機器的狀態有即時更新（Join、Occupied、**Reserved**）」——**Reserved 這一態我沒看到**。也可能標記不是走 class（例如換圖），需要人眼確認', '🚨 **`.reserve` 入口只在機台內，人在大廳時點不到。**所以「跑完在大廳才收尾」是收不掉預約的——實測漏過一次，而且我差點把「找不到 `.cancel-btn`」當成「沒有預約」。**面板沒開的時候，命中 0 什麼都不代表。**新增 `h5-reserve-cleanup.mjs`：先進機台再開面板，把名下所有預約清掉', '⛔ **做不了的兩條，原因寫清楚**：①「預約達上限時替換」——面板顯示剩餘 **50** 次，要打到上限得先在後台把上限調小；②「handpay／KYC」那組要真的觸發 handpay（硬體或後台），前端做不到'] },
  { version: '4.238.0', date: '2026-09-19', changes: ['✨ **feat(uat)：H5 預約完整流程已自動化**（使用者同意真的預約一台再取消）：Reserve Now → 再開面板 → Reserved 分頁看得到那一筆 → Cancel 取消。24 步全過，兩筆 TC 已回寫，**跑完確認 Reserved 分頁是空的、沒有留下 24 小時的佔用**', '⚠️ **Reserved 分頁上要點的是 `.cancel-btn` 本身，不是外層的 `.function`。**那個容器的文字是「JoinCancel」（子元素串起來的），用「文字含 cancel」去找會**先命中容器**，點下去等於點在兩顆按鈕中間的空白處——**取消不掉，而且完全不報錯**。第一輪就是這樣以為取消了', '⚠️ Reserved 分頁的一筆長這樣：`.join-btn.join-unable`（Join，灰的）＋ `.cancel-btn`（Cancel）。預約成功後**面板會自己關掉**，要再點一次入口才能切到 Reserved 分頁', '⚠️ 預約相關腳本**中途失敗時可能留下預約**——腳本最後一定要有取消那幾步；真的中斷了請手動到 Reserved 分頁按 Cancel'] },
  { version: '4.237.0', date: '2026-09-19', changes: ['🚨 **fix(h5)：有預約資格的帳號退不出機台。**按 Quit 跳出來的不是一般 Tips，而是**預約視窗**——TC 原文早就寫了「右上Quit、下方Cash Out 離開正常（**有預約資格會跳預約視窗**）」。那個視窗有**兩顆**按鈕：左邊灰色 **Exit To Lobby**、右邊黃色 Reserve Now。我一路在按右上角的 ✕＝**取消退出**，於是「Quit → 關視窗 → Quit → 關視窗」無限繞到逾時，位子一直卡著', '✅ 退出流程改成**優先按「Exit To Lobby」**（完全相等比對，**絕對不碰 Reserve Now**——那會把機台保留 24 小時，收不回來）。實測：按 Exit To Lobby → 下分 Confirm → 位子放掉', '⚠️ 找那顆 ✕（`.box-close`）也繞了路：`elementFromPoint`**單數**只會回最上層的 `.bg`，要用 **`elementsFromPoint`（複數）** 才看得到疊在上面的它。而且 `.box-close` **同時也是 Tips 確認框的關閉鍵**（同一家族 `.box-title`／`.box-content`／`.box-end`／`.box-close`），所以關面板的動作**一定要排在按 Confirm 之後**，否則會一直把要確認的框關掉', '✨ 新增 TC 腳本「有預約資格時 Quit 會跳預約視窗，Exit To Lobby 可離開」（17 步全過，已回寫）。⚠️ 由 Quit 觸發的版本**按鈕 class 跟從 `.reserve` 入口開的不一樣**（入口版只有一顆 `.reserve-btn-long`），所以驗的是 `text=Exit To Lobby`'] },
  { version: '4.236.0', date: '2026-09-19', changes: ['✨ **feat(uat)：H5 機台內「預約 Reserve」頁面已可自動驗**（使用者把 `osmel002` 的預約權限開起來了）。入口 `.reserve`、面板上 `.reserve-btn-long`（Reserve Now）與 `.reserved`（Reserved 分頁）。TC 已回寫', '⚠️ **只開面板、不按 Reserve Now。** 真的預約下去會把機台保留 24 小時、別人用不了，而「Cancel Reservation」的選擇器**還沒量到**——收不回來的副作用不留給使用者。要做完整的預約→取消流程，得先量那一段', '🚨 **已知缺口：預約面板開著時退不出機台。**面板蓋住整個畫面，Cash Out 與 header 都點不到，退出流程會對著被蓋住的 Quit 重複點到逾時。面板的關閉鍵**不在 `.my-dialog` 底下**（`elementFromPoint` 問到的是 `.bg`），Escape／再點一次入口／`.closeBtn`／Quit 四種都關不掉', '⚠️ 已加「退不出去就重新載入一次再退」的兜底，但**這一次仍然沒退成功**（重載後 Cash Out → Confirm → Quit 還是卡住）。事後再查時帳號已經在大廳——位子最後有被放掉，但**那不是我們退出來的**，所以 log 上會報「退出失敗」。這個缺口先照實留著，不假裝修好了'] },
  { version: '4.235.0', date: '2026-09-19', changes: ['🚨 **fix(uat)：從區網 IP 開這個工具時，每一份腳本都顯示「0 區塊」、編輯器說「還沒有步驟」。**根因是 `crypto.randomUUID()` **只在安全情境（HTTPS 或 localhost）存在**——從 `http://192.168.x.x:3000` 開的時候它不存在，`createStep()` 一呼叫就丟錯，而 `parseSteps()` 外面的 try/catch 把**整份步驟吃掉變成空陣列**。實測：localhost `isSecureContext: true`、區網 IP `false`', '🚨 **而且這會吃掉資料**：在那個畫面按「儲存腳本」會把空陣列存回去，**真的把步驟清掉**。TC 綁定讀得出來是因為它沒走 `createStep`——所以畫面看起來「只是步驟不見了」，很容易以為是顯示問題', '⚠️ **我先前把這個誤判成「分頁開太久、F5 就好」**，那是錯的。真正的分辨方式：localhost 正常、換成區網 IP／隧道就壞', '✅ 改用 `newStepId()`：有 `randomUUID` 就用，沒有就退到 `getRandomValues` 湊 UUID，再沒有才用時間戳＋亂數。截圖裁切的 `cropId` 同一個問題一起修', '✅ 新增 `step-id-insecure-context.test.ts`（8 項）：**把 `crypto.randomUUID` 拿掉再測**——只在正常環境測的話這條永遠是綠的，等於沒守到。注入「改回舊寫法」會轉紅', '✅ 部署後用區網 IP 實測：畫面上的區塊數跟 localhost 一致（10／8／10／8／14／9）'] },
  { version: '4.234.0', date: '2026-09-19', changes: ['✨ **feat(uat)：錄製器現在會錄捲動了。**原本只聽 click 與 change——「錄的時候往下捲了一段才點到」**完全不會被錄下來**，重播時畫面停在最上面，症狀是「錄的時候好好的，跑起來找不到元素」（`.footer-top` 這種更狠：**捲下去才存在**）', '⚠️ **停下來才錄一顆**（300ms 去抖動），錄的是**絕對位置**（`to:N`）不是位移——重播時內容長度不見得一樣，位移會落在別的地方。小於 40px 不錄（那是回彈，不是使用者在捲）', '🚨 **不能「最後一個發事件的容器就是它」。**一次滑動會有好幾個巢狀容器跟著發 scroll，取最後一個會錄到**根本沒動的那個**——第一版就錄成 `to:0` ＋ 一長串 `nth-of-type` 選擇器，重播當然什麼都沒發生。改成取**這一輪位移最大**的那個', '⚠️ **沒有 class 的容器不寫選擇器**：`describeStep` 會退回位置式選擇器（`div:nth-of-type(3) > …`），換個版本就指到別處。寧可不寫，讓 `scroll` 積木自己找捲得動的容器', '✨ `scroll` 積木新增 `to:<N>`（絕對位置），錄製與重播用同一種表示法', '✅ 真站台驗收 5/5：有錄到、只錄一顆、是絕對位置、錄到的是**真的在捲的那個容器**、而且**錄到的那顆重播得動**（2476 → 2476）', '⚠️ **誠實說明驗到哪**：這個版面在 harness 裡**滑鼠滾輪、拖曳、CDP 觸控都推不動**，所以刺激改用「直接設 scrollTop」。驗到的是「捲動事件發生時會不會被錄、錄的東西能不能重播」——**沒有**證明真人在這個版面滑得動', '🚨 **`frontend-recorder.js` 回傳的是要注入頁面的整段字串（包在 template literal 裡），裡面一個反引號都不能有**——放了會讓字串提前結束，錯誤訊息是 `Unexpected identifier`，完全指不到真正的位置。這次踩了一次，已在檔案開頭寫明'] },
  { version: '4.233.0', date: '2026-09-19', changes: ['🚨 **fix(pc)：`pc_scroll` 會捲錯清單，而且回報成功。**排行榜頁開著時它去捲**被蓋在底下的大廳清單**（`ScrollView-gms`），log 寫「捲到 50%」——但排行榜的 `item-jp` 位置 **298 → 298，完全沒動**。指定 `ScrollView-jp` 之後才真的捲得到（298 → -176）。**這是最糟的一種假通過**：積木綠燈、畫面沒動', '✨ `pc_scroll` 新增「清單節點」欄位（`selector`）：不填＝大廳那份；填了卻找不到＝**明確失敗**，不會偷偷改捲別的。log 也改成印出**捲了哪一個 ScrollView、位置從多少到多少**，人一眼看得出有沒有真的捲到東西', '✨ 兩筆滑動加載的 TC 已回寫：H5「JP 排行榜滑動加載」、PC「Ranking List 滑動加載」', '⚠️ **排行榜的資料列不是 `.table-item`**（那是投注明細的），是 **`.table_body_jackpot`**——第一版就這樣紅了。同樣叫「表格」，class 並不共用', '📊 目前覆蓋：H5 14 份、PC 7 份腳本，約 31 筆 TC'] },
  { version: '4.232.0', date: '2026-09-19', changes: ['✨ **feat(uat)：新增兩顆捲動積木 `scroll`（H5／DOM）與 `pc_scroll`（PC／Cocos ScrollView）。**H5 那顆支援 `top`／`bottom`／px 數字，填了 Selector 又不填數值＝把那個元素捲進畫面', '🚨 **H5 行動版不是 window 在捲。**直接 `window.scrollBy` 會**完全沒反應而且不報錯**——`scroll` 積木會自己找「真的捲得動」的那個容器（`scrollHeight > clientHeight` 且 `overflow-y` 可捲的最大那個），並把用了哪一個寫進 log', '✨ **`pc_scroll` 支援 `find:<節點>`：一路捲到那個節點進到視窗為止。**因為「捲到某個百分比」根本猜不準——實測 `how_to_play` 一開始在 (1188, **-1184**)，捲到 30% 反而跑到 -1568（更遠）；`find:` 則在 0% 就找到它 @(1188, 342)', '✅ 驗收 11 項全過，而且**位置真的有變才算過**（捲動最容易假成功：呼叫了、沒報錯、畫面沒動）。三種注入全紅：不存在的 selector／找不到的節點／不合法的比例', '✨ 用新積木補了兩筆 TC：H5「大廳往下滑，右下 Top 鍵出現」（`.footer-top` **只有捲下去之後才存在**）、PC「How to play 影片打得開」（點開後 `howtoplay_video` 才 active）', '⚠️ 驗收腳本自己也踩過一次順序坑：`.footer-top` 在捲回頂端之後就消失了，所以 `scrollIntoView` 那條要趁還在下面時驗', '📊 目前覆蓋：H5 13 份、PC 6 份腳本，約 29 筆 TC'] },
  { version: '4.231.0', date: '2026-09-19', changes: ['✨ **feat(uat)：再加 3 份腳本、6 筆 TC。**H5 大廳 Me（`.profile_tab_recently`／`.profile_tab_favourite`）、H5 JACKPOT Video（`.video-slider`／`.video-item`／`.account-content`／`.time-content`／`.switch-btn`）、PC 大廳側邊欄（Ranking List 與 History 兩頁打得開）', '🚨 **H5 下排導覽要「真實 pointer 事件」才點得動。**實測 `page.mouse.click(50, 844)` 對 Me **完全沒反應**，換成 `locator.click()` 就開了——`click` 積木走的正是後者，所以腳本沒事，但**自己寫 probe 時用 mouse.click 會得到「這個功能壞了」的錯誤結論**', '⚠️ PC 大廳側邊欄節點：`btn_home`／`btn_smallbet`／`btn_newport`／`btn_recents`／`btn_favorite`／`btn_points`／`btn_jackpot`／`btn_news`／`btn_rank`／`btn_history`，加上 `search`／`quick_join`／`quick_selection`。點 `btn_rank` 之後 `rank` 節點才 active、點 `btn_history` 之後是 `history`——這些都是 diff 出來的，不是猜的', '⛔ **`how_to_play` 在 1280x800 點不到**：它掛在每一列遊戲上，算出來的位置是 (1188, -1184)（在視窗外）。要驗它得先把那一列捲進畫面——目前沒有捲動積木，先跳過', '⛔ **H5 News 分頁沒有可用的斷言目標**：點開之後場景裡沒有新的 class 出現（內容可能是複用既有容器）。而且 TC 要點的新聞項目**點下去有機台就會進機台**，是有副作用的動作——先跳過', '📊 目前覆蓋：H5 12 份、PC 5 份腳本，約 27 筆 TC 走正式路徑回寫成功'] },
  { version: '4.230.0', date: '2026-09-19', changes: ['✨ **feat(uat/pc)：新增 `pc_click_node`／`assert_pc_node` 兩顆積木**，PC 機台內終於有東西可以驗。節點名是實測量到的（`pc-ingame-recon.ts`）：`btn-road`／`btn-favorite`／`btn-history`／`btn-rank`／`btn_cctv`／`btn_unmute`／`play_btn1~5`／`bet_btn1~5`。先比節點名稱、再比標籤文字（畫面上的字如 `CCTV`），**兩者都要完全相等**——模糊比對會點到隔壁那顆，而畫面上看起來只是「沒反應」', '✅ 真站台驗過 9 項，**兩種注入都轉紅**（驗不存在的節點／點不存在的節點）。PC 的 machine 群組四筆 TC（路書／最愛／History／Rank）走正式路徑**全部 PASS=true**', '✨ **feat(uat/h5)：機台內資訊列從「只截圖」升級成真的斷言**——`.gm-favor`（愛心）／`.machine-id`／`.game-id`／`.watch_count`／`.reserve`', '⛔ **`osmel002` 沒有預約權限**：點 `.reserve` 跳「You do not have permission to use this feature」。所以預約那幾條 TC 無法自動化，腳本裡只驗「入口在」、**不點**。要自動化得換一支在白名單內的帳號', '⛔ **機台內寶箱點不到**：它被「SELECT A DENOMINATION」托盤蓋住（`elementFromPoint` 問到的是 `.select-main`）。使用者裁示先跳過', '⚠️ `.btn_custom` **不是寶箱**，是遊戲規則頁（HIGHLIGHTS／PAYS／RULES）——照名字猜會猜錯', '📊 目前覆蓋：H5 10 份、PC 4 份腳本，約 21 筆 TC 走正式路徑回寫成功'] },
  { version: '4.229.0', date: '2026-09-19', changes: ['✨ **feat(uat)：H5 再加 4 份 TC 腳本（大廳各面板），全部實跑且回寫成功。**積分頁面（會員卡＋累積進度條）／JP 排行榜（All・Tier1・Tier2 ＋ 獎池）／投注明細（打得開**而且有資料列**）／大廳充值入口（會跳「離開本頁」確認框）。Lark 上五筆 TC 全部 **PASS=true**', '⚠️ **大廳入口的圖示沒有文字**（標籤是圖），只能用 class：`.header_btn_item_reward`／`.header_btn_item_ranking`／`.header_btn_item_history`／`.header_btn_item`（充值）。🚨 **`.header_btn_item_return` 絕對不要點**——那會離開 OSM 回 CP，回不來', '🚨 **第一版把 `.menu-item` 當成導覽列，那其實是 42 款遊戲的分類清單。**真正的入口是上排五顆圖示與下排五個分頁——我是看截圖才發現的，靠 DOM 猜不出來', '⚠️ 充值那份腳本**只按 Cancel、不按 Confirm**：按下去會真的離開 OSM 去充值頁，後面全部失敗，而且那是有副作用的動作', '⚠️ 投注明細那份**同時驗面板與資料列**（`.history_bg` ＋ `.table-item`）——只驗面板的話空清單也會過，而這條 TC 要的就是「有記錄三天內數據」', '✅ 順手把被上一輪誤判成 FAIL 的 PC `載入圖` 重跑成 PASS（誤判原因是 PC 沒退出機台，已於 4.228.0 修掉）', '✅ 新增 `h5-lobby-panels-recon.mjs`（量入口與面板選擇器）。目前 H5 9 份、PC 2 份腳本，覆蓋 15 筆 TC'] },
  { version: '4.228.0', date: '2026-09-19', changes: ['✅ **H5 綁 TC 的腳本走正式路徑實跑，結果真的回寫進 Lark 了**（使用者要求）。抓 Lark 原始資料核對：`版本號確認最新`／`CCTV切換`／`路書`／`Quit・Cash Out 離開` 四筆 **PASS=true**、附圖有上傳；`左上角愛心` 是 **PASS=false 且 FAIL=false**——只截圖沒檢查的 TC 判成「待確認」，**這是對的**，系統沒有把它算成通過', '⚠️ 正式路徑會在開瀏覽器前擋掉「沒指定所屬 TC 的檢查／截圖」。說明／Top Up／header 這幾顆在 H5 表裡沒有對應 TC，**就不留斷言**（硬掛到別筆會讓那筆的證據變成不相干的東西）', '🚨 **fix(pc)：`pcClosePopups` 漏了 `handpay_reward`——就是那張「WIN THE JACKPOT」中獎彈窗。**它底下的 `eff_zhongjiang` 是 979×1626（比畫布還大），**把整個大廳的點擊吃掉**，症狀是進機台「點了 (292, 712) 但還停在大廳」，看起來像座標算錯或機台被佔用。找它的方法是**用面積＋位置去撈，不要猜名字**——`luck_box` 名字很像卻是右下角的寶箱按鈕（145×141），關掉會弄壞大廳', '✨ **feat(pc)：`startPcPopupWatcher`**——關一次不夠，seek＋捲動要好幾秒，中間有人中獎就會再播一張。H5 早就有看門狗，PC 這次才補', '🚨 **fix(pc)：PC 跑完沒有退出機台。**下一輪一載入就在 `game` 場景 →「驗大廳」當場 FAIL，而且**把那筆 TC 寫成失敗**（Lark 上的「載入圖」就這樣被誤判一次）。跟 H5 同一類，只是 `h5InGame()` 只認 H5 網址。兩個 host 都補上 `pcBackToLobby`', '⚠️ **fix：伺服器端跑 PC 時瀏覽器少帶顯示卡參數**（`--enable-unsafe-swiftshader`／`--ignore-gpu-blocklist`），跟 `agent-runner` 的 `PC_BROWSER_ARGS` 對齊', '🚨 **教訓：UAT 的執行是跑在 `toppath-worker`，不是 `toppath-server`。**我只重啟 server、worker 還跑著舊程式碼，於是「修好的東西在驗收腳本裡是綠的、走正式路徑卻一直紅」，查了很久。分辨法：log 裡關彈窗的數字——舊碼 42 個、新碼 43 個。**改完一定要 `npm run pm2:restart`（兩個一起）**', '✅ PC 兩份腳本走正式路徑**全綠且回寫成功**：`電腦PC點擊任一空閒機台`／`大廳機器的狀態有即時更新` 兩筆 PASS=true（含附圖）'] },
  { version: '4.227.0', date: '2026-09-19', changes: ['✨ **feat(uat)：H5 放了 5 份「按 TC 命名、每顆步驟都標 TC」的起始腳本。**原本清單裡只有錄製留下的 `H5 完整流程 02:06:12`——看不出在測什麼、也沒綁 TC（跑完不會回寫）。新的五份：大廳載入與版本／觀戰 Quick Join／機台內功能盤點／帶入額度 + SPIN×3／Cash Out 離開。**五份都用真正的引擎實跑過，62 步全過**（`scripts/ui-checks/seed-h5-tc-scripts.mjs` 產生，`run-stored-script.mjs` 驗）', '⚠️ 驗腳本**刻意不走 `/api/frontend-auto/runs`**：那條路會把判定回寫進使用者的 Lark 表。驗「腳本跑不跑得動」不該在人家的 TC 表上留紀錄，所以 `run-stored-script.mjs` 自己兜 host、跑同一支 `runFrontendStep`', '⚠️ 影片／聲音／動畫／排序這種要人眼判斷的 TC **只截圖存證、不假裝斷言**——`assert_visible` 只能證明元素在，證明不了內容對。硬綁會得到一份永遠全綠的假報告', '✨ **feat(uat/pc)：新增兩顆 PC（Cocos）專用積木 `pc_enter_machine`／`assert_pc_scene`。**實測 PC 的 DOM 裡**只有 1 個 canvas、0 個有 class 的可見元素**，載入期間**沒有任何業務 HTTP API**（全走 WS），所以 `assert_visible`／`assert_api_called` 在 PC 上一律驗不到東西。判定改讀 Cocos 場景樹（`lib/pc-cocos.ts` 早就有這能力）', '⚠️ 引擎**不能自己 import `lib/pc-cocos.ts`**（那是 TS，只有編譯過的伺服器端有 .js；引擎是純 JS、測試與 agent 會直接用 node 跑它）——加了之後 `tc-engine-contract.test.mjs` 連載入都失敗。改由 host 經 `ctx.pc` 注入，兩個 host 共用同一份 `pcEngineCapabilities`', '✅ `assert_pc_scene` 已在真站台驗過，**而且是連「該紅的會紅」一起驗**：大廳時驗 game／不存在的機台／機台名對不上／場景選 lobby 卻填機台名——四種都確實失敗。另外它會**等**到期限（場景載入後先是 `start` 才變 `lobby`，只取樣一次會紅在時間差上）', '🚨 **fix(pc)：進機台前要再關一次彈窗。**實測「點了 (292, 712) 但還停在大廳」不是座標錯也不是機台被佔用——是 seek 花了幾秒，中間有人中獎，一張畫在 canvas 上的「WIN THE JACKPOT」把整個畫面的點擊吃掉了（截圖佐證）。現在每次點之前都重關一次，並且最多換 3 台重試（`pcSeekMachine` 的 skip）', '⛔ **但 `pc_enter_machine` 仍未驗證成功**：關掉彈窗、換大視窗、換遊戲都試過，點下去還是停在大廳。已排除彈窗遮擋與視窗大小兩個假設，原因未明。**它失敗時會明確丟錯，不會假綠**，但先別當成可用'] },
  { version: '4.226.0', date: '2026-09-19', changes: ['✨ **feat(h5)：SPIN 的控制項量出來了——`.btn_spin`，而且它是「帶入額度之後才出現」。**買入前畫面上 0 個、買入後 1 個，所以腳本順序不能顛倒。實測 3 把，WS 送出的是 `dealGMActionReq {actionid: 7, isspin: 1}`、收回 `moneyNtc reason:begin/end`——**「按鈕會動」跟「server 真的收到」是兩件事**，只有 console/WS 分得出來', '🚨 **fix(h5)：跑完沒有退出機台，位子一直佔著。**下一輪重新載入會**直接掉回 /game**，於是大廳積木全部命中 0——而錯誤訊息長得像選擇器寫錯（實測某一輪大廳 3/4/6/9 四步全掛、機台內 12～19 全過）。PC 早就有 `pcBackToLobby`，H5 一直沒有。新增 `uat-runner/h5-seat.js`，**agent 端與伺服器端兩條執行路徑都接上**（只修一邊會變成「派工跑會收尾、本機跑不會」，這種差異只在下一輪莫名其妙失敗時才浮出來）', '⚠️ 退出框那顆 Confirm 的真實選擇器是 **`.box-btn_text2`**（`.box-btn_text1` 是 Cancel）。之前用 `:text-is("Confirm")` **命中 0**，整件事卡在這裡很久。順序是「最上層的確認框優先」——Tips 框蓋在其他按鈕上，先去點 Quit 只會一直點到被蓋住的按鈕', '⚠️ `goto` 積木也補了同一道防線：載入後發現掉在 /game 就先退回大廳（給「上一輪被直接砍掉」兜底）。但**正常跑完要自己收乾淨**，不依賴下一輪來補', '🚨 **fix：`h5InGame()` 讀不到網址時一律當成「不在機台裡」。**第一版會拋錯——**TC 合約測試當場有 9 項從 `fail` 變成 `blocked`**，而錯誤訊息完全指不到這裡。收尾的失敗絕對不能污染判定', '✅ **test(pc)：把「大廳建不出來就 reload」那條從沒被觸發過的分支變成可驗的。**決策抽成純函式 `pcLobbyRecoveryPlan`（11 項全過、**3 種注入全轉紅**：reload 後認不出被踢回機台／漏掉 ready 短路／reload 無限重試），療效另外在**真的 PC 客戶端**上跑（`pc-lobby-reload.ts` 4 項全過：3 秒時真的沒就緒 → 決策選 reload → reload 後大廳就緒、掃得到機台）', '⚠️ **但要講清楚證明到哪**：現場那個「被 /stop 砍掉、場景是 lobby 但 `ScrollView-gms` 建不出來」的損壞狀態**無法穩定重現**，驗收腳本是用「等太短」造出未就緒狀態。所以「reload 救得了損壞的大廳」這一條**仍然未驗證**'] },
  { version: '4.225.0', date: '2026-09-19', changes: ['✨ **feat(url-pool)：帳號池可以切 H5／PC 版。**預設 H5；表格多一欄「版本」，每一列一顆切換鈕，可以單列覆寫整頁預設。切 PC 之後，那一列的 Token URL 顯示、「查看」、「複製使用 URL」全部跟著換成 PC 版（中轉連結也是——`to` 傳的是換算後那條，傳錯的話按鈕寫 PC、開起來卻是 H5，而且不會報錯）', '⚠️ **只換 `platform=pc → 50` 與 `device=mobile → pc`**，網域／token／`gameid`／`mode=live` 全部原樣。使用者給的 PC 範例另外帶了 `mode=web`，**刻意不加**（跟 CodeX 討論定案）：那會讓同一條 URL 出現兩個 `mode`，實際生效哪個取決於解析方式；而 `osm-qa-agent/test-rr-spin-investigate.js` 用**同一個 token**、沒有 `mode=web` 就成功載入 PC Cocos 版。之後真的出現需要它的案例再回來改規格', '⚠️ 「編輯」動的一律是**原始（H5）URL**，PC 是算出來的、不落地。存回轉換結果的話下次再轉會疊上去', '⚠️ H5／PC 共用同一份認領狀態——同一個帳號同時只能在一邊玩，切版本不會多一個名額', '✅ test: `url-pool-device.test.ts` 18 項全過，**4 種注入（platform 值錯／漏換 device／連 `mode` 一起換／一律追加不取代）全數轉紅**。守的是「換太多」跟「換不乾淨」，這兩種錯都不會報錯，只會讓人測錯東西'] },
  { version: '4.224.1', date: '2026-09-19', changes: ['🚨 **fix(agent)：`uat-runner/lobby-popup.js` 沒進 `AGENT_SOURCE_WHITELIST`。**`agent-runner.ts` 靜態 import 它，漏了的話 agent 更新完會在 import 當下 `ERR_MODULE_NOT_FOUND` 起不來——而錯誤**只出現在那台機器的 stderr**，伺服器這邊完全看不到。跟前一天 `lib/pc-cocos.ts` 是同一個坑，一樣是由 `agent-version-check.mjs` 的推導式守門抓到的，不是人看出來的', '⚠️ 同時補進 `RESTART_REQUIRED_SOURCES`：它是靜態 import，檔案換掉不重啟不會生效', '🚨 **chore：把十個從來沒被 commit 過的模組補進版控。**`lib/pc-cocos.ts`、`lib/jp-threshold.ts`、`lib/osm-watch.ts`、`lib/lark-drive.ts`、`lib/ui-screenshot-report.ts`、`lib/zip-store.ts`、`uat-runner/lobby-popup.js`、`ProdSimPanel.tsx`、`prodSimUrl.ts`、`watchCompare.ts`——**已 commit 的檔案 import 了它們**，所以 repo 上的狀態一直是「clone 下來就跑不起來」，只是在這台機器上看不出來', '✅ test: 修好 `tc-engine-contract.test.mjs`。v4.224.0 把 `assert_visible` 改成直接查 page（`countRecorded`／`locateRecorded`）之後，那支測試的假 page 餵不動它——**該紅的 7 條全變綠**。檢查類改用 `assert_api_called`（不碰 DOM、但真的會判成功／失敗），DOM 那一層交給真瀏覽器那支 E2E。修完 15 項全過、**8 種注入仍全數轉紅**', '⚠️ `.gitignore` 補上 `.agent-recon.env`（含 agent owner key）與兩個執行時輸出目錄'] },
  { version: '4.218.2', date: '2026-09-18', changes: ['🚨 **fix(uat)：TC 標籤在「編號是空的」時會渲染成空白。**使用者問「做完有沒有自己測過」之後，我去**拉了一次真的 Lark 表**（100 筆）對 parser——才發現 `binding?.number ?? recordId.slice(0,8)` 這個寫法有洞：**`??` 不接空字串**，而實測 **14 筆的編號是空的**。那些步驟會顯示一個空標籤，看起來像「沒歸屬 TC」，實際上它有', '🐛 **同一次對出來的第二件事**：我讀 `tc.task ?? tc.text`，但**回應裡根本沒有 `task` 欄位**，敘述叫 `text`。靠 fallback 蓋住了所以功能是對的，但那行是死的——**照印象抄欄位名**的典型結果', '⚠️ **實測數據（給之後的人）**：100 筆 TC 裡 **16 個編號重複**（同一個 T-A-001 有兩筆不同 recordId）、**14 筆沒有編號**、敘述最長 **244 字**。所以**編號不能當唯一識別**，只能當顯示用；標籤也一定要截斷', '✅ 順帶確認 `/api/osm-uat/scan` 的分頁是對的（`has_more` 迴圈、page_size 500），100 就是真的 100，不是被截在第一頁', 'test: 新增 `uat-tc-label.test.ts` 6 項，範例直接取自那份真表的形狀，**3 種注入全部轉紅**'] },
  { version: '4.224.0', date: '2026-09-19', changes: ['🚨 **fix(H5 UAT)：被蓋住的按鈕點不動，而且只會看到一句 `Timeout 10000ms exceeded`。**實測（機台內選面額）：`.btn_bet >> nth=1` 唯一命中、畫面上看得到、沒有任何彈窗，但 `locator.click()` 一路 timeout——「SELECT A DENOMINATION」那圈發光的托盤蓋在按鈕上攔截了 pointer events。Playwright 會等到逾時為止，而訊息完全看不出「是被蓋住」', '✅ 改用 Backend 早就有的 `clickRecorded`：先正常點，被擋就對**同一個已解析節點**呼叫 `el.click()`（事件照樣冒泡到 Vue handler）。⚠️ `allowFallback` 只開到 JS 那一層，**不給座標退路**——座標會真的在那個位置按下去，把「不知道該點哪」變成看不見的誤點', '📊 **結果：H5 完整流程 20/20 全過**（大廳 → 點遊戲卡片 → Quick Join 自動配台 → 進機台 → CCTV／Cash Out／路單／Top Up 四項驗證 → 選面額 ₱2 → **帶入額度**），而且整份腳本是**在 WORKFLOW EDITOR 畫面上一顆一顆加出來的**，不是打 API', '⚠️ **UI 自動化踩到的兩個坑**：①「＋新增步驟」是原生 `<select>`，當按鈕點永遠命中 0（textContent 是所有選項串在一起）；②**直接寫 DOM 的 `value` 會騙過自己**——我用原生 setter ＋ dispatchEvent 填欄位，read-back 完全正確，但存檔後所有選擇器都是空的（React 沒收到），症狀是「看起來填好了，跑起來整批失敗」。要用 Playwright 的 `fill()`'] },
  { version: '4.223.0', date: '2026-09-19', changes: ['🚨 **fix(H5 UAT)：`assert_visible` 只要選擇器命中多個元素就必定失敗。**它用的是 host 建的 `recordedLocator`（帶 `requireUnique: true`），命中多筆直接拋「定位必須唯一」。對 `click` 來說那是對的，但這顆問的是「畫面上看得到嗎」——`.grid-item-name` 這種一頁 30 個是常態。實測（真站台 osm-h5 大廳）：`.grid-item-name` 命中 30、`.section-title` 39、`.jackpot-number` 21，**三個全部判失敗**，而訊息講的是「定位必須唯一」，看起來像選擇器寫錯、不像引擎限制。Backend 的 `assert_count` 早就踩過並留了註解，H5 沒跟上', '✅ 改用 `countRecorded` + 非唯一模式的 `locateRecorded`，並在通過訊息裡帶上命中數量。⚠️ 有留突變檢查：**故意指一個不存在的選擇器仍然要失敗**（「找不到元素（命中 0 個）」），確認這個修改沒有把斷言變成永遠通過', '🚨 **fix(H5 UAT)：執行路徑完全沒有關彈窗這件事。**`dismissUiScreenshotPopups` 只掛在 UI 截圖那條路上；H5/PC 的 UAT 執行路徑一顆都沒關。實測 osmel002 一進大廳就被一張整頁 JACKPOT 中獎彈窗蓋住，**之後每一個 click 都 timeout**，而訊息只寫 `locator.click: Timeout 10000ms exceeded`——看起來像選擇器錯或網站慢，連續三次判斷錯方向', '🚨 **而且關一次不夠：中獎彈窗會一直冒出來**（只要有人中獎就播）。開場關掉 4 張之後十幾秒又跳一張。所以新增 `uat-runner/lobby-popup.js`：`dismissLobbyPopups()` 進場關一輪，`startLobbyPopupWatcher()` 整段測試期間持續盯著關。不盯的話 click 會在隨機時間點 timeout，**完全無法重現**', '⚠️ **關閉鍵用白名單，不是「class 含 close 就關」。**第一版是後者，結果它在遊戲分頁把一顆 `btn-close` 也關掉了——我無法證明那是無害的。關錯東西的症狀是「測試在一個沒人預期的畫面上繼續跑」，比關不掉更難查。現在只認實際量到的 `closeBtn`／`notification-close`，其他長得像關閉鍵的**只記錄不點**並回報', '⚠️ **絕對不能點 `PLAY NOW`／`JOIN`／`START`**——那會直接進機台，把「關彈窗」變成有副作用的動作。已用文字再擋一層', '⚠️ 實作放在共用模組，agent 與驗證腳本跑**同一份**。抄一份的話驗的是抄的那份、上線跑的是另一份——這個專案被「兩個 host 各寫一份」咬過好幾次', 'test: 新增 `scripts/ui-checks/h5-engine-smoke.mjs`（用同一支引擎在真站台跑 9 顆積木）、`h5-lobby-popup-probe.mjs`、`h5-url-probe.mjs`、`h5-selector-recon.mjs`'] },
  { version: '4.222.0', date: '2026-09-18', changes: ['🚨 **fix(PC UI 截圖)：帳號同時只能坐一台機台——沒讓出位子，下一個解析度就進不去任何機台。**症狀是「試過 5 台全部點了但還停在大廳」，而那 5 台**都是空的**：被擋的是我們自己，因為還坐在上一台。畫面上完全看不出被伺服器擋掉，所以這個錯一直被誤讀成座標算錯／挑錯機台', '✅ **改成拍完照當下就退出機台**（`shootAndUpload` 上傳成功後就退），不要拖到下一輪。結果：連續三輪、三個不同機種 **15/15 全過**，退出 14/14 成功；而且整輪**從 14 分鐘縮到 5 分鐘**——位子讓出來就不用再到處找空機', '🚨 **退出機台是三步，不是兩步**：`menu_back` →「Want to reserve this machine?」的 `Exit To Lobby` →「**Cash out credit**」的 `Confirm`。漏掉第三步時 log 看起來像「對著 Exit To Lobby 點了十幾次沒反應」——**其實第一次就點成功了**，只是下分框蓋在上面，程式一直在點被蓋住的按鈕', '⚠️ 順序要**先按最上層的 `Confirm`**，先找 Exit 的話永遠出不去。⚠️ 同框的 `Cancel` 不能點、隔壁 `Reserve Now` 更不能點（會把機台預約下去）→ 按鈕一律用**文字完全相等**比對，不做模糊匹配', '⚠️ 這些框對齊**畫布**中心，窄視窗下那一點在視窗外點不到 → 退出時暫時把視窗放大到 1024x768；`setViewportSize` 之後要等 ~2 秒讓 Cocos 重排，否則第一下會用舊座標白點', '⚠️ 進機台重試 3 → 5 次。正式站同款機台被別人（以及自己上一個解析度）搶走是常態', '⚠️ **中斷後還有第二種壞狀態**：場景是 lobby、但機台清單就是建不出來（`ScrollView-gms` 沒有、機台卡片只有 2 個）。只處理 `scene === \'game\'` 的話這種情況不會重試、直接失敗 → 補上「reload 一次再等」。⚠️ **這條分支在後續驗證裡沒有真的被觸發過**（重跑就直接 5/5 了），所以它是防禦性的，不算驗證過', 'test: 新增 `scripts/ui-checks/pc-exit-loop.mjs`（反覆進機台→退出→確認大廳重建）與 `pc-seat-carryover.mjs`（重現位子沒讓出來的狀態）'] },
  { version: '4.221.0', date: '2026-09-18', changes: ['🚨 **fix(PC UI 截圖)：一輪 15 個解析度 15/15 全掛。**錯誤訊息都是「點了 (x, y) 但還停在大廳」，而且 15 次的座標全是畫布正中心——根因是 `pcMachineScreenPos` 的 `node = card ?? n`：往上找不到 `machine_item` 就拿走到一半的父節點頂替，於是拿到 `lobby` 的 (0,0) 或 `Canvas` 的 (960,540)', '🚨 **fix(PC)：大廳跑馬燈（`notice_view`）的文字被當成機台卡片收進來。**只判斷「文字長得像機台名」就收，而假卡片底下沒有狀態節點，**一律被判成空機**。實測節點鏈：`RICHTEXT_CHILD < text < Mask < notice_view < lobby-rect < Canvas < lobby`，active=false', '🚨 **fix(PC)：佔用旗標從 `gm_occupied` 改成 `occupied`。**`gm_occupied` 是裝紅色 OCCUPIED 徽章的**容器**，30 張卡片裡 29 張 active，空機上照樣 active；反而進 JACKPOT GAME 時它會變 inactive。改用同一瞬間的截圖逐張對：`occupied` **14/14 吻合**。影響：全站空機數從 0～5 台變成 **275/695**。⚠️ 舊依據「拿 H5 的 class 當真值、兩邊各掃一次」本身站不住——兩邊快照差十幾秒，機台會被佔走放開', '⚠️ fix(PC)：ScrollView 會回收節點重複使用，**畫面外那些卡片的狀態是上一台的**。`pcScanLobby` 新增 `onScreenOnly`，要挑「等一下就要點下去」的目標時只認現在在視窗裡的卡片', '⚠️ fix(PC)：進不去就直接放棄、不換下一台——同款 12 台空機仍然連續失敗 12 次。改成最多試 3 台，失敗的傳給 `pcSeekMachine({ skip })` 跳過；`pcEnterMachine` 點下去前再驗一次還空著', '⚠️ fix(PC)：`onScreen` 只比 canvas rect 沒比視窗——窄視窗下畫布比視窗寬（360x800 的畫布是 1422x800），畫布中心那一點在視窗外，回報 onScreen=true 但點下去等於沒點', '⚠️ fix(PC)：錯誤訊息的人口普查不能事後補掃——那時清單已經捲到最底、目標機型不在畫面上，一律回「掃到 0 台」。改用 `pcSeekMachine` 途中累積的 `matched`', 'test: 新增 `scripts/ui-checks/pc-occupancy-audit.mjs`（旗標 vs 截圖逐張對）、`pc-click-target-probe.mjs`、`pc-enter-interaction.mjs`、`pc-lobby-scene-check.mjs`。⚠️ **不要因為「視窗內 0 張卡片」就宣告產品不支援那個比例**：我這樣宣告過，結果 `844x390` 再量一次是 14 張卡片、重跑就通過。橫版目前 `1024x768`／`667x375`／`844x390` 通過，`800x360`／`915x412` 標「受限／待確認」並排除預設清單'] },
  { version: '4.220.0', date: '2026-09-18', changes: ['🚨 **fix(PC 大廳)：掃機台從 247 台 → 695 台（全場 699 台），而且從 3 分鐘縮到 42 秒。**改用 Cocos `ScrollView-gms` 的位移一格一格捲，不再用滑鼠滾輪', '⚠️ **`scrollToOffset(pos, 0)` 的第二個參數不能傳 0。**瞬間跳過去列表收不到 scrolling 事件 → 卡片的文字標籤不會生成，整輪只撈到 29 台。改成 0.25 秒動畫後同樣的捲法撈到 695 台——**看起來像「這個做法沒用」，其實只差這個參數**', '🚨 **fix(PC)：名稱正則漏掉 `Fortune-0289` 這種尾巴沒有場館字母的機台。**同一個 bug H5 那邊早就修過，PC 這三處沒跟上——657 → 695 就是這一條補回來的', '⚠️ 橫向 ScrollView 掃了等於沒掃（657 → 657）卻讓整輪從 42 秒變成 146 秒，拿掉。大廳只有一個橫向 ScrollView，那是上面的選單列，不是每一列機台各自一個', '⚠️ 掃完會拿場景裡的 `machine_item` 節點數當分母比對，撈不齊就標 `partial`——**不要自己宣稱掃完了**，差的那幾台要看得出來'] },
  { version: '4.219.0', date: '2026-09-18', changes: ['🚨 **fix(UI 截圖)：`Tips / Game exception, please contact customer service.(39)` 彈窗關不掉，整個流程被卡住**（使用者回報）。原本是「先找 class 含 select/popup/overlay/dialog/confirm 的容器，再在裡面找按鈕」——但那個彈窗的容器叫 `bg-img`、按鈕叫 `box-btn`，**一個關鍵字都沒中**，所以從頭到尾沒被點掉', '⚠️ 改成**從按鈕往上找彈窗**：先抓「整串文字剛好等於 Confirm/YES/確定」的可見小元素，再往上爬 8 層確認它真的在彈窗裡（class 有彈窗特徵、或同層有 Tips/提示/Notice 這種標題）。容器怎麼命名就不再是關鍵', '⚠️ **按鈕要分兩層掃，先 button 後 div/span**：不分層的話，標題或內文剛好也是「Confirm」時會點在那段文字上——點了等於沒點，彈窗還在，照樣卡住。這個 bug 是寫測試時才浮出來的，不是看程式碼看出來的', '⚠️ **關掉不等於沒事**：訊息比對加上 exception／異常／customer service，錯誤內容照樣跟著那張截圖回報；出過這種錯的機台會被排除，下一個解析度自動換一台——不然 `lastUsedMachine` 會讓同一台一錯再錯，整批解析度全毀', 'test: 新增 `scripts/ui-checks/popup-dismiss.mjs`，**8 個情境 ＋ 6 個突變全部被抓到**。它不重寫一份邏輯來測——直接把 `agent-runner.ts` 裡那段 `page.evaluate` 切出來、用 esbuild 轉譯後丟進真的瀏覽器跑真的 DOM，測資就是使用者截圖裡那個彈窗的 HTML 原樣'] },
  { version: '4.218.1', date: '2026-09-18', changes: ['🎨 fix(uat)：腳本清單的勾選框與名稱之間沒有空白（使用者回報「要有空格」）。⚠️ grid 的 `gap` 只管格與格之間——按鈕自己的 `padding` 也要留，不然文字照樣貼著格線'] },
  { version: '4.218.0', date: '2026-09-18', changes: ['🚨 **fix(uat)：綁 TC 那條線的檔案沒被歸進「需重啟」。**v4.214.0 讓 `agent-runner.ts` 靜態 import 了 `multi-tc.js`／`frontend-tc-engine.js`（連帶把 `block-engine.js`、`step-dependencies.js` 也拉進進程），但它們沒進 `RESTART_REQUIRED_SOURCES`——**agent 按了「更新程式碼」卻沒重啟時會被判成「最新」，記憶體裡其實還是舊引擎**。`frontend-engine.js`／`backend-ops.js`／`template-match.js` 從更早就漏了，一併補上', '⚠️ **`block-engine.js` 從「不需重啟」改成「需重啟」**：以前它只透過 spawn 出去的 runner 到 agent（寫完下次跑就生效），現在 agent 進程自己把它載進記憶體了。**這不是把測試改綠，是事實變了**——判斷依據是那支從程式碼推導的守門，不是手寫清單', '⚠️ 這個漏洞是 `agent-version-check.mjs` 第 6 項（推導式守門）抓到的，不是人看出來的。手寫清單一定會漂，這次就是活證據。注入驗證：把七個檔案從清單拿掉 → 兩條斷言轉紅', '🎨 fix(uat)：腳本清單的**勾選框太小**（使用者回報），放大到 18px 並加大點擊區。⚠️ 用 width/height 不用 `transform: scale`——scale 不改變佔位，旁邊文字會壓上來反而更擠', '🎨 fix(uat)：拿掉腳本清單上「上次執行結果」的小圓點（使用者指定）。那個資訊改看右欄的執行紀錄', '🎨 fix(uat)：全選／清除勾選／已勾幾份**擺同一列**（使用者指定）——三樣都是「這次要跑哪幾份」，拆三行只是把一件事佔掉三倍高度。數字靠右並用等寬數字，勾選數量變動時按鈕不會跟著跳'] },
  { version: '4.217.0', date: '2026-09-18', changes: ['🎨 **feat(uat)：H5／PC 改用 Backend 的工作台模板（5-3 修正）。**使用者：「版面也太陽春了吧，怎麼不按照 backend 的模板複製一份？」——照做。三步引導列 → 網路監測｜即時日誌 → 三欄（腳本庫｜統計卡＋佇列＋流程摘要｜執行設定）', '⚠️ **版面走既有的 `.uat-backend-*` class，不另刻**：修仙版的金框與配色掛在那些 class 上，自己刻一套的話修仙版會變回普通樣式。視覺資產與執行紀錄改成彈框——Backend 沒有分頁，這邊也不留', '⚠️ 不能跑的時候要**講出理由**（沒選腳本／網址沒填／有幾個檢查還沒指定 TC），不是只把按鈕反灰——反灰的按鈕使用者只會覺得壞了', '✨ **feat(uat)：多腳本佇列（5-4／4）。**左側勾選、中間排順序、依序執行。**排隊的規則跟 Backend 共用同一支**（新增 `script-queue.ts`，`runRecordedQueue` 改成只提供端點）——各寫一份的話「session 對不上要停」「取不到結果不能當通過」這些**安靜出錯**的規則一定會有一邊漏掉', '⚠️ 「同時只能有一支在跑」由後端擋（`/execute` 回 409），**不在前端輪詢猜**——查到閒置、派工、對方也派了，那是競態', '🚨 **fix(uat)：「跑完了沒」以前是看日誌文字。**原本是判斷日誌行裡有沒有「完成」兩個字，而「後台設定：○○ 完成」也含那兩個字——**腳本跑到一半就被當成結束**。新增 `GET /api/frontend-auto/runs/:id`，改讀 `finished_at`', '🚨 **fix(uat)：取消佇列之後可能永遠等下去。**停止沒生效（agent 斷線、程序卡住）時，原本「還在跑就繼續等」是無限的——畫面永遠卡在「執行中」、按什麼都沒反應、也沒有錯誤訊息。現在最多再等 20 輪（約 30 秒）就標成取消並說明', 'test: `script-queue.test.ts` **12 項** ＋ Backend 原本那支照樣全過（refactor 的安全網）。**7 種注入全部轉紅**——其中「取消後又變回無限等待」那一個是靠測試**逾時卡住**判定的', '⚠️ test: 第一版的「取消要送出停止」是**假的**——`cancelled` 一開始就是 true，迴圈根本不會派工，它「過」的原因是什麼都沒發生。改成「派工之後才取消」才驗得到。上面那個無限等待的 bug 就是這樣浮出來的'] },
  { version: '4.216.0', date: '2026-09-18', changes: ['✨ **feat(ui-screenshot)：PC 版可以進機台了。**實地驗證：點下去之後場景從 `lobby` 變成 `game`，畫面上讀得到機台名稱與 CCTV／LIVE／ROAD 等機台內元素', '座標換算公式是**驗證過的**：`screen.x = canvas.left + world.x / visible.width * canvas.width`、`screen.y = canvas.top + canvas.height - world.y / visible.height * canvas.height`。驗證方式是用它算出「機台名稱搜尋框」的位置去點，點完 Cocos 的隱藏 `input.cocosEditBox` 從 `visible:false, focused:false` 變成 `true/true`——這個驗證**不會進任何機台**', '🚨 **但點座標會點到隔壁台。**實測：目標 `Ingot-NWR2017`、實際進到 `Ingot-NWR2024`。所以進場後**強制讀畫面上的機台名稱**，並以「實際進到的那一台」記錄。不驗證的話，報告上寫著 A 機台、圖卻是 B 機台拍的，**而畫面上完全看不出來**', '⚠️ 目標還沒捲到時會先邊捲邊找；找不到就報錯，不會隨便點一台', '🚨 chore: **`src/version.ts` 一度被我寫成 0 byte**——更新腳本用 `open(p, "w")` 先截斷檔案，字串裡的 emoji 跳脫序列在寫入當下才編碼失敗，於是整份 CHANGELOG 消失。已用 `git checkout` 從 4.214.0 的 commit 復原，並改成**先寫暫存檔、成功才 replace**。這個 repo 之前就吃過「CHANGELOG 被清光」的虧，是同一個形狀'] },
  { version: '4.214.0', date: '2026-09-18', changes: ['✨ **feat(uat)：Agent 也跑得了綁 TC 的 H5／PC 腳本。**分工是**判定在 agent、回寫在伺服器**——agent 用**同一支聚合器**（`multi-tc.js`）算判定，截圖 POST 回伺服器，回寫由伺服器做', '🚨 **Lark 憑證不下放到 agent。** agent 可能是任何一台開發機，租戶 token 送出去就收不回來。所以 agent 只把結果與截圖送回來', '🚨 **新增一個能力 `uat-run-tc`，不是 `uat-run` 的一部分。**舊版 agent 有 uat-run 但跑不了回寫，而它的失敗方式是**「跑完、畫面顯示通過、Lark 一個字都沒寫」**——完全看不出來。派工前檢查，不支援回 409 並說明怎麼辦', '⚠️ **擋下來不退回伺服器端偷跑**：指名 agent 通常是因為只有那台連得到測試環境，默默換地方跑等於給一個看起來成功的錯誤答案', '⚠️ **取證端點要驗票**：worker 綁 `0.0.0.0`，agent 又送不出使用者的 cookie，所以派工時發一張只對這個 runId 有效的一次性票。票不對回 403，**不存在的 runId 也回 403**——回 404 等於讓人拿來探測哪些 runId 存在', '⚠️ **回寫失敗要算進整輪的失敗數**：`tc_results` 與 `done` 是兩則獨立訊息、回寫又是非同步的，不暫存的話 `done` 會先把結果寫成 pass 而 Lark 上一個字都沒有', '⚠️ **`AGENT_SOURCE_WHITELIST` 加了兩個檔案**：`frontend-tc-engine.js`（agent 跑 TC 腳本要 import）、`lark-writeback.js`（**`run-lark-tc-backend.js` 靜態 import 它**——漏了的話 Backend UAT 會在 agent 上 import 當下整支炸掉）', 'test: 端到端擴到 **50 項**、**13 種注入全部轉紅**（新增：舊版 agent 照派、派工不帶綁定、取證不驗票、不存在的 runId 回 404、查不到綁定默默當成功）', '⚠️ test: **誠實說明覆蓋範圍**——agent 與 worker 都是獨立程序（import 當下就會去連線），沒辦法在測試裡直接跑。①～⑧ 驗的是伺服器端與共用邏輯（agent 跑的聚合器就是那一份，契約測試已涵蓋），⑨ 只是原始碼比對，擋「改了欄位名只改一邊」——那種壞法跑完什麼都不會發生，也不會報錯', '⚠️ **部署注意**：Local Agent 要按「更新程式碼」並重啟才會拿到新能力與新檔案；server 與 worker 也要一起重啟（`npm run pm2:restart`）'] },
  { version: '4.212.0', date: '2026-09-18', changes: ['✨ **feat(ui-screenshot)：跑完可以直接產生驗收報告，並連同原圖 zip 上傳到 Lark 雲端資料夾。**版面跟使用者確認過：上面一張總覽矩陣（一格＝一個拍攝目標 × 一個解析度），下面每組一列、有問題的預設展開、正常的收合；量大也看得完（89 model × 13 解析度 ≈ 1,100 張）', '⚠️ 報告的縱軸是「**拍攝目標**」而且分三段（大廳／功能頁／機台 model）——不分段的話，大廳跟功能頁會被埋在幾十列機台裡面', '⚠️ 原圖走 **zip 一次上傳**，不逐張上傳（使用者定案）：一次 run 上千張，逐張等於上千次 API 呼叫。zip 是自己寫的 store-only 產生器（`lib/zip-store.ts`），不新增依賴；超過 65,535 檔或 4GB 會明確報錯，不默默產生壞檔', '⚠️ 上傳結果**逐項回報**（報告、zip 各自成敗）。只回「完成」的話，zip 太大被 20MB 限制擋下來時畫面上看不出來，人會以為原圖也上去了', '🚨 **fix(ui-screenshot)：截圖資料夾原本存在 `dist-server` 裡，每次 `build:server` 都會被整個刪掉。**`scripts/build-server.cjs` 第一行就是 `rmSync(dist-server)`，而 `SAVES_DIR` 是用 `__dirname` 往上推的，正式執行時剛好落在裡面。**資料庫紀錄還在、圖片卻 404**——2026-09-18 實測踩到，當天的原圖全部消失。改成以工作目錄為基準，並支援 `UI_SS_SAVES_DIR` 覆寫', '✨ feat(ui-screenshot): 新增儲存空間顯示與清理（保留最近 10 次 run／14 天）。⚠️ 只刪檔案**不刪資料庫紀錄**：把紀錄一起刪掉的話，事後連「這批到底跑過沒、結果如何」都查不出來', 'test: 新增 `scripts/ui-checks/ui-screenshot-report.mjs`，11 項、5 個突變體全數被預期的斷言殺掉。⚠️ 測試當場抓到我自己寫的**兩個真 bug**：①補上的「未拍」格子沒被算進統計（報告會少報未拍數，而那正是最不該少報的）；②`flagged` 在排序之後才算，導致排序讀到的全是 false，**有問題的組不會被排到前面**'] },
  { version: '4.211.0', date: '2026-09-18', changes: ['✨ **feat(uat)：H5／PC 腳本可以綁 Lark TC 了（5-1／4：資料模型）。**使用者：「H5 也會有 TC 的概念，也是需要回填」。一份腳本綁多筆 TC（表路徑＋ recordId），每顆積木標明**屬於哪一筆**，沒標的就是共用前置步驟——跟 Backend 同一個模式', '⚠️ **沒綁 TC 的腳本照舊能跑**，只是不回寫。用新欄位把既有腳本弄壞的話，等於拿一個還沒完成的功能去換一個正在用的功能', '⚠️ **沒帶到綁定欄位的存檔不會清空綁定。**存檔的呼叫端不只一個（錄完自動存、改名、切公開與否），只要有一個沒把 `larkUrl`／`bindings` 一起帶上，綁定就**在使用者完全沒察覺的情況下消失**——而那要等跑完不回寫才發現。要解除綁定請明確傳空值', '⚠️ 沒有 recordId 的綁定**當場丟掉**，不留到回寫時才爆：留著的話錯誤會晚好幾分鐘才出現，而且長得像「Lark 寫入失敗」', '🚨 **順手抓到一個既有 bug：`snippetId` 存得進去、讀不回來。**步驟的欄位白名單**有兩份**（寫出去一份、讀回來一份），加「後台設定」積木時只補了寫出去那份。症狀：存完一切正常，**重新載入後那顆積木還在、還會跑，但不知道要跑哪一份片段**；資料庫裡明明看得到 snippetId，所以查起來會往後端找——找錯地方。兩份白名單都補上了，註解也改成「兩份都要加」', 'test: 新增 `uat-h5-tc-binding.mjs` 13 項（真的把 router 掛進 express 打）＋ `uat-step-tc.test.ts` 7 項（真的呼叫 serializeSteps／parseSteps），**6 種注入全部轉紅**', '⚠️ test: 第一版的「tcId 存得進去」是**空的**——後端原樣收下 steps，前端白名單漏掉 tcId 時那條照樣會綠。真正會掉欄位的地方在前端存檔那一刻，所以另外開一支直接呼叫 `serializeSteps()`。`snippetId` 那個 bug 就是這樣才浮出來的'] },
  { version: '4.210.0', date: '2026-09-18', changes: ['♻️ **refactor(uat)：H5／PC 的積木執行引擎合併成一份**（第 3＋4 步）。新增 `uat-runner/frontend-engine.js`，伺服器端與 agent 端跑**同一支**；環境差異（日誌怎麼寫、基準圖去哪拿、後台帳密哪來）由 host 用 ctx 提供', '🚨 **合併當下又挖出第二處漂移**：伺服器端會「丟掉座標點擊後面緊接著的 selector 點擊」（錄製器對同一下操作送兩種形式），**agent 端沒有這段**——所以同一份腳本在 agent 上**同一個地方會被點兩次**。已一併搬進共用的 `compileFrontendSteps()`', '✅ **agent 端終於能跑基準圖比對**（第 4 步）。比對演算法抽成 `uat-runner/template-match.js` 兩邊共用；⚠️ agent 拿不到 DB，所以**派工時由 server 把圖的網址、名稱、門檻附在積木上**（跟後台設定片段同一個做法），agent 只負責把圖抓下來。抓不到一律明確失敗', '⚠️ 基準圖的網址用**請求本身的來源**組，不寫死——agent 連得到的位址跟伺服器自己看到的不一定一樣', '✅ **驗證方式**：合併前先跑一次端到端測試留基準，每搬一塊就再跑一次比對。伺服器端搬完、抽出比對模組、agent 端搬完——三次都是 15/15 行為項全綠，一項都沒變', 'test: 端到端 36 項（+19）。⚠️ **不變量換了**：原本是「兩邊的動作集合要一致」，合併後變成「**兩邊都不准有自己的對照表**」——前者在合併後會永遠成立（兩邊都空），等於一條再也不會紅的測試；後者才是真正要守的東西', 'test: **5 種注入全部轉紅**（引擎的不認得改回跳過、引擎的點擊壞掉、agent 又長出自己的對照表、agent 拿不到基準圖的辦法被拿掉、派工不附基準圖網址）', '⚠️ **Local Agent 要「更新程式碼」＋重啟**：`frontend-engine.js` 與 `template-match.js` 是新檔案'] },
  { version: '4.209.0', date: '2026-09-18', changes: ['✅ **test(uat)：H5／PC 腳本的端到端執行測試**（第 2 步）。真的開瀏覽器、真的跑一份含各種積木的腳本（前往／驗證可見／輸入／點擊／等待／API 斷言／點座標／截圖），逐顆對結果。在這之前**沒有任何一支測試真的把 H5 腳本從頭跑到尾**——而那正是「基準圖在 agent 上被跳過」能藏這麼久的原因', '它有兩個職責：① **釘住每顆積木實際會做什麼**，當作下一步「合併兩份引擎」的安全網（合併前後跑同一支、結果要一樣）；② **擋住兩份引擎再漂一次**——比對兩邊實作的動作集合', '⚠️ 其中一條刻意做成**連鎖驗證**：點完按鈕之後，驗證「非同步才出現的元素」。這樣「點擊有沒有真的點到」就不是靠日誌上那個 ✅ ——沒真的點到的話下一條會紅', '🚨 **動作集合的比對用「完全等於」已知落差，不是「至少包含」**：多出新的落差會紅（擋住再漂），**已知落差被修好了也會紅**（提醒把例外拿掉，免得它永遠留著）。目前的已知落差就是 `find_baseline_scroll`，排在合併引擎之後修', 'test: 17 項，**4 種注入全部轉紅**（把不認得的動作改回跳過、讓點擊不生效、讓 API 斷言永遠通過、在 agent 端多一個伺服器端沒有的動作）'] },
  { version: '4.208.0', date: '2026-09-18', changes: ['🚨 **fix(uat)：「尋找基準圖」派工給 Local Agent 時根本沒有執行，而腳本照樣 PASS。**H5/PC 的執行引擎**有兩份**（伺服器一份、agent 一份），而它們已經漂了——`find_baseline_scroll`（視覺基準比對）**只有伺服器端實作**，agent 端遇到不認得的動作是「跳過」，所以那一步被跳過、畫面顯示通過。⚠️ **框選截圖自動產生的就是那顆積木**，所以在 agent 上錄製＋執行的視覺比對，實際上從來沒有在比對', '✅ **止血：兩邊的「不認得的動作」一律改成失敗，不再跳過。**少驗是誠實的，假裝驗過不是。症狀會從「安靜的綠燈」變成「這一步紅了，而且說得出是哪個動作」。⚠️ 這會讓既有用到基準圖的腳本在 agent 上開始紅——但**它們本來就沒在驗那一步**，只是沒人知道', '⚠️ 這跟同一天加「後台設定」積木是同一個根因：只要有兩份引擎，就會有人哪次只改一邊。使用者已同意接下來的順序：**補端到端測試 → 合併成一份引擎 → 補 agent 的基準圖實作 → 才做 H5 的 TC 回填**（在兩份引擎上做 TC 回填等於保證再漂一次）', 'test: 接線檢查加 2 項、2 種注入轉紅。⚠️ 這兩項**只是原始碼比對**——真正的行為驗證要等端到端那支，而那支正是下一步要做的（有它的話這個 bug 當初就會被抓到）'] },
  { version: '4.207.0', date: '2026-09-18', changes: ['🧹 chore(uat): **移除「舊版 TC 模式」的入口**（使用者：以現在這個版本為主）。切換鈕拿掉，使用者進不去；⚠️ **底層一行都沒砍**', '⚠️ **為什麼只砍入口不砍底層**：`/api/osm-uat/run` 與 `run-lark-tc-backend.js` 是**新版錄製腳本也在用的**——砍過頭會讓新版整個不能跑。而內建驗證器（`builtin_verifier`）有沒有被存進**正式環境**的錄製腳本裡，本機看不到（本機只有 2 份、0 份用到，但那不能代表 Spug）。在確認之前不動底層', '⚠️ **會跟著看不到的東西（使用者可能沒意識到）**：舊版那區裡的「風險佇列」（失敗／需人工／跨輪 flaky 三欄）只存在於舊版模式，入口拿掉之後就看不到了。通過／失敗／待確認那組統計不受影響——新版的批次執行有自己的一組'] },
  { version: '4.206.0', date: '2026-09-18', changes: ['✨ **feat(uat)：H5／PC 腳本裡的「後台設定」積木（第 3／4 塊）**。選一份設定片段，執行到那一步時另開一顆瀏覽器登入後台跑完，再回到前端腳本繼續。使用者情境：後台設置開關，前端才有反應', '🚨 **兩個執行器都要實作。** 只做伺服器端的話，agent 模式會掉到「不支援的動作 → **跳過**」——腳本照樣 PASS，而後台的設定根本沒做（v4.167.0 的 `fill` 就是這樣咬過一次）。兩邊都補上，而且失敗一律 `throw` 走 failureMode，不是記一筆就過', '⚠️ **片段 id 在 server 這一側換成真正的步驟**（agent 拿不到 DB，權限判斷也在這邊）。解析不到——片段被刪、或腳本從別的環境搬過來——**一律擋下來並講原因**，不能讓那一步變成空的照樣跑過去（「設定沒做但測試綠燈」是這個功能最怕的結果）', '⚠️ **只有腳本真的用到後台積木時才把帳密送出去。** 沒用到的腳本不該帶著憑證跑，尤其 agent 模式是送到另一台機器上。沒填帳密時**在派工之前**就擋，不要跑到一半才發現', '⚠️ 積木引用的片段被刪掉時，編輯器會直接標紅講「這份已經不存在」——不講的話畫面上看起來只是「沒選」，使用者會以為自己漏選', '⚠️ 積木說明直接寫「**不會自動還原**」：程式不知道還原是什麼，要還原請在腳本最後再放一顆', 'test(uat): 新增 `uat-backend-snippet-wiring.mjs` 24 項（②③ 真的把 router 掛進 express 打，看 agent 收到什麼），**8 種注入全部轉紅**', '⚠️ chore: `agent-source-closure.mjs` 修掉一個假警報——NodeNext 的 import 寫 `.js` 但原始檔是 `.ts`，凡是 `.ts` 寫的相依都會被報成「白名單缺少」。假警報會讓人學會忽略這支檢查，真的漏檔案時就沒人看了', '⚠️ **發現一個已知盲點，先記下不修**：`agent-runner.ts`（agent 端主程式、H5/PC 派工是它在跑）**不在那支檢查的進入點裡**，所以整條 H5/PC 路徑的相依從來沒被檢查過。試著加進去之後，閉包會走到`machine-test/runner.ts → routes/gemini.ts → shared.ts／auth-session.ts／request-context.ts` 四個不在白名單的檔案，但機台測試目前在 agent 上是會動的——在查清楚 agent 實際拿到哪些檔案之前不加，**讓檢查長期紅著等於訓練大家忽略它**。已把證據寫在那支檔案的註解裡'] },
  { version: '4.205.0', date: '2026-09-18', changes: ['✨ **feat(uat)：後台設定片段（第 1／4 塊：執行器與儲存）**。使用者要的情境是「**後台設置開關，前端才有反應**」——但 Backend 與 H5/PC 是兩個引擎、兩顆瀏覽器，一份腳本跨不過去', '🚨 **為什麼另開一個概念、不重用後台錄製腳本**：那個東西**一定綁 Lark TC**（schema 強制至少一筆），而且**跑完會回寫 Lark**（上傳截圖、寫 pass/fail），還會佔同腳本互斥鎖。拿它當開關用等於**把設定動作混進測試結果裡**——之後查「這筆 TC 為什麼變 fail」會查不出來。片段只有步驟：沒有 TC、不回寫、不佔鎖', '⚠️ **不支援的動作在開瀏覽器之前就擋下來，而且指名是哪一個。** H5/PC 的執行引擎對不認得的動作是**跳過不是失敗**（v4.167.0 咬過：`fill` 在伺服器模式不存在，腳本照樣 PASS）。跑到一半才發現的話，前面已經改下去的設定會留在後台，而結果看起來像「這一步沒做」', '⚠️ **斷言類與回寫類動作一律不允許**（存檔時就擋）：設定片段不該自己判 pass/fail，更不該去改 Lark。允許的只有 `open_page`／`click`／`set_checked`／`select_option`／`type_text`／`keypress`／`submit_search`／`wait`', '⚠️ **後台操作不做座標備援**（前端才有，因為 canvas 沒有 DOM）：後台按錯位置等於改到別的設定，而且你不會知道——命中不唯一就失敗', '⚠️ 帳密不會出現在任何一行日誌；失敗時瀏覽器 context 一定收掉（不收的話壓測跑久了會把記憶體吃光）；後台用**獨立 context**，cookie 不跟遊戲頁混在一起', '⚠️ **不做「跑完自動還原」**：程式不知道「還原」是什麼（關回去？改回原值？原值多少？），猜錯會留下「你以為還原了、其實沒有」的狀態——比忘記還原更糟。還原由作者自己在腳本最後放一段', '儲存：`uat_backend_snippets`（團隊共用讀寫、**刪除只有建立者**、**軟刪除**——H5 腳本可能還引用著它）。並行存檔用整數 `revision` 樂觀鎖擋，不用 `updated_at`（同一毫秒兩次存檔會碰撞）', 'test: `backend-ops.test.mjs` 19 項 ＋ `uat-backend-snippets.mjs` 19 項，**11 種注入全部轉紅**', '⚠️ test: 「帳密不外流」那條第一版是**空的**——隨便失敗一下，錯誤訊息裡本來就沒有密碼，把整段遮蔽拿掉照樣綠。改成讓 `fill` 丟出一個**含密碼的錯誤**（Playwright 真的會印填進去的值）才驗得到。這是同一種形狀今天第四次：**測試自己製造了讓斷言成立的條件**'] },
  { version: '4.204.0', date: '2026-09-18', changes: ['✨ **feat(uat)：H5／PC 也能明確選「伺服器端」了**（錄製與執行都可以）。使用者問「伺服器端不能同步在 h5 跟 pc 嗎」——⚠️ **我第一次回答說「錄製不行」是錯的**：H5/PC 的伺服器端錄製能力**本來就存在**（`launchRecorderChrome` 開的是有畫面的 Chrome，跟 Backend 的 `startServerRecorder` 同一回事），只是被藏在 `isLocalRecordRequest`（你從哪個網址開的）後面，**使用者看不到也選不到**。真正的前提只有「伺服器那台要有可互動桌面」——而這條對 Backend 一樣成立，它的做法是把選項開出來並講清楚前提', '🚨 fix(uat): **執行的伺服器端 fallback 原本是隱形的。** `/runs/:id/execute` 在「沒指名又挑不到 Agent」時會直接在伺服器上跑，而 H5/PC 前端**連回應都沒讀**——同一顆按鈕可能跑在你的機器上、也可能跑在伺服器上，**畫面長得一模一樣**。這跟 CodeX 前面要我修的「指名無效不能默默轉本機」是同一種病的另一面。現在回應帶 `via`/`agentId`，畫面顯示「本次派工給 X／本次跑在伺服器端」（Backend 早就有，只有這條線沒有）', '⚠️ fix(uat): 伺服器端錄製的啟動失敗原本**沒有 try/catch**——這是 async handler，`launchRecorderChrome` 丟出來沒人接，請求會**掛到逾時**，畫面上是按了完全沒反應。純 headless 的機器就是會走到這裡。現在回明確錯誤並提示改用 Local Agent', '⚠️ `server` 是**明確的選擇**不是 agent id：丟給挑選器會變成「找不到你自己的 Agent『server』」，那是把使用者的選擇講成他選錯了', 'test(uat): `uat-agent-owner.mjs` 78 項（+5）、`uat-agent-bar.test.ts` 17 項，**注入 4 + 3 = 7 種全部轉紅**。新增的釘住：選 server 不會被當成找不到 Agent、**就算有可用 Agent 也不會派過去**、回應講得出跑在哪、派工成功要回是哪一台'] },
  { version: '4.203.0', date: '2026-09-18', changes: ['✨ **feat(uat)：派工目標的選擇整合到共用 Agent 狀態列**（使用者要求）。Backend 的「執行位置」與 H5/PC 的「執行節點」兩個下拉都拿掉，統一在上面那條列選', '⚠️ **選擇是每個分頁各一份，不是全域共用一份。** 三個分頁要的能力不同，而且**沒有 Agent 時的退路也不同**（Backend 是伺服器端 fallback、H5/PC 是本機 Chrome）——共用一份的話，同一個選擇在不同分頁**意思會不一樣**，那比原本各自一個下拉更難懂', '⚠️ **「伺服器端（fallback）」只出現在 Backend 分頁。** H5/PC 沒有這個概念，三個分頁都放等於做一個在兩個分頁按了不會怎樣的選項', '🚨 **選到的 Agent 中途變忙／斷線時不自動換一台。** 列上會標出來、送出時由 server 擋下並講原因——自動換成別台等於**安靜地把工作送去別的地方**，使用者會對著「成功」的畫面找不到自己指名那台在跑什麼', '⚠️ 選了一台**已經離線**的 Agent 也要明講（`gone`），否則畫面看起來像沒選；但**還在查／查詢失敗時不下這個結論**——那時清單本來就是空的，說「不在線上」是把不知道講成知道', '原本 Backend 那個「這台 agent 程式碼落後」的提醒跟著搬上來——它講的是「你選的那台」，本來就該跟選擇器在一起。「有連線但缺 backend-uat 能力」的提示也移除了，共用列的 warn 狀態本來就會講', '⚠️ 下拉裡**不再寫「目前 N 台可用」**——那個數字左邊那格已經在講，兩個地方各講一次就會有一天對不起來', 'test(uat): `uat-agent-bar.test.ts` 17 項（+7），釘住上面每一條語意；**4 種注入全部轉紅**'] },
  { version: '4.202.0', date: '2026-09-18', changes: ['✨ **feat(uat)：三個分頁共用一條 Local Agent 狀態列**（使用者要求：H5／PC 看不到 Agent 是否存活）。擺在分頁列上方，切 tab 不會消失，可用性跟著當前分頁算', '🚨 **它取代掉的是一顆假綠燈。** 頁首原本那個「Runner Ready／靈脈穩定」是**寫死的字串**——一台 Agent 都沒有也照樣顯示。所以問題不是缺資訊，是在報一個不存在的健康狀態。直接換掉，不並存', '⚠️ **載入中／查不到身分／查詢失敗／沒有 Agent 是四種不同狀態**（CodeX 指定）。尤其**查詢失敗不沿用上一次的綠燈**——元件會把資料清空，判斷那一層也把 error 排在「有沒有 Agent」之前，否則「我不知道」會被講成「我知道沒有」。而「查不到身分」要跟「沒有 Agent」分開：前者該做的是重新登入，不是去啟動 Agent', '⚠️ **可用性是 server 算的，跟派工同一支 `agentUsability()`**。前端自己判斷遲早會出現「畫面說可以派、按下去被擋」', '⚠️ **本機 Chrome 只救得了 H5/PC 的錄製，救不了 Backend**——零台 Agent 時不能一概說「還可以用」', 'feat(uat): 新增 `GET /api/frontend-auto/agents/overview`：一次回自己每一台 Agent 對`uat-record`／`uat-run`／`backend-uat` 三種能力各自可不可用與原因', 'test(uat): 新增 `scripts/ui-checks/uat-agent-bar.test.ts` 10 項（判斷抽成 `agent-bar-state.ts`，**跟元件 import 同一支**）＋ `uat-agent-owner.mjs` 加到 73 項。**7 種注入全部轉紅**', '⚠️ 面板上原本想放一顆「去 Agent 頁面」的連結，**拿掉了**：這個 App 的分頁是元件內部狀態、沒有網址路由，`<a href>` 會變成整頁重載到不存在的路徑。要做得另開跨元件的導航機制，不在這一版'] },
  { version: '4.201.0', date: '2026-09-18', changes: ['🚨 fix(security): **跨 process 的身分改用簽章，不再直接信任 header**（CodeX 列 P1）。worker 原本讀 `x-auth-user`／`x-jira-email` 判斷「你是誰」，而**它綁在 `0.0.0.0`**——任何連得到那個 port 的人自己組一個帶 header 的請求就能被當成別人；前端 server 也幫不上忙，因為 `index.ts` 的 `ctx.user` 是 **header 優先於 cookie session**。v4.200.0 的擁有者隔離建立在這個基礎上，等於只擋得住正常使用', '✅ 做法：前端 server 用 **cookie 驗過的** `authEmail` 簽一份**帶時間戳、60 秒有效**的簽章轉給 worker，worker 驗過才認；驗不過就是「沒有身分」，**不退回讀 header**。secret 放 `settings` 表——兩支 process 共用同一個 `data.db`，少一個「兩邊設不一樣」的失敗方式。⚠️ proxy **先刪掉呼叫端帶來的** `x-auth-email`／`x-auth-issued`／`x-auth-sig` 再設自己的，不刪的話那段簽章等於沒做', '⚠️ 時間窗**兩邊都擋**（過去與未來）。只簽 email 不帶時間戳的話，簽章一旦被看到就可以永久重放', '🚨 fix(uat): **`/api/frontend-auto/runs/:id/stop` 完全沒驗擁有者**（CodeX 實測：Alice 停 Bob 的執行會成功、送出停止訊息、刪掉 session 與 activeRun、還寫了 DB）。而且**第一行就是 `activeRuns.delete(runId)`**——就算之後才擋，那一下已經把別人的執行停掉了。檢查移到所有動作之前。⚠️ 執行的擁有者**不能用 `frontend_auto_runs.ran_by`**：那一欄是前端帶上來的字串（`localStorage`，預設 `local-user`），拿它授權等於沒有授權', '🚨 fix(uat): 清單與派工**改用同一支 `agentUsability()`**（CodeX 實測：斷線的 Agent 仍然列在清單上、派工卻拒絕）。清單現在每台都帶 `usable` 與不可用原因，而那是**跟派工同一套算出來的**', 'fix(security): Backend UAT（`/api/osm-uat/agents` 與兩處派工）一起改用驗過的身分——它跟 H5/PC 同源', 'test(security): `uat-agent-owner.mjs` 67 項（+35）。新增：**只帶 header 的冒名**（清單空、派工 401、無副作用）、**過期簽章**、**簽章竄改**、**越權停止執行**、**crop／screenshot 越權**、**清單說的可用性逐台對照派工結果**。**8 種注入全部轉紅**', '⚠️ test: 「過期的簽章不算身分」原本是**改掉時間戳但不重簽**——被擋下來的其實是簽章不符，**把有效期整段拿掉照樣綠**。`signInternalIdentity()` 加了一個只給測試用的 `issuedAt` 參數，才驗得到那一道。這是同一種形狀今天第三次出現（測試自己製造了讓斷言成立的條件）', '🚨 **部署注意：server 與 worker 必須一起重啟。** 只重啟一邊的話，worker 收不到簽章 → 所有人的 Agent 清單會變空、派工全部擋下（`npm run pm2:restart` 會同時重啟兩支）'] },
  { version: '4.200.0', date: '2026-09-18', changes: ['🚨 fix(uat): **H5／PC 的 Agent 派工沒有擁有者隔離**（CodeX 列 P1）。Backend UAT 一直有濾 `ownerKey`，只有這條線漏掉——`getUatAgents()` 掃的是**全部** `agentConnections`，`/record/start` 的自動挑選也是。後果是清單列出別人的機器，而且**錄製的瀏覽器會開在別人的桌面上**', '🚨 fix(uat): 執行那條（`/runs/:id/execute`）同源而且更糟：自動挑選沒帶 owner，指名只用 `agentConnections.get()`——**沒驗擁有者、沒驗能力、沒驗忙碌**，而且拿不到時會**默默掉到伺服器端執行**。使用者對著一個「成功」的畫面，找不到自己指名那台在跑什麼', '✅ 清單與派工現在**共用同一支 `pickUatAgent()`**（CodeX 要求）。兩邊各寫一份的結果是「畫面說可以派、送出卻被拒」或更糟的「畫面說不行、送出卻真的派出去了」。指名失敗一律回明確狀態碼與原因，**不退回本機**', '🚨 fix(uat): **session 本身也要比對擁有者**。sessionId 會出現在前端的請求裡，知道它的人原本就能停別人的錄製、拿走別人的步驟。`status`／`stop`／`pause`／`crop`／`screenshot` 全部補上。⚠️ 這一版之前開的舊 session 沒有 `ownerKey`，一律放行——不放行的話，升版當下正在錄的人會突然停不掉自己的錄製', '⚠️ 「不是你的」與「不存在」回同一句錯誤——講出「那台是別人的」等於確認它存在', 'feat(uat): 清單多回一個 `outdated`（自己的、有連線、但缺能力的數量）。**「有連線但缺能力」要跟「一台都沒有」分開講**——前者按「更新程式碼」就好，只說「目前沒有」的話，使用者看著明明連上的機器完全無從判斷', 'test(uat): 新增 `scripts/ui-checks/uat-agent-owner.mjs`，32 項，**真的把 router 掛進 express 打**，並用跟 `worker.ts` 一模一樣的方式建立 request context。假 agent 用 stub ws 收訊息，所以「有沒有真的派工出去」看得見。涵蓋 CodeX 指定的：只有別人的 Agent 在線、可錄不可跑、忙碌、選定後斷線、查不到登入者，外加「別人的 session」。**8 種注入全部轉紅**', '⚠️ test(uat): 第一版測試從 localhost 打，於是 `/record/start` 走的是「本機錄製」那條路（根本不碰 agent）——「自動派工不會挑到別人的」那條**假通過，而且真的開了一顆 Chrome 出來**。改成預設帶 `x-forwarded-host` 裝成遠端請求', '⚠️ **殘留風險（未處理，已告知）**：worker 的身分來自 `x-auth-user`／`x-jira-email` header，而前端 server 的 `ctx.user` 是「header 優先於 cookie session」。也就是這道隔離擋得住正常使用，**但擋不住手工帶 header 的請求**。現行 `/api/frontend-auto/*` 前端不會送 `x-jira-email`，所以實務上等同登入帳號。真正的修法是跨 process 不要信任 header，那會動到 Backend UAT 與其他功能共用的身分管線，**不在這一版範圍**'] },
  { version: '4.191.1', date: '2026-09-18', changes: ['🚨 **fix(ui-screenshot)：第二張之後全部 `Lobby has no machine matching`。**使用者實跑回報：第一張 OK，後面每張都說「查無此 model」。真因是**重新載入後根本沒站在大廳**——可能自動回到剛才那台機台裡，也可能面額彈窗直接蓋在畫面上，兩種情況掃卡片都是 0 張', '⚠️ **錯誤訊息把人帶偏了**：掃到 0 張卡片時我報的是「查無此 model」，看起來像那個 model 不存在。現在訊息會附上「大廳共幾張卡片、其中幾張讀得到名稱」，一眼分得出是「沒站在大廳」還是「真的沒這款」', '✅ 新增 `ensureUiScreenshotLobby()`：先關彈窗 → 確認看得到大廳卡片 → 還是看不到就退出機台再回大廳（最多 3 輪）。⚠️ 這裡的「退出機台」跟截圖後不再做的那個 Quit 是兩回事：這是**為了回到大廳**，不是收尾', '⚠️ 卡片元素出現 ≠ 名稱已經渲染好（`.grid-item-name` 會晚一點）。掃到 0 筆時先等 2.5 秒重掃一次，不要馬上下結論——不然畫面才剛載完就被判成「查無此 model」'] },
  { version: '4.191.0', date: '2026-09-18', changes: ['🚨 **fix(ui-screenshot)：彈窗不只一層，改成「關到偵測不到為止」。**使用者截圖顯示：第一層面額選單關掉後，有些機台還會再跳一層「SELECT A DENOMINATION → YES / NO」，把畫面下半部整片蓋住。⚠️ 它的壞法是**截圖照樣拍得到**——只是拍到的是被蓋住的畫面', '新增 `dismissUiScreenshotPopups()`：最多 4 輪，第一層點面額、第二層按 **YES**（使用者指定，跟第一層一樣走「選下去」而不是取消）。⚠️ 只在**看起來是彈窗的容器**裡找按鈕（class 帶 select/popup/overlay/dialog/confirm）——遊戲畫面裡到處都是英文字，在全頁找文字 YES 亂點是會出事的', 'chore(ui-screenshot): 重新載入模式**不再走「離開機台」流程**（使用者指定）：下一張本來就會關掉整個 context 重開，多跑一次 Quit 只是多花時間、多一個會卡住的地方。⚠️ 副作用寫在程式註解裡：機台釋放若有延遲，下一張可能被迫換台——會自動換同 model 的另一台，每張圖都有記錄實際機台號', '🚨 **fix(ui-screenshot)：大廳掃描的 occupied 判定曾被改成永遠不成立。**用 Python 腳本改檔時，`\\b`（字界）被當成字串跳脫寫進檔案，變成**真的 backspace 控制字元**（`/\\x08occupied\\x08/`）——正規表示式永遠配不到，**所有機台都會被當成「可用」**', '⚠️ 這種壞法完全沒有徵兆：`tsc` 過、build 過、畫面照常跑，只有 eslint 的 `no-control-regex` 抓得到。這個 repo 之前就踩過同一個形狀（bridge 那次是 `\\r`／`\\n`）。教訓同樣一條：**改檔用寫成檔案的腳本，不要用 heredoc／`-e` 內嵌**，改完用 `cat -v` 或 grep 控制字元確認'] },
  { version: '4.190.1', date: '2026-09-18', changes: ['🎨 **fix(ui-screenshot)：model 選取改成彈窗，左欄不再被擠爆。**使用者回報「版面有點擠、顯示需要完全」——原本把整份 model 清單塞在左邊那條窄欄裡，名稱被折成兩行、按鈕各自換行、清單框只有 260px', '彈窗是 860px 寬、兩欄排版，名稱完整顯示不截斷；加上搜尋框、全選／只選有空機／清除，底部固定顯示「已選 N × 解析度數 ≈ 幾分鐘」。左欄只留「掃描大廳」與一行摘要', '⚠️ 高度用 `maxHeight` 不用 `height`：model 少的時候不要撐出一大片空白', '⚠️ **兩個彈窗都補上 Portal**（含原本的截圖預覽）：修仙版的 `.osm-page` 帶 `transform`，會讓裡面的 `position: fixed` 以它為基準而不是視窗——遮罩縮成一小塊、內容被切掉。Jackpot 告警設定才剛踩過同一個坑（v4.185.2）', '🐛 **fix(ui-screenshot)：39 台被誤判成「無法判斷 model」。**名稱尾巴有兩種寫法——`Leprechaun-NCH1505`（場館+編號）與 `Fortune-0289`（只有編號），第一版只認前者，後者整批被排除在清單外。⚠️ 它的壞法是**安靜的**：那些機台不會報錯，只是從可選清單裡消失'] },
  { version: '4.190.0', date: '2026-09-18', changes: ['✨ **feat(ui-screenshot)：自動選機。**不再需要用 Sheet 指定機台——掃大廳、依 model 分組、每個 model 自動挑一台**沒被佔用**的進去拍。使用者需求：機台有人時進不去，用 Sheet 指定難免撞到被佔用的', '🚨 **分組的鍵是 model，不是遊戲代號。**實測（用使用者提供的正式 token 唯讀掃描）：697 台 → **125 種 model**，而**一個遊戲代號底下常有多個 model**（WLZBHELIX 39 台有 14 種、WLZBLINK 95 台有 5 種、DFDC 42 台有 5 種）。用遊戲代號分組的話一款只會拍到其中一個 model，**其餘的永遠不會被拍到，但畫面上看起來「這款有拍」**', '✅ **佔用狀態直接讀 DOM**：卡片上就有 `occupied` class，不必點進去才知道。125 種 model 裡 **50 種只有 1 台**（standalone 型自然退化成「指定那一台」）、**53 種當下沒有空機**', '⚠️ **`occupied` 只是候選，不是保證**（CodeX review）：點下去可能已被別人搶先。所以進場後仍用「真的進到機台＋推流就緒」確認，失敗就換同 model 的下一台', '⚠️ **每個解析度都要重新載入 → 每一張都可能被搶台。**做法：優先回上一張用的那台，被佔走才換，**每張截圖都記錄實際機台號**（新增 `actual_gmid` 欄位，畫面與日誌都看得到）。使用者定案「可以換台」', '新增 `/api/ui-screenshot/scan-lobby`（叫 Agent 掃一次大廳回報 model 清單，120 秒逾時）與 `/scan-result/:scanId`。前端新增 model 勾選清單、「只選現在有空機的」、預估耗時，以及「也拍大廳本身」（不進機台）', '⚠️ **解析不出 model 的機台單獨列出，不併進任何一組**：名稱格式實測有例外（`10*****48 Emperor` 這種帶遮罩數字的）。硬塞進某組等於偷偷換了拍攝對象', '🐛 **順手修一個會炸的坑**：gmid 現在可能是 `JJBX / Endless Treasure`（含空白與斜線），而它會被當**資料夾名稱**。不處理的話 `join()` 會把它切成兩層目錄、讀圖路由組不回同一個路徑 → 圖片全部 404，還有路徑穿越風險。已加 `safeSegment()`，前端組圖片網址也補上 `encodeURIComponent`', '⚠️ 部署注意：`/api/ui-screenshot/*` 是 **toppath-worker** 在服務的（server 只轉發），只重啟 toppath-server 會看到舊行為；Agent 端的改動則要**重啟 Local Agent**（`npx tsx server/agent-runner.ts`）'] },
  { version: '4.189.0', date: '2026-09-18', changes: ['🚨 **feat(ui-screenshot)：多解析度改成「每個解析度用該尺寸重新載入」（預設開）。**原本是一台機台只進場一次、之後**只改視窗大小**連拍所有解析度——快，但使用者確認**這些遊戲的版型是載入當下依視窗大小決定的**，所以拍到的其實是「用 A 尺寸載入、硬撐成 B 尺寸」的畫面', '⚠️ 這個差別最難發現的地方在於：**舊做法每一張都拍得到、看起來完全正常**，只是那個尺寸真正的版型從來沒出現過——也就是這個工具最該抓的問題，它結構上抓不到', '舊的快速模式保留成開關（「每個解析度重新載入」關掉即可），適合只想看畫面有沒有出來的情況', '⚠️ **單一解析度失敗只標那一張。**重新載入模式下每張都要重進機台，某個尺寸卡住是常態；沿用舊的「整台一起標失敗」會讓畫面看起來像「這台完全拍不到」', '⚠️ context 建在 try 內：建在外面的話它一失敗就落到外層 catch，而外層 catch 會把**這台機台的每一張都標成失敗**，包含前面已經拍好的', '成本要有心理準備：每張都要重新進場，**每台機台約需「解析度數 × 20～30 秒」**（13 個解析度 ≈ 5 分鐘），介面上已標示', '⚠️ 這支跑在 **Local Agent**（`npx tsx server/agent-runner.ts`），不是伺服器程序——改完要**重啟 Agent** 才會生效，只重啟 toppath-server 沒有用', 'chore: 順手發現「並行數」是三層都不存在的功能——前端寫死送 1、DB 欄位擺著、Agent 完全沒讀。這次**不做**（需要多組 token 才能真的並行，使用者確認現階段不需要），但記在這裡免得之後有人以為它會生效'] },
  { version: '4.188.1', date: '2026-09-18', changes: ['🐛 **fix(jackpot)：告警設定視窗標題列有一塊顏色不一樣。**使用者回報「這一塊為什麼會有兩個顏色」——根因是 v4.185.1 的 sticky 標題列：sticky 元素必須**自己有底色**去蓋住捲過去的內容，而修仙版的 modal 底色是**漸層**，用任何單色去蓋都會在那一段變成看得出來的補丁', '✅ 版面改成 **flex 直欄：固定標題 + 中間自己捲 + 固定按鈕列**。標題列不再覆蓋任何東西，底色直接讓 modal 自己的漸層透出來，只留一條分隔線。順帶解決 sticky 版本會壓在圓角上的問題', '⚠️ 這類「只有某一套主題看得出來」的樣式問題，用單色去補是治不好的——**只要底色是漸層或圖片，單色補丁一定會露出接縫**。要嘛不覆蓋（本次做法），要嘛用 `backdrop-filter`', '`--modal-sticky-bg` 變數已不再需要（`--modal-sticky-line` 留著給分隔線）'] },
  { version: '4.188.0', date: '2026-09-18', changes: ['✨ **feat(jackpot)：「最大獎池／第二獎池」對到哪個等級改成每款遊戲可自訂，不再寫死 Grand／Major。**使用者指出：**有些遊戲最大的是 Fortunate，有些根本沒有 Fortunate**——list.json 只說得出「最大」與「第二大」兩組範圍，對到哪一層是每款遊戲各自的事', '設定視窗每款遊戲標題列多兩個選單（最大獎池／第二獎池，可選五個等級或「無」）。改了之後**對照值會立刻搬到對應那一列**：實測把 RISINGROCKETS 的最大獎池改成 fortunate，`list.json 1,000,000／3,000,000` 就從 Grand 列移到 Fortunate 列，Grand 列變成「未指定為最大／第二大」', '⚠️ 型別層面把「等級」與「角色」拆開：`resolveJpThreshold()` 與 `watchCompareState()` 現在收的是 **role（top／second／null）**，不是等級名稱。寫死等級名稱的話，設定改了判定也不會跟著改——而畫面會照常顯示，沒有任何徵兆', '⚠️ **同一個等級不能同時是最大與第二大**（後端擋 400、前端選了會自動把另一邊清成「無」）——否則同一格門檻會有兩種解釋', '新增 `jackpot_level_map` 表與 `/api/osm/jackpot/level-map`（GET／POST，POST 要管理員 PIN）。**跟預設一樣的就不落資料列**，這樣「有沒有被改過」一眼看得出來；存檔失敗會跳提示，不靜默——靜默的話選單看起來已改、判定卻還用舊的', '未被指定為最大／第二大的等級，對照欄文案從「list.json 無此層級」改成「**未指定為最大／第二大**」——前者在可自訂之後會變成謊話', 'test: 21 項（+2）、6 突變體全過。新增的兩條直接釘「Fortunate 被指定為最大池時要讀 high/low」「Grand 被指定為第二池時要讀 mhigh/mlow」。對照顯示那支 11 項也同步改成 role', '端點自我測試：POST→GET 往返正確、同等級重複被擋 400、設回預設會刪除資料列'] },
  { version: '4.187.0', date: '2026-09-18', changes: ['🚨 **fix(jackpot)：門檻比對不再綁 channel。**使用者定案「channel 其實可以不用管，跟 API 的讀取是沒關係的」——兩邊的 channel 不是同一個維度：`getjpinfos?channelid=4171` 回的是 **37 款**（整個平台的獎池），而 list.json 的 `channel4171` 只涵蓋 **4 種機種**（某個場館的攝影機清單）', '⚠️ 綁 channel 時的實際後果：37 款只對得到 1 款有門檻。逐款查過之後才看出來**其中 25 款是「代號對得上、但在別的 channel」**（`osmwlzbhelix` 在 ch4179/4182、`osmjjbx` 在 ch4174…）。這不是配對邏輯壞掉，是拿錯維度當 key', '✅ 索引的 key 從 `channel|機種` 改成**只有機種代號**。同一機種跨 channel／跨辨識機的設定全部收進同一個 entry，`channels` 欄位保留出現過的 channel 供顯示', '⚠️ **代價照舊不隱藏**：同機種在不同 channel 的門檻確實可能不同（MOREPUFF 6M/3M vs 20M/8M、DRAGONTRIO 6M/3M vs 15M/3M），這種一律判 **conflict**，不合成也不挑一個——挑了就是我們自己決定該用誰的範圍', '實測（channel 4171 的 37 款）：**有門檻 11／範圍衝突 5／list.json 有這台但沒設門檻 13／查無此機種 8**。對照修改前是「有門檻 1」', '查無此機種的 8 款（代號整份 list.json 都沒有）：`osmsuperburstlink`／`osmtriplepot`／`osmdfdc`／`osmhotpot`／`osmlightninggongs`／`osmcointrio`／`osmluckylooter`／`osmdfdc10pct`。⚠️ 使用者已確認 **`osmdfdc` 就是 `DFDC`、完整對應不做模糊比對**，所以它不會去配 `DFDCGRAND`／`DFDCMINI`', 'test: 19 項（+1）、6 個突變體全數被殺。新增的斷言釘住兩件事：**別的 channel 的機種也要查得到**、**同機種跨 channel 值不同必須判衝突**'] },
  { version: '4.186.0', date: '2026-09-18', changes: ['✨ **feat(jackpot)：告警設定視窗直接對照 list.json 的值。**使用者要求「數值上需要對著」——每個「最小值／最大值」輸入框**正下方**顯示 list.json 對應的那個數字（Grand 對 `low`/`high`、Major 對 `mlow`/`mhigh`），同一欄上下對齊。相同是綠字、不同是橘字並給一顆「套用」把 list.json 的值帶進輸入框', '視窗上方講清楚誰說了算：**判定時 list.json 優先，這裡填的值只有在 list.json 沒提供時才會被採用**——不講的話，人會以為在這裡改了就一定生效', '⚠️ **四種「沒有數字」分開講**：`list.json 無此層級`（Minor/Mini/Fortunate 本來就沒有）／`查無此機種`（要去 list.json 加這台）／`未提供`（有這台但沒設範圍）／`範圍衝突`（多台辨識機不一致，要去修到一致）。合併成一句「—」的話畫面照樣有東西顯示，但看到的人只會以為功能壞了', '⚠️ 對照值走**新的獨立端點** `/api/osm/jackpot/watch-thresholds`，不從 `/state` 拿：`/state` 的 thresholds 只有在獎池上游（getjpinfos）抓成功時才產生，那支掛掉時設定視窗會整片空白——但 list.json 是另一條線，它還活著。gameid→機種代號的對應**只在後端做**，前端再實作一次遲早會漂掉', '🎨 **fix(jackpot)：告警設定視窗套回修仙版風格。**改用既有的 `.modal-overlay` / `.modal` class——修仙版的金框、模糊底、輸入框配色都掛在這兩個 class 上，v4.185.2 改走 Portal 之後 scope 在 `.osm-page` 底下的規則就不再套用了', 'sticky 標題列／底部按鈕的底色改用 `--modal-sticky-bg` / `--modal-sticky-line` 兩個變數（`App.css` 給預設值、`xianxia-complete.css` 覆寫）。sticky 元素一定要有自己的底色，寫死顏色在另一套主題就是一塊補丁', 'test: 新增 `scripts/ui-checks/jackpot-watch-compare.mjs`，11 項、5 個突變體全數被殺', '⚠️ **突變測試當場抓到我自己寫的空斷言**：「衝突時不給值」原本只驗 `grand: null` 那一種形狀，於是「衝突時照樣採用第一台的值」這個突變體**活了下來**——因為那個形狀根本沒有值可以採用。補上「還帶著值時也必須判衝突」才守得住。這個 repo 已經吃過好幾次同形狀的虧'] },
  { version: '4.185.2', date: '2026-09-18', changes: ['🐛 **fix(jackpot)：告警設定視窗在修仙版仍然是壞的**（v4.185.1 只修好普通版）。根因跟配色無關——**修仙版的 `.osm-page` 帶了 `transform`（即使是 identity matrix），會建立新的 containing block**，裡面的 `position: fixed` 就不再以視窗為基準，而是被關在 `.osm-page` 的盒子裡', '實測數字：遮罩的高度只有 **258px**（視窗 950），modal 的 `top` 是 **-177**——上緣被切掉，v4.185.1 加的 sticky 標題列也跟著失效。所以畫面就是「一片沒有標題的表格」，而**普通版完全正常**', '✅ 改用既有的 `Portal` 元件掛到 `document.body`。這個 repo 其他 modal（Jira／機台測試／帳號池選取）早就都走 Portal，所以只有這一支踩到', '⚠️ 副作用（可接受）：modal 移出 `.osm-page` 之後，修仙版那些 **scope 在 `.osm-page` 底下的樣式就不再套用**，輸入框回到基本深色樣式；按鈕類是全域 class 所以仍保有修仙版外觀', '⚠️ 查這種問題不要只看 CSS：症狀長得像配色或 z-index，實際是**版面座標系被換掉**。量 `getBoundingClientRect()` 跟往上找有 `transform`／`filter`／`backdrop-filter` 的祖先，比讀樣式表快得多'] },
  { version: '4.185.1', date: '2026-09-18', changes: ['🐛 **fix(jackpot)：告警設定視窗打開像壞掉。**使用者回報「setting 視窗打開會呈現這樣的畫面」——標題 `Jackpot 告警設定` 的顏色是 `#1e293b`，**跟 modal 底色完全同色**，整行字看不見；捲一下之後畫面上只剩一片沒有標題的表格', '這個 modal 是照**淺色底**寫的，底色改深之後沒跟著改：標題、遊戲代號（`#334155`）、表頭（`#64748b`）、分隔線（`#e2e8f0`／`#f1f5f9`）全部是淺色底的配色。已一併改成深色底可讀的值', '⚠️ **標題列與底部按鈕改成 sticky。**清單是 37 款 × 5 層，捲下去之後「關閉」與「儲存設定」都摸不到——使用者截圖裡看到的就是捲進去之後的狀態', '這個問題**不是 v4.185.0 造成的**，是既有的配色問題，只是這次才被打開看到'] },
  { version: '4.185.0', date: '2026-09-18', changes: ['🚨 **feat(jackpot)：獎池監控的門檻改以 osm-watch 的 `list.json` 為準。**使用者說明需求：圖像辨識偶爾會傳出識別錯誤的數值，第一版靠我們自己在 `jackpot_settings` 手填的門檻告警，結果是「第一時間調不動」——**控制辨識取值範圍的是辨識機上的 list.json，不是我們那份**。優先序改成 list.json > 手動 > 內建預設', '欄位語意（使用者確認）：`high`/`low` = **最大獎池**上下限、`mhigh`/`mlow` = **第二獎池**上下限，用途是限制圖像識別的取值範圍。Minor／Mini／Fortunate 沒有對應，維持手動設定', '⚠️ **手動值不被靜默覆蓋**：與 list.json 不一致時標「手動≠來源」。那個落差本身就是使用者要看見的東西', '⚠️ **「來源未提供」與「這次沒抓到」分開顯示**（CodeX review）：前者修接口也不會有值，後者才是暫時的。混成一句「正在用預設」會讓人一直等一個永遠不會來的修復。舊快取標「上次讀取值」', '⚠️ **用詞**：抓得到 list.json **不等於**辨識機已載入它（CodeX review）——畫面與告警一律寫「list.json 設定值」，不寫「實際生效」。測試有一條專門釘這個字眼', '⚠️ **多台辨識機給不同範圍時不合成範圍**。原本打算「取最寬」，CodeX 指出那會放過更多辨識異常；改成標「範圍衝突，無法唯一判定」並退回手動／預設，讓人去修 list.json', '⚠️ **覆蓋率以目前監控對象為分母**（CodeX review），不是用 list.json 自己的統計——否則「它裡面根本沒有的機種」會從分母消失，看起來覆蓋得比實際好', '🚨 **實測覆蓋率很低，這是來源資料的現況不是程式問題**：channel 4171 監控 37 款，只有 **1 款**（RISINGROCKETS）拿得到 list.json 門檻，3 款配到組合但來源沒設，33 款 list.json 查無此機種。其他 channel 也類似（4182：37 款中完整 3／部分 4）', 'list.json 全站統計：24 台辨識機、217 個 pool 項、**只有 8 個 channel**、37 組 channel×機種（兩層都有 13／只有一層 4／完全沒有 20／跨辨識機衝突 4）', 'feat: 告警訊息加上「門檻來源」一行——使用者的痛點是調不動，看到告警卻不知道現在的範圍哪來的就得再查一次', 'feat: 頁面加「門檻來源」區塊（讀取時間／失敗沿用／覆蓋率）與「重新讀取」按鈕（平常 5 分鐘 TTL）。**list.json 狀態獨立於獎池上游**：獎池那支掛掉時門檻狀態照樣顯示，不會停在「尚未載入」', '🚨 security: list.json 的回應**明碼帶著 `ossAccessKeyId`／`ossAccessKeySecret`／`UserSig`**。程式只保留推導出來的門檻，**原始 JSON 不落地、不寫 log、不進 DB**；token 走 `OSM_WATCH_TOKEN`', 'test: 新增 `scripts/ui-checks/jackpot-watch-threshold.mjs`，18 項、6 個突變體全數被殺且每個都由**預期的那條**抓到。突變體都是真的可能寫出來的版本（衝突取最寬、兩種失敗共用 flag、手動優先、舊快取當成當下值、單邊缺值整組放棄、mismatch 不標）——**它們全都還是會吐出一組上下限，畫面照樣綠燈**', '⚠️ 已知環境問題（不在程式裡補償）：這台開發機時鐘比上游慢約 2 分鐘，`getjpinfos` 因此回 `error 101 参数错误`，本機看不到獎池資料。實測 timestamp +120 秒就會成功——但那是**機器時鐘要校正**，不是程式該解的（`w32tm /resync`，本機 Windows Time 服務沒啟動）'] },
  { version: '4.183.4', date: '2026-09-18', changes: ['🚨 fix(uat): **逾時本身沒有讓那一筆失效**（CodeX 第三輪複驗 P2）。逾時只清了計時器與等待值、**沒有推進序號**，所以「逾時之後**沒有**再按一次」的情況 `isCurrent(A)` 仍然是 true——A 遲到的成功回應會再把畫面改成已暫停，遲到的錯誤也會覆蓋提示。逾時改成走同一支 `invalidate()`', '⚠️ test(uat): **原本那條測試剛好把這個缺口遮住了**——它在逾時之後先送出 B，而 B 的 `begin()` 本來就會推進序號，於是 A 自然失效，看起來像逾時有做這件事。新增 ①b **刻意不送下一筆**，直接驗逾時有沒有讓自己那一筆失效。18 項（+3），第四輪注入 6 種全部轉紅'] },
  { version: '4.183.3', date: '2026-09-18', changes: ['🚨 fix(uat): **逾時之後，舊請求遲到的回應會把新那一筆的等待一起清掉**（CodeX 複驗 P2）。A 逾時 → 按鈕恢復 → 使用者送出 B → A 遲到的回應執行清理，**把 B 的計時器與等待狀態一起收掉**，而 B 根本還沒回來。每一筆請求現在帶序號，舊序號一律失效；回應、catch、計時器三條路都只處理仍有效的那筆', '♻️ refactor(uat): 等待狀態機抽成 `src/features/uat/pause-gate.ts`。**理由是可測性**——這段全是時序（送出／逾時／遲到的回應／輪詢確認四件事交錯），寫在元件裡只驗得到「原始碼長成那樣」，而這一輪三個 bug **每一個都是長得對、跑起來錯**。抽出來之後可以直接把時序造出來跑', 'test(uat): 新增 `scripts/ui-checks/uat-pause-gate.test.ts`，15 項，**跟元件 import 同一份實作**（測試裡重寫一份規則就是在驗自己）。涵蓋 CodeX 指定的交錯時序：逾時後送出下一筆、舊計時器不得收新的、輪詢收到相反的值不算確認、cancel 之後計時器不得再觸發。第四輪 **5 種注入全部轉紅**', '⚠️ test(uat): 誠實記一處**殺不死的突變**——舊計時器有兩道防線（`clearTimeout` 與計時器自己比對序號），任一道單獨拿掉另一道都擋得住，所以個別注入殺不死，兩道一起拿掉才會紅。那個序號比對目前是**不可達的防禦性程式碼**，留著是為了擋住「哪天有人把 clearTimeout 拿掉」。已寫進測試檔的開頭，不假裝它被覆蓋'] },
  { version: '4.183.2', date: '2026-09-18', changes: ['🚨 fix(uat): **主畫面的暫停可能永久卡在「同步中…」**（CodeX 複驗 P2）。`pausePending` 在送出前就設 true，但 8 秒計時器起在**回應之後**——`fetch` 被拒絕、回的不是 JSON、或請求根本沒回來的話，計時器從來沒開始、也沒有 catch 收尾，按鈕就再也回不來，而且沒有任何錯誤。改成**計時器先起跑再送出**，並補 catch 與 `response.json().catch()`（502 那種 HTML 錯誤頁會讓 `.json()` 直接拋）', '🚨 fix(uat): **等截圖那段 await 之間才按暫停，截圖積木照樣會長出來**（CodeX 複驗 P2）。前一版的檢查貼在**入口**，只擋得住「按下去時已經是暫停」。截圖是一段 await，中途狀態會變——判斷要**貼著副作用**（寫入／送出）而不是貼著入口。兩個 host 都補', 'test(uat): 接線 45 項（+7），新增 ④b **真的跑 `saveCropFromRecorder`**、在 stub 的截圖過程中把 `paused` 翻成 true，重現 CodeX 描述的時序（為此把它 export 出來——這種時序讀原始碼看不出來）。第三輪 5 種注入全部轉紅', '⚠️ test(uat): 「截圖完成回呼有擋 paused」原本是**整個函式搜**——入口那一道會頂上來，把競態那一道拿掉也照樣綠。改成只看 `captureScreenshot` **之後**那一段', '⚠️ chore: 注入測試自己也有一個坑：`await response.json().catch(() => ({}))` 這個片段在檔案裡出現**兩次**，`String.replace` 只換第一個，於是注入改到的是**別的函式**——看起來像「斷言沒生效」，其實是注入打歪了。注入腳本已加上「片段必須唯一」的檢查'] },
  { version: '4.183.1', date: '2026-09-18', changes: ['🚨 fix(uat): **面板展開後可能有一截跑到畫面外**（CodeX 覆核 P1）。拖到視窗底部再展開、或逾時提示跳出來讓面板長高，下半截就會出界——而**展開時收合列那顆停止是藏起來的**，等於停止鈕整個按不到。每次重畫完都夾一次；⚠️ 只有真的出界才動，無條件夾的話還沒被拖過的面板會從「貼右邊」變成固定 left 座標，之後把視窗拉寬就不跟著右邊走', '🚨 fix(uat): **暫停中仍然可以新增截圖積木**（CodeX 覆核 P2）。暫停的定義是「不新增積木」，**截圖積木也算**。crop 入口改成明確回 409（靜默 ok 的話畫面會進入框選模式、框完卻什麼都沒發生），⚠️ **完成回呼也要再擋一次**——框選是一段持續的操作，使用者可能框到一半才按暫停，入口那道早就過了', '🚨 fix(uat): **agent 模式的修仙版面板永遠不會出現**（CodeX 覆核 P2）。初始注入那兩行漏傳 `sess`，注入的是預設主題；而 `__toppathRecorderInstalled` 那道防重複會讓後面帶 `sess` 的重注入變成 **no-op**。失敗方式是沒有任何錯誤——主題就是不生效', '🚨 fix(uat): **主畫面按暫停之後沒有等待狀態**（CodeX 覆核 P2）。agent 模式只是把指令丟過去，按鈕看起來像沒反應。改成禁用＋顯示「同步中…」，⚠️ 而且**只有收到「我們要求的那個狀態」才算確認**（收到相反的不清掉等待，那代表 agent 還沒處理完），8 秒沒等到就提示未確認、不會永遠卡著', 'fix(uat): agent 模式的面板步數把 **server 那側自己加的截圖積木**算進去（新增 `uat_record_extra_step`）。截圖積木是 worker 加進 server 清單的，agent 自己的清單看不到——不補的話使用者會看到「我加了截圖但步數沒動」', 'test(uat): 瀏覽器 94 項（+10）、接線 38 項（+14），**兩輪注入 12 + 8 = 20 種全部轉紅**。新增 ⑩b2 **走真正的按鈕**驗暫停接線——⑩c 是直接改 host 狀態的（它要測跨導頁），所以按鈕根本沒接上去也照樣全綠，這是 CodeX 指出的缺口；⑩b3 驗「拖到底部再展開，停止鈕仍然按得到」', '⚠️ test(uat): 按鈕改用 `data-toppath-rec-btn` 定位，不要靠文字或 aria-label——這幾顆的文字會隨狀態改變，靠文字抓的測試會在**自己按下去之後突然找不到那顆按鈕**（Backend 那支踩過）', '⚠️ chore(uat): 主題隔離的檢查當場抓到我寫的一段**註解**把修仙版的字面帶進普通版的腳本——註解也會被嵌進頁面，所以裡面不能寫出任一主題的實際用詞', '⚠️ test(uat): 「重注入之後有再同步」那條接線檢查是**整份檔案搜**的，修好初始注入之後它就被那一處頂上來——把換頁那一處整個拿掉也照樣綠。改成限定在 `Page.loadEventFired` 那一段裡找，並另外釘住初始注入那一處。**修好一個地方讓另一條測試變成假的**，這種漂移只有注入測試看得見'] },
  { version: '4.183.0', date: '2026-09-18', changes: ['✨ **feat(uat)：H5／PC 錄製視窗有控制面板了**——以前要停止錄製得回主畫面，錄製視窗裡什麼都沒有。版面由 CodeX 設計：窄浮動面板、右上、預設收合、**停止永遠露出**（收合狀態也按得到）；可拖曳、放開貼邊、縮放後夾回可視範圍', '面板第一版只有三件事：**停止、暫停／繼續、目前步數**。CodeX 刻意把另外兩格拿掉——「TC 歸屬」是 Backend 的 Lark TC 綁定，**H5/PC 錄的是腳本、這個概念不存在**；「加入截圖」要存 baseline 需要 `scriptId`，主畫面現在不會下發，為了填版面先塞預設值等於做一顆按了會靜默失敗的按鈕', '🚨 **暫停的權威狀態放在 host，不放頁面。**錄製器每次導頁都重新注入、面板整個重建——狀態記在頁面的話，「暫停之後導頁」會變成**以為還暫停、其實在錄**，而畫面上完全看不出來。所以每份新文件一律從「尚未同步」開始，host 推狀態過來才允許收錄；面板在那之前顯示「同步中」，**不自行預設成錄製中**', '⚠️ 暫停有**兩道閘門**，兩道都必要：頁面那道擋得住「已經知道自己暫停」，host 那道擋得住「頁面還沒收到狀態」的空窗期。少了 host 那道，重注入之後那幾百毫秒的操作會被錄進去', '⚠️ 步數由 **host 的實際清單**回填（含開頭那顆 `goto`），頁面自己數會少一步；**還沒同步時顯示「—」不顯示 0**——0 是「一步都沒錄到」，那是假話', '⚠️ 暫停的語意（CodeX 定）：只停止新增積木，遊戲照常跑；**暫停期間不轉成等待積木、恢復也不補錄**，所以跳過的操作可能讓重播對不上', '⚠️ **停止／暫停要收到 host 確認才顯示完成**，確認前禁止重複送。逾時 5 秒顯示「沒有得到確認」，**而且面板會自己展開**——提示放在展開區裡，收合著等於沒有提示，使用者會以為停了就走人，留下一顆還在錄的瀏覽器', '🚨 fix(uat): 第一版把「面板操作不傳給遊戲」的隔離掛在**捕獲階段**，結果 `stopPropagation` 發生在事件抵達目標之前——**面板自己的按鈕全部收不到事件，按了完全沒反應也不報錯**。改掛冒泡階段。（只擋得住冒泡階段的監聽器；掛在 document／window 捕獲階段的攔不到，已在程式碼裡註明，不宣稱完整隔離）', 'fix(uat): 截圖前把面板藏起來、`finally` 放回來——框選範圍蓋到面板的話面板會被拍進 baseline，而 baseline 是之後每次執行的比對基準', 'feat(uat): 主畫面也多一顆暫停／繼續，**跟浮動面板共用同一個狀態**（來源都是 host）。⚠️ agent 模式**不樂觀更新**：指令送出去後等 agent 回報才改畫面，否則 agent 沒收到時主畫面會說已暫停、而錄製其實還在繼續', 'feat(uat): 面板配色與用詞跟著畫面模式走（修仙版：墨黑底、青玉主色、細金線，停止寫「收陣（停止）」）。⚠️ **在 Node 這一側就挑好再嵌進腳本**，不是把兩套都寫進去用三元運算子在頁面裡選——那樣普通版的頁面裡照樣找得到修仙版的字串，「不能漏到普通版」就變成檢查腳本驗不到的規則', 'test(uat): 瀏覽器測試 84 項（+24，真的開 Chrome、真的用原始 CDP），新增 `scripts/ui-checks/uat-panel-control.mjs` 24 項（暫停端點是**真的把 router 掛進 express 打一次**，同步運算式是**真的執行**不是比對字串）。**12 種注入全部轉紅**', '⚠️ test(uat): 注入測試抓到我兩條斷言是假的——①「點面板不會被錄成步驟」單獨看會**假通過**（按鈕壞掉時它一樣綠），補上「而且那一下真的生效了」才守得住，上面那個捕獲階段的 bug 就是靠它抓到的；②「逾時提示要看得到」用 `getComputedStyle().display` 驗——**祖先是 display:none 時它照樣回 block**，永遠通過，改用 `getClientRects().length`'] },
  { version: '4.182.0', date: '2026-09-18', changes: ['⏪ **revert(live-ledger)：撤回 v4.180.0 的時鐘偏移補償。**使用者指正——**時差問題本機不處理，上 Spug 就好**。我把「本機比後台慢 120 秒」當成程式要解的問題，改成用 `clockOffsetMs` 算查詢窗上界；但那是**開發機自己的環境問題**，正式環境跑在公網主機（Spug）上時鐘與後台同步、偏移趨近 0，這段補償永遠是 no-op', '⚠️ 而它的代價是真的：上界從一個**固定常數**變成依賴**每 5 分鐘量一次的量測值**——量測若受網路延遲或後台 `Date` header 異常干擾，正式環境的查詢窗會跟著偏。**用一個不會發生的問題，換來一個會發生的風險。**本機時鐘不準就校正機器，不要寫進程式', '`planFetchWindow()` 回到 `now + 60_000`（那個 `+60s` 是保守的安全邊界，跟時差補償無關）；移除 `nowOnObservedAxis` 的 import；時鐘燈的說明改回「僅供觀測，不參與配對校正，也不參與拉取窗計算」', '⚠️ **v4.180.0 的採集死鎖修復完整保留**——那跟時差無關，是真的 bug（「撞上限就不推水位」單獨存在時是單向閥門）。測試從 19 項降為 15 項、突變體從 8 個降為 6 個，**移除的剛好是驗時鐘那 4 項與 M7／M8**，其餘 M1~M6 仍然全數被殺', '教訓：改東西前先確認**這個問題屬於哪一層**。開發機的環境差異不該由正式邏輯承擔，否則會在真正的程式裡留下一段「只為了本機而存在、卻對所有環境生效」的分支'] },
  { version: '4.181.0', date: '2026-09-18', changes: ['📋 **調查結論（無程式變更）：1,184 筆「掉單」的性質，結論是「聚合吻合、逐筆未定」。**這批 MISSING 判定**不改判、不寫回**', '關鍵證據在 agent log 的 `pinus:push`——**一個我前面好幾輪完全沒看的訊息方向**（5,342 筆，比 request／response 各 4,380 還多）。其中 `moneyNtc` 帶 `coin` 與 `reason`（`begin` 扣款／`end` 結算），agent 自己判定結算用的就是它（log 原文：「訊號：coin_update（moneyNtc end，遊戲已結算）」）。而 `dealGMActionReq` 的**回應是純 ACK**，payload 只有 `gameid`／`gmid`／`actionid`，**沒有結算結果、沒有餘額、沒有 round ID**——「這一局成立了沒」從來不在請求／回應鏈裡', '數字：session 內 `moneyNtc begin` **2,082** 筆、後台同帳同時段 **2,082** 筆；`recon_spin` 觀測 **2,800**、實際 WS spin 請求 **2,470**。⚠️ **這只能說「尚未證實後台掉單」，不能說「後台沒有掉單」**——總數相等仍可能是漏筆與重複互相抵銷', '⚠️ 口徑（每一個都被 CodeX 校正過）：`2800−2082=718` 只能稱**數量差**，不能說成「718 筆未扣款的 spin」；時序配對剩下的 24 筆只能稱**時序配對未匹配**，不能說「沒有回應」（log 沒有 request id，無法排除回應錯配）', '⚠️ `begin→begin = 0` **不能**證明沒有「扣款未結算」：時窗最後一筆就是 `begin`，窗內未見後續結算，其餘通知也缺少逐局歸屬。`end→end` 13 次**在算式上**解釋了 end 比 begin 多的 12 筆，但**沒有解釋事件成因**，也不能排除跨窗影響', '🚨 **金額序列比對沒有鑑別力**：後台 2,082 筆全為 88；機台端是 **2,073 筆的差額為 88**（首筆無前值，其餘 8 筆計算待釐清）。全場單一金額時，序列相同**無法區分「正確配對」與「整體錯位配對」**——任何位移都得到同樣序列。原本想拿它當獨立時鐘錨，不成立', '⚠️ 追查過程中我下的三個結論被推翻兩次，錯誤形狀各不相同，值得記住：①**粗篩窗放寬 30 倍**（用 ±90 秒，真實容忍窗是 `0.9×spin 間隔` 約 2–3 秒）得出「998 筆找得到候選」；②**循環論證**——拿 2,772 筆已 `MATCH` 的配對當「獨立真值」估偏移，但 `bindMethod` 查出來是 `nearest` 2769／`absolute_window` 3，**正是同一套時間估計綁出來的**（跟 v4.179.0 面額係數同形狀，在剛修完那個坑的同一天又踩一次）；③**選擇效應當證據**——說「delta 分布在 0 附近空白」，但 `free` 排除了 2,845 個已配對的 orderId，而那些正是殘差最小的，**空洞是自己挖的**', '證據已保全：`server/autospin-logs/_preserved/0906-osmel013-BIGFULINK-session.log`（23,769 行，複製非移動）。⚠️ 另有兩個與「未成局」無關的**採集覆蓋缺口**：`osmel009` 從來不在採集清單（watermark 只有 002/003/008/012/013），以及補抓只往現在走、**不回頭補水位之前**', '下一輪要做的是讓配對不必只靠時間：把**本地 spin 識別碼 → 請求／重試 → push → 局號 → 後台 `orderId`** 整條串起來，遭拒／逾時／斷線也要留紀錄——否則沒有 round ID 的那批，下次仍然無法判定'] },
  { version: '4.180.0', date: '2026-09-18', changes: ['🚨 fix(live-ledger): **後台下注紀錄的採集卡死了 9 天（9/8 → 9/17），而且看起來完全不像壞掉。**根因是「撞上限就不推水位」這條規則**單獨存在時是一個單向閥門**：這支 API 新到舊排序，截斷截掉的是較舊那段，所以不推水位是對的——但下一輪照樣查 `[水位, now]`，窗只會**更大**，於是再度截斷。停機夠久就永遠出不來', '⚠️ 它為什麼沒被發現：`failCount` 只有 3（truncated 每輪只加一次）、`poolChangeReport`／`awardsReport`／`levelsListData` 三個來源當天都還在正常更新，只有這一條斷了。而 `recon_spin` 停在 9/8 被當成「還沒開壓測」——**其實開了壓測也驗不到，因為 L1／L3／跨源全都依賴這條**', '✅ 正解是**分段續抓**（`fetchSegmented()`）：大窗切成段、從最舊那段開始，每段完整抓完才推水位；塞不下就對半切，切到 5 分鐘還滿就停手報異常、水位一格不動。守的不變量是一句話：**水位只前進到「已確認完整抓完」的位置**', '⚠️ 兩種看起來更簡單的修法都不行：提高 `MAX_PAGES` 只是把閥門推遠；把水位跳到現在會讓中間那段**永久消失**且事後查不出少了什麼（v4.99.0 Jira 分頁同一個坑）', '⚠️ perf: 記住「這一輪切到多小才塞得下」，下一段直接從那個大小開始。每段都重新從 4h 試起的話，補 9 天要對後台多打幾百次註定截斷的請求，而且每次都要等完 20 頁才知道失敗', '🚨 fix(live-ledger): **拉取窗的上界原本用寫死的 `now + 60 秒`，那是猜的常數、不是量到的偏移。**實測 `clockOffsetMs = 120100`（本機比後台慢 2 分鐘），所以上界實際等於「後台時間 − 60 秒」——**最新一分鐘的局根本查不到**，接著被老化判定當成 MISSING。改用量到的偏移（`planFetchWindow()`），且**只換上界不動水位**（水位已在後台軸上，兩邊都加就是重複補償，窗會整個往未來平移）', '⚠️ 時鐘偏移燈的說明同步更新：它從「僅供觀測」變成**會實際參與拉取窗計算**，量不到或量錯窗就會偏。配對校正仍然自己算自己的，那部分沒變', '🚨 fix(live-ledger): **v4.179.0 修好的 `denom_changed` 在畫面上是灰字。**前端 `verdict` 的 union 是自己抄的、不是從後端 import，所以後端新增判定時 `tsc` 不會吭聲——結果「比值跟釘住的係數不符」這個**異常**既不算 bad 也不算 match，被畫成中性色。後端抓到了，畫面不說', '✅ UI 補上 `denom_unknown`／`denom_changed`，並新增 `KNOWN_VERDICTS` 守門：**畫面不認得的判定一律當異常顯示**，不再靜靜畫成灰字。另外揭露「N/M 台無法判定」的比例——全台 `denom_unknown` 卻只顯示「0 台不符」，等於把「功能沒在運作」畫成「一切正常」，那正是 v4.179.0 之後的實際狀態', '⚠️ 全部都「沒有結論」時標題色改成 pending 不是綠色；「N 台相符」文案改成「N 台沒看到矛盾」，跟 v4.179.0 後端的結論降級對齊（前一版只改了後端 note，標題漏改）', 'test(live-ledger): 新增 `live-ledger-backfill.mjs` 19 項，以及**自動化突變 runner** `live-ledger-backfill-mutants.mjs`——8 個突變體全數被殺，而且每個都是被**預期的那條**斷言抓到（不是換個地方壞掉也算）。突變體刻意做成「真的可能寫出來的錯誤修法」：跳過壞掉的段、不對半切、把水位推到現在、上界改回本機時鐘——這些都能讓採集**看起來恢復了**，代價是資料裡多一段沒人知道的空洞', '⚠️ 這個 repo 已經吃過一次「全綠但防線是假的」的虧（`live-ledger-cycle.mjs` 的保留測試原本只寫 106 筆、上限 500，把整段邏輯拿掉照樣全綠）。所以這次的突變 runner 是可重複執行的，不是一次性人工驗證'] },
  { version: '4.179.0', date: '2026-09-18', changes: ['🚨 fix(live-ledger): **跨源對帳有一個會把真實落差整個吃掉的 bug，CodeX review 抓到，已實測重現。**原本是「從這批資料算出比值 → 貼到最近的 10 次方 → 當面額係數用」。問題是**真實落差也可能剛好是 10 倍**——造一台後台下注 40,000、LuckyLink 只收到 4,000（**真的少收 90%**）的機台，程式算出比值 10、貼成係數 10，然後判 **match、差額 0.000**', '⚠️ 根因是循環論證：係數是拿**正在被檢查的那批資料**推導出來的。「乾淨的 10 次方」只篩掉部分問題，**證明不了係數是對的**。這跟 v4.120.0「全域偏移在製造假相符」是同一個形狀，我以為避開了，其實只避開了非 10 次方的那一半', '✅ CodeX 的處方（已照做）：「係數應由獨立面額設定或已驗證資料確立、固定，再拿來對帳。未知面額標『無法判定』」。新增 `recon_machine_denom` 表與 `pinDenom()`／`unpinDenom()`：**沒釘住就不判定**（`denom_unknown`，只給「建議值」讓人確認），釘住之後比值不符就是異常（`denom_changed`），不是重新校準', '驗證：同一台少收 90% 的機台，修好後未釘係數時判 `denom_unknown`、釘住係數 1 之後判 **`denom_changed`（差 900%）**', '⚠️ fix(live-ledger): L3 的戳記偏差文案從「不是金流異常」改成「**疑似**戳記邊界問題」。CodeX：「真實的重複扣款後補回也會長成相鄰成對、淨額 0；淨額零不代表過程正確」。要排除得靠獨立的扣款／派彩流水與整段首尾餘額，我們沒有那個依據，所以不能下斷言', '⚠️ fix(live-ledger): 跨源對帳的 match 文案改成「**沒看到矛盾**」而不是「相符」。CodeX：「污染也可能剛好湊出乾淨比值，不能靠比值判定是否有人混打；要有獨立占用證據」——我們沒有占用資料，所以結論只能到「沒看到矛盾」為止', 'test: 27 項（+6），新增的回歸釘住「比值剛好 10 的真實落差必須判 denom_changed 而不是 match」'] },
  { version: '4.178.0', date: '2026-09-18', changes: ['🚨 feat(sls): **SLS 服務健康綁到單一機台**——使用者要求「操作 A 獎池就只監控 A 獎池的 LOG，其餘不管」。整個 logstore 層級的判定回答不了這件事：一個 logstore 底下可能有好幾台機器，而定時彙總報告是**一台一張卡**', '🚨 **機台→logstore 的對應一律走 `groupId`，不走名稱比對。**實測 23 種機台遊戲代號只有 12 種配得上 logstore 名稱，而且錯得很陰：`873-DFDC-*`（8 台）被前綴配到 `dfdcgrand-*` 的 7 個 logstore（不同遊戲）、`897-BIGFULINK-2065` 的 log 其實在 `bigfucash`（名稱完全不像）、`tcjl`↔`tiancijinlu` 也配不上。**配錯的後果是畫面說「這台服務正常」而你看的是別台的 log**', '✅ `groupId` 兩種協議都有：MML `已连接上的客户端信息: ... groupId: 132`、G2S `[HTTP UpdateJP] ... groupId=138`，而它就是 `recon_pool_change.groupid`。實測對應：132→`666-DFDCGRAND-0148`、138→`897-BIGFULINK-2065`、144→`873-LIONLINK-1337`', 'feat(sls): 新增 `recon_sls_logstore_group` 索引表與 `refreshLogstoreIndex()`（掃 46 個 logstore 抽 groupId）。⚠️ 索引是**觀測來的**不是設定的——某個群組最近沒流量就不會有紀錄，所以查不到對應時回 `unmapped` 並明講「這是查不了，不是沒問題」', '🚨 feat(autospin): **定時彙總報告加上 SLS 區塊**（使用者指定寫在那張卡上、要有時間點與什麼報錯）。排版刻意跟現有 errcode 區塊一致：「什麼錯 × 幾次」＋縮排一行「最近 <時間點>」。只放這台機台的 log——同一個 logstore 可能有別台，混進來就會把別台的問題算到這台頭上', 'feat(autospin): 報告欄位新增 `sls` 開關（預設開），DC 控制工具的「顯示欄位」多一格並附說明（它會查什麼、查不到時怎麼顯示）', 'feat(live-ledger): 對帳台新增 SLS 服務健康區塊，**只列使用者正在跑的機台**（`myGmids`），不是全部 46 個 logstore。⚠️ 走 60 秒 TTL 快取——這支端點前端每 5 秒輪詢一次，不快取等於開著畫面就每 5 秒對每台各打一次 SLS', '⚠️ chore(usage-monitor): SLS 告警的排程從 osm-qa-agent 的 daemon **移除**（使用者：「你這邊就不用發SLS的告警，我要做的是做給工具使用的，不該在你身上」）', 'test(sls): 新增 `scripts/ui-checks/live-ledger-sls-machine.mjs`，16 項，六個突變體全數被殺。含真實資料的對應驗證（BIGFULINK→bigfucash）與反例（DFDCGRAND 的 groupId 不會配到 lionlink）', '⚠️ 實作過程踩到：`/api/autospin/*` 的路由是 **toppath-worker** 在服務的（`index.js` 只做轉發），只重啟 `toppath-server` 會看到舊行為卻查不出原因——排查花了好幾輪'] },
  { version: '4.177.0', date: '2026-09-17', changes: ['🚨 fix(live-ledger): **L6 上線第一次全量掃描就漏掉一台真的有問題的機台。**`test-...-dfdcgrand-mml-v8` 心跳 3 筆、`登录完成:1`，但 **JP 廣播 0 次**；同一時間其他 8 台同樣「登录完成 ≥ 1」的全都是 **48~50 次**。第一版判定是 `heartbeat > 0 || jpBroadcast > 0` 就算 ok，所以**它被判成正常**', '⚠️ 這個漏判的實質意義：**連線層活著蓋過了「獎池值根本沒下發給機台」**。機台連得上、畫面看得到，但池值不會更新——而監控說一切正常。這正是這條線最該抓的東西', '⚠️ 判準關鍵在心跳行裡的 `登录完成:N`：**沒有客戶端登入時 0 次廣播是正常的**（沒有對象可以下發），有登入卻 0 次才是異常。不看這個數字就只能二選一——要嘛一律放過（漏判），要嘛一律報（所有閒置機台變假警報）', '這個漏判不是靠讀程式碼或跑測試發現的，是**把 46 個 logstore 的訊號擺在一起比分布**才看出來的：8 台 48~50、1 台 0。單看那一台的數字（心跳正常、有輸出）完全正常', 'test(live-ledger): 27 項（+5），九個突變體全數被殺（+3）。新增的三個突變分別驗「不再判 degraded」「不看 loggedIn 一律報」「loggedIn 抓取壞掉」', '上線後實測：46 個 logstore → ok 15／**degraded 1**／idle 30／unreachable 0，那一台真的被標出來了'] },
  { version: '4.176.0', date: '2026-09-17', changes: ['🚨 feat(live-ledger): **L6 G2S／MML 服務健康偵測上線**。SLS 的定位在 2026-09-17 由使用者重新定義：「SLS保留，但是是偵測G2S MML服務有沒有異常」。它不適合當對帳來源（`historyListReq` 沒有 order id，舊三路對帳 71% unmatched、mismatch 恆 0），但非常適合偵測服務死沒死', '🚨 **核心原則：偵測「該出現的東西消失」，不要等 ERROR 出現。**服務掛掉／pod 被殺通常不會印錯誤，就是安靜地停——等 ERROR 等不到', '訊號（實測確認）：MML 的 `已连接上的客户端信息`（每 30 秒，三段可定位斷在連線／握手／登入哪層）與 `build cmd 4101` JP 廣播；G2S 的 `[State: onLine]`／`offLine`、`errorCode` 是否為 `G2S_none`、`[HTTP UpdateJP]` 每 10 秒', '⚠️ **「0 筆」有兩種意思，混在一起這條線就廢了**：服務停了是 0 筆，沒人在測那個遊戲也是 0 筆。所以比對兩個時間窗——近窗 0 但長窗有量 ＝ 安靜了（告警）；兩窗都 0 ＝ 本來就沒在跑（不告警）', '⚠️ 長窗還要有**行數門檻（20 行）**才算「平常有在跑」。實測 `bzzf`／`dragonlink` 這類 24 小時只有 4 行（PM2 雜訊、沒有業務流量），門檻設 1 的話 30 個 logstore 裡大部分會天天被報成「服務安靜了」——假警報一多就沒人看告警了', '⚠️ 另一種陰的失效：**有輸出但心跳與廣播都是 0** ＝ 連線層死了、程序還活著，所以不會有任何錯誤訊息。這種也判 went_silent', '🚨 fix(sls): `lib/sls.ts` 的簽章**沒有把 query string 算進 CanonicalizedResource**，所以任何帶參數的呼叫都是 401 SignatureNotMatch——也就是 `fetchSlsErrors()` 從來沒成功過。而它的錯誤處理是 `catch { skip silently }`，**失敗完全不顯示**，外面看到的一直是「查無資料」。又是同一種壞法：失敗與「真的沒有」長得一模一樣', '🚨 fix(sls): 憑證原本在 module 載入時就抓成 const，變成**取決於 import 順序**——`dotenv.config()` 在 `shared.ts` 裡跑，先載入這支的話 key 就是空字串。症狀是 `Authorization: LOG :簽章`（帳號空的）回 400 ParameterInvalid，**看起來像簽章算錯或權限問題**。改成呼叫當下才讀', 'chore(sls): `slsGet`／`listLogstores` 改成 export 給 L6 用，不另外複製一份 HMAC 簽章邏輯（抄錯的症狀是 403，看起來像權限問題）', 'test(live-ledger): 新增 `scripts/ui-checks/live-ledger-sls.mjs`，22 項，六個突變體全數被殺。判定邏輯刻意寫成純函式——「會不會誤報」不能靠在線上等它出事來驗證，線上大部分時間一切正常等於永遠沒測到', '實測掃描結果：16 個 logstore 中 6 個 ok（`bigfucash` onLine 9／彩金更新 8、`coincombo-var13` 心跳 3／JP 廣播 49）、10 個 idle、0 個誤報'] },
  { version: '4.175.0', date: '2026-09-17', changes: ['🚨 feat(live-ledger): 迴圈自身的可觀測性（v8 規格明訂但一直沒做）。新增 `recon_cycle_stat` 與健康列的「迴圈耗時」燈，記錄每輪的 total／fetch／bind／jp／notify 各段耗時', '⚠️ **它要防的是一種會偽裝成「掉單變多」的失效**：拉取是 serial 的（`for...await`），單輪耗時 ≈ 帳號數 × RTT，30 台約 9~15 秒就吃滿 15 秒的間隔。一旦逼近 `pendingTimeoutSec`（90 秒），晚到的後台紀錄還沒被拉回來 spin 就先被判 MISSING——**看起來像後台掉單，其實是我們自己太慢**。後台慢到 2 秒/請求時約 45 台就會撞到', '⚠️ **統計只算「有帳號要拉」的輪次。**沒在壓測時那些 1ms 的空輪會把 p95 壓到趴在地上，壓測時真的變慢也永遠不會示警', '⚠️ 示警門檻用 `pendingTimeoutSec` 的 1/3 而不是固定秒數——門檻本來就可調，寫死的話使用者把 pendingTimeout 調小之後這盞燈就再也不會亮', 'feat(live-ledger): 拉取占單輪的比例也顯示出來——超過 70% 就代表瓶頸在 serial 逐帳號查詢，那是「合併查詢」要解的（拿掉 `playerName` 一次拉全部帳號、本地分帳，請求數就與機台數脫鉤）', '⚠️ chore(live-ledger): 示警門檻原本在 `recordCycleStat()` 與 `cycleStats()` **各算了一次**，突變測試當場抓到——把其中一邊改成固定 60 秒，「告警門檻」那條斷言照樣綠，因為它讀的是另一邊。已收斂成單一的 `cycleWarnLimitMs()`。看板顯示的門檻跟實際示警用的門檻不同步是最難查的一種 bug', 'test(live-ledger): 新增 `scripts/ui-checks/live-ledger-cycle.mjs`，12 項，五個突變體全數被殺', '⚠️ test(live-ledger): 「保留筆數有上限」那條原本是**空斷言**——測試只寫了 106 筆（上限是 500），把整段環形保留邏輯拿掉照樣全綠。改成真的寫 620 筆再驗，並加驗「留下來的是最新那批不是最舊那批」'] },
  { version: '4.174.0', date: '2026-09-17', changes: ['🚨 feat(live-ledger): **L3 上下分上線**，五條線到齊。原本卡在「agent 沒有觀測入離機事件」掛了很久的 `implemented: false`——其實不需要 agent：後台 `gameRecordList` 每一局都帶 `begin_machine_coin`／`end_machine_coin`，**分數在「不是打這一局」的時候變動就是上下分**。用既有資料補完，沒有新的 API 依賴', '實測 `873-BULLBLITZ-0136`（1,272 局）抓到 **3 次帳外分數異動：上分 150,400、下分 248,903**', '⚠️ **選對恆等式是關鍵。**兩條都試過：`begin(n) == end(n-1) − bet(n)` 在 1,270 對裡只有 **3 對**不成立；`end(n) − begin(n) == win(n)` 有 **94 筆**不成立。那 94 筆不是掉錢——差額是 **47 筆 +1250 與 47 筆 −1250**（剛好一注）、成對出現在相鄰兩局，是後台 `end` 戳記偶爾把下一局的下注提前扣掉，前後抵銷總額不變', '⚠️ 所以那 94 筆**不報成金流異常**（報了就是 94 次假警報，真正的 3 筆就沒人看了），改記成「戳記品質」指標另外顯示，**淨額不為 0 才需要查**。分辨方式是換一條更可靠的鏈，不是放寬容差', '⚠️ **`no_stamps` 不可以混進「乾淨」。**實測 `897-BIGFULINK-2065` 的 2,110 局**全部沒有** `begin_machine_coin`，整台無法檢查——併進 clean 的話畫面上會是一台漂亮的綠燈。線別統計裡它算 pending 不算 match', '⚠️ **只比 `spinIndex` 連續的兩局。**中間缺號代表我們沒抓到那幾局，硬比會把那幾局的輸贏算成上下分；欄位缺任何一個也不能當 0 繼續算', 'test(live-ledger): 新增 `scripts/ui-checks/live-ledger-credit.mjs`，19 項，六個突變體全數被殺', '⚠️ test(live-ledger): 有**兩條斷言原本是假的**，突變測試才抓到——①「缺號處不列為上下分」的測試資料在斷點兩側仍然接得上，把連續性條件整個拿掉照樣綠，補成斷點處分數跳 777,777 才守得住；②「缺欄位不會憑空生出上下分」——欄位缺了會變 NaN，而 `Math.abs(NaN) > EPS` 是 false，照樣不會產生上下分，改成釘「那一局有沒有被納入比較」（pairs 數）才有用'] },
  { version: '4.173.0', date: '2026-09-17', changes: ['chore(autospin): 三路對帳的 20 秒排程下架——前端的「後台對帳」與「三路對帳」兩個分頁早就被 Live Ledger 取代、入口拿掉了，grep 整個 `src/` 沒有任何一行在打這兩組 API，但排程還在跑', '⚠️ 精確地說它**只有 AutoSpin 在跑時才會真的寫**，所以不是全天候寫垃圾，而是**每次壓測都順便產一批沒人看的資料**：`autospin_compare_results` 從 1,860 筆長到 5,743 筆（最後一筆 9/8，就是最後一次壓測），unmatched 從 52% 惡化到 **71%**，而 **mismatch 自始至終是 0**。真正的代價不是磁碟，是它占著「我們有在對帳」的位置', '⚠️ **不刪 `runCompareCycle()` 本體，也不刪那四張歷史表。**SLS 這個來源要留著改作 **G2S／MML 服務健康偵測**（使用者定案：「SLS保留，但是是偵測G2S MML服務有沒有異常」）——那是 L6，跟對帳是兩回事，程式碼留著當接線起點。歷史表留著，否則「以前到底有沒有抓到過東西」就再也查不到了', 'chore(autospin): `/api/autospin/reconcile/*` 整組標記退役。實測它從來沒成功跑過一次雙向比對——30 份報告裡 `frontCount > 0` 與 `matchedCount > 0` **都是 0 份**，09-05 與 09-17 兩次體檢數字一模一樣。路由保留不回 410：它是手動觸發、沒有背景排程，留著不製造噪音，拔掉反而可能弄壞不知道的呼叫者', '手動觸發的 `/compare/run-now` 仍然可用，要重現舊行為時還跑得起來'] },
  { version: '4.172.0', date: '2026-09-17', changes: ['🚨 feat(live-ledger): 跨源對帳上線——**後台 bet ↔ 獎池增量**。現有的 L5 驗的是「LuckyLink 自己前後一致」（`coinIn` 取自 `poolChangeReport` 自己的欄位），所以它**整段少收了投注也不會知道**，自己的算式仍然成立、仍然判 ok（69,891 筆裡 98% 是這樣通過的）。這條是唯一能證明「玩家真的下了這些注」的線', '實測結果：`897-BIGFULINK-2065` 2,800 局，下注 183,216 ↔ 投入額 183,216，預期池增額 1,465.728 ↔ 實際 1,465.728，**差 0.000**；`873-BULLBLITZ-0136` 440 局，下注 587,500 ↔ 投入額 5,875（面額 ×100），預期 11.750 ↔ 實際 11.750，**差 0.000**。11 台相符', '⚠️ **面額係數只接受 10 的次方，貼不上就拒絕比對。**比值不乾淨時把它當係數吃掉，等於讓任何真實落差永遠不會出現——少收一半就變成「係數 2」然後一切完美。這個 repo 踩過一模一樣的坑（v4.120.0「全域偏移在製造假相符」）。實測面額只有 1 與 100 兩種，都是乾淨的 10 的次方', '🚨 fix(live-ledger): **窗要按 session 的實際時間範圍切，不能用畫面上選的大窗。**池的投入額是「機台的」（誰打都算），後台紀錄只有我們這個帳號——窗一拉大兩邊就不是同一個量。實測 30 天窗算出的比值是 0.1140／0.0430／0.0014（看起來像單位亂掉），按 session 切窗同樣三台是 **1／100／1**', '⚠️ fix(live-ledger): `betTimePrecise` 落庫時已正規化成**毫秒**，不是後台原始回應那個秒級 float。第一版除以 1000 再比，結果是每一台都 `no_bet`——看起來像「後台根本沒有這台的資料」', '⚠️ feat(live-ledger): 投入額用**端點差**不是逐筆加總。實測 `873-JJBX-0004 lv588` 逐筆加總 2,400、端點差 250,100，差 247,700——中間有一段池變動沒抓到。逐筆加總會安靜少算 24 萬，兩者相減就是漏抓量，畫面上會標出來', '⚠️ feat(live-ledger): 各 Level 的投入額是**同一個量不能相加**（一注對每個 Level 各寫一筆），所以投入額取筆數最多的那個 Level，池增額才是各 Level 加總', '⚠️ feat(live-ledger): 泥碼已經含在 `bet` 裡（使用者確認），`bet_nima` 只是拆分明細，加上去是重複計算；而且泥碼**會造成 JP 累積**，泥碼局不能被排除', 'feat(live-ledger): 樣本 < 20 局判 `too_few` **不判 match**——那是「沒證據」不是「沒問題」', 'test(live-ledger): 新增 `scripts/ui-checks/live-ledger-betpool.mjs`，21 項，七個突變體全數被殺。**重點不是算得對，是算錯時抓不抓得到**：注入「獎池只收一半」要判 mismatch、注入「投入額只收一半」要判 ratio_not_clean 而不是默默校準成係數 2', 'chore: 順手把 JSX 文字裡的全形空白包成字串字面值，lint 錯誤從 4 個降到 3 個（都是既有的 setState-in-effect）'] },
  { version: '4.171.0', date: '2026-09-17', changes: ['🚨 feat(live-ledger): UAT 的 LuckyLink 終於會被拉——之前 `runJpCycle` 寫死只跑 qat，所以 UAT **一筆資料都沒有**（machine_map 184 筆／pool_change 69,891 筆／award 17 筆全部是 qat），而畫面上「UAT 沒有資料」跟「UAT 沒有異常」長得一模一樣', '⚠️ 之前會漏掉 UAT 的原因是把兩條線混為一談：`PROFILE_OF[env]` 的 null 是 **OSM 後台**的設定（UAT 確實沒有），**LuckyLink 是另一條線**，兩個環境都有 base URL。2026-09-17 實測兩邊都登得進去、`fetchLevels` 各回得了資料', '🚨 feat(live-ledger): 新增跨環境機台稽核 `machineEnvAudit()`——機台↔獎池是**從 poolChangeReport 反推**的（`egmList` 兩環境都回 0 筆），所以一台 QAT 機台若掛在 UAT 的池上，它會**整台從 QAT 的矩陣上消失**而不是被標紅。看不見的東西不會有人去查', '⚠️ 原設計要靠 `resolvedBy=config`（設定說掛著、報表沒出現）來抓，但**根本沒有資料源可以當「設定」**：`egmList` 回 0 筆、`jp_groups` 只到環境層級（3 筆 PROD/QAT/UAT）。實測 184 筆 resolvedBy 全是 observed，一筆 config 都沒有——那條路等於不存在。改用不需要設定檔的推論：兩環境都拉之後，「在哪個環境看得到池變動」本身就是事實', 'feat(live-ledger): 四種問題各自分級——`both_envs`（同一台兩個環境都有池變動）與 `env_mismatch`（在 A 打局、池在 B）是 critical；`no_pool`（有打局但查不到池）是 **warn 不是 critical**，因為 SAS 機台本來就沒有 LuckyLink 連線，報成 critical 會把真正的錯誤埋掉；`blank_name`（報表回空的 machineName，實測真的有一筆）是 warn', '⚠️ feat(live-ledger): 稽核**刻意不吃 env 參數**——它要看的就是跨環境，按 env 篩等於又把兩個世界隔開，那正是問題本身。對帳台上這一塊也不跟著上方的環境切換', 'test(live-ledger): 新增 `scripts/ui-checks/live-ledger-env-audit.mjs`，14 項，六個突變體全數被殺', '⚠️ test(live-ledger): 時間窗那條原本殺不掉——原案例的 spin 與 pool 都在窗外，少了 spin 就不會落進任何判斷分支，拿掉池那側的時間窗照樣全綠。補了「現在掛 qat、十天前在 uat 也有過池」的案例才守得住；`recon_pool_change` 存著 12 天歷史，窗一失效**任何搬過環境的機台都會變成假警報**'] },
  { version: '4.170.0', date: '2026-09-17', changes: ['🚨 feat(live-ledger): 對帳告警終於真的會送出去——`recon_finding.notifiedAt` 這個欄位從建表以來**沒有任何一行程式寫過它**，庫裡 3,491 筆 findings（掉單 2,936／L1 金額不符 263／無法判定 171／未觀測 121）**一則都沒有人被通知過**，而畫面上完全看不出來', '⚠️ 這不是「通知失敗」是「從來沒接」。對帳工具算出差異卻不叫人，等於要人天天自己去點開看——跟沒有對帳一樣', 'feat(live-ledger): 四道防護，每一道都是為了避免這個功能一上線就被關掉：①**水位線**——第一次啟用記下當下時間，只通知之後的 finding，否則開關一打開就把 3,491 筆歷史告警灌進頻道；②**靜置期 120 秒**——實測 missing 2,936 筆有 **2,807 筆後來自己解決了**（晚到的紀錄回綁），不等就送 96% 是假警報，人很快就會靜音然後真的掉單也看不到；③**合批**——一次一則帶整批，按線別與嚴重度分組；④**送不出去一定留下紀錄**', '⚠️ fix(live-ledger): `fetch` 對 4xx/5xx **不會拋錯**。少了 `if (!r.ok)` 這一段，webhook 被撤銷（404）時每一筆都會被標成「已通知」，而且完全沒有徵兆', '⚠️ feat(live-ledger): **只有真的送出去才寫 `notifiedAt`**。先標記再送的話，webhook 掛掉那段時間的告警會被永久吃掉', '⚠️ feat(live-ledger): 告警迴圈**不掛在 `envsToProcess` 底下**——那是這個檔案踩過兩次的同一個坑（時鐘量測、綁定撤銷）：把維護性工作掛在「最近有活動」的條件下，活動一停就再也不會收斂。壓測結束超過 12 小時後，沒送出的告警會永遠卡在佇列裡', 'feat(live-ledger): 健康列新增「告警送出」燈——沒設 webhook／被關掉／送失敗三種狀態分開顯示，**沒量測過一律 warn 不給綠燈**。在它之前「沒有告警」與「告警根本沒接」長得一模一樣', 'feat(live-ledger): 對帳台的門檻設定新增三項（送出開關／靜置期／最小間隔）＋「試發一則」按鈕＋告警現況（等著送／靜置期內／水位線之前不補送，三種分開講）', '⚠️ fix(live-ledger): 設定的 PUT 原本一律擋 `value <= 0`，開關撥到「關閉」會被回「必須是正數」——**畫面上開關已經撥掉了，值卻沒寫進去**。開關類改成只接受 0/1', '⚠️ chore: webhook URL 與帳號↔Discord ID 對照抽成 `server/discord-webhook.ts` **單一來源**。複製一份 getter 出去就是把 settings 的 key 名稱寫死在兩個地方，之後改了一邊會安靜地各發各的（這個 repo 已經被「分身」咬過好幾次）', 'test(live-ledger): 新增 `scripts/ui-checks/live-ledger-notify.mjs`，33 項，送出成功那條路用本機假 webhook 真的收得到 POST 才算過；跑在正式 data.db 上但三道自保（測試資料前綴、設定先存後還原、**不改全域 webhook** 而走 `opts.webhookUrl` 參數）', '⚠️ test(live-ledger): 六個突變體全數被殺（拿掉 4xx 檢查／先標記再送／拿掉靜置期／拿掉水位線／拿掉「已解決不送」／關閉時不寫健康列）。其中**水位線那條原本殺不掉**——查詢有 LIMIT，水位線拿掉後會先撈到庫裡幾千筆歷史告警，注入的那筆落在 LIMIT 之外，測試照樣綠。改成斷言不變式「回傳的每一筆都必須晚於水位線」才守得住'] },
  { version: '4.169.0', date: '2026-09-18', changes: ['test(uat): **把寫回條件的字串斷言換成真的執行**——CodeX 在 v4.168.4 的 GATE PASS 裡順帶提的。比對運算式文字只證明「我寫了那個條件」，證明不了「它在瀏覽器裡真的擋得住」：括號拼錯、docId 的引號轉義錯了，字串斷言照樣綠', '現在把 `flagShadowCompleteness()` 實際產出的那段寫回運算式**拿到真的頁面上跑**：docId 相符＋解析完 → 寫得進去；docId 不符 → 不寫；**文件還在解析 → 不寫**（最後這條在一個真的還在串流解析中的分頁上跑，不是假裝的）', 'test: 60 項（+4），37 種注入仍全部轉紅'] },
  { version: '4.168.4', date: '2026-09-18', changes: ['fix(uat): **跨頁時序——掃到半份 DOM 就把新頁標成「已確認乾淨」**。CodeX 第五輪複驗指出：載入事件是 A 頁的，但那行 `Runtime.evaluate` 執行時可能已經導到 B 頁，而 B 還在解析。掃一份半成品當然找不到 shadow root，於是 B 被標成已確認；**B 後面才解析出來的宣告式 closed root 就會被錯標成已驗證**。docId 比對擋不到——兩邊讀到的都是 B', '修法：讀 docId 時**一併確認已離開 `loading`**，還在解析就直接不下結論（等 `load` 那次再查）；寫回時同時比 docId **與** readyState（掃描期間又導頁、或文件退回 loading 都不算）', 'test: 56 項（+10）。新增分段輸出的 fixture（前半段先到、1.5 秒後才送含宣告式 closed root 的後半段）真的重現那個時序；另加一組 CDP stub 釘住契約——**解析中連 `DOM.getDocument` 都不該送**。用 stub 是因為「掃描中途解析剛好完成」那一瞬間在真瀏覽器裡造不出來，也不該用睡眠去賭', '⚠️ 順手修正 CodeX 指出的測試描述不實：慢圖那條原本接受 `loading`（那樣就分不出「窗口」跟「還在解析」），而且只點了普通按鈕。現在精確要求 `interactive`，並且宣告式 host 與普通按鈕都點'] },
  { version: '4.168.3', date: '2026-09-18', changes: ['fix(uat): **shadow 完整性「查完之前」那個窗口會錯標已驗證**——CodeX 第四輪複驗指出。原本的方向是「查到問題才擋」，所以查完之前一律放行；而 host 是等 `load` 才查的，**`load` 跟「頁面已經可以點」在規範上是不同階段**（一張慢圖就能差好幾秒）。使用者在那個窗口點了宣告式 closed 元件就被標成已驗證，而且**之後查出問題也不會回頭改那一筆**', '改成反向：**每份新文件預設「尚未確認」**（`__toppathShadowChecked = false`），host 查完而且乾淨才允許宣稱驗過。預設值的方向就是這條的全部——反過來寫就有窗口', '確認結果**綁 docId**：導頁之後才回來的檢查結果屬於上一份文件，套到新文件上就是把別人的結論當自己的', '兩個 host 也改成 `DOMContentLoaded` 就查一次（不只 `load`）。宣告式 root 在解析完就都在了，這時查得到；只等 load 的話那個窗口裡的步驟不會錯標，但會白白少掉驗證', 'test: 瀏覽器測試 46 項（+4，含「3 秒慢圖讓 load 遲到、在窗口裡點下去」），接線 66 項（+4）。**35 種注入全部轉紅**', '⚠️ 這一版順手修掉兩條**變成假的**斷言：改成預設不確認之後，原本驗「追蹤失敗要退回 unknown」的兩條會因為「還沒確認」而 unknown——測到的是別的機制，把 attachShadow 追蹤整段拿掉也照樣綠。現在先讓 host 確認過再驗（注入測試抓到）'] },
  { version: '4.168.2', date: '2026-09-18', changes: ['fix(uat): **宣告式 closed shadow root 從頁面裡根本偵測不到**——CodeX 第三輪複驗抓到的，而且他同時指出上一版的前提不成立', '🚨 **啟動順序本來就錯**：Chrome 是**直接帶目標網址啟動**的，之後才連 CDP 注入錄製器——所以「注入一定早於頁面程式碼」從來沒成立過。改成先開 `about:blank`，錄製器與攔截都掛好才 `Page.navigate`（兩個 host 都改）。順帶好處是載入期間的 console／network 也錄得到了', '🚨 **`<template shadowrootmode="closed">` 由 HTML parser 建立，不經過 `attachShadow`**，包了也包不到。我在頁面端試了三條路全部不行，實測結論寫在程式碼裡免得有人再試：① MutationObserver 攔 template——**parser 根本不會把它插進 DOM** ② `el.shadowRoot` 在 closed 一律 null，跟「沒有 shadow」分不開 ③ `attachShadow()` 探測雖然可靠（已有 root 會丟 NotSupportedError），**但沒有 root 時會真的建一個**，等於在受測頁面上動手腳', '**只有 CDP 看得到**（DevTools 就是這樣檢視 closed root 的）。所以改由 host 端在每次載入完成查一次 `DOM.getDocument({ pierce: true })`，發現這一頁有 shadow root 就通知頁面「之後一律不宣稱驗過」。刻意過度保守——少標 ok 只是少一點資訊，錯標 ok 會讓人相信一條會點錯的選擇器', '⚠️ **一定要排除 user-agent shadow root**：`<input>`、`<video>` 這些瀏覽器自己就掛了一個。不排除的話**每一頁都會被判成有 shadow root**，所有步驟永遠 unknown、驗證整個關掉，而且沒人會發現。瀏覽器測試的第一條就是在守這個', '另外補了 `document.readyState !== loading` 的守門：哪天有人把啟動順序改回去，症狀會是「全部 unknown」而不是「安靜錯標」', 'test: 瀏覽器測試 42 項（+5，含宣告式 closed、user-agent 排除、注入晚於解析），接線 62 項（+5，含啟動順序與完整性檢查的接線），**32 種注入全部轉紅**'] },
  { version: '4.168.1', date: '2026-09-18', changes: ['fix(uat): **closed shadow DOM 還是會被標成「已驗證」**——CodeX 複驗 `5c66486` 抓到的第三種情況。`composedPath()` 從 document 這一側取路徑時，**closed 樹的內部節點根本不會出現**，第一項仍然是 host（MDN 有寫）。所以上一版的 `composedPath()` 判斷在 closed 的情況下會走回「host 唯一命中 → ok」那條老路，跟修之前一模一樣', '改成**記下誰有 shadow root**：錄製器用 `addScriptToEvaluateOnNewDocument` 注入、跑在頁面自己的程式碼之前，所以包得住 `attachShadow`——open 與 closed 都記得到。追蹤不到就一律回 `unknown`', '⚠️ 而且**不能指派完就當成追蹤成功**：注入的腳本不是嚴格模式，屬性被設成唯讀時指派會**安靜失敗、不拋例外**——於是會以為在追蹤、其實沒有，然後把每一步都標成已驗證。現在比對指派後的值才算成功', 'test: 瀏覽器測試 37 項（+4）——closed shadow 兩條，以及一條把 `attachShadow` 鎖成唯讀、證明**退路真的會退回 unknown**（退路壞掉比沒有退路更危險）。27 種注入全部轉紅'] },
  { version: '4.168.0', date: '2026-09-18', changes: ['fix(uat): **CodeX 覆核 v4.167.0 抓到兩項，都補上了**（他當時不給 GATE PASS）', '🚨 **[P1] shadow DOM 裡的點擊會被標成「已驗證」**。`event.target` 跨出 shadow 邊界時被重新指向 host，所以我們描述的是 host——而 host 通常真的唯一命中，於是那一步標成 `ok`。**但 host 裡有兩顆以上按鈕時，重播點 host 的中心不保證落在原本那一顆**，等於把「不確定」包裝成「已驗證」，而且重播不報錯。改用 `composedPath()[0]` 辨識真正的來源，來源不在主 document 樹上一律 `unknown`', '⚠️ 我原本的瀏覽器測試**反而把這個行為當成正確的**（斷言 `selectorCheck === ok`）。現在加了一條用 Playwright 真的重播的證據：host 裡放兩顆按鈕、錄第二顆，重播點 `#host` **落在第一顆**', '🚨 **[P2] 接上共用 locator 之後，等待失效**。`recordedLocator()` 是「當下解析一次」，命中 0 就立刻拋；Playwright 的 `.click({ timeout: 10000 })` 的確會等，但那是**拿到 locator 之後**才開始等的——解析階段就拋掉的話那 10 秒根本走不到。H5/PC 的按鈕與輸入框幾乎都是非同步渲染的，等於接上共用解析反而**比舊寫法更早失敗**', '`createRecordedLocators()` 新增 `resolveTimeoutMs`（預設 0，Backend 行為不變），H5/PC 兩個引擎帶 10 秒。**重試的是解析，不是唯一性的標準**——期限內每次照樣要求唯一命中', 'test: `recorded-selector.mjs` 159 項（+5，含「非同步出現會等到」「沒給期限維持立刻失敗」「等待不放寬唯一命中」）、錄製器瀏覽器測試 33 項（+3），**24 種注入全部轉紅**'] },
  { version: '4.167.0', date: '2026-09-18', changes: ['feat(uat): **H5/PC 錄製改用跟 Backend 同一套選擇器階梯**（CodeX 覆核建議的第二項）。原本 H5 只有 `cssPath` 一種——正是 Backend 五階階梯裡**最脆的那一階**；而 H5 是 Vue 3，scoped style 的 `data-v-` 雜湊與編譯出來的 class 一改版就全變，跟後台當初被 Element UI 動態 class 咬的是同一個病', '階梯抽成 `uat-runner/selector-ladder.js`，**Element UI 專用規則（form-item、下拉面板、`.el-menu-item`）留在 adapter，H5 吃不到**——依 CodeX「按 DOM／Canvas 能力切」的原則。Backend 注入的腳本逐字比對過，除了 adapter 化之外沒有任何行為改變', '⚠️ **Canvas 不搬**：點在 `<canvas>` 上仍然錄座標（canvas 裡沒有 DOM 可以指，硬產選擇器只會是假的）。判準是元素能力不是平台，所以 PC 的外層 DOM 也吃得到階梯', '**錄製當下的驗證**：Backend 靠 Playwright，H5/PC 走原始 CDP 沒有 page 物件。依 CodeX 定案採「C + 局部驗證」——**只驗語意對得齊的原生 CSS，其他一律 `unknown` 並附 `unsupported` 理由，不另寫一份 matcher**。唯一命中**而且是原操作元素**才算 ok；唯一但不同顆是 `mismatch`（比找不到更危險，重播會安靜點錯）', '⚠️ 合法 CSS 也不等價：Playwright 的 CSS 會穿透 open shadow DOM、原生 `querySelectorAll` 不會（CodeX 指出），所以元素不在主 document 樹上一律 `unknown`', 'fix(uat): **兩個 host 的 H5 錄製器早就漂掉了**，這次合成一份。agent 模式錄 `click`/`fill`、伺服器模式錄 `click_viewport`/`type`——而 `fill` 在伺服器模式的執行引擎裡根本不存在，會落到「不支援的動作 → **skipped**」，**腳本照樣 PASS**。伺服器模式同時補上 `fill` 別名給既有腳本', 'fix(uat): 伺服器模式的錄製器**整段錄製共用一個去重 Set**——同一顆按鈕按第二次會安靜消失。改成 200ms 視窗（只擋同一下被送兩次）', 'fix(uat): H5/PC 重播改走跟 Backend 同一支 `createRecordedLocators({ requireUnique: true })`。直接 `page.locator()` 的話 `label=` 會被當成未知引擎拋錯；命中多筆也不再安靜取第一個', "fix(uat): 本機錄製的 Chrome 仍在用亂數 CDP port——v4.165.0 改掉了 agent 端三處，**漏了 `frontend-auto.ts` 這一處**。撞號時不會失敗，會安靜接到別人的瀏覽器", 'test: 瀏覽器測試 30 項（真的開 Chrome、真的用原始 CDP 注入、真的點下去）＋ 接線檢查 55 項，**20 種注入全部轉紅**。瀏覽器測試當場抓到一個真 bug：引擎前綴用 `includes` 判斷，於是 `[aria-label="設定"]` 裡的 `label=` 讓一條完全正常的原生 CSS 被判成「驗不了」——失敗方式是**少驗**，永遠回 unknown 而不報錯', '⚠️ 接線檢查裡有兩條原本是假的（只驗「字串裡有這個名字」，把呼叫拿掉照樣全綠），還有一條負面斷言匹配到我自己寫在註解裡的壞掉形狀——剝註解之後才是真的'] },
  { version: '4.166.0', date: '2026-09-18', changes: ['fix(uat): **Local Agent 斷線時，H5/PC 這條線完全沒有收尾**——Backend 的錄製／機測／Backend UAT 三條早就在 `ws.on(close)` 收了，只有它沒有。留下兩種殘骸，而且都不報錯', '① 錄製 session 帶著 `done:false` 永遠留在 `uatAgentSessions`。今天無害，但只要哪天拿它當「這台正在錄製」的鎖讀（AutoSpin ∥ 錄製並行那一案就是），一次斷線就會讓那台 Agent 永遠錄不了，症狀是「Agent 都在忙碌中」——**看起來像使用者自己的問題、不像 bug**。`heavy-task-guard.ts` 踩過一模一樣的', '② 執行中的 run 永遠停在「執行中」：DB 的 `result` 留在 `running`、`activeRuns` 留著那個 runId。畫面上是一條再也不會前進的紀錄', '⚠️ 依 CodeX 覆核意見：**斷線標成「中斷」而不是「完成」，已錄到的步驟留著讓人取回**（`docs/decisions.md`：斷線不代表停止）。只設 `done` 的話前端在 `done` 分支只會說「錄製完成」，斷在半路看起來像順利結束；直接 delete 的話積木一起沒了', "⚠️ run 的 DB 收尾帶 `AND result='running'`：使用者自己按停止的那筆，不該因為之後斷線被改寫成「失敗」", 'test: `scripts/ui-checks/uat-record-disconnect.mjs` 19 項（真的把 session 放進去跑斷線處理＋接線靜態檢查），15 種注入全部轉紅。**其中一條原本是假的**——驗「不會改寫已有結論的紀錄」用的 fixture 是 `done:true` 的 session，會在迴圈開頭就被 continue 掉，拿掉那個 SQL 條件照樣全綠'] },
  { version: '4.165.0', date: '2026-09-18', changes: ["feat(uat): CDP 連接埠改成讓 Chrome 自己挑——三處原本都是 9300/9400 + random(400)", "⚠️ 亂數的問題不是「機率低」而是「**撞到之後不會失敗，會接到別人的瀏覽器**」：第二顆 Chrome 綁不上那個 port，但 `/json/version` 照樣回應（因為第一顆正在那裡聽），於是第二個 session 安靜地操作第一個 session 的視窗——兩邊都跑完、結果交叉污染、沒有任何錯誤訊息", "⚠️ 換更大的亂數範圍只是把機率調小，**歸屬問題完全沒解決**。改用 `--remote-debugging-port=0`，Chrome 挑完寫進 `<user-data-dir>/DevToolsActivePort`；每個 session 的 profile 目錄本來就獨立，所以讀到的 port **必然屬於自己開的那顆**，撞號與歸屬一起消失", "⚠️ spawn 前要先清掉舊的 `DevToolsActivePort`——profile 目錄重用時會讀到上一顆瀏覽器的 port，那顆可能已關（連不上）或更糟、還活著", "🚨 fix(uat): `assert_api_called` 的查詢起點改到導頁**之前**（CodeX review P2）。原本設在 goto 完成又等三秒之後，**載入期間打的 API 全部落在界線之前**，斷言會永遠看到 0 支——而「開這頁時打了哪些後端」正是最常要驗的東西。Backend 的 block-engine 早就踩過並在註解裡寫明，我在 H5/PC 兩個引擎上原封不動重現了一次", "🚨 fix(ui-checks): 剝註解的修復接上剩下的地方（CodeX review P2）——`recorder-stop-button.mjs` 與 `recorded-selector.mjs` 共 6 處還在用舊正則", "⚠️ 接上之後當場抓到一條**原本假通過**的負面斷言：「錄製器不再產出 :nth-match」讀的是 `backend-recorder.js` **這個檔案**，而那支整份是 template literal、註解有兩層；舊正則剛好把兩層都抹掉所以是綠的。改成驗**產出的腳本**——比對的是真正的產物，註解也只剩一層", "🚨 fix(ui-checks): 補上 agent 白名單的盲點。被 `agent-runner.ts` 靜態 import 卻**沒進白名單**的檔案，會從推導集合裡消失——`agent-version-check` 看不見它，`agent-source-closure`（只走 spawn 進入點）也看不見。**兩支檢查同時盲掉，而後果是 agent 在 import 當下整支炸掉**。實際發生過：`chrome-debug-port.js` 加了 import 卻忘了白名單，兩支都綠", "⚠️ chore: 這一輪有四次被 shell 跳脫咬到（`node -e` 與 heredoc 把反引號、`\\n`、正則跳脫吃掉），其中一次把這筆 CHANGELOG 裡每個反引號識別字都清成空白，而且 tsc 照過。**改原始碼一律寫成腳本檔再跑，不經過 shell。**", "test(uat): `api-assert-parity.mjs` 44 項（新增三條釘住 netMark 必須在導頁之前，三個引擎一致）；`recorded-selector.mjs` 154 項；`agent-version-check` 23 項，新增的盲點守門注入後轉紅", "⚠️ **agent 端要按「更新程式碼」再重啟**（`chrome-debug-port.js` 為新檔）"] },
  { version: '4.164.0', date: '2026-09-18', changes: ['feat(uat): H5/PC 錄製抓到的 API 可以一鍵變成斷言——新增 `assert_api_called` 積木與「加入檢查」按鈕。上一版存了 `urlPattern` 就是為了這件事，但沒接入口，等於資料備好、最後一哩沒走', 'feat(uat): 存的是 `urlPattern` 不是原始網址——原始網址裡的 id／token／時間戳直接當條件的話，換一筆資料或隔一天重跑就全紅', '⚠️ chore(uat): 判定規則抽成 `uat-runner/api-assert.js`，**三個引擎共用同一份**（Backend 的 block-engine、H5/PC 的 agent 模式與伺服器模式）。各寫一份的症狀是「同一條斷言，Backend 判過、H5 判不過」，而兩邊都不報錯', '⚠️ fix(uat): H5/PC 的執行引擎遇到不認得的動作是 **skipped 不是 failed**——只接一個引擎的話，另一個會安靜跳過斷言、腳本照樣 PASS。兩個引擎都接了，而且拿不到網路紀錄時一律 throw 不 skip', '⚠️ fix(uat): `netMark` 在每次 `goto` 之後往前推——不推的話第一次 goto 之前的請求會永遠留在集合裡，斷言變成幾乎不可能失敗', '⚠️ fix(uat): `cleanStep` 一起加了新欄位。漏了的話步驟在畫面上編得好好的，**存檔後參數消失且不報錯**', '⚠️ fix(uat): 執行端（Playwright adapter）也補存 `urlPattern`，跟錄製端對稱。只有一邊存的話症狀是「錄的時候明明有，跑起來永遠對不上」', '⚠️ fix(uat): 前端 `AutoStep` 與 server 端兩份 `StepObj` 是**三份各自維護的型別**，這次漏了兩份——server 型別錯誤從 61 跳到 73，而 build 不會擋（只記進 log）所以會安靜累積。已補齊並加斷言釘住', '🚨 fix(ui-checks): 檢查腳本的剝註解器**一直是壞的**。它用純正則 `/\/\*[\s\S]*?\*\//`，而 `agent-runner.ts` 裡有 XPath 字串 `"//*[normalize-space(text())=...]"`——裡面的 `/*` 被當成註解開頭，一路吃到下一個 `*/`，**一次刪掉 15,376 個字元、佔全檔 31% 的真實程式碼**', '⚠️ 後果不只是誤報：被吃掉的程式碼會讓「**不得出現某個模式**」那類斷言**假通過**。剝註解本來是為了「註解裡寫著我有做不算做了」，結果剝的過程自己把程式碼弄丟，等於換一種方式得到假結論', 'chore(ui-checks): 改用認得字串／樣板／正則字面值的小狀態機 `scripts/ui-checks/lib/strip-comments.mjs`，並附自我測試', 'test(uat): `scripts/ui-checks/api-assert-parity.mjs` 41 項；19 種注入分別轉紅', '⚠️ test(uat): 有兩條斷言的 fixture 太寬鬆，注入測試抓到——①驗「萬用字元要錨定」用的是完全不相干的網址，有沒有 `^$` 都不會中，等於沒測（改成 `spin` 不可命中 `spinner`、以及子字串不可命中）；②驗「urlPattern 欄位也比得到」的案例其實光靠 `url` 就過了，拿掉那個分支照樣全綠（改用真實情境：`toUrlPattern` 會把 query 拿掉，所以 url 帶 query 時只有 urlPattern 比得到）', '⚠️ **agent 端要按「更新程式碼」再重啟**（`api-assert.js` 已加進白名單與需重啟清單）'] },
  { version: '4.163.0', date: '2026-09-17', changes: ['feat(uat): H5/PC 錄製終於會攔 console／network／pinus——以前 CDP 只開了 `Runtime` 與 `Page`，`Network` 與 `Log` **根本沒 enable**，而收到的 `Runtime.consoleAPICalled` 只認自家兩個標記、其餘一律丟掉，連頁面自己印的 console 都收不到', 'feat(uat): 網路每筆記 method／url／**urlPattern**／status／耗時／分類；pinus 走既有探針（遊戲的業務訊息幾乎全在這條，HTTP 層看不到）', 'feat(uat): 錄製面板直接沿用執行時的 `NetworkPanel`——資料形狀本來就一樣，沒有理由做第二套 UI；另外加一塊「錄製時的 Console」', '⚠️ chore(uat): 分類／門檻/統計抽成 `createNetCollector()`，pinus route 統計抽成 `pinusSummaryOf()`——**執行走 Playwright、錄製走原始 CDP，沒有 page 物件可用**，各寫一份的話會變成「同一個請求，執行時算慢、錄製時算不慢」，而兩邊都不會報錯', '⚠️ chore(uat): `classifyResourceType()` 一定要先轉小寫——Playwright 給 `xhr`／`image`，**CDP 給 `XHR`／`Image`**，不正規化的話全部掉進 `other`：畫面上 API 永遠 0 筆、圖檔永遠 0 筆，但不會有任何錯誤', '⚠️ chore(uat): agent 模式與本機模式**兩個 host 都接**（`agent-runner.ts` / `frontend-auto.ts` 各跑各的 CDP 迴圈），只接一邊的話另一種模式面板永遠空白', '⚠️ fix(uat): 上限是必要防護不是調校——遊戲一個畫面上百個請求，而這整包每 2 秒被 `/record/status` 整包回傳。agent 端與 server 端各擋一次', '⚠️ fix(uat): 計時器一定要 `clearInterval`。錄製結束後沒收的話它會對著關掉的 CDP 連線每 3 秒送一次，而且 session 被移除後沒人再持有它——agent 不重啟就永遠跑下去', '⚠️ fix(uat): 停止時要把最後一份量測跟著回應帶回去。stop 之後 session 就被移除，再打 `/record/status` 只會拿到 `found:false`——不回的話畫面會在按下停止的瞬間清空，而且不像出錯', '⚠️ fix(uat): `pinusPatched` 往外丟的是 `{request,on}` **物件**，畫面上會變 `[object Object]`；更糟的是沒有 pinus 的頁面也是物件（truthy），「這頁沒有 pinus」跟「攔到了」變得分不出來。正規化成字串或 null（瀏覽器測試抓到的）', 'test(uat): 兩支共 43 項——`scripts/ui-checks/record-capture-wiring.mjs`（29，靜態）＋ `server/uat-runner/cdp-capture.browser-test.mjs`（14，**真的開 Chrome、用原始 CDP 連上去、真的發請求與噴錯**）；14 種注入分別轉紅', '⚠️ test(uat): 有兩條斷言原本是假的，注入測試當場抓到——①停止那條數的是 `stats:` 出現幾次，那只證明物件被組好了，把 `...captured` 從 `res.json` 拿掉照樣全綠；②`Log.enable` 完全沒有斷言覆蓋，拿掉它測試不會紅。補上「404 的 Failed to load resource 要收得到」才守得住（那是瀏覽器層級訊息，只有 `Log.entryAdded` 會送）', '⚠️ test(uat): 瀏覽器測試第一版用 `9500 + random(300)` 挑 CDP port，連續跑會撞到上一顆還沒收乾淨的 Chrome，莫名紅一次再莫名好——改成 `listen(0)` 取真正的空 port', '⚠️ **agent 端要按「更新程式碼」再重啟**才會生效（`cdp-capture.js` 已加進 `AGENT_SOURCE_WHITELIST` 與 `RESTART_REQUIRED_SOURCES`）'] },
  { version: '4.162.0', date: '2026-09-17', changes: ['feat(uat): 錄製面板的「暫停錄製」旁邊加一顆「停止錄製」——以前要停必須切回主畫面，而錄製視窗通常是全螢幕擋在前面', '停止刻意做得比暫停搶眼（紅底粗體）：它是終止整段錄製，跟「暫停一下」不是同一個量級，長得一樣會被誤按', '⚠️ 停止**不走 `emit()`**——那支第一行就是 `if (paused || !armed) return`，走它的話「暫停中想停止」會按了完全沒反應，而那正是最常見的情境（暫停去做別的事，回來決定不錄了）', '⚠️ 送出停止訊號**之前**先 `flushInput()`：還停在輸入框、沒離開焦點的內容要先變成積木，否則「打完字立刻按停止」那一步會直接消失，而且沒有任何徵兆', '⚠️ 停止前綴 `__TOPPATH_REC_STOP__` 刻意**不是** `RECORDER_MARKER` 的延伸——host 端用 `startsWith` 判斷，若兩者互為前綴，停止訊號會先被當成一顆解析不了的積木，JSON.parse 失敗被 catch 吃掉，兩邊都不報錯', '⚠️ chore(uat): agent 模式與伺服器模式**兩條錄製路徑都要接**（各自監聽自己的 console），只接一邊的話另一種模式按了沒反應；`stopMarker` 缺席時一律不掛監聽，**不得退回用 `marker` 比對**（那會讓每顆正常積木都變成停止訊號，錄一步就關掉瀏覽器）', 'chore(uat): agent-runner 的收尾抽成 `stopBackendRecording()`，主畫面停止與頁面停止共用同一份——兩邊各寫一份的話最先漂掉的一定是 flush，而它漂掉是靜默的', 'fix(uat): 舊版 Local Agent 收不到停止訊號時，5 秒後把按鈕復原並提示「請回主畫面停止並更新 Agent 程式碼」——沒有這段的話舊版上按下去是完全的靜默失敗', 'test(uat): 兩支共 32 項——`scripts/ui-checks/recorder-stop-button.mjs`（15，靜態）＋ `server/uat-runner/backend-recorder.stop-test.mjs`（17，**真的開 Chromium 點下去**）；12 種注入分別轉紅', '⚠️ test(uat): 瀏覽器測試第一版的 flush 那條是**假的**——真人點按鈕會讓輸入框失焦，`focusout` 監聽器自己就 flush 了，把按鈕裡那道完全遮住，拿掉它照樣全綠。改用 `el.click()`（程式化點擊不移動焦點）才測得到。注入測試當場抓到', '⚠️ test(uat): 靜態檢查第一版用裸字串數 `__toppathFlushRecorder`，把同一行的型別標註也算進去，讓那條永遠紅——要數的是呼叫點', '⚠️ test(uat): 定位器不能用 `:has-text`——暫停按下去文字變「繼續錄製」、停止按下去變「停止中…」，測試會在自己按下按鈕之後突然找不到它，以 30 秒逾時收場', '⚠️ **agent 端要按「更新程式碼」再重啟**才會生效（`agent-runner.ts` 在 `RESTART_REQUIRED_SOURCES` 裡）'] },
  { version: '4.161.2', date: '2026-09-17', changes: ['fix(uat): [P1] 上一版重構時把 label 相容的「只在原式 0 筆時啟用」條件弄掉了——兩個**真關聯**的欄位都叫 Min Bet（原式命中 2）、另有一個舊式 Element UI 欄位時，相容分支會跳過歧義直接選第三個（CodeX review）', '⚠️ 兩種相容的啟用條件本來就不同：下拉選項是「命中多筆也要收斂」，label 是「只在找不到時才換一種寫法」——混在一起就會把歧義吞掉', 'fix(uat): [P2] `Math.max(500, …)` 會在剩餘不足、甚至已逾時時再白給 500ms。期限到了就停，只傳剩餘時間（CodeX review）', 'test(uat): 154 項；兩種注入分別轉紅。新增「代理接近期限才出現」的案例——上一版的案例比較寬鬆，拓不到這個'] },
  { version: '4.161.1', date: '2026-09-17', changes: ['fix(uat): [P1] 冒號相容會把歧義吞掉——遇到第一條命中 1 就回傳，同時存在 `Min Bet:` 與 `Min Bet：` 兩個欄位時會直接選前者。改成**候選全部聯集、去重後再判唯一**（CodeX review）', 'fix(uat): [P2] 代理點擊重新拿完整 timeout，前面的等待沒扣掉，最差接近兩倍逐時。改成共用同一個期限（實測 2175ms → 1528ms）', '⚠️ chore(uat): 抽出 `resolveToSet()` 作為**唯一的完整集合解析**，定位／計數／即時驗證全部建在它上面。之前各自 parse `text=`／`label=`，補相容時就會漏掉其中幾支（CodeX 連續點名三次）', 'test(uat): 149 項；新增斷言釘住「全檔只在一處認 text=/label=」', '⚠️ test(uat): 共用期限第一版測試根本沒走到 click（那個案例永遠沒代理），所以注入不會紅。補了「等一段才出現代理、接著被遮罩擋住」的案例，並依實測數字把門檻收到 1.25 倍'] },
  { version: '4.161.0', date: '2026-09-17', changes: ['fix(uat): [P1] 可見收斂回的是 `.nth()`，等於又回到「明言只要這一個」——定位完之後第二顆才變可見仍然會點下去。改回 `filter({ visible: true })`，動作當下仍保留 strict 檢查（CodeX review）', 'fix(uat): [P1] 一個**隱藏的下拉選項** + 一個**可見的同名表格儲存格**時，只看可不可見會收斂到儲存格並靜静誤點。現在跨「下拉選項」與「一般元素」一律不收斂（CodeX review）', 'fix(uat): [P2] 錄製端把 `Min Bet:` 的冒號拿掉再放進 `:text-is()`，而它比的是頁面原文——**錄製當下就是 0 個**。選擇器改用原文，冒號只用在唯一性比對；並修正「允許巢狀 label 卻寫直接子層」的不一致。舊腳本的 `label=X` 一併試 `X:`／`X：`（CodeX review；使用者的 Min Bet 就卡在這）', 'fix(uat): [P2] 已在 DOM 裡、稍後才顯示的勾選框不再立刻失敗，在同一個期限內重試可見性與代理（CodeX review）', '⚠️ fix(uat): 即時驗證還是自己 `page.locator()`——`label=` 不是 Playwright 引擎會拋 Unknown engine 而被誤判成語法錯誤。改走 countRecorded，完整集合解析**只剩一支**（CodeX 點名的分身）', 'chore(uat): 拆掉 block-engine 裡已經沒人呼叫的 recordedLocator，並加一條檢查釘住「不得再出現分身」', 'test(uat): 141 項；五種注入分別轉紅'] },
  { version: '4.160.2', date: '2026-09-17', changes: ['fix(uat): 下拉面板裡就有兩個同名選項時（使用者實際遇到：Jackpot 清單裡 4186-dfdc1 出現兩次），錯誤訊息只說「命中 11 個」，看不出真正的原因。現在會說明是面板內同名，並直接給可以貼的選擇器（>> nth=0 ／ nth=1）', '⚠️ 這種情況仍然**不自己猜**——兩個選項顯示名稱一樣但底層值可能不同，猜錯會設到別的 Jackpot，而且報告上看不出來', 'test(uat): 129 項；新增案例驗「不猜」與「給的那條路真的走得通」'] },
  { version: '4.160.1', date: '2026-09-17', changes: ['⚠️ fix(uat): 找不到 Sure 按鈕（使用者回報 `text=Sure` 命中 2 個）——Element UI 把**關著的彈窗留在 DOM 裡**，後台有好幾顆 Batch Set…每一顆都有自己的 Sure，所以畫面上只看得到一顆、DOM 裡卻有多顆', '⚠️ 這是我在 v4.157.0 改強制唯一時**弄壞的回歸**：舊的非唯一路徑本來就會在 text=/label= 多筆時優先取可見的那一個，我把那段一併拿掉了', 'fix(uat): 補回可見收斂，但規則收緊——**剛好一個可見才用它；可見的有兩個以上就是真歧義，照常報錯**。舊寫法是「取第一個可見的」，那又回到安靜點錯', '⚠️ 一個都不可見時**不收斂**，回原本的結果——Element UI 的勾選框本來就是隱藏的，收斂會把 v4.158.0 剛修好的勾選又弄壞', 'test(uat): 126 項；兩種注入分別轉紅。退回「取第一個可見的」時，重複列那組會看到**按鈕真的被按下去**'] },
  { version: '4.160.0', date: '2026-09-17', changes: ['fix(uat): 下拉選項的 `text=` 會跟表格欄位撞名（使用者回報第 21 步 `text=4186-dfdc1` **命中 8 個**）——選項面板是掛在 <body> 底下的獨立元素，而選項文字跟 Jackpot Model 欄一堆同名', 'fix(uat): 錄製端認得出下拉選項，改產限定在**打開著的那個面板**裡的選擇器；舊腳本的 `text=` 在執行時收斂，一樣是**唯一命中才套用**', '⚠️ 面板全關著時不收斂、照常報歧義——寧可報錯也不能亂選', '⚠️ 這一項在強制唯一（v4.157.0）之前會 `.first()` 點到**表格儲存格**——下拉完全沒選到、不報錯，最後按 Sure 送出一個空值。現在看得到紅字反而是進步', 'test(uat): 120 項；兩種注入（拿掉執行端收斂、錄製端退回 text=）分別轉紅，且斷言走產品入口'] },
  { version: '4.159.1', date: '2026-09-17', changes: ['⚠️ fix(uat): v4.159.0 的 label= 相容**根本沒生效**——我把它加進 locateRecorded()，但實際執行走的 createRecordedLocators() 里面還留著**第三份解析拷貝**（自己叫 getByLabel），預檢與點擊兩條路徑都沒走到新的相容，使用者看到的還是一模一樣的「命中 0 個」', 'fix(uat): createRecordedLocators() 改成**只轉手給 locateRecorded()**，定位只剩一條路徑；舊版本的註解寫著「只修一邊等於沒修」，而它本身就是那一邊', '⚠️ test(uat): 原本的 label 測試直接呼叫 locateRecorded()，**不是產品跑的路徑**，所以壞的時候也全綠。補上走 createRecordedLocators 預檢／點擊與 runSteps 的版本，注入回去會重現使用者那句錯誤', 'test(uat): 113 項'] },
  { version: '4.159.0', date: '2026-09-17', changes: ['⚠️ fix(uat): 標記功能裡**會跳輸入框的四個選項一直是無效的**（使用者回報「只有第一個有用」）——錄製的瀏覽器是 Playwright 控制的，沒註冊 dialog handler 時 alert/prompt 會被**自動關掉**，prompt() 立刻回 null，使用者連那個框都看不到', 'fix(uat): 那三個 prompt() 改成**畫在選單裡的輸入欄**（等於某個數字／文字必須相等／這裡要人工看）；上傳欄位找不到的 alert() 改成選單內訊息', 'fix(uat): 「請先選擇所屬 TC」的 alert() 改成自己畫的提示條——同一個原因，那句提醒從來沒人看過，使用者只看到「標了但沒寫入」', 'fix(uat): Element UI 表單的 `label=欄位名` 永遠找不到（使用者回報二級彈窗的 Jackpot ID）——`.el-form-item__label` 沒 for、也沒包住 input，而 Playwright 的 getByLabel 靠的是真正的關聯；錄製器從結構推得出文字，不代表它找得到（跟 td:text-is 同一種病）', 'fix(uat): 錄製端改產 form item 範圍選擇器，並在當場確認它只指到這一個欄位；舊腳本的 label= 在執行時相容（**唯一命中才套用**，歧義不碰）', 'test(uat): 109 項；三種注入分別轉紅。斷言包含「沒 dialog handler 時 prompt() 直接回 null」這個根因本身，以及「注入腳本裡不得出現 alert/prompt/confirm」', '⚠️ chore(uat): backend-recorder.js 整份是 template literal，**註解裡不能出現反引號**，會讓注入腳本提前結束。這一輪踩到兩次，兩次都是語法檢查當場抓到'] },
  { version: '4.158.1', date: '2026-09-17', changes: ['fix(uat): 點一下 Element UI 的勾選框會被錄成**兩顆積木**（click + set_checked）——點的是看得見的 span，而那一下會觸發藏起來那個 input 的 change。兩顆做的是同一件事（CodeX 上一輪點名要查，實測確認）', 'fix(uat): 那顆多餘的 click 還特別脆弱——它指向裝飾用的 span，舊錄製器的序號錯誤又讓它寫成 span:nth-of-type(2)（命中 0）。使用者 2026-09-17 的第 15 步就是卡在這裡，而第 16 步的 set_checked 其實就能完成工作', '⚠️ fix(uat): 去重只排除「裝飾層」——目標本身是真正的控件（button/a/input…）時不跳過，否則 label 裡的按鈕會被一起吞掉；沒有勾選框的 label 也照常錄', '⚠️ 舊腳本裡那顆壞掉的 click **不會被自動修復**（相容只修錨點，不碰序號）——停用或刪掉那一步即可，後面的 set_checked 會完成勾選', 'test(uat): 94 項；去重與兩種正向案例（label 裡的真按鈕、沒勾選框的 label）都釘住，不足與過度排除各自轉紅'] },
  { version: '4.158.0', date: '2026-09-17', changes: ['fix(uat): `勾選` 積木在 Element UI 的勾選框上會等到 30 秒逾時（使用者回報第 28 步）——真正的 `<input class="el-checkbox__original">` 被藏起來（0×0、移到畫面外），看得見的是 `.el-checkbox__inner`；Playwright 不操作不可見的元素。預檢其實已經寫出「不可見· 0×0」', 'fix(uat): 隱藏的勾選框改操作看得見的代理元素，但**有邊界**（CodeX：不可泛化成「往上找可見祖先就點」，會點到整列或別的控制項）：只認 `label[for]`、祖先 `label`、所屬 el-checkbox/el-radio 內**唯一**的 inner；找不到或有歧義就報錯不猜', 'fix(uat): 先讀 checked——**已經符合就不碰**（亂點會把它反向取消，重跑腳本時特別危險）；要改先確認沒 disabled；點完**回頭驗原 input 的狀態**，點得到不代表改得到', '⚠️ fix(uat): 不可見**不能**一律當成失敗（CodeX）——Playwright 本來就會等可操作條件，有些元素只是「即將可見」。認得出的隱藏 input 直接走代理不用等，其他情況保留有上限的等待', '⚠️ chore(uat): 錄製端**不改**——仍然錄原生 input 加目標狀態。改成錄「點可見 span」的話，重跑時會反向取消勾選（CodeX 指出）。修執行端新舊腳本都受益', 'test(uat): 91 項；覆蓋勾選／取消／已符合／disabled／找不到代理／代理歧義／延遲出現／點了但狀態沒變，以及**實際錄製→重播**（含「再跑一次不會反向取消」）；四種注入分別轉紅'] },
  { version: '4.157.3', date: '2026-09-17', changes: ['test(uat): P2——時序斷言只證明了「click 拋錯」，沒證明「逾時」（CodeX 指出）。包裝器在**任何**例外下都設旗標並插入重複，若先發生別的錯誤，最後仍會因為 JS 層的歧義而全綠——驗到的就不是指定的那個時序', 'test(uat): 改成只有 Playwright 的 TimeoutError 才設旗標並插入重複，其他錯誤直接重拋；並加一條斷言釘住「拋的確實是 TimeoutError」', 'test(uat): 76 項；注入非逾時錯誤時 4 項轉紅（含「按鈕真的被按下去」）。拿掉那道閘之後只剩 1 項紅——而那一項正是新加的斷言，泒有它就是全綠，這就是 P2 本人'] },
  { version: '4.157.2', date: '2026-09-17', changes: ['test(uat): 時序測試改成確定性——包裝真實的 click()，等它真的逾時了才插入重複、再把原錯誤重拋；原本的 300ms 定時器只是「大概會在那個區間」，可能因為錯的理由而綠（CodeX 指出）', 'test(uat): 定位的兩條分支（text=/label= 與純 CSS）分開驗——只驗一條的話，另一條退回 .first() 不會紅；實測確認兩種注入各自對應到不同的紅', 'docs(uat): 把驗收標準寫死——**產品入口、實際副作用、對應缺陷注入會紅（且每條分支分開注入）**。這一輪「看起來是防線、實際量的是一個不可能失敗的東西」出現五次，五種形狀都記在文件裡', 'test(uat): 75 項；三種注入（text= 分支、CSS 分支、JS 備援吞歧義）分別轉紅'] },
  { version: '4.157.1', date: '2026-09-17', changes: ['fix(uat): P1——唯一模式仍然回 （CodeX review）。 等於「明言只要第一個」，Playwright 就不會在動作當下再做 strict 檢查——檢查完才新增的重複元素永遠檢查不到，勾選／選項／讀取／pressKey 仍會安靜動第一個。改回完整 locator', 'fix(uat): P1——JS 備援的  會把 strict mode 錯誤吞成「點不到」，然後掉進**座標點擊**（CodeX review）。歧義在每一層都要拋出去', 'chore(uat): 點擊流程（含兩層備援）抽成 clickRecorded()，runner 與測試跑同一支——不抽的話測試只能自己設旗標，證明不了 runner 沒呼叫備援', 'test(uat): 70 項；新增三種時序情境（拿到 locator 後變多筆、click 逾時後 JS 備援前變多筆、遮罩但不歧義時備援要照常可用），並**監聽 page.mouse.click** 當作座標備援的客觀證據', '⚠️ test(uat): 第一版的時序測試驗的是 createRecordedLocators()，而 P1 在 locateRecorded()——注入  不會紅。兩支分開驗之後才拓得到（注入時會看到按鈕真的被按下去）'] },
  { version: '4.157.0', date: '2026-09-17', changes: ['fix(uat): 選擇器不再丟進瀏覽器原生 querySelector——`讀取色塊`、`元素數量`、`不該出現`、`讀取表格`（退路那條）全部改走 Playwright。使用者回報的「預檢寫命中 1 個可見、執行卻 SyntaxError」就是預檢走 Playwright、讀取走原生 CSS 造成的，而 `:text-is()` 不是合法 CSS', 'feat(uat): **單一目標操作一律強制唯一**（使用者拍板）——點擊、輸入、`勾選`、`選擇選項`、`檢查文字`命中多筆時直接失敗，不再安靜取第一個。⚠️ 靠歧義碰巧跑過的舊步驟會開始失敗——那些紅的不是新問題，是本來就可能點錯、只是現在才看得見', 'fix(uat): ⚠️ `檢查文字` 的「必須唯一」**從寫下來就沒生效過**（CodeX 指出）——先 `.first()` 再 `count() !== 1`，`.first().count()` 只會是 0 或 1，所以它只擋得住「不存在」', 'fix(uat): 歧義錯誤不得掉進 JS 觸發或座標備援——預檢過了、點下去前 DOM 才變多筆時，座標備援會真的在那個位置按下去，等於把歧義變成一個看不見的誤點', 'chore(uat): 定位、計數、唯一性訊息、歧義判定全部收到 recorded-selector.js，runner、積木引擎與測試 import 同一支；`讀取色塊`原本兩條分支的讀取邏輯是一模一樣的複製品，已合併成一條', 'test(uat): 173 項積木 + 61 項選擇器；新增真瀏覽器跑積木（重現使用者那個 SyntaxError）、預檢後 DOM 才變多筆的時序測試（斷言明確失敗、零 click、兩種備援都沒被呼叫）；四種注入分別轉紅', '⚠️ test(uat): 兩支測試的假 page 原本只有 evaluate，積木改走 locator 後它們驗的會是一條產品已經不走的路徑；已補成 count/nth/evaluate/elementHandle 的完整 locator'] },
  { version: '4.156.4', date: '2026-09-17', changes: ['fix(uat): safeCount 把**所有**例外都當成「選擇器語法錯誤」（CodeX review）——導頁到一半、frame 被拆掉、頁面關掉都會拋，那些是「這次量不到」不是「selector 寫錯」；報成語法錯誤會把人導去改一條根本沒問題的選擇器', 'fix(uat): 非語法例外改回 unknown（無法確認），且量不到時不套舊格式相容——連量都量不到，沒有依據說修正式比較好', 'test(uat): 48 項；注入「所有例外都算語法錯誤」會轉紅'] },
  { version: '4.156.3', date: '2026-09-17', changes: ['refactor(uat): recordedLocator 與 checkLocator 抽到 recorded-selector.js 的 createRecordedLocators()，runner 與測試 import 同一支——原本測試只拿得到命中數，「這種情況應該被拒絕」是測試自己判的，而 resolveRecordedSelector() 根本不負責拒絕（CodeX review）', 'test(uat): 補上走產品執行入口（runMultiTcSteps + 產品的 checkLocator）的重複列測試，斷言「拋出定位必須唯一」且「沒有任何按鈕被按到」', 'test(uat): 點擊監聽改用 document 層委派——逐顆 addEventListener 看不到 cloneNode 複製出來的按鈕，防線拿掉時那條斷言會維持假的綠燈', '⚠️ 記錄一個注入測試拓到的事實：把唯一性檢查拿掉之後「沒有按鈕被按到」依然綠燈，因為 Playwright 的 strict mode 會先拋錯。那條斷言驗的是「總之不能點下去」，不能當成「我的唯一性檢查有效」的證據', '⚠️ 釘住一個既有風險：非 multi-TC 路徑（requireUnique: false）用的是 .first()，strict mode 不會救它——選擇器命中多筆時會**安靜地點第一個**，而且可能不是錄製的那一顆。重錄腳本（multi-TC）不走這條，但內建／自訂 TC 會。這次不改行為，先釘住並回報'] },
  { version: '4.156.2', date: '2026-09-17', changes: ['test(uat): 固定欄副本與巢狀表格兩組改成走**實際錄製 → 完整 selector → 重播結果**；原本是手寫 selector 只數列數，根本沒經過錄製器，也沒驗重播會不會被擋下來（CodeX review）', 'fix(docs): 修正 v4.156.1 文件與回報裡的錯誤描述——我寫「固定欄與巢狀表格都是真歧義、會命中多筆被擋下」，實測是兩種**都命中原目標**；固定欄是因為錄製器「錨點只能出現一次」的規則會跳過被複製的值，巢狀是因為內外兩條路徑指到同一顆按鈕', 'test(uat): 驗收標準明確寫成「要麼命中原目標、要麼明確拒絕」，命中 1 個卻是別的元素（WRONG）一律不允許；重複列案例會把 cloneNode 複製到的錄製標記拇掉，否則那條斷言會失去鑑別力（注入 :nth-match 時會從 WRONG 退化成假的 hit）', 'test(uat): 41 項；注入舊的 :nth-match 寫法時 4 項轉紅，其中重複列那案例回報 WRONG（命中 1 個但不是錄製的那一顆）'] },
  { version: '4.156.1', date: '2026-09-17', changes: ['fix(uat): P1——v4.156.0 用的 :nth-match() 是從**整個查詢結果**取第 N 個，不是在那一格裡取第 N 個。日後多出一列錨點文字相同、而且排在前面的列時，它會指到別一列的按鈕，**而且依然只命中 1 個**——「定位必須唯一」根本擋不住，會安靜地點錯東西（CodeX review）', 'fix(uat): 改成從儲存格往下的相對結構路徑，只在那一格裡展開；列不唯一時整條選擇器會命中多筆而被擋下來——大聲失敗比安靜點錯好。格子裡只有一顆時仍用後代寫法，最耐改版', 'fix(uat): P2——舊格式辨識原本是 `includes` + `split/join`，那是子字串全域替換，**連引號裡的使用者資料（機台名稱、備註）也會被改**。改成逐字掃、只改落在引號外的結構部分，引號沒收尾的一律不採信', 'test(uat): 補上 CodeX 點名的三種情境（v4.156.0 的 29 項沒費到）：錄完後新增同錨點的列、el-table 固定欄副本、巢狀表格；現在 40 項，兩種注入分別轉紅'] },
  { version: '4.156.0', date: '2026-09-17', changes: ['fix(uat): 錄製的表格步驟在後台任何一張 el-table 上都不可能命中——錨點產成 tr:has(td:text-is("…"))，而 Playwright 的 :text-is() 只配「最小的那個元素」，el-table 每一格的文字都包在 <div class="cell"> 裡，所以它配到那個 div、td 永遠 0 個。使用者回報的「命中 0 個」加延遲永遠沒用，因為這不是等待問題', 'fix(uat): 同一支函式的第二個洞（CodeX 指出）——按鈕的序號用 querySelectorAll 算「第幾個後代」卻產出按兄弟排序的 nth-of-type，按鈕各自包在不同 wrapper 時會定位到別顆或一次命中多顆；改用 :nth-match()', 'fix(uat): 舊腳本不用重錄也不改 DB——執行時相容：只有「原式命中 0」且「修正式唯一命中」才套用，歧義或多筆一律不碰並讓原本的錯誤照常出現；套用時在 log 記下原始與有效的 selector。recordedLocator 與 checkLocator 共用同一支解析，否則預檢會先擋下來等於沒修', 'feat(uat): 錄製當下就驗每一條選擇器（不擋錄製），分成找不到／命中多筆／語法錯誤／命中的不是剛才點的那一顆，工作台直接列出來；⚠️ 頁面已換掉或元素已消失回 unknown、不判成失敗，否則會叫人去修根本沒壞的步驟', 'test(uat): 新增 scripts/ui-checks/recorded-selector.mjs（27 項，開真的 Chromium）；⚠️ 既有的 backend-recorder.browser-test.mjs 本來就有「表格 selector 可執行且唯一」這條斷言，它沒拓到是因為 fixture 寫成 <td>文字</td>——斷言是對的，fixture 讓它驗不到；已改成 el-table 的真實長相'] },
  { version: '4.155.2', date: '2026-09-16', changes: ['fix(uat): 同腳本鎖拿掉六小時自動過期——斷線保留鎖卻讓它六小時後自己消失，等於把同一個洞延後六小時打開；時間到不是停止的證明（CodeX review）。現在只有正常收尾或人工解除會放鎖', 'fix(uat): 人工解除執行鎖改成只限管理員、且必須帶上要解除的那一輪 sessionId——原本任何登入者都能解掉別人正在正常執行的鎖，也可能解到剛開始的新一輪而畫面上看不出來', 'test(uat): 補上真正的授權實測（隔離測試帳號走真 cookie）：未登入一律 401、另一位登入者讀得到共用腳本與結果、非建立者刪除 403、管理員可刪、軟刪除後歷史結果仍在'] },
  { version: '4.155.1', date: '2026-09-16', changes: ['fix(uat): P1——Agent 連線中斷其實仍然會放掉同腳本鎖，跟 v4.155.0 註解裡寫的相反（CodeX review 抓到）。斷線時 runner 可能還在對方機器上跑、還在逐筆回寫 Lark，另一個人卻能同時重跑同一份腳本', 'fix(uat): finishSession 加 confirmedStopped——只有 runner 回報 exit code／agent 回 backend_uat_done／本機 child 結束才放鎖；「連線中斷」與「agent 離線直接標記停止」一律保留鎖', 'feat(uat): 新增人工解除執行鎖的端點——斷線之後鎖是刻意保留的，而六小時自動過期不能當成停止證明，所以必須有一條讓人確認過再明確解除的路，否則會永遠卡住'] },
  { version: '4.155.0', date: '2026-09-16', changes: ['feat(uat): 錄製腳本改成團隊共用——原本列表／開啟／儲存／結果全部依帳號隔離，現在整個團隊看得到也改得到同一份', 'fix(uat): 加整數 revision 樂觀鎖擋並行覆蓋——儲存是整份 document 覆蓋，兩個人先後存檔後存的會靜默蓋掉前一個；衝突時回 409 但⚠️保留本地草稿，不會把使用者正在編輯的內容換掉', 'fix(uat): 同一份腳本同時只能一個人執行（會逐筆回寫 Lark 的 PASS/FAIL 與附圖）；⚠️ Agent 斷線不當作已停止，鎖在執行收尾時才釋放', 'fix(uat): 執行結果改記真正執行的人與腳本版本——原本是記「腳本建立者」，共用前兩者永遠相同所以看不出來，共用後會變成你跑的結果掛在別人名下', 'feat(uat): 新增軟刪除（建立者或管理員，執行中禁刪，保留歷史結果）——原本根本沒有刪除端點，存了就拿不掉'] },
  { version: '4.154.0', date: '2026-09-16', changes: ['feat(agent): 「更新程式碼」改成把檔案內容直接跟著 WebSocket 送給 agent，不再讓 agent 用 HTTP 回頭下載——正式站實測 HTTP 那條路會把大檔截斷（HTTP 200、寫檔成功，但內容少一截），而同一條 WS 連線傳同樣的內容一直是好的（錄製腳本就是這樣送的）', 'fix(agent): 保留 HTTP 下載當退路，舊版 server 才不會整個更新不動；驗證優先用推過來的指紋'] },
  { version: '4.153.0', date: '2026-09-16', changes: ['fix(agent): 更新程式碼時，下載完先驗內容再寫檔——2026-09-16 實際踩到：正式站送過來的檔案在傳輸途中變短（run-lark-tc-backend.js 少 868 字、backend-recorder.js 少 4936 字），但 HTTP 是 200、寫檔也成功，所以一路顯示「更新成功」，被寫進去的卻是一個被截斷的 runner', '⚠️ 被截斷的檔案比更新失敗危險得多：它會在之後某次執行時以看不懂的方式壞掉，而沒有人會聯想到是更新造成的。現在驗不過就不寫，並回報收到幾個字、指紋是什麼'] },
  { version: '4.152.2', date: '2026-09-16', changes: ['chore(agent): 更新完仍不一致時，自動重抓那個檔並回報三個指紋（磁碟／重抓／期望）與長度——只講「還是不一致」講不出是哪一層有問題，使用者只能反覆按更新；三個數字一比就能切開是伺服器送的內容不穩、還是算指紋與送檔案讀到不同東西、還是寫檔讀檔把內容弄壞了'] },
  { version: '4.152.1', date: '2026-09-16', changes: ['fix(agent): 更新完會回報「寫進去了、但內容跟伺服器還是不一致」的檔案——原本只回報寫入失敗，所以會出現「更新成功」但指紋照樣對不上，使用者只能反覆按更新（實際發生過）。兩種問題的下一步不同：寫入失敗是下載/寫檔壞了，寫完仍不一致是內容本身對不上', 'chore(uat): backend-recorder.js 的換行收齊成一致的 CRLF（先前逐位元組修補留下 472 CRLF + 274 單獨 LF 的混合狀態；不影響指紋比對，但沒有理由留著製造混淆）'] },
  { version: '4.152.0', date: '2026-09-16', changes: ['feat(agent): 指紋對不上時直接列出「是哪幾個檔案不一樣」——原本兩邊都只給一個總指紋，使用者除了反覆按更新之外沒事可做，按了也不知道為什麼還是不一致（實際卡住過）。agent 改成逐檔比對 manifest 的 perFile 並回報差異清單', 'fix(agent): 畫面把「沒有差異」跟「這台 agent 還不會回報」分開顯示——舊 agent 回報的是 undefined，混成同一種會讓人以為檔案都一致'] },
  { version: '4.151.1', date: '2026-09-16', changes: ['fix(uat): 錄製的標記選單會被視窗裁掉——位置原本是用寫死的高度去夾（min(clientY, innerHeight - 320)），選單一變長就從下面被切掉，最後兩個選項（含新加的「這裡是上傳欄位」）整個看不到，等於那個功能碰不到。沒有捲軸的頁面特別明顯', 'fix(uat): 改成掛上去量到真實尺寸後再擺位，並加 max-height + 內部捲動當最後一道；⚠️ 必須同時設 box-sizing: border-box，否則 max-height 只夾內容、padding 與 border 會再多戳出 14px'] },
  { version: '4.151.0', date: '2026-09-16', changes: ['feat(uat): 錄製時可以標記上傳欄位——按住 Alt（或開標記模式）點那個上傳區塊，選「這裡是上傳欄位」就直接產生一顆「上傳檔案」積木，selector 與欄位名稱都填好，素材待選。使用者看得到的是按鈕或 + 方塊，真正收檔案的是藏起來的 input，這段由工具自己找', 'fix(uat): 標記那一下會攔住原本的點擊，所以不會跳出作業系統的選檔視窗、也不會多錄一顆沒用的 click', '⚠️ 找 input 的規則是容器邊界不是層數：往上找到的容器裡必須剛好只有一個 file input，0 個或 2 個以上一律停下來要求重新標記——不往外擴、不猜一個、不退回結構路徑；產生 selector 之後還會反查確認只命中剛才那一個'] },
  { version: '4.150.2', date: '2026-09-16', changes: ['fix(uat): 「上傳檔案」拿掉 .first()，改成強制唯一命中——同一頁有多個上傳區時（例如 Bonus Page Setting 的 H5 Icon 與 PC Icon，結構一模一樣），選擇器不夠精確會靜默傳到第一個：上傳成功、綠燈、截圖都有，圖卻進了別的欄位，報告上完全看不出來', 'fix(uat): 命中 0 個或 2 個以上都當場失敗並說明怎麼縮小範圍（附可直接抄的 .el-card:has-text(...) 寫法）；實測 div:has-text 的寫法只差一個 .el-card 就會打到 H5 Icon'] },
  { version: '4.150.1', date: '2026-09-16', changes: ['fix(agent): 「Source files 已更新」訊息拿掉 emoji——修仙版是襯線字體，那個勾會顯示成缺字方塊；成功/失敗本來就用綠紅色表示，emoji 是多餘的', 'fix(xianxia): 字體串補上系統 emoji 字體。⚠️ 一定要排在 serif / sans-serif 這種通用家族**之前**——通用家族什麼字都吃，排在它後面的字體永遠輪不到（第一版就寫錯，看起來有加、實際沒作用）'] },
  { version: '4.150.0', date: '2026-09-16', changes: ['feat(uat): 新增「上傳檔案」積木——走 Playwright setInputFiles 直接把檔案塞進頁面的 input，作業系統的選檔視窗完全不會打開（所以錄製錄不到、重播也不會卡在那個視窗）', 'feat(uat): 上傳素材集中存在 server，步驟只記素材 id——換哪一台 Agent 執行都拿得到，解掉「腳本在不同裝置執行會不會衝突」的問題；單檔上限 20MB，runner 用每輪一張的取用票去 HTTP 取，不隨派工 payload 傳輸', 'feat(uat): 素材依副檔名與 MIME 分成影片／圖檔／CSV／文件／其他，清單可篩選；⚠️ 分類只用於顯示與篩選，刻意不擋上傳——擋了就測不了「上傳錯誤格式應該被拒絕」這種 TC'] },
  { version: '4.149.1', date: '2026-09-16', changes: ['fix(osm): 機種分布彈窗的搜尋框拿掉放大鏡圖示——那是 emoji，修仙版的襯線字體沒有對應字形，會顯示成缺字方塊；同時把為它保留的左內距收回來，避免 placeholder 憑空縮排'] },
  { version: '4.149.0', date: '2026-09-16', changes: ['fix(theme): 普通版會顯示修仙版素材（正式站回報）——兩個洞都在兩個模式共用的地方：`.main-content::before` 在 App.css 直接掛修仙版底圖（而壓淡它的 opacity:.18 只寫在 xianxia-complete.css，所以普通版看到的是全不透明版），側邊欄的 XianxiaIcon 完全沒有 themeMode 判斷', 'fix(theme): 側邊欄導覽圖示在普通版改回原本的 group.icon（emoji），修仙版維持 PNG 圖示；背景圖搬進 xianxia-complete.css，那支檔在普通版是整份被移除的', 'test(theme): 新增 scripts/ui-checks/xianxia-asset-leak.mjs——掃 build 產物裡有沒有未加防護的修仙版素材，並釘住未 gate 的 XianxiaIcon 呼叫點數量（目前 18 個，頁面內裝飾用，普通版要顯示什麼還沒決定）'] },
  { version: '4.148.2', date: '2026-09-16', changes: ['chore(uat): 把「一筆 TC 算進哪一格統計」的規則抽成 block-engine 的 countBucket()，runner 與測試 import 同一支（CodeX review 指出測試原本自己複製了一份規則，兩邊日後不同步時測試會繼續綠、實際統計卻已經變了）', 'test(uat): 釘住 countBucket 的四條分支，包含 blocked（pass=false、manual=true）目前算 fail、卻用 manual 回填 Lark 這個既有的不一致——釘住是為了之後真要改時看得到，不是認可它'] },
  { version: '4.148.1', date: '2026-09-16', changes: ['fix(uat): v4.148.0 的修正只做了一半（CodeX review 指出）——「沒驗到」走 warn 時 pass 仍是 true，外層 runner 照樣算進 passCount，等於沒改；預設改成 manual，runner 會走 skipCount 並回填「需人工」', 'fix(uat): 「排序必須正確」不再 filter 掉比不了的列——原本 [900, oops, 100] 會變成 [900, 100] 印出「2 列排序正確」並通過，中間那列的違規被靜默跳過；現在會指出是第幾列、佔幾列，不拿殘缺的集合下結論', '⚠️ 既有那筆 Start Time 的排序斷言會從 PASS 變成 MANUAL——2026-09-16 10:00:00 這種格式解不成數字，它本來就沒有真的比過任何一列'] },
  { version: '4.148.0', date: '2026-09-16', changes: ['fix(uat): 「排序必須正確」積木在欄名打錯時會假通過——原本會 map 出一整排 undefined、被 filter 清空，然後「空陣列必然有序」印出「0 列排序正確」並讓整筆 TC 通過；實測資料明明沒有遞減也照樣 pass。欄位不存在改成直接擋下並列出目前有哪些欄位', 'fix(uat): 同一顆積木在「空表格」或「整欄都不是數字」時也不再印成通過，改走新的 onNoData（預設 warn）——例如 Start Time 這種 2026-09-16 10:00:00 格式 toNumber 解不出來，原本那條斷言等於從來沒驗過'] },
  { version: '4.147.0', date: '2026-09-16', changes: ['feat(uat): 錄製腳本工作台的「各 TC 對照」每張卡加上「解除綁定」——原本解除只有左側候選清單的 checkbox 一個入口，而那份清單會被搜尋字串過濾、也要 Lark TC 載入成功才有，所以搜尋框有字或重開已存腳本時，已綁的 TC 會變成完全解不掉', 'feat(uat): 錄製腳本工作台支援 Esc 關閉；錄製中與忙碌中不關（關掉就失去停止錄製的入口，而 agent 端瀏覽器還開著），跟關閉鈕本來就有的 disabled 條件一致', 'fix(uat): 未儲存判斷納入「還沒套用的 JSON 草稿」——JSON 編輯框打字不會標記 dirty，原本 Esc／關閉會直接把草稿丟掉', 'fix(uat): 解除綁定時一併清掉「新增步驟歸屬」，否則之後加的步驟會綁回一個已經不存在的 recordId（畫面上的 select 會退回顯示共用，但值其實還在，看不出來）'] },
  { version: '4.146.1', date: '2026-09-16', changes: ['fix(xianxia): 空狀態的法陣改成跟著盒子縮（height: min(86%, 176px)），不再寫死 176px——UAT 網路面板那類 min-height 只有 110px 的盒子會把圓切成一條橫帶，看起來像素材壞掉；同時拿掉為了裁切而加的 overflow: hidden，改成本來就放得下'] },
  { version: '4.146.0', date: '2026-09-16', changes: ['feat(xianxia): 修仙版加四種視覺效果並做全站套用——靈光（hover 鎏金浮起）／陣法紋（Loading 與空狀態的法陣素材，旋轉由 CSS 做）／文字浮現（頂欄標題與每日仙語逐字進場）／卡片光暈（每日仙語跟著滑鼠）', 'fix(xianxia): 文字浮現的延遲改用 inline --i 計算，不用 :nth-child 寫死到第 8 個字——原本 mockup 的寫法會讓超過 8 字的句子後半段永遠停在 opacity:0、整段看不見', 'fix(xianxia): 每日仙語卡補上 class（原本是純 inline style，CSS 的 ::after 光暈掛不上去）', 'chore(xianxia): 效果全部寫在 public/xianxia-complete.css（該檔在普通版是整份移除的，結構性免疫），JSX 改動一律 gate 在 themeMode 判斷'] },
  { version: '4.145.0', date: '2026-09-14', changes: ['fix(uat): 錄製腳本清單的按鈕與清單列補上上下間距（原本多處是 0px 完全貼合）', 'fix(uat): PASS／FAIL／待確認 結果卡套上顏色——顏色 class 早就存在，只是 render 時沒帶上去；值為 0 時只把數字轉灰、色條保留，避免全 0 時五張卡仍長得一樣'] },
  { version: '4.144.2', date: '2026-09-14', changes: ['fix(gemini): 程式碼的 fallback 模型 gemini-2.0-flash 已被 Google 下架（generateContent 回 404），任何沒設 GEMINI_MODEL 的環境每一次呼叫都會失敗；9 處改成 gemini-2.5-flash，Discord bot 候選清單也一併換掉'] },
  { version: '4.144.1', date: '2026-09-14', changes: ['fix(testcase): 加編號前綴可信度檢查（CodeX review）——前綴打錯字會靜默變成新分組，依前綴重編號會把它當獨立系列乖乖編號；現在會警告但不自動改'] },
  { version: '4.144.0', date: '2026-09-14', changes: ['feat(testcase): 規格書超過 12000 字改成分批送 Gemini 再合併，不再靜默砍掉超出的部分', 'fix(testcase): extractJsonBlock 容忍「只有開頭沒有收尾」的 ```json fence——原本截斷時 fence 會擋住截斷修復那層，三層修復全部失效', 'fix(testcase): 合併後依前綴分組重編號（POS_/NEG_/BND_ 各自編），前綴帶語意不可壓成同一種；某批失敗保留其他批但明確標示結果不完整'] },
  { version: '4.143.2', date: '2026-09-14', changes: ['chore(testcase): 加上 Gemini 回應診斷 log（finishReason／parts 數／token 用量）與規格書截斷量，用來查「回傳格式非合法 JSON」的真正成因；純新增 log，不改任何行為'] },
  { version: '4.143.1', date: '2026-09-13', changes: ['fix(uat): 錄製腳本工作台的 10 顆主要動作補上按鈕外框——原本是裸 uat-btn（透明框＋透明底），看起來像純文字；主要動作改 is-primary、其餘 is-quiet', 'fix(uat): 彈窗內寫死的離群綠改走 --uat-primary，修仙版跟著玄月青、普通版跟著藍；提示條原本沒有主題前綴，兩個模式都是薄荷綠', 'fix(uat): 腳本名稱輸入框加寬度上限（原本 1440 下 1063px，把儲存鈕推到 1000px 之外）；「各 TC 對照」補空狀態說明'] },
  { version: '4.143.0', date: '2026-09-12', changes: ['feat(osm): 機種分布彈窗加搜尋欄，比對渠道／型號／機台名稱／版本並高亮命中；「有命中但被離線開關藏住」與「完全沒命中」用不同狀態呈現，前者附「顯示離線」按鈕，避免誤讀成沒有這台機器'] },
  { version: '4.142.1', date: '2026-09-12', changes: ['fix(osm): 型號銘牌的特效改成只在修仙版顯示；普通版換成樸素但清楚的標籤（左側色條＋深底＋圓角），不再出現青玉光刃與金符'] },
  { version: '4.142.0', date: '2026-09-12', changes: ['feat(osm): 機種分布彈窗的型號改成銘牌樣式（青玉光刃＋金符角標＋hover 掃光），一個渠道十幾個型號連排時掃得出層級；版本跟基準不同的型號光刃轉金色呼吸，全離線型號降透明但照樣列出'] },
  { version: '4.141.1', date: '2026-09-11', changes: ['fix(uat): 統一錄製腳本入口與名稱，移除单筆 TC 的獨立錄製啟動流程；一筆與多筆 TC 共用同一錄製工作台'] },
  { version: '4.141.0', date: '2026-09-11', changes: ['feat(uat): 主清單改為錄製腳本，支援搜尋、直接開啟與新增；逐筆 TC、內建驗證器、積木匯入匯出及舊覆蓋率移入舊版 TC 模式，避免誤執行批次流程'] },
  { version: '4.140.5', date: '2026-09-11', changes: ['fix(uat): 錄製警告區分問題數量與實際步驟編號，列出未指定 TC 和結構路徑定位的步驟，包含回填判定並排除停用步驟'] },
  { version: '4.140.4', date: '2026-09-11', changes: ['fix(uat): 錄製截圖改為直接新增指令並顯示回饋，避免原生 prompt 被取消；釐清停止錄製與補錄流程，伺服器登入等待延遲警告視窗後才開始錄製'] },
  { version: '4.140.3', date: '2026-09-11', changes: ['fix(uat): 試跑前檢查來源變數是否有啟用且順序正確的讀取步驟；提供定位問題與補建讀取入口，缺少 selector 時禁止執行'] },
  { version: '4.140.2', date: '2026-09-11', changes: ['fix(uat): 切換新腳本完整重置編輯狀態；工作台直接載入與更新 Lark TC，已儲存腳本可追加綁定且保留原有步驟'] },
  { version: '4.140.1', date: '2026-09-11', changes: ['fix(uat): 多 TC 正式回寫只更新 PASS、FAIL、附圖，不再依賴舊模板的 UAT測試通過時間欄位，避免 FieldNameNotFound 導致整筆寫入被拒絕'] },
  { version: '4.140.0', date: '2026-09-11', changes: ['feat(uat): 新增回填 Lark PASS／FAIL 積木，每筆 TC 可明確指定判定與說明；試跑預覽、正式執行才回寫，人工 PASS 不覆蓋執行失敗或受阻'] },
  { version: '4.139.2', date: '2026-09-11', changes: ['fix(uat): 多 TC 試跑啟動時重新連接狀態串流，避免結束後按鈕永久停用；執行中定期核對後端狀態，並顯示按鈕等待原因'] },
  { version: '4.139.1', date: '2026-09-11', changes: ['fix(uat): 多 TC 儲存採用前後端共用欄位驗證，明確指出缺少腳本名稱、綁定或超出步驟限制；試跑區直接顯示錯誤與名稱填寫捷徑，失敗保留錄製步驟'] },
  { version: '4.139.0', date: '2026-09-11', changes: ['feat(uat): 明確選取伺服器時支援直接開啟桌面錄製，無須 Local Agent；一般與多 TC 錄製共用此模式，畫面提示瀏覽器開啟位置', 'fix(uat): 伺服器錄製支援登入後開始收事件、換頁重新啟用、停止時保存最後輸入及關窗收尾；不會由 Agent 模式自動退回伺服器'] },
  {
    version: '4.138.0', date: '2026-09-11', changes: [
      'feat(uat): 多 TC 工作台新增拖曳排序、複製、停用、指定位置插入與補錄；可從頭試跑至選取步驟，局部結果不視為完整驗證',
      'feat(uat): 逐步診斷呈現定位命中數、元素位置與金框預覽、預期／實際值、耗時與各 TC 證據圖；停用檢查不計入 PASS',
      'feat(uat): 新增區域 PNG 基準圖比對、差異門檻與差異圖；缺基準圖不自動建立、不判 PASS',
      'fix(uat): 多 TC 腳本改由 stdin 傳入，避免 PNG 基準圖超過 Windows 環境變數上限；Agent 與伺服器以完整 UTF-8 行接收大型結果',
    ],
  },
  {
    version: '4.137.0',
    date: '2026-09-10',
    changes: [
      'fix(osm): 機種渠道分布彈窗的拆分欄位改成 machineType（例如 dfdcgrand1／wlzbhelix25）——v4.136.0 拿錯欄位，用了機殼名稱 modelName，使用者指正後改回。machineType 本來就在資料裡，所以 v4.136.0 為了 modelName 加的後端欄位一併收回，這版是純前端改動、不用重啟 server',
      'feat(osm): 型號用自然排序（數字部分按數值比），不是台數多寡。真實資料裡 wlzbhelix 這個機種底下有 16 種型號（wlzbhelix6、8、9、10…25），本質上是一份版本清單，按名稱掃比較好讀；純字串排序會把 wlzbhelix10 排在 wlzbhelix9 前面',
      'fix(osm): 型號的正規化只做 trim + 小寫。已用全渠道真實資料（1460 筆 egmList）確認這個欄位很乾淨——0 筆空值、0 組大小寫或空白不一致（65 種全部本來就是小寫），所以不需要像機殼名稱那種麻煩的合併判斷；編號不同一律視為不同型號，不會因為前綴一樣就併起來',
      'fix(osm): 型號不以機種代碼開頭的機台照樣列出（真實資料裡 CP 的 4171-BWJL-9015 型號是 test3），不會因為「看起來不像這個機種的型號」就藏掉',
      'test(osm): scripts/ui-checks/osm-gametype-dist.test.ts 的型號分組案例改用真實 machineType 資料，共 55 項。已注入違規確認會變紅——把結尾編號去掉（等於把 wlzbhelix9/10/25 全併一組）、排序退回純字串比較、丟掉沒有型號的那組，合計 11 項轉紅（含台數守恆）',
    ],
  },
  {
    version: '4.136.0',
    date: '2026-09-10',
    changes: [
      'feat(osm): 機種渠道分布彈窗依使用者回饋調整——渠道底下再按機型（egmList 的 modelName，例如「Helix +」「Kaskada K43」）拆開，每個機型各自顯示台數與線上數；渠道標題多顯示「N 種機型」',
      'fix(osm): 彈窗關閉鈕的 × 改用 flex 置中。× 這個字元在 em box 裡本來就偏下，靠 lineHeight 對不準（使用者實際回報看起來偏下）',
      'feat(osm): 後端 syncOsmChannel 把 egmList 的 modelName 帶進 OsmMachine。⚠️ 刻意不帶 modelId——已用全渠道真實資料（1460 筆）驗證同一個機型會對到不同的 modelId（Mars X 對到 117/101/93、Helix + 對到 116/110/97），拿 id 當識別會把同一個機型拆成好幾組；反過來沒有任何一個 modelId 對到兩個機型名稱，所以名稱才是能用的識別',
      'feat(osm): 機型分組只把「大小寫與空白」的差異視為同一個機型（真實資料裡「KASCADA K27」／「Kascada K27」各 15 台、「Mars X」×310／「MarsX」×8）。⚠️ 拼字或型號本身的差異一律不自動合併：「Kascada K43」／「Kaskada K43」／「K43」、「Helix」／「Helix +」、「Peak Curve」／「Peak Curve 49」——看起來很像同一台，但合錯會把兩種機型的台數併成一個數字而且畫面上看不出來（跟人名比對不用 substring 同一條原則）',
      'fix(osm): 平手時的機型顯示名稱改用 codepoint 順序而不是 localeCompare。真實資料裡兩種寫法各 15 台是真的平手，而 localeCompare 會忽略空白權重、結果隨環境 locale 資料而變，同一份資料在不同機器上會顯示不同寫法',
      'test(osm): scripts/ui-checks/osm-gametype-dist.test.ts 擴到 56 項，機型分組的案例全部取自真實 egmList 資料。已注入違規確認會變紅——過度正規化把 Helix/Helix + 合併 3 項紅、丟掉沒有機型的那組 5 項紅（含台數守恆）',
    ],
  },
  {
    version: '4.135.0',
    date: '2026-09-10',
    changes: [
      'feat(osm): 機台版本 Dashboard 的機種卡可以點了——點下去彈窗列出這個機種分布在哪些渠道、每台機器叫什麼名字、版本、連線狀態。先前要找一個機種在哪，只能一個渠道一個渠道展開翻',
      'feat(osm): 彈窗預設只列線上機台，另有開關可顯示離線／未知（使用者決定）。⚠️ 但「只有離線機台」的渠道**仍然會被列出來**並顯示台數——使用者要回答的問題是「這個機種在哪些渠道」，把那種渠道整段藏掉等於告訴他那個渠道沒有這個機種，而那可能正好是他在找的那台',
      'feat(osm): 彈窗的版本欄會把「跟線上最多台在用的版本不同」標成黃色。⚠️ 基準只看線上機台——離線機台的版本可能是很久以前的，算進去會把還在線上的正常機台標成異常；只有一種版本時不標色',
      'refactor(osm): 機種代碼的取法收成單一來源 gameTypeOf()（src/pages/osm-gametype-dist.ts）。先前同一個檔案裡有兩套：機種卡的數字有「切不出中段就退回 machineType」那層，「缺少機台」那段只寫了 split("-")[1]，於是名稱裡沒有分隔號的機台會被算進卡片數字、卻永遠不會出現在缺少清單裡。彈窗必須跟卡片同一套，不然彈窗台數會跟卡片數字對不上',
      'refactor(osm): 分組／版本基準／可見列這三段純判斷抽到 src/pages/osm-gametype-dist.ts，留在元件裡只能靠肉眼看。資料完全來自畫面上已有的 channelResults，不打新的 API、不重新同步——機種卡的數字本來就是從它算的，只是 allMachinesFlat 那行 flatten 時把「這台屬於哪個渠道」丟掉了',
      'test(osm): 新增 scripts/ui-checks/osm-gametype-dist.test.ts（35 項：29 項規則 + 6 項接線）。已注入違規確認會變紅——濾掉全離線渠道 9 項紅、拿掉 machineType fallback 2 項、版本基準含離線機台 2 項、就地排序 1 項',
    ],
  },
  {
    version: '4.134.1',
    date: '2026-09-10',
    changes: ['fix(uat): TC 清單操作區改為雙欄錄製入口與獨立檔案管理列，避免多 TC 按鈕擠出側欄並遮住相鄰內容；窄欄位文字可換行'],
  },
  {
    version: '4.134.0',
    date: '2026-09-10',
    changes: [
      'feat(uat): 多 TC 錄製腳本共用操作流程，可切換檢查與截圖歸屬；以 Lark tableId／recordId 綁定，支援同編號不同 TC',
      'feat(uat): 新增歸屬編輯、TC 檢查與圖片對照、保存、試跑、正式回寫與執行快照；單筆失敗隔離，受阻與未驗證不標 PASS',
      'fix(uat): 文字輸入合併、勾選與下拉記錄目標狀態，停止前保存最後輸入，支援暫停錄製及區域截圖',
    ],
  },
  {
    version: '4.133.6',
    date: '2026-09-10',
    changes: [
      'fix(jira): 批量開單的強制必填改成前後端共用同一份規則——判斷本體抽到 shared/jira-required-fields.ts，前端擋送出與後端 /api/jira/batch-create 的補驗都走那一份，後端沒有自己的第二份清單（各寫一份的話遲早漂移，而漂移的症狀是「畫面標必填、送出卻放行」，沒有任何徵兆）',
      'fix(jira): /api/jira/batch-create 補上強制必填的後端驗證。先前只擋「摘要空白」一條，改 payload 就能送出缺 描述/受託人/回報人/RD負責人 的單（跟 v4.11.0 批量評論 AI 旗標那次同一類問題：當時也是只有前端把選項藏起來）。逐列回錯誤並跳過該列，不整批 400——前端是逐筆呼叫的',
      'fix(jira): 後端補驗會抓到「Sheet 人名對不到帳號」那個洞——前端對這種 user 欄位送出的是 accountId 為空字串的物件，只檢查 key 存在會把它當成填好了，先前那些列會開出沒有受託人的單且事後查不到',
      'fix(jira): RD負責人在每個專案可能是不同的 customfield id（跟週報「QA驗證人員」同一個坑），所以 createmeta 拿得到時只認 meta 裡真的存在的欄位，不把常數清單跟 meta 聯集——聯集會在別的專案同時要求 customfield_10428 與該專案真正的那個 id，而前者不在建立畫面上，結果是「每一列都被擋、擋的理由還不存在」',
      'fix(jira): 回報人只在動態欄位模式強制。傳統模式（createmeta 讀取失敗時的 fallback）的前端驗證本來就不查回報人（Sheet 的「回報人」欄多半是人名、對不到 accountId），後端硬要求會把那條 fallback 路徑整條擋死；前端送出時多帶 dynamicFieldMode，沒帶（舊的快取前端）一律當成傳統模式',
      'test(jira): 新增 shared/jira-required-fields.test.ts（34 項純函式測試）與改寫 scripts/ui-checks/jira-required-field-guard.mjs（25 項接線檢查，前端擋送出＋後端補驗都驗）。兩支都已注入違規確認會變紅：前者 7 項、後者 5 項',
    ],
  },
  {
    version: '4.133.5',
    date: '2026-09-10',
    changes: [
      'fix(jira): 批量開單 Step 3「描述/受託人/回報人/RD負責人」的必填防呆自 v3.97.0（2026-08-12）起失效——validateDynamicFields() 拿 field.required（Jira createmeta 自己回的旗標）當必填條件，但這四欄在 Jira 本來就是選填，它們的必填是前端用 isForcedRequiredField() 加的，於是變成「畫面標紅星、送出完全不擋」，空值直接開單，而後端 batch-create 只擋摘要也不會拒。條件改成 isFieldRequired(field)（= Jira 必填 or 強制必填），恢復 v3.39.0 的行為',
      'fix(jira): 新增 resolveRowDescription() 讓驗證與送出共用同一套「cellValues → Sheet 內容欄」fallback——送出路徑本來就有這層 fallback，驗證若只讀 cellValues 會出現「送出時明明會用 Sheet 值、驗證卻說必填未填」，跟 v4.6.1 摘要那條縫完全同型',
      'test(jira): 新增 scripts/ui-checks/jira-required-field-guard.mjs（15 項結構檢查）守住必填判斷不得退回 field.required、兩支 resolver 前後端共用、強制必填清單不得縮小；已注入違規確認 4 項會轉紅',
    ],
  },
  {
    version: '4.133.4',
    date: '2026-09-10',
    changes: [
      'fix(uat): 修仙版固定頂欄會遮住正上方錄製提示；提示改放到頂欄完整高度下方，並新增實際遮擋偵測，確認提示上、中、下三處都能成為最上層可見元素',
    ],
  },
  {
    version: '4.133.3',
    date: '2026-09-10',
    changes: [
      'fix(uat): 錄製錯誤提示依使用者回饋從右下角移到畫面正上方置中，保留頂欄間距、關閉按鈕與 7 秒自動收起',
    ],
  },
  {
    version: '4.133.2',
    date: '2026-09-09',
    changes: [
      'fix(uat): 錄製啟動失敗改成右下角浮動提示窗，提供明確標題、關閉按鈕與 7 秒自動收起；提示固定在 viewport，不會再出現在頁面內容最底部',
      'fix(uat): 錄製中的持續狀態仍保留在原狀態列，與短暫錯誤提示拆開，避免自動收起錯誤時連錄製進度一起清除',
    ],
  },
  {
    version: '4.133.1',
    date: '2026-09-09',
    changes: [
      'fix(uat): 點「錄製新 TC」時即時重查 Local Agent；沒有連線、狀態讀取失敗或缺少 uat-record 能力時，直接在頁面說明處理方式，不再只留下難以理解的 409 Conflict',
      'fix(uat): Local Agent 重啟後 agentId 會因 PID 改變，現在會自動清除已離線的舊選擇並改用最新線上 Agent，避免同一台機器明明重連仍被判定為指定 Agent 不在線',
    ],
  },
  {
    version: '4.133.0',
    date: '2026-09-09',
    changes: [
      'feat(uat): 後台錄製新增 KEYPRESS，逐鍵保留 Enter／Escape／Tab／方向鍵／空白與數字鍵；一般文字仍由 change 記最終值，密碼欄位不保存按鍵',
      'feat(uat): 後台錄製新增自製拖曳偵測，mousedown 到 mouseup 移動超過 8px 才產生 drag 積木，並避免 mouseup 後的 click 被重複記錄',
      'feat(uat): selector 完全失效時可使用錄製座標備援；只有錄製與執行 viewport 尺寸相符且座標仍在畫面內才會執行，結果會明確標出曾使用座標',
      'feat(uat): Local Agent 新增 WebSocket open／close／sent／received 監控，雙向 payload 會截斷並遮罩常見 token、authorization、password、secret 欄位，錄製監控面板同步顯示',
    ],
  },
  {
    version: '4.132.1',
    date: '2026-09-09',
    changes: [
      'fix(uat): 後台錄製器點到按鈕內的 span／i 時，先提升到真正可操作的 button／menu item 再產生 selector，避免錄成 button > i 這類版型一改就失效的路徑',
      'fix(uat): 表格操作改用該列唯一文字作錨點，產生可直接由 Playwright 執行的 selector；移除原本假設頁面存在 data-col、實際卻找不到元素的 selector',
      'fix(uat): 錄製文字在重播與斷言時優先採完整文字及可見元素，避免 text=Edit 誤命中 Player Credit Log；只有舊腳本找不到完整文字時才回退模糊比對',
      'test(uat): 真實 Chromium 回歸測試新增巢狀 span、表格純圖示按鈕、selector 唯一性及標記選單流程，另保留 17 項錄製轉換與 134 項積木引擎測試',
    ],
  },
  {
    version: '4.132.0',
    date: '2026-09-08',
    changes: [
      'feat(xianxia): 每日仙語統一用簡體。這些作品的原著本來就是簡體寫成的，語錄庫 21 則裡也已經有 19 則是簡體。prompt 明確要求台詞與出處一律簡體；既有那 2 則繁體的**逐字寫死改寫**（不接任何簡繁轉換套件），改動內容已列出可還原',
      'fix(xianxia): 🚨 **例子作品清單只寫繁體，跟語錄庫（幾乎全簡體）根本對不上。**「诛仙」比不上清單裡的「誅仙」，於是**已經有 4 則的作品被算成還沒收錄過**，反而被優先推給模型當例子。修多樣性的那段自己踩了同一個坑——看起來有在避開重複，實際上比對沒對上。清單改成每部同時記簡繁兩種寫法，比對時兩種都試',
      'fix(xianxia): 🚨 **AI 的開場白被當成一句語錄收進候選清單。**「以下是 5 句知名中國網路小說的經典名言：」這種行沒有「｜」分隔，出處是空的、內容是說明文字，但照樣出現在候選裡等人按「加入語錄庫」。改成對不上「台詞｜出處」格式的行一律丟掉，並回報丟了幾行',
      'fix(xianxia): ⚠️ **繁體偵測器自己有 bug**：第一版把「墟」當成繁體專用字，但簡繁都寫「墟」——《圣墟》整部作品每次都被誤標成繁體。收錄前要逐字確認「這個字簡繁真的不同形」。**偵測器本身也要驗**',
      'note(xianxia): 含繁體字的候選只**標一個「繁」字提示，不自動轉換**。一句台詞被自動改字之後沒有人看得出它被改過，而改錯一個字就變成一句原著裡不存在的話——那正是這個功能最該避免的事',
    ],
  },
  {
    version: '4.131.0',
    date: '2026-09-08',
    changes: [
      'fix(xianxia): 🚨 **AI 建議語錄一直重複那幾部作品，是 prompt 自己造成的**。原本固定舉《凡人修仙傳》《仙逆》《斗破蒼穹》《誅仙》當例子——語錄庫 **21 則裡有 20 則就是那 4 部**。模型幾乎只會在被點名的作品裡繞。改成從 22 部的清單隨機抽 5 部當例子，而且**優先抽語錄庫還沒有的**，並要求同一次回覆不要都來自同一部',
      'feat(xianxia): 新增「只從這部作品裡找」欄位（選填）。指定單一作品時模型的準確度明顯高於「隨便給幾句」，也是避開重複最直接的手段',
      'fix(xianxia): 🚨 **去重在伺服器端做，不只靠 prompt**。已有的句子會餵給模型要求避開，但那是**指令**——模型可以忽略。回傳前用正規化（去標點／空白／全半形）後精確比對過濾掉已存在的，並把「擋掉幾句」回報到畫面。⚠️ **安靜地少給幾句會被誤會成「AI 很懶」**',
      'note(xianxia): ⚠️ **刻意不做模糊比對**（編輯距離那類）。它會把「意思相近但確實是兩句不同台詞」也砍掉——漏一筆重複，人在審閱時看得出來；砍掉一句真的新語錄，**人永遠不知道它曾經出現過**。已知擋不掉簡繁不同寫法的同一句（資料裡「凡人修仙传」與「凡人修仙傳」就是分開兩筆），交給人工那關',
      'note(xianxia): ⚠️ **實測發現的新風險**：指定單一作品又要 8 句時，回來的有好幾句是「小心駛得萬年船」「斬草不除根」這類**通用成語**——不是那部作品的原創台詞，是模型為了湊滿數量填的。已寫進畫面提示：一次 3~5 句、需要更多就多按幾次。**這個功能的真正防線一直是人工確認那一關，不是 prompt**',
    ],
  },
  {
    version: '4.130.1',
    date: '2026-09-08',
    changes: [
      'fix(uat): 🚨 **「零斷言不得通過」那道防線壞掉一段時間了，沒人發現**。`scan-zero-assertion.mjs` 用 regex 從 `run-lark-tc-backend.js` 撈 `detectManual` 的原始碼，而 v4.52.0 已經把它抽成獨立檔案——`.match()` 回 null、整支拋錯。它只在有人手動跑時才執行，所以壞了也沒有徵兆',
      'fix(uat): 修法不是改路徑，而是**直接 import 真正的 `detectManual`**。① 檔案再搬家也不會壞（壞了是載入期就炸，不是靜默）② 用的是 production 真正在跑的那份判斷，不會跟它漂掉。CLAUDE.md 記過「用字串切 pattern 會抓錯」（理由文字含 `/` 的那幾條），這一改把那整類問題消掉',
      'fix(uat): ⚠️ **有假通過要 exit 非 0**。原本不論結果都 exit 0——那樣它只是報告不是防線，接進 CI 也永遠是綠的。另加一道：**連一筆都分析不到也算失敗**，因為靜態解析跟不上重構時最可能的症狀不是報錯，而是安靜地分析 0 筆然後說「沒有問題」',
      'test(uat): 修好後實測 121 筆可分析 / 32 筆人工判讀 / **0 筆假通過**（32 = 原本 20 + v4.52.0 新增的 12，數字內部一致）。**已注入一筆假通過確認抓得到**（1 筆、exit 1），還原後回 0——證明那個 0 不是「什麼都沒驗」',
    ],
  },
  {
    version: '4.130.0',
    date: '2026-09-08',
    changes: [
      'feat(uat): **Backend UAT 移除模組計畫，改為 TC 直接執行**（CodeX 實作）。不再維護模組模板、模組實例、關鍵字匹配規則與執行排序——先前的模組計畫決策由這版取代',
      'feat(uat): Lark 掃描直接回傳表格內的 TC 與子類型統計；主執行只用**環境／裝置條件**與使用者**明確選擇的 Subtype** 篩選。⚠️ 重點在**不再透過模組漏斗排除新 TC**——舊做法下新加的 TC 若沒被任何模組的關鍵字命中就會被靜默漏掉',
      'feat(uat): 左側改成單一 TC 清單，錄製、積木匯入匯出、單筆 TC 編輯都從清單進入',
      'feat(uat): 自訂 TC 可用 `UAT_CUSTOM_TRIAL` 建立暫時 TC **獨立 dry-run**，不需要先歸戶、也不需要提供 Lark 表格；試跑**不讀取、不上傳、不回寫 Lark**。確認後再以 Lark「編號」精確選擇歸戶對象',
      'feat(uat): 🚨 **試跑對舊版 agent 做了兩層防護**，因為舊 runner 不認得 `UAT_CUSTOM_TRIAL`、會忽略它並**退回「跑整張 Lark 表」**——那是最壞的失敗方式。① agent 原始碼落後或版本未知時直接 409 擋下，不猜 ② 仍然把 `UAT_TC_ONLY` 設成 custom id，就算擋漏了，舊 runner 也會被一個不存在於 Lark 的 id 篩成 0 筆，**絕不全跑**',
      'note(uat): ⚠️ 既有問題（**不是這版造成的**，改動前後都一樣）：`server/uat-runner/scan-zero-assertion.mjs` 目前跑不起來（`detectManual` 的 regex 對不到），代表「零斷言不得通過」那道防線現在是死的。需要另外修——量測工具本身也要驗',
    ],
  },
  {
    version: '4.129.0',
    date: '2026-09-08',
    changes: [
      'feat(live-ledger): **你正在跑的機台所屬的獎池排到最上面**，gmid 用青色標出（使用者要求）。有 2 台就最上面 2 個、3 台就 3 個。這優先於嚴重度排序——別台的池再嚴重也是背景資訊，使用者要看的是「我這次在測的池怎麼樣」。沒有的話完全照原本的嚴重度排序，不做特殊處理',
      'feat(live-ledger): ⚠️ 代表機優先顯示「我的那台」——JPBZZF3 掛了 43 台，顯示別人的機台代碼對使用者沒有意義。gmid 的顏色**刻意跟狀態色分開**：紅／黃／綠已經在講「這個池有沒有問題」，用同一組色講「這是不是我的」會分不出來',
      'fix(live-ledger): 🚨 **「最高水位」不能取 `levels[0]`**。排序改成「我的池優先」之後第一列不再是水位最高的——實測顯示成「最高水位 3.0%」，而真正的最高是 **100%（JPBZZF3 已滿頂）**。這種錯特別危險：數字看起來完全正常，只是**默默把最嚴重的那個藏起來**。改成對全部 level 取最大值',
      'fix(live-ledger): 表格上限要含「我的池」全部——固定 slice(0,8) 會把第 9 個之後的「我的池」截掉，那樣這整個優先顯示就白做了',
    ],
  },
  {
    version: '4.128.0',
    date: '2026-09-08',
    changes: [
      'feat(live-ledger): 對帳台新增**獎池區**並排在第一位。這張表要回答的是「LuckyLink 獎池的增減值有沒有符合預期、有沒有超出」，spin 逐局對帳是手段不是目的（使用者指正）。上線就看到兩件現在才浮出來的事：**JPBZZF3 43 台池值已等於設定上限 999,999,999**（增額% 0.75，別的池是 0.002~0.015），以及 7 筆增減值不符',
      'feat(live-ledger): 🚨 **水位一律用設定的 `maxValue` 計算，不看獎池名稱**。`GRAND-JJBXGOLD 70M` 的「70M」是 basevalue，實際上限是 9,999,999,999——拿名稱判斷會得出「已超出」這種完全相反的結論（我犯過一次，使用者當場糾正）。「已滿頂」也是用實際池值比對上限算的，不是數 `skipped_overflow`——那個狀態的字面意思是「這筆沒驗」',
      'feat(live-ledger): ⚠️ 不符**收成一條橫幅，不是逐列**。實測 7 筆全部是同一種情況（投入額倒退），分開列會讓人以為有七個獨立問題。明細另外附「可能原因」欄——只寫「加太多 10,409」會讓人去追一筆不存在的超發，真正的原因是投入額變負、公式因此推出負的預期值',
      'feat(live-ledger): 新增**機台總覽**（一台一列，有問題的排前面，點一列篩選逐筆明細）。多台一起跑時加總會把問題藏起來——實測「掉單 1,250」其中 1,118 筆全在 BIGFULINK-2065 一台上。⚠️ 刻意**不做**「總健康分數」：覆蓋率 58.8% 跟 100% 壓成一個數字，看到的人會去修沒壞的那台',
      'fix(live-ledger): 機台篩選在**查詢**做，不讓前端拿 50 筆再自己濾——那樣篩完可能一筆不剩，而使用者會以為「這台沒有資料」。`machineFilter` 也補進 `useCallback` 的 deps，否則會抓到上一輪的值，症狀是「要點兩下才篩」',
      'fix(live-ledger): 順手修掉時間軸的橫向溢出。每格 minWidth 2px，選 24 小時（288 格）時實測 1166px 塞進 697px 的欄位、把整個面板撐開推歪隔壁。這是既有問題，把視窗拉大才暴露出來',
      'test(live-ledger): 新增 `scripts/ui-checks/live-ledger-shot.mjs` 實際渲染量測。⚠️ 踩到兩個坑並記在腳本裡：**cookie 名稱是 `toppath_auth` 不是 `sid`**；**預設視窗只有 30 分鐘、那段常常沒資料**，用它量會得到「不符明細不見了」這種假結論',
    ],
  },
  {
    version: '4.127.3',
    date: '2026-09-08',
    changes: [
      'style(autospin): 兩張卡改成**等高**，寬度調回原本的比例（使用者更正：要的是等高不是等寬）。`align-items` 從 `start` 改成 `stretch`——兩張卡的內容高度本來就差 50px，`start` 會讓右邊那張的下緣缺一角。stretch 只拉外框，內容仍然靠上，不會被扯開',
      'note(autospin): ⚠️ v4.127.2 把兩張改成等寬是**我讀錯需求**。使用者說的「寬度調整一致」指的是視覺上要對齊，而真正沒對齊的是**下緣**——等寬反而讓右卡放不下三顆按鈕＋滑桿＋說明。實測：595 / 805、高度都是 166、零橫向溢出',
    ],
  },
  {
    version: '4.127.2',
    date: '2026-09-08',
    changes: [
      'style(autospin): 執行模式與執行控制兩張卡改成**等寬**（使用者要求）。前一版給右卡多一點是因為 Agent 選擇還是卡片式；改成下拉之後左卡不再需要額外寬度，兩張一樣寬看起來才像同一層級的東西。實測 700 / 700、零橫向溢出',
    ],
  },
  {
    version: '4.127.1',
    date: '2026-09-08',
    changes: [
      'style(autospin): 執行監控的卡片格線從三欄改成兩欄。中間那張已於 v4.127.0 移除，三欄模板留下一個空的第三欄——右邊空一大塊、跟下面的執行日誌對不齊（使用者回報）',
      'style(autospin): 選擇 Agent 從「每台一張卡」改成下拉選單。卡片式一台就佔一整排，機台一多就把整張卡撐得又高又寬。⚠️ **但下拉不能把狀態吃掉**——忙碌／待更新原本是有顏色的徽章，native select 的選項放不進顏色與 tooltip，所以選項只帶文字，**選中那台的狀態另外用一行完整顯示**。忙碌的用 `disabled`（卡片式原本靠 onClick 擋，換成下拉就得改用 disabled，否則選得下去、派工才失敗）',
      'test(autospin): `autospin-mode-switch.mjs` 的期望值從三張卡改成兩張。⚠️ 改的是**正確答案**不是放寬斷言——仍然嚴格比對數量與標題。版面另以 `autospin-run-fixture.mjs` 塞滿假資料量測：零橫向溢出、兩張卡合計填滿寬度',
    ],
  },
  {
    version: '4.127.0',
    date: '2026-09-08',
    changes: [
      'feat(autospin): 移除派工頁的「啟用 LuckyLink JP 比對」與「啟用截圖監控」兩個開關（使用者決定，之後在對帳工具一次做好）。獎池監控改由對帳台的 L4／L5 負責——那條路**每 60 秒固定跑**、會逐筆驗證 `change ≈ 投入額差 × 增額%` 並落庫，不需要在派工時多勾一個框',
      'note(autospin): ⚠️ **代價要講清楚**：agent 那支 poller 是唯一涵蓋 **UAT／PROD** 的路（對帳台目前只跑 QAT），移除後那兩個環境暫時沒有獎池能見度。`jp_groups` 表與資料**刻意保留**——對帳台之後要擴到 UAT／PROD 還需要那些網址與憑證',
      'fix(autospin): 🚨 **`page.screenshot()` 本身沒有拿掉**。那個觸發點同時是**模板比對（Bonus／Error 偵測）唯一的輸入**，戰績紀錄與 Pinus 對帳資料也共用它。原本的開關只控制「要不要上傳到畫廊」那一行——整段拿掉會連帶弄壞那三個功能',
      'fix(autospin): Discord 即時彙報的「截圖」欄位一併移除。沒有上傳就永遠是空的，**留一個永遠空白的欄位跟「顯示過期值」是同一類問題**',
      'note(autospin): ⚠️ `autospin_notify_prefs.screenshotEnabled` 是 **legacy 欄位、已無任何作用**，但刻意保留（刪欄位要動 schema，收益不大）。已從所有執行路徑拔乾淨並在程式碼標明，**不要再接回去**（CodeX 建議）。舊截圖檔案也留著當排查素材',
    ],
  },
  {
    version: '4.126.1',
    date: '2026-09-08',
    changes: [
      'fix(live-ledger): 🚨 **LuckyLink 的 `dateTime` 是本地時間（UTC+8），不是 UTC**——我們一直送 UTC 字串，所以**整條 L4／L5 管線穩定落後 8 小時**。實測同一時段：送 UTC 回 **0 筆**、送本地字串回 **500 筆**；修正前資料表最新 9/7 17:27、當下 9/8 01:27，差距**正好 8.0 小時**',
      'note(live-ledger): ⚠️ **跟 OSM／GCP 後台相反**。那邊的 `dateTime[]` 確實是 ISO UTC（CLAUDE.md 早就寫死），LuckyLink 這支不是。兩個後台的同名參數用不同時區——這就是這次踩到的坑',
      'fix(live-ledger): ⚠️ 修完時區後**游標也要校回真實資料點**。舊游標是在偏移的語意下寫的，會宣稱「完整到 9/8 01:23」而實際只到 9/7 17:27，那 8 小時會被當成已完成永遠跳過。校回後第一輪就補進 1,174 筆',
      'test(live-ledger): 檢查加到 15 項，新增時區防回歸。**已注入違規確認會變紅**（退回 toISOString → 轉紅）',
      'docs: 把時區規則、分頁截斷、以及三段已知缺口（13.7h／0.8h／16.9h）寫進 `docs/decisions.md`，含回補前要先驗證那段是否真的有資料的提醒（CodeX 建議）',
    ],
  },
  {
    version: '4.126.0',
    date: '2026-09-07',
    changes: [
      'fix(live-ledger): 🚨 **LuckyLink 池變動抓取會靜默掉資料**。舊做法用「游標 → now」單一視窗、上限 500×10=5000，而這支 API 是**新到舊**排序——撞上限時拿到最新的 5000 筆，游標接著跳到最新那筆，**中間沒抓到的整段永遠跳過**。實測資料表有 **13.7 小時與 16.9 小時兩個缺口**。跟 Jira 對帳 v4.99.0 同一種壞法：截斷完全沒有徵兆',
      'note(live-ledger): ⚠️ **我先前判斷「沒有新資料」是錯的，是使用者反問才查出來的。**我只看資料表與游標就下結論——那是拿「我們沒收到」去證明「對方沒有」。實際打 API：第 1 頁就有比游標新 17 小時的資料',
      'feat(live-ledger): 抓取改成兩條路——① **即時視窗**固定只看 now-90s ~ now-10s，cycle 每 60 秒跑一次，結構上不可能撞上限 ② **補進度**用 30 分鐘切片往前走，一輪最多 4 片。游標語意也改了：從「我看過最新的一筆」變成「**到這裡為止是完整的**」，只由補完整的切片推進',
      'feat(live-ledger): ⚠️ 切片撞上限就**對半切重試**，最小切到 1 秒（資料時間精度到秒，再切已無法區分）。切到 1 秒還打滿 5000 → **不推進游標**、明確報出哪一段／打滿幾筆／要改用什麼條件，並停止自動補。**刻意讓它卡住而不是跳過去**——跳過去等於靜默掉資料，卡住至少看得見，而且即時視窗照常運作、當下資料不會斷（收斂規則跟 CodeX 定案）',
      'note(live-ledger): ⚠️ 使用者原本提的「當下往前 1 分鐘、結束用隔天」CodeX 不建議——那實質上還是大視窗，量一大照樣撞上限。改採小窗＋逐步切片',
      'test(live-ledger): `scripts/ui-checks/jp-pool-pagination.mjs`（13 項）。**已注入舊行為確認會變紅**。補進度行為另以真實 API 驗過：游標倒回 9/6 16:51 後，一輪推進到 18:49，會自己追上',
    ],
  },
  {
    version: '4.125.4',
    date: '2026-09-07',
    changes: [
      'fix(live-ledger): 🚨 **逐筆明細寫「L4／L5 未實作」是錯的**——它們早就實作了，JP cycle 每 60 秒還在跑。使用者因此來問「L4/L5 什麼時候要做」。真正的原因是**它們不是逐 spin 的線**：JP 池與中獎是整個群組共用的，跟哪一次 spin 無關，所以單筆明細本來就不會有資料。文案改成講清楚這件事，並指向上方的線別統計',
    ],
  },
  {
    version: '4.125.3',
    date: '2026-09-07',
    changes: [
      'fix(agent): 🚨 **對帳落庫原本連回應都不看**——`post_recon_spin` 吞掉所有例外、也不檢查回應內容，於是「HTTP 200 但 ok:false」跟成功長得一模一樣。v4.112.1 就是這樣整整兩小時零寫入而沒人發現。改成節流印出（同類最多每 60 秒一次），看得到但不洗版',
      'fix(agent): 🚨 **結算補登那段也是全靜默**——補成功、找不到 end、送出失敗三種情況完全分不出來。實際在查「餘額後為什麼還是空的」時就卡在這裡：程式碼看起來都對，但沒有任何東西能證明它有沒有被執行到。補上補登結果與待補佇列長度的日誌',
      'note(agent): 這兩處都不是新功能，是**把既有的靜默路徑變成可觀測**。查不出原因時，先讓它留下痕跡，比繼續靠讀程式碼推理有用',
    ],
  },
  {
    version: '4.125.2',
    date: '2026-09-07',
    changes: [
      'fix(agent): 🚨 **結算補登在 0.3~0.5 秒的 Spin 間隔下幾乎不會成功**（使用者提出）。v4.125.0 只留「上一局」一個位子——第 N 局的結算還沒回來，第 N+1、N+2 局就把它覆蓋掉了。改成佇列（上限 200，超過丟最舊的）',
      'fix(agent): 🚨 **而且配對必須「依序一對一」，不能每局各自去找「我後面第一個 end」**。快速連打時 end_N 可能晚於 begin_{N+1} 才到，那時第 N+1 局往後找到的第一個 end 其實是**第 N 局的結算**——會把上一局的派彩記到這一局頭上。錯值比缺值危險：缺值只是少一筆樣本，錯值是一筆看起來有效的假資料',
      'test(agent): `server/python/test_settlement_backfill.py`（20 項，假 page 不開瀏覽器），專門測快速連打的配對。**已注入天真做法確認會變紅**（改成各自找「我後面第一個 end」→ 6 項轉紅，包含「第 2 局拿到第 1 局的結算」那條）',
    ],
  },
  {
    version: '4.125.1',
    date: '2026-09-07',
    changes: [
      'fix(agent): 🚨 **按下停止之後機台被父程序不斷重新拉起**。AutoSpin 是「一個父程序 + 每台機台一個子程序」。伺服器在執行中重啟時（部署就會），子程序自己重新註冊拿到新的 session id——**但那是它自己那個 process 裡的變數，父程序不知道**。父程序還拿著已失效的 id 在問「該停了嗎」，而它只看回應裡有沒有 `stop`；**session 不存在的回應裡當然沒有 `stop`**，所以父程序永遠等不到停止指令，只會一直看到子程序結束、再把它拉起來',
      'fix(agent): 修法開**兩條互相獨立**的路（同 v4.118「絕對上限不依賴判活邏輯」的原則）：① 子程序重新註冊後把新 session id 寫回共用狀態，父程序改用它輪詢 ② 子程序一收到停止就設共用旗標，**就算 ① 整條失效也停得下來**。另加最後一道閘：有人要求停止時，監控迴圈不准再復活機台',
      'fix(agent): ⚠️ 父程序刻意**不自己重新註冊**——那會再開一個 session，跟子程序各拿一個，狀態更亂。只等子程序把新 id 寫回來（它本來就會做）',
      'test(agent): `server/python/test_parent_stop.py`（18 項，純函式不開瀏覽器）。**已注入舊行為確認會變紅**（退回「只看 resp.stop」→ 4 項轉紅，包含重現 bug 的那條）。共用狀態讀取拋例外時一律 fail-safe：不亂停、也不阻擋既有的斷線自動復原',
    ],
  },
  {
    version: '4.125.0',
    date: '2026-09-07',
    changes: [
      'fix(live-ledger): 🚨 **餘額後與 win 幾乎全空**——實測最近 2 小時 outcome=completed 有 455 筆，餘額前 98.5%、bet 91.4%，但**餘額後 0.2%、win 0.2%**（各只有 1 筆）。兩者都要「這一局 begin 之後的 end」，而 do_spin() 只多等 1.5 秒，實測 end 幾乎從不在那個窗內到——那個寬限形同虛設，還每局白等 1.5 秒',
      'feat(agent): 改成**往回補而不是等更久**：下一次 spin 點下去之前檢查 money log，end 到了就用同一個 spinSeq 重送把值補上（upsert 鍵剛好是 env+sessionId+machineType+spinSeq）。跟既有的 completed_late 補判同一個時機與紀律——必須在點下這次 spin 之前，否則分不出哪個 end 屬於誰',
      'feat(agent): ⚠️ **停止時要再補一次**（CodeX review 提的尾端風險）——玩到最後一局就停止時沒有「下一次 spin」，那一局的餘額後／win 會永遠是空的。而且要在 leave_game 之前跑，離機動作會產生別的 coin 更新',
      'fix(live-ledger): ⚠️ upsert 改成 COALESCE，**已知值不准被 null 覆蓋**。原本寫 excluded.x，任何一次帶 null 的重送都會把先前補好的值抹掉，而且完全沒有徵兆。代價是無法再把值改回 null——刻意取捨：這裡的 null 一律代表「還算不出來」',
      'fix(live-ledger): 🚨 **no_bet 不該顯示「等待入帳」**（使用者直接指出）。它的 status 停在 PENDING，於是畫面把它算進待入帳、逐筆明細還寫「還在等，不是問題」——**但它按設計永遠不會入帳**。把不會發生的事說成還在等，比不顯示更糟：使用者會一直等一個不會來的東西。改成「未起注」，顏色換中性灰（沿用待入帳的顏色等於還在暗示它會入帳），並從待入帳統計裡拿掉、另外報 noRound',
      'fix(agent): do_spin 的退出訊號文字原本寫死「moneyNtc end，遊戲已結算」，但 __coinUpdatedAt 對 begin 也會更新——那句話比它知道的多講。改成「收到 moneyNtc，尚未確認是否已結算」',
    ],
  },
  {
    version: '4.124.1',
    date: '2026-09-07',
    changes: [
      'fix(autospin): 🚨 **重啟服務期間，畫面「不知道」狀態卻仍肯定地顯示「Agent 執行中」**。使用者按了停止、東西真的停了，畫面卻還掛著執行中，看起來像停不下來。根因：每 4 秒同步狀態的那顆輪詢**整段沒有錯誤處理**，而它第一個動作是打 `/api/autospin/status`——那支一失敗（部署重啟的那幾秒必然失敗），後面「更新 agent 執行狀態」那段**完全不會執行**',
      'fix(autospin): 兩支狀態查詢改成各自獨立，前一支失敗不再連坐後一支。這顆輪詢是整個執行狀態的唯一來源，不該有任何一條路會整段放棄',
      'feat(autospin): ⚠️ **連續拿不到狀態時，徽章改顯示「狀態未知（連不上伺服器）」**，不再繼續顯示上一次的值。查不到時沿用舊值本身是對的（一次抖動不該把畫面切成未連線），**但不能把沿用的舊值當成現況顯示**——跟對帳那邊「`0` 是結論、`—` 是沒有結論」同一條。顏色刻意不沿用執行中的青色，用琥珀色表示這是警示不是狀態',
    ],
  },
  {
    version: '4.124.0',
    date: '2026-09-07',
    changes: [
      'feat(live-ledger): 🚨 **沒起注的 Spin 不再被當成掉單**。每按一次 Spin 就送一筆對帳，但特殊遊戲（FG/JP）期間按 Spin 不會起新的一局，後台自然沒有紀錄 → 全部被標成「後台查無此局」。實測 **51 段連續 ≥5 次、最長連續 56 次**，而且其中一筆 `not_started` 還**被綁到某張後台單**——一局根本沒起卻搶走別局的紀錄，真正的主人反而永遠配不到',
      'note(live-ledger): ⚠️ 原本以為有保護，查了才發現**那個保護只在 OSMWatcher 連線時存在**（沒連線時完全不進 wait_for_normal_osm_status，主迴圈一路 do_spin 打下去），而使用者的環境一直是未連線。是使用者反問「不開 OSMWatcher 的話你怎麼知道」才發現的',
      'feat(agent): 判準改用 `moneyNtc.reason === begin`（真的起注扣款）。⚠️ **不能用 `end`**：FG 派彩也會發 `end`，拿它當局成立會繼續混淆。判定順序上 `no_bet` 必須排在 `completed` 之前，否則 FG 期間每次按鈕都會被記成「完成一局」',
      'feat(agent): begin 訊號三態，用意是 **fail-open**——某款遊戲若根本不發 begin，一律套用會讓整台機台的對帳**靜默歸零**，比誤報嚴重得多。`unknown`（還沒看過 begin）不套規則｜`supported`（看過至少一次）才信任｜`disabled`（久久收不到）停用並告警',
      'feat(agent): ⚠️ 第三態用**次數與時間雙門檻**（400 次 **且** 20 分鐘），不用「有 end 卻沒 begin」——後者跟正常 FG **長得一模一樣**，會讓一場長 FG 把規則自己關掉；而 begin 真的壞掉時症狀也相同，agent 端分不出來（CodeX review 定案）',
      'feat(live-ledger): 🚨 **shadow check —— 唯一能真的分辨 FG 與「begin 壞掉」的訊號在後台**。FG：沒 begin、後台也沒有新的一般局；begin 壞掉：沒 begin、**後台仍然有新的一般局**。判成 no_bet 的 spin 若在後台找得到一張**還沒被認領**的單，就產生 `begin_signal_suspect` 告警。⚠️ 必須在正式綁定之後跑（先跑會跟正主搶單），且只改 finding 不改 spin 狀態',
      'fix(live-ledger): ⚠️ **`unknown` 刻意不列入排除**。它是「沒收到訊號」不是「沒發生」——目前有 **172 筆 unknown 已經配對成功**，排除等於一次丟掉那些真實資料、把不確定當成沒發生',
      'fix(live-ledger): 一次性收拾既有誤報：撤銷「沒起注卻被標成掉單」的告警、解除那筆錯誤綁定把單還給正主。⚠️ **不刪任何 spin 列、也不改它的 status**——那是當時真實的觀測，刪掉等於竄改歷史。已上線驗證：錯誤綁定 1 → 0、殘留誤報 0 筆',
      'test(agent): `server/python/test_begin_signal.py`（15 項）。⚠️ **測試抓到我一個真的 bug**：`last_begin_at = 0.0` 在 Python 裡是 falsy，`if last_begin_at` 會讓時間門檻永遠不成立——正式環境的 time.time() 不會是 0，所以這個 bug 只會在測試裡現形',
      'test(live-ledger): `scripts/ui-checks/live-ledger-no-bet.mjs`（18 項，跑完還原資料表）。**已注入違規確認會變紅**（把 unknown 加進排除清單 → 2 項轉紅）',
    ],
  },
  {
    version: '4.123.2',
    date: '2026-09-07',
    changes: [
      'fix(autospin): 🚨 **v4.123.0 加的孤兒鎖判定，把使用者正在使用的鎖清掉了**——鎖建立於 15:10:34、**15:10:36 就被清除**（建立後 2 秒）。session 建立時只在記憶體，最多要 5 秒才被快照寫進 DB，而判定讀的是 DB：一個剛建立、完全正常的 session 在那個空窗裡看起來就像不存在。清掉之後 Python 還在跑（spin 持續寫入）但伺服器已不認得它，網頁的日誌串流因此接不上、看起來像卡住',
      'fix(autospin): 🚨 **模組載入不可以有破壞性副作用**——那段判定寫在 heavy-task-guard 的 module-level restore 裡，而那個區塊會在**任何 import 這支檔案的 process** 執行，包含 npm run build 與檢查腳本。也就是跑一次 build 就會改動正式的鎖狀態。改成只留在 60 秒的定時掃描：短命的 build／測試 process 活不到觸發，不需要靠環境變數猜 process 身分（pm2 restart 不重讀 env，那條路本身不可靠）',
      'fix(autospin): 三道分開的防護刻意都留——① session 一建立就立刻落 DB（從源頭關掉空窗）② 剛建立 60 秒內的鎖一律不判死（①寫入失敗時仍擋得住）③ 破壞性判定移出模組載入。三道各自獨立，不共用假設',
      'test(autospin): 檢查加到 30 項，新增「剛建立的鎖不判死」與「模組載入不做孤兒判定」兩節。**已注入違規確認會變紅**（拿掉剛建立的保護期 → 對應項轉紅）。⚠️ 既有那三條原本用 age=0，會被新的保護期永遠放行變成裝飾品，已改成 age=61 秒',
    ],
  },
  {
    version: '4.123.1',
    date: '2026-09-07',
    changes: [
      'fix(autospin): 🚨 **快照的新舊判斷改用單調遞增的版本號，不用時間戳**（CodeX review）。用 `Date.now()` 的話，機器時間往回跳（NTP 校正）會讓**剛寫入的暫停拿到比 DB 更小的值** → 快照判定「DB 比較新」→ 把使用者剛按的暫停用舊值蓋回去。**那正是 v4.123.0 要修的 bug 原樣復活**，而且只在時鐘飄動時發生、極難查',
      'fix(autospin): 孤兒鎖背景掃描加防重疊——掃描會查 DB，忙的時候可能超過一分鐘，沒有這道會有兩輪同時對同一筆鎖各自判斷。⚠️ 歸位寫在 `finally`：放 try 尾端的話中途拋一次錯就永久停擺，而且完全沒有徵兆（跟 v4.98.7 那個 pending 清除同一個形狀）',
      'test(autospin): 檢查加到 25 項，兩條新的**已注入違規確認會變紅**',
    ],
  },
  {
    version: '4.123.0',
    date: '2026-09-07',
    changes: [
      'fix(autospin): 🚨 **按了暫停還是繼續跑**——`pauseRequested` 只在記憶體，靠 5 秒一次的快照落 DB。worker 掛掉重啟（日誌實際出現 `Worker websocket error`）時從**暫停之前**那份快照復原，暫停就這樣沒了、機台自己繼續 spin，而畫面徽章讀的是另一個地方、還停在「已暫停」。改成暫停／繼續／停止／改間隔**當下就寫 DB**',
      'fix(autospin): ⚠️ 定時快照不准用舊的控制狀態覆寫新的（CodeX review 指出的競態）——加 `controlUpdatedAt`，DB 比記憶體新時把控制欄位讀回來再寫出去。兩邊收斂到「最新的意圖」，不是「最後寫的人贏」。沒有這道的話即時寫入會被下一次快照無聲蓋掉，**症狀跟修好之前一模一樣**',
      'fix(autospin): 🚨 **重任務鎖會變孤兒，把帳號鎖 24 小時**——鎖的釋放原本全部掛在「有人打 API」（hub-stop、心跳逾時掃描）。使用者直接關掉 agent 視窗時一條都不會跑到，而重啟 worker 又會**把鎖復原、session 不會回來**。使用者 2026-09-07 一天踩兩次，症狀是 agent 顯示可派工、Python 一啟動就 exit 1',
      'feat(autospin): 鎖現在會綁到它保護的 session（`heavy_tasks.lock_key`，這欄以前從沒被寫過），才有辦法判斷「鎖在、session 不在」。開機復原與每分鐘的背景掃描都用這個判斷；**背景掃描刻意不依賴任何請求**——聰明的判定會被繞過，笨的定時掃描不會',
      'feat(autospin): ⚠️ 孤兒判斷只套用在 `autospin-agent`（跟 CodeX 討論定案）。其他型別可能沒有 session 的概念、或鎖本身就是唯一真相，誤清比留著危險。舊資料沒綁 session id 時**不能直接判死**，退回用 userLabel 比對且要過 5 分鐘寬限期，否則會把升級當下正在跑的 session 保護整個拔掉',
      'feat(autospin): 執行監控新增「卡住的重任務鎖」警示與強制清除。**放在控制列上面**——使用者是先看到派工沒反應才往下找原因的。真正的問題是 `hub-dispatch` 本身會成功、429 是 agent 端 Python 註冊時才發生的，**那個錯誤只出現在 agent 終端機、網頁完全看不到**。清除會寫進操作歷史；它是救援工具不是正常流程',
      'fix(autospin): 🚨 **Spin 失敗時是無延遲的死循環**——失敗分支整條沒有任何等待（只有成功路徑有），`page.reload()` 失敗時 `except: pass` 讓 error_count 永遠歸不了零。實測日誌 400~405 次失敗**全部落在同一秒**。加指數退避（5s→120s），而且用可被停止打斷的等待，不是 time.sleep——否則等於為了修「停不下來」製造另一個「停不下來」',
      'fix(autospin): agent 重連時帶 `reconnect: true` + `prevSessionId`，伺服器才把上一個 session 的暫停沿用過來。收窄條件（CodeX review）：同一個 userLabel、上一個 session 不是被明確停止的、且在 10 分鐘內，而且**只繼承 pauseRequested 這一個欄位**，不讓已結束的 session 復活',
      'test(autospin): 新增 `scripts/ui-checks/autospin-lock-orphan.mjs`（23 項，跑完還原兩張表）。**已注入違規確認會變紅**——把孤兒判斷改成永遠說「有主人」、把暫停的即時寫入拿掉，對應 3 項轉紅',
    ],
  },
  {
    version: '4.122.0',
    date: '2026-09-07',
    changes: [
      'fix(live-ledger): 🚨 **123 筆 l1_amount CRITICAL 全部是假警報**——「前端 bet」是 2500／500／2250／1600 這種湊出來的數字（balanceAfter 33/34 是 null，推導拿不到這一局的 end），而後台一律 1250。**對帳把自己的已知壞資料當成了對方的錯。**加通則：上游資料源已知不可信時，那條線不得產生 critical。判準是 balanceAfter 為 null 就跳過不比對',
      'note(live-ledger): ⚠️ 這不是技術問題是信任問題——對帳工具第一天喊 123 次狼，之後沒有人會再看它的告警。修綁定花的力氣就是為了讓它說的話有人信，這個會一次全毀。所幸 notifiedAt 是 0/123，一則都還沒推出去',
      'fix(live-ledger): 🚨 **由缺席推導出來的狀態必須可撤銷**——缺席隨時可能只是還沒到。unobserved finding 原本一旦標記就不回頭看，實測 29 筆裡 9 筆是誤報（該局 1 秒後就綁上了）。這正是 MISSING 那個舊陷阱在新線上重演。已加 resolveBoundUnobserved()，撤銷但保留紀錄（那是寬限窗訂太緊的證據）',
      'fix(live-ledger): ⚠️ 綁定／撤銷／未觀測掃描原本關在「有 active scope 才跑」的迴圈裡——session 一結束就什麼都不做，**該撤銷的誤報永遠掛在那裡**（實測 9 筆就是這樣卡住的）。跟時鐘量測那次同一個坑：把維護性工作掛在「有活動」的條件下，活動停止時它就再也不會收斂',
      'note(live-ledger): 回填率口徑改採規格方裁定的三分法——配對能力（P0 門檻掛這裡）／觀測覆蓋（只報告不當 pass-fail）／端到端（畫面頭號數字）。**三個一定要一起顯示**：這次就是活例子，單一數字 89.5% 看起來像綁定器有問題，拆開之後**綁定器是 100%、缺口全在觀測**——會導致去修沒壞的東西',
    ],
  },
  {
    version: '4.121.0',
    date: '2026-09-07',
    changes: [
      'feat(live-ledger): 🚨 新增**反向檢查**——後台有局、但前端從頭到尾沒觀測到。這是整個資料流的方向盲點：現況是 spin-driven，`recon_spin` 是驅動表、後台紀錄只是配對素材，所以這種局**不會出現在任何地方**——不是被標成異常，是根本不存在於畫面上。實測後台 25 秒內連續成局 8 次而整段只有 1 筆 spin 觀測，舊查法完全看不到',
      'note(live-ledger): 這類發現對 QA 最值錢，因為有三種可能而且處理方式都不同：① agent 漏觀測 ② 機台自己連續跑（免費遊戲／自動旋轉）③ **同一個帳號有別人在玩**——第三種不報出來的話，所有金額比對都在跟別人的局混算',
      'fix(live-ledger): 未觀測檢查要排除尾端寬限窗（agent 的觀測可能還在路上），否則最近幾秒的局會一直誤報。寬限用跟 MISSING 同一個門檻，兩邊「等多久才算異常」保持一致',
      'note(live-ledger): unobserved finding 的 refType 是 `round` 不是 `spin`——它本來就沒有對應的 spin，硬塞進 spin 的命名空間會讓「哪一筆」查不回去。畫面上也**不套個人過濾**：它沒有歸屬，而且「有別人在玩同一個帳號」正是它要抓的其中一種可能，照 viewer 篩會把那種情況篩掉',
    ],
  },
  {
    version: '4.120.0',
    date: '2026-09-07',
    changes: [
      'fix(live-ledger): 🚨 **v4.115.0 的全域偏移 fallback 會主動製造假相符。**實測 873-BULLBLITZ-0136：後台 53 局**全部**落在某個 spin 的 ±2 秒內（資料完美），卻只綁上 4 筆而且**4 筆全錯**（差 27／34／28／34 秒），還餓死正主——真正對應的 spin 被標成 MISSING。成因是從整個 env 的歷史樣本估出 +29 秒偏移，那是**舊 session 時鐘慢 93 秒時的產物**，拿來校正現在等於用過去的錯誤污染當下',
      'feat(live-ledger): 改用最近鄰配對（bindNearestNeighbour）：**偏移從這一輪的候選集自己算**、不吃歷史；容忍上界跟 spin 間隔掛鉤（半個間隔）；一對一貪婪指派（殘差小的先配）；配完檢查 spinIndex 單調性，倒退就標 AMBIGUOUS 不硬綁。同一批真實資料重跑：**4 筆全錯 → 93 筆正確**，時間差回到 ±2 秒、spinIndex 完全單調',
      'note(live-ledger): ⚠️ 金額在這裡沒有鑑別力——後台 bet 恆為 1250，拿常數去分辨 53 局等於沒有條件。這正是規格書把配對鍵定成「playerName ＋ 時間最近鄰 ＋ spinIndex 單調性」的原因',
      'fix(live-ledger): ⚠️ 老化計算**一邊校正一邊不校正**：observedAt 在後台時間軸（與 dateTime 對得到同一秒），now 卻是本機時間軸（慢 93 秒），90 秒的 MISSING 門檻實際變成 183 秒。實證分界 01:46:23 正好等於 now−93s−90s。已統一到同一條軸（nowOnObservedAxis）',
      'test(live-ledger): 新增 9 項最近鄰測試，含這次事故的回歸。⚠️ 其中一項刻意寫成**記錄限制**而不是驗保護：偏移遠大於 spin 間隔時，時間資訊本身就不足以區分（整體平移的資料跟正確資料在資訊上相同），自我校準會收斂到 ≈0。真正的緩解是不要引入外來偏移——先前那套等於人為製造出這個情境',
    ],
  },
  {
    version: '4.119.0',
    date: '2026-09-07',
    changes: [
      'fix(autospin): 機台被佔用／維護中時**回大廳重試，不中止也不重啟**（使用者指定）。原本是直接結束整個 session，要人重新派工；佔用是暫時狀態，機台空出來就該自己接上',
      'note(autospin): ⚠️ 但**仍然不往下走**——往下走就是以旁觀者身分坐在那裡按 spin，那是 29 小時／16,573 次／0 局那次的成因，而且 autospin_history 照樣在寫、畫面上完全看不出來。「重試」跟「當作沒事繼續」是兩件事，這裡只做前者',
      'fix(autospin): ⚠️ 重試迴圈分段睡並檢查 stop_flag——機台一直沒空出來時不能變成另一種停不下來的迴圈',
    ],
  },
  {
    version: '4.118.3',
    date: '2026-09-07',
    changes: [
      'fix(autospin): ⚠️ **絕對上限自己有一條免除條款**——`!!s.startedAt &&` 讓沒有起點的 session 不受保護。而這道防線的全部價值就在於「跟所有判斷都獨立、誰都繞不過」，有一個繞得過的洞就等於沒有。改成「年齡未知就從第一次看到它開始算」，免除條款直接消失',
      'note(autospin): 這是同一個形狀第三次出現（`if (!dispatchedAgentId) return 活著`／`if (!startedAt) 不套用上限`），而且**每次都有一條綠色測試在旁邊背書**。用「正常路徑一定會設 startedAt」去論證它不需要保護，邏輯是反的——這條存在的意義就是擋正常路徑之外的東西',
      'test(autospin): 舊測試「沒有 startedAt → 不因上限收尾（不猜）」按「把上限拿掉看哪條會紅」的驗法**是綠的**，所以它在描述行為不是防止失敗。已改成驗「補上起點之後一樣會被收掉」',
    ],
  },
  {
    version: '4.118.2',
    date: '2026-09-07',
    changes: [
      'fix(autospin): 🚨 **殭屍迴圈在「沒有 dispatchedAgentId」那條路徑上原封不動。**decideAgentGone 第一行就早退成 agentAlive:true，於是心跳照樣被 Python 自己的輪詢更新、逾時永遠不觸發——跟修之前一模一樣。而那種 session（agent 自己啟動、沒走 hub 派工）正是最容易沒人看著、最容易變孤兒的那類',
      'feat(autospin): 新增 session 絕對上限（預設 8 小時，AUTOSPIN_SESSION_MAX_AGE_MS 可調），**跟所有判活邏輯獨立**、任何早退都繞不過。今天的教訓正是「聰明的判活邏輯會被繞過」——就算將來冒出第三種沒想到的續命路徑，最壞情況也被封在這個數字上。這次事故是 3.5 小時／2,762 筆',
      'fix(autospin): 收尾訊息分辨「agent 離線」與「跑太久被上限收掉」——兩者的下一步完全不同：前者查連線，後者要問為什麼跑了這麼久沒人管',
      'test(autospin): ⚠️ 舊測試「fallback session 不適用 → 一律當活著」測的是它**照設計被排除**，不是它**安全**——它在有洞的版本上是綠的，**給了假的安心**。已用「超過絕對上限一樣收尾」取代，並實測確認新測試在無上限的版本上會變紅',
    ],
  },
  {
    version: '4.118.1',
    date: '2026-09-07',
    changes: [
      'fix(autospin): ⚠️ **殭屍的輪詢不該構成 session 的生命證明。**should-stop 原本無條件更新心跳，而那正是保險絲失效的原因——孤兒 Python 用自己的輪詢把 session 續命，30 秒逾時永遠不觸發。改成「agent 還連著才更新」，逾時就變回一道**獨立**的防線。兩道互相獨立的保險，比一道聰明的保險可靠',
      'fix(autospin): ⚠️ agent 斷線要有寬限期（預設 90 秒，AUTOSPIN_AGENT_GONE_GRACE_MS 可調）。瞬間判定的話，**每次 pm2 restart 推程式碼都會殺掉一輪正在跑的長壓測**——而 agent 重啟是常態動作',
      'fix(autospin): ⚠️ 心跳逾時改成由寬限期推導（寬限 + 30 秒）。原本寫死 30 秒，比寬限期短——**掃描會先開槍，寬限期等於白設**。兩個計時器各寫一個數字就會互相打架',
      'test(autospin): 判定抽成純函式 decideAgentGone() 才測得動（這段要有真的斷線才跑得到）。新增 9 項檢查，**「會殺」與「不會誤殺」都驗**——只驗前者等於只做了一半',
    ],
  },
  {
    version: '4.118.0',
    date: '2026-09-07',
    changes: [
      'feat(live-ledger): 對帳台改成分個人顯示。recon_spin／recon_finding 加 userLabel，**寫入當下由 server 從 session 蓋章**，不採用 agent／前端送上來的值',
      'note(live-ledger): ⚠️ **這是顯示分流，不是權限隔離。**過濾條件來自 x-user-label header，而那是 client 自己送的——實測換個假名字一樣打得進來。要真隔離必須改用登入身分。程式碼註解與 UI 都不會把它講成隔離',
      'fix(live-ledger): 歸屬不能靠事後 join autospin_agent_sessions——那張表會被 GC，實測 6 個 sessionId 只有最新一個查得到，3,122 筆有 322 筆永久歸不了戶。既有資料一律留空字串當「未歸屬」，**絕對不預設歸給當下的檢視者**',
      'feat(live-ledger): 空狀態文案改成「你目前沒有對帳資料」而不是「沒有異常」——後者會讓人以為系統驗過了、一切正常。標題列明寫「目前顯示：誰」，另有「顯示全部」切換並標明是跨使用者除錯檢視',
      'fix(autospin): 🚨 **孤兒 Python 會靠自己的輪詢養活自己。**Python 是 HTTP 輪詢 /should-stop、跟 agent 的 WebSocket 無關，pm2 停掉 agent 之後它變孤兒繼續跑；而心跳是被**它自己的輪詢**更新的，所以 30 秒逾時掃描永遠不觸發、session 永遠 running、它永遠收不到停止指令。實測：04:02Z 下停止，session 寫到 07:29Z，**停止後又寫了 2,762 筆**，現場 11 個孤兒 python.exe。現在派工模式會檢查「派給它的那台 agent 還連著嗎」，不在了就叫停',
    ],
  },
  {
    version: '4.117.2',
    date: '2026-09-06',
    changes: [
      'fix(autospin): 離機前先清遮罩（選面額／JP 中獎通知）。⚠️ AutoSpin 早就為 Spin 修過同一件事：`.select-main` 遮罩蓋住按鈕時**點擊不會拋例外**，遊戲只是完全收不到動作——靠例外處理的 fallback 不會被觸發。實測 JJBXGOLD-1001 按 cashout 前後畫面完全沒變，正是這個形狀（假說，未經現場驗證）',
      'feat(autospin): 新增「這一下點擊有沒有讓畫面改變」的檢查。⚠️ 沒有它的話日誌只會顯示「點了 cashout → 沒收到訊號 → 點 Exit → 找不到 → 還是出不來」，看起來像**步驟不夠**；而真相可能是**第一步就沒被遊戲收到**。兩者的下一步完全不同：前者要補步驟，後者要查點擊為什麼沒生效',
      'note(autospin): 更正 v4.117.1 的部分結論——「不是攔截壞了、是沒按完該按的按鈕」只對一半。JJBXGOLD 那台是**連第一步都沒生效**，收不到 leaveGMNtc 是必然的。三階段對 JJBX 那類有效，但那台要先確認 ① 到底有沒有被收到',
    ],
  },
  {
    version: '4.117.1',
    date: '2026-09-06',
    changes: [
      'fix(autospin): 🚨 **離機只做了三分之一，所以有些機種永遠出不來、座位一直被佔著**（使用者回報的正是這件事）。machine-test 的 stepExit() 是三階段：① cashout → ② Exit／Exit To Lobby 按鈕 → ③ Confirm 對話框，最後輪詢 DOM 最多 12 秒。AutoSpin 只移植了 ① 然後重複三次',
      'note(autospin): 實測證據（同一段流程、同一個選擇器）：osmel003 @ 873-JJBX-0004 一次點擊就回到大廳 ✅；osmel006 @ 873-JJBXGOLD-1001 連點 3 次都出不來 ❌。**差別不是攔截壞掉**（那樣兩台都會失敗），是機種需要的步驟不同——而症狀「機台一直被佔用」看起來像離機沒做，其實是只做了一半',
      'fix(autospin): 等待改成「leaveGMNtc 或畫面回到大廳，先到者為準」，最多 12 秒。頁面切換可能比固定等待久——只等訊號正是先前每次都逾時放棄的原因',
    ],
  },
  {
    version: '4.117.0',
    date: '2026-09-06',
    changes: [
      'fix(autospin): 🚨 **金額推導會產生負值，而負值比 0 危險。**實測推出過 aBet = -5040 = -14 × 360（後台 bBet=360，跨了多局的差值）。-5040 不是 0 也不是 null，是一個**看起來有效**的數字——它會直接穿過「跳過 null」那道防線，讓 L1 產出一筆「金額差 5,400」的假不符。加合理性檢查：bet 必須 > 0 且不超過開打前餘額、win 不可為負，不通過一律改 None。**錯誤值比缺值危險——缺值只是少一筆樣本，錯值是一筆假警報**',
      'fix(autospin): ⚠️ 根因是我還在用 __lastCoin 當「前一則 end」——正是我自己註記過不能用的那個無路由過濾全域。改成從 __moneyLog 取最後一則 reason=end',
      'fix(autospin): win 推導成功率 0% 的成因：**結束訊號是 begin 觸發的，不是 end**。do_spin 的完成判定看「coin 有沒有更新」，而 begin 也會更新 coin，所以退出等待時 end 常常還沒到（bet 只需要 begin，所以 46%；win 需要 end，所以 0%）。補一段最多 1.5 秒的寬限只等 end',
    ],
  },
  {
    version: '4.116.2',
    date: '2026-09-06',
    changes: [
      'fix(autospin): ⚠️ **hub-stop 從不釋放重任務鎖**，只設 stopRequested，指望 Python 端回報 /agent/:id/stop 才釋放——Python 若先死掉，那筆 heavy task 就永久留著，而且持久化在 DB，重啟 worker 也清不掉，同一個帳號再也派不了工',
      'note(autospin): 這個洞先前被「加入既有 session」那條路徑遮住了（新 process 繞過鎖，只是會接到正在收尾的 session 然後被立刻叫停——就是 v4.116.1 修的那個症狀）。收緊那條路徑之後，這個洞從「偶發亂象」變成硬阻塞。**修一個 bug 讓另一個現形，這種相依要一起看**',
      'feat(heavy-task): 卡住的鎖會自癒——running 超過 6 小時自動釋放。⚠️ 只靠「修好所有釋放路徑」不夠：漏掉任何一條下次又會卡死，而症狀（「你目前已有重任務正在執行」）**看起來像使用者自己的問題**，不像 bug，所以不會有人來報，只會有人放棄。6 小時遠大於任何一次合法任務，又遠短於啟動復原用的 24 小時',
    ],
  },
  {
    version: '4.116.1',
    date: '2026-09-06',
    changes: [
      'fix(autospin): ⚠️ 派工時會接到「已被要求停止但還沒收尾」的舊 session。「加入既有 session」那條路徑只檢查 status===running，沒檢查 stopRequested——於是新的 Python 加進去、下一次心跳（≤3 秒）就被叫停，畫面上是「開始執行 Spin 循環」下一行就「停止執行」。再派工一次又會好，所以看起來像偶發問題。實際發生過兩次',
      'fix(autospin): 離機收不到 leaveGMNtc 時改看畫面。實測連「有成局、enterGMNtc 收得到」的 session 也拿不到 leaveGMNtc，只靠這一個訊號會每次都重試三輪浪費 30 秒，而且最後回報的「座位可能還被佔著」可能是誤報。回到大廳是離機成功的獨立證據',
    ],
  },
  {
    version: '4.116.0',
    date: '2026-09-06',
    changes: [
      'feat(autospin): ⚠️ **agent 終於拿得到 bet 與 win——而那個欄位一直都在。**moneyNtc 帶 `reason`（begin=扣完注的餘額／end=派彩後的餘額），CLAUDE.md 早就註記過「route 與 reason 都沒過濾」，但從來沒有人拿 reason 來用。bet = 前一則 end − 這一局 begin；win = 這一局 end − begin。實測對照後台：88 對 88、10 對 10',
      'fix(autospin): 新增 window.__moneyLog（只收 moneyNtc、帶 reason 與序號），跟 __lastCoin 分開。⚠️ 後者是無路由過濾的單一全域，任何帶 coin 的封包都會覆蓋它——拿它當「這一局的餘額」會抓到上一局的尾巴或這一局的一半，而那會讓 L2 產生大量假不符。假警報會訓練人忽略告警，比沒有 L2 更糟',
      'feat(live-ledger): L1（單局金額）與 L2（餘額）比對上線。L2 是「扣款但未轉成」的唯一偵測手段，也是整份規格價值最高的一條',
      'fix(live-ledger): 金額算不出來時一律送 null 不送 0，比對時跳過不當 0 比。0 會被讀成「這局下注 0 元」，而且會製造一整批假不符',
      'fix(live-ledger): 對帳線附上金額比對的**樣本數**。⚠️ 0 筆時明寫「尚無樣本（agent 端要更新程式碼）」——否則「不符 0」會被讀成「驗過了、沒問題」',
    ],
  },
  {
    version: '4.115.0',
    date: '2026-09-06',
    changes: [
      'feat(live-ledger): L4／L5（LuckyLink JP 中獎與 JP 池）串接完成。新增三張表（recon_pool_change／recon_jp_award／recon_machine_map）＋獨立輪詢。實測落庫 202 筆池變動、**驗證 202/202 全中**（change ≈ coinInΔ × incrementPercent），機台↔獎池從 poolChangeReport 反推出 2 台 4 池',
      'fix(live-ledger): ⚠️ LuckyLink 回應是 data.items 不是 data.list。用猜的會得到最難查的形狀——連得上、code=20000、total 有數字，但**一筆都拿不到**。先驗真實回應才發現',
      'fix(live-ledger): ⚠️ 跨通道要用 isall=true + channelId=0，不是逐機台換 channelId。實測同一組憑證：isall=false+channelId=897 回 40501 權限不足；isall=true+channelId=0 回 20000 拿得到 897 的局。逐機台換反而會撞權限。實測拉到 28 筆 897 的紀錄（bet=88）',
      'fix(live-ledger): ⚠️ **冷啟動的雞生蛋問題**——要 10 筆配對樣本才估得出系統性偏移，但偏移本身把配對截斷了。實測新機台 Δt = 26068/29692/29684 全部貼在 30 秒窗邊緣，28 筆只綁上 3 筆，而 3 < 10 所以永遠切不到殘差模式。新增全域偏移 fallback（29091ms），綁定率 3 → 15 筆，並標記成 residual_global 跟逐機台的 residual 分開統計',
      'fix(live-ledger): 通道權限不足要跟「掉單」分得出來。查不到那個通道當然全部 MISSING，但正解是去要權限不是查金流——說錯原因會讓人往完全錯的方向查',
      'fix(live-ledger): 時鐘量測改成獨立節奏（每 5 分鐘），不再掛在拉取路徑上。原本掛在「跑完所有 scope 之後」，而 scope 從 recon_spin 反推——沒有壓測在跑就沒有 scope，於是**時鐘從來沒被量過**，我清單上標「已串」但 DB 裡沒有資料可以佐證',
      'note(live-ledger): 晚到回綁實測生效——3 筆 MISSING 因後台紀錄晚到而回綁成 MATCH 並標 lateArrival=1',
    ],
  },
  {
    version: '4.114.0',
    date: '2026-09-06',
    changes: [
      'feat(live-ledger): 對帳台接上真資料——近期告警（recon_finding）、門檻設定可調（recon_settings，每個參數標預設值與「這個值影響什麼」）、覆蓋率拆成嚴格／寬鬆兩個數字、時鐘偏移燈',
      'fix(live-ledger): ⚠️ 一次性回填既有的 MISSING／AMBIGUOUS 成 finding。findings 是後來才加的，不回填的話畫面顯示「近期告警 0」而 DB 裡有 127 筆掉單——0 會被讀成「沒問題」，正是這份規格在防的假結論。實測回填 127 筆',
      'note(live-ledger): ⚠️ **L1 金額比對做不了，不是漏做**。實測 184 筆觀測 hasBet=0、hasWin=0——dealGMActionReq 請求裡沒有 bet，win 也沒被攔下來，A 側是空的。跟 L2 卡在同一個根因（agent 對 pinus 的攔截範圍不夠）。所以 finding 目前只有綁定層（掉單／無法判定／晚到回綁），畫面上明寫「金額不符尚未實作」',
      'feat(live-ledger): 時鐘偏移量測（HTTP Date header）寫進 recon_source_health，>5 秒示警。⚠️ 只做觀測，不參與配對校正——實測 Date 偏移 +93s 而配對偏移 +29s，兩者差 64.5 秒，拿它校正會比不校正更錯',
      'fix(live-ledger): 設定寫入不認得的 key 回 400 不靜默忽略；前端更新失敗會顯示原因——靜默失敗會讓使用者以為改成功了，之後拿舊門檻的結果下結論',
    ],
  },
  {
    version: '4.113.0',
    date: '2026-09-06',
    changes: [
      'feat(autospin): 新增「對帳台」分頁（Live Ledger），取代原本的「後台對帳」與「三路對帳」。四層版面照規格書：資料源健康 → KPI → 五條對帳線＋時間軸 → 逐筆明細（前端／後台欄位並排、游標分頁、新資料暫存列、單筆下鑽看三方原始資料）',
      'feat(autospin): ⚠️ 只有 L1 有資料，L2~L5 一律標成「未實作」並寫出缺什麼，不填 0 也不塗綠。規格書第一條原則就是「最危險的失敗是安靜地報一切正常」，並明訂「缺資料顯示 —，永遠不顯示 0；0 是一個結論，— 是沒有結論」。LuckyLink 那盞燈是灰色的「未串接」不是綠燈——畫成綠燈等於宣稱 JP 對帳正常，而它根本沒在對',
      'fix(autospin): ⚠️ KPI 吃時間視窗、逐筆表不吃——同一畫面兩個分母（KPI 顯示「掉單 0」而下面表格滿是掉單）。實際做出來截圖才看到，逐筆查詢補上同一個 minutes 參數',
      'feat(autospin): 執行監控移除右欄（截圖監控／LuckyLink JP 面板／SLS 錯誤日誌）與三路對帳摘要，只留派工設定與執行日誌',
      'fix(autospin): AutoSpin 停止時會先正常離開機台（leave_game，含 errcode 10002 重試）。⚠️ 原本直接關瀏覽器，座位在後台仍掛著這個帳號，下一次要測同一台就被自己上一輪的殘留擋成 Occupied——實測連續佔掉 JJBX-0004／0007 兩台，而症狀看起來像「被別人佔用」',
    ],
  },
  {
    version: '4.112.1',
    date: '2026-09-06',
    changes: [
      'fix(live-ledger): ⚠️ v4.112.0 加 outcome 欄位時三個地方只改到兩個（INSERT 欄位清單／VALUES 佔位符／run 參數），造成 RangeError 讓**每一筆觀測落庫都失敗**。實際後果是連續兩小時零筆寫入而外部完全看不出來：HTTP 200、端點一直被打、回應只有裸的 {ok:false}',
      'fix(live-ledger): recon-spin 端點回應帶上拒絕原因，且 session 不存在（404）與寫入失敗改成分得出來——原本兩者都是裸的 {ok:false}，查問題時分不出，而兩者的下一步完全不同',
      'feat(live-ledger): 連續落庫失敗會寫進 recon_source_health，健康列自然會亮。fire-and-forget 不擋壓測是對的，但**不代表不留痕**——log 有印，可是沒有人會盯著 log 看',
      'test(live-ledger): 新增 scripts/ui-checks/live-ledger-write-path.mjs（18 項，跑完自動還原）。型別檢查抓不到 SQL 字串的佔位符數量，align 那 49 項是純函式不碰 DB——**只有真的寫一次才測得出來**',
      'note(live-ledger): env 刻意**不給預設值**。把 UAT 的局默默寫進 QAT 比整批失敗更糟——失敗看得見，寫錯環境看不見',
    ],
  },
  {
    version: '4.112.0',
    date: '2026-09-05',
    changes: [
      'feat(live-ledger): 配對改用「扣掉系統性偏移後比殘差」，取代原本的 30 秒絕對窗。首輪實測 57 筆的 Δt max **剛好等於 30,000ms**——那不是巧合，是分布被窗切斷的痕跡，14 筆後台紀錄因此永遠綁不上。殘差 p95 只有 2,960ms、max 4,364ms，所以 ±5 秒容忍值比原本**嚴格 6 倍**卻不誤殺',
      'fix(live-ledger): ⚠️ offset 一定要用**配對過的樣本**估，不能拿 HTTP Date header 的時鐘差代替。實測 Date 偏移 +93 秒、Δt 中位數 +29 秒，兩者差 64.5 秒——bet_time_precise 跟後台 web 不是同一個時鐘，拿 Date 去校正會比不校正更錯',
      'feat(live-ledger): 新增 bindMethod 欄位（residual / absolute_window）。樣本不足 10 筆時退回絕對窗，但**一定要標記**——兩者信心度差一個數量級，混成同一個回填率等於把「嚴格對上的」和「寬鬆撿到的」當成同一件事',
      'fix(live-ledger): ⚠️ MISSING 改成可逆。原本它是終局狀態，所以門檻只要訂得比實際入帳延遲緊一點，資料就被永久污染，而畫面上顯示的是「掉單」——對一筆其實有入帳的局說掉單，比不報還糟。實測首輪就有 14 筆紀錄晚到、對應 spin 早已被判 MISSING。現在 30 分鐘內可回綁並標記 lateArrival，runBindCycle 回傳 lateRebound 讓「門檻訂太緊」看得見',
      'feat(live-ledger): recon_spin 記錄 agent 自己的 spin outcome（completed / suspected / not_started 等）。⚠️ 這是回填率的**分母**——沒成局的嘗試本來就不會有後台紀錄，混進分母會讓對帳看起來像壞了（實測 timeout 約 29%，48/139=34.5% vs 48/59=81.4%，是完全不同的結論）',
      'fix(live-ledger): 錨定那一步也要扣掉偏移。偏移 +29 秒而錨定窗 30 秒，不扣的話整個分布貼在窗邊緣，偏移微幅右移就全部錨不到',
    ],
  },
  {
    version: '4.111.2',
    date: '2026-09-05',
    changes: [
      'fix(autospin): 無法入座的訊息不再說死是「被佔用」。已用後台 /egm/floor/egmList 核對：三台 RISINGROCKETS 畫面上都顯示 Occupied，但 machineStatus 其實是 maintain（維護中）——**畫面上那個字分不出「有人在玩」和「維護中」**。講錯原因會讓人去等一個永遠不會釋放的機台，跟 MISSING 告警文案是同一條規則',
    ],
  },
  {
    version: '4.111.1',
    date: '2026-09-05',
    changes: [
      'fix(autospin): ⚠️ 大廳廣告 overlay 是「延遲出現」的——逐秒觀察實測第 1~3 秒畫面乾淨、第 4 秒 PLAY GAME 廣告才畫出來。原本在 goto 之後立刻清一次，等於清到空氣；廣告真的出現時卡片已經被點過了。選擇器（.advert-container .closeBtn）一直是對的，錯的是時間點',
      'fix(autospin): dismiss_lobby_overlays() 改成輪詢式（最長 15 秒），而且**不能在 min_wait(6s) 之前宣告乾淨**——那個當下的「乾淨」只代表廣告還沒畫出來，是這支函式最容易寫錯的地方：看起來成功、實際上什麼都沒等到。清不乾淨一律中止進場，不硬點卡片',
      'fix(autospin): 新增機台佔用偵測（.gm-info-join-unable，文字 Occupied）。佔用時 Join 按鈕仍然存在只是 disabled，不先判這個的話會被歸成「此機種不需要 Join」繼續往下走變成旁觀者。也比等 enterGMNtc 逾時 12 秒快，而且是明確訊號不是推測',
    ],
  },
  {
    version: '4.111.0',
    date: '2026-09-05',
    changes: [
      'feat(live-ledger): 後台拉取迴圈上線（server/live-ledger-fetch.ts，掛在 worker）——每 15 秒對每個作用中的 (env, 帳號) 增量拉 gameRecordList，落庫後跑序列對齊。已用真實後台驗證：單輪抓回 4000 筆，spin_index／bet_time_precise／username 全部正確',
      'fix(live-ledger): ⚠️ 撞到分頁上限時原本回 ok:true 且照樣把 watermark 推到最大時間戳。這支 API 是「新到舊」排序，截斷截掉的是較舊那段——推游標等於把沒抓到的那段永久跳過，而且事後查不出少了什麼（跟 v4.99.0 Jira 分頁同一個坑）。改成標示 reachedLimit、游標不前進、寫進 recon_source_health',
      'fix(live-ledger): runBindCycle 還在用舊的時間窗 bindSpins，改用 alignBySpinIndex（D 案），並先按 (sessionId, machineType) 分組再對齊——spin_index 是單台自己的序號，兩台混在同一序列會從第一筆就錯位',
      'note(live-ledger): UAT 沒有後台連線設定（meter_reconcile_config 只有 osm_/gcp_ 兩組且都指向 QAT），env=uat 一律回 missing_config，不靜默回 0 筆',
      'feat(live-ledger): MISSING 接近 100% 且零配對時，告警文案明確指向「先確認機台真的有成局」而不是「後台掉單」——後者會把人導去查完全錯的地方',
      'fix(autospin): ⚠️ enter_game() 四種情況全部 return True（含 enterGMNtc errcode≠0 與 12 秒逾時），而且「改用 DOM 偵測」那句是假的、底下根本沒有偵測。這讓進場失敗被判成成功——實際造成連續 29 小時、16,573 次 spin、0 局成功、每發回 errcode 25「该玩家已经不在机器上了」，期間 autospin_history 照寫、spin_count 照長，沒有任何告警',
      'fix(autospin): 新增 detect_seat_state() 分辨已入座／旁觀／大廳——is_in_game() 的四個 selector 對旁觀者全部命中且不確定時預設回 True，天生分辨不了。主迴圈的「掉出去就重進」保險也一併補上旁觀判定',
      'fix(autospin): 點機台卡片「之前」先清大廳彈窗（全螢幕 PLAY GAME 廣告、預約機台權益 Tips）——原本只在點完之後清，蓋住大廳的那兩層在點擊當下還在，面板開不起來。面板判定改用明確 selector，不用 .bg（這個站廣告／Tips／面板全是 .bg）',
      'fix(autospin): url-pool 中轉網址要先解 base64 才取得到 username——帳號藏在 to= 參數裡，路徑上的數字是帳號池門號 id 不是遊戲帳號。直接取會拿到空字串，導致對帳一筆都對不上卻看起來像設計失敗',
    ],
  },
  {
    version: '4.110.0',
    date: '2026-09-05',
    changes: [
      'feat(live-ledger): agent 側寫入點完成——每次 spin 即時落庫 recon_spin（POST /api/autospin/agent/:id/recon-spin）。fire-and-forget 走背景執行緒，對帳掛掉不會影響壓測',
      'note(live-ledger): env 與 username 從 Game URL 推導（uat-osm-redirect → uat；username 取 query 參數）。username 是後台查詢的過濾值，推錯會導致整批對到別人的資料',
      'fix(live-ledger): ⚠️ agent 側目前拿不到 bet——dealGMActionReq 的請求裡沒有這個欄位，而實測 session 的餘額完全沒變動也推不出來。錨定與逐筆驗證原本都會拿 bet 比對，未知時會變成「全部錨不到、回填率 0%」，看起來像設計失敗其實只是沒這個欄位。改成未知時跳過該項，betOk 記成 undefined（跳過）而不是 true（通過）',
      'fix(live-ledger): toppath-agent.py 缺 import re——py_compile 過不代表跑得動，未 import 的模組要執行到那一行才會 NameError。改成實際呼叫函式驗證',
    ],
  },
  {
    version: '4.109.1',
    date: '2026-09-05',
    changes: [
      'feat(ops): 新增 GET /api/build-info（server 與 worker 各一支），回報這個 process 實際載入的編譯產物時間。兩支的 buildAt 不一致就代表有一支沒跟上這次 build',
      'note(ops): 起因是我自己踩到——改完對帳程式碼後說「兩支都要重啟」，然後只重啟了 server，worker 繼續跑 698 分鐘前的舊碼，而指令沒報任何錯。當時沒有任何端點回答得了「worker 跑的是哪份碼」，只能靠 PM2 uptime 間接推',
      'note(ops): 用編譯產物的 mtime 而不是啟動時間——啟動時間只說明何時起來的，說不出起來時載入的是哪一版。這支端點刻意不 proxy 到 worker，proxy 過去就看不出兩邊的差異了',
      'feat(live-ledger): recon_backend_record 補 spinIndex / betTimePrecise / username / filterField / filterValue。betTimePrecise 是兩個驗收指標的分母，沒有它就量不出配對抖動與入帳延遲',
    ],
  },
  {
    version: '4.109.0',
    date: '2026-09-05',
    changes: [
      'feat(live-ledger): P0 改採方案 D——查詢階段用 playerName 過濾 + spin_index 序列對齊，取代原本的時間窗匹配。時間窗降級為拉取範圍粗篩，bet 與餘額降級為配對後驗證',
      'feat(live-ledger): 拉取後強制驗證「回傳的 username 全部等於目標」，不一致整批標 DEGRADED 不進綁定。實測 playerId 傳錯值型別時後台不報錯、直接回傳未過濾的全部 16,824 筆——少了這道防呆，一個參數打錯就會靜默地對到別人的資料上',
      'note(live-ledger): 反向驗收逼出逐筆時間差檢查。原本只驗 bet 相等 + 時間單調，把後台序列平移一格之後回填率仍有 95%——因為 bet 是常數、平移後時間依然單調，兩個檢查都通過。那正是「看起來成功」的失敗模式',
      'note(live-ledger): 決定容忍上界的是「配對抖動」（bet_time_precise − observedAt 的變異，實測 max 500ms）不是「入帳延遲」（fetchedAt − bet_time_precise）。兩者常被混為一談——後者決定的是 PENDING→MISSING 門檻，跟配對鑑別力無關',
      'fix(live-ledger): 跳號後重新錨定會往回配到同一輪內已用掉的單，兩筆 spin 都顯示 resolved。DB 的 unique index 會擋下第二筆，但那時已經是「一筆成功、一筆莫名失敗」，會被誤認成偶發故障而不是邏輯錯誤',
      'test(live-ledger): live-ledger-align.mjs（36 項，含規格方指定的 9 項必測與反向驗收）＋ live-ledger-guard.mjs（15 項）',
    ],
  },
  {
    version: '4.108.0',
    date: '2026-09-05',
    changes: [
      'feat(live-ledger): AutoSpin 即時對帳 P0 基礎——六張新表（recon_spin / recon_backend_record / recon_watermark / recon_source_health / recon_finding / recon_settings）與綁定引擎。全部新開表，不動現有 reconcile_* 與 autospin_compare_*',
      'note(live-ledger): 為什麼重做——舊的 30 份後台對帳報告完成雙向比對的有 0 份、1,860 筆三路對帳 match 只有 17% 且 mismatch 歷史上出現過 0 次。根因是沒有穩定的對帳鍵，只能靠 ±1 秒時間窗猜，而且只比一個我們自己設定的常數欄位',
      'note(live-ledger): 核心是三段式綁定——觀測落庫、回填 orderId、之後所有比對以 orderId 為鍵。時間只在回填時用一次，綁定成功就寫死永不重算；現況是每一輪都用時間重新猜，錯誤不會收斂',
      'note(live-ledger): 一筆後台局號只能被綁一次，靠 partial unique index 擋而不是靠程式碼記得檢查；門檻參數全部存 DB 不寫死；所有時間存 epoch ms(UTC)，只在查詢邊界與顯示時轉換',
      'test(live-ledger): 新增 scripts/ui-checks/live-ledger-bind.mjs（23 項，純函式不碰 DB）。守的是「該拒絕的有沒有拒絕」——綁錯會產生看起來對上、其實是別一局的假對帳，後面每期的金額比對都會建立在錯的鍵上',
      'note(live-ledger): ⚠️ 實測發現規格預設的 −2s~+30s 時間窗在真實 spin 節奏（中位數 6 秒）下每筆約有 5.3 個候選，會全部判 AMBIGUOUS，驗收標準達不到。已回報規格方待裁示，未自行改規格',
    ],
  },
  {
    version: '4.107.0',
    date: '2026-09-04',
    changes: [
      'fix(url-pool): 加了 UAT 之後，其他工具仍然只看得到 191 筆 QAT。AutoSpin 與機台測試共用的「帳號池選取」彈窗、以及腳本化投注的帳號清單都沒跟著更新——使用者截圖回報彈窗顯示「共 191 個帳號」',
      'feat(url-pool): 帳號池選取彈窗與腳本化投注都加上 QAT / UAT 分頁',
      'refactor(url-pool): 環境定義抽到 src/data/urlPoolEnv.ts 共用。原本三個地方各自 import 資料檔再組，這正是「加了資料源卻漏掉消費端」的原因；抽成一份之後不會再有某個工具默默停在只有 QAT',
      'fix(url-pool): 選取清單排除沒有 URL 的帳號（UAT 有 27 筆）。選了會把空字串帶進 Game URL 欄位；腳本化投注的預設勾選也一併排除',
      'note(url-pool): 腳本化投注執行中不給切環境——切了會換掉整份清單但勾選還是舊環境的；切換時一併清空勾選',
      'note(url-pool): 環境判斷用 username 反查不是帳號號段。號段目前是 9111（QAT）／9361（UAT），但那是資料剛好不是規則',
    ],
  },
  {
    version: '4.106.0',
    date: '2026-09-04',
    changes: [
      'fix(url-pool): 「使用中」原本幾乎是失效的。它只認中轉連結的自願認領，但實測 autospin_configs 已設定的 8 台 Game URL 裡有 5 台在用帳號池的帳號、0 台走中轉——lusa 正在用 osmel103，畫面卻顯示「使用中 0」',
      'feat(url-pool): 新增「已設定」狀態，從 autospin_configs.gameUrl 的 username 反推。這些工具是我們自己的、設定就在自己的 DB，所以不需要任何人配合就知道誰綁了哪個帳號',
      'note(url-pool): 「已設定」跟「使用中」刻意分開（跟 CodeX 討論定案）——前者是某台機台的設定綁著，可能沒在跑；後者是有人主動按了中轉。混成一個會讓人不知道能不能搶。但「可用」不再把已設定的算進去（191 → 186），因為拿走的話那台下次啟動會撞帳號',
      'feat(url-pool): 讀不到「已設定」時顯示警告橫幅。靜默的話畫面會顯示「已設定 0」，看起來像沒有人綁著——那正是這個功能要修的誤導',
      'note(url-pool): 端點回傳的 key 是 username 不是帳號，讓前端自己對應——伺服器端沒有帳號池名單（那是前端的 urlPoolData.ts），不為了這支端點把整份名單複製到後端',
    ],
  },
  {
    version: '4.105.0',
    date: '2026-09-04',
    changes: [
      'feat(url-pool): URL 帳號池新增 QAT / UAT 分頁。UAT 共 500 筆，從 Lark 表匯入（token 由 osm-agent 腳本產生）',
      'note(url-pool): 兩個環境是完全獨立的帳號池（網域 osm-redirect vs uat-osm-redirect、號段 9111 vs 9361），所以做成分頁不是篩選鈕——放在篩選列旁邊會讓人以為可以同時看兩邊',
      'note(url-pool): UAT 有 27 筆「帳號存在但腳本沒產出 URL」，刻意保留在清單上並標示「無 URL」、擋住複製，而不是過濾掉。過濾掉的話沒有人會知道它們存在、也不會有人去補；留著就能直接用「編輯」補上',
      'note(url-pool): UAT 表沒有機台代碼欄，label 取自 URL 的 gameid 參數',
      'fix(url-pool): URL override 改成 render 時合併而不是 mount 時併進 state。原本切環境後那份 state 還是舊環境的，而載入 override 的 fetch 只跑一次，切回來也不會重抓',
      'test(url-pool): 新增 scripts/ui-checks/url-pool-env-tabs.mjs（15 項）。⚠️ 腳本會攔掉 claim 端點——「複製使用 URL」會真的認領帳號，測試不該去佔用別人在用的',
    ],
  },
  {
    version: '4.104.1',
    date: '2026-09-03',
    changes: [
      'fix(autospin): 執行監控上的「全部相符」是假宣稱。判斷寫成「沒有不符也沒有缺資料」，完全沒算 v4.103.0 新增的 unmatched／ambiguous——15 筆全部配不到照樣顯示「全部相符」。改成「相符數 == 已比對數」才算',
      'feat(autospin): 摘要列顯性列出相符數，並補上「配不到」「多筆候選」兩個徽章。原本只列異常，看不到「對上了幾筆」就無從判斷這個工具有沒有在做事',
      'feat(autospin): 逐台一律列出（原本只列有異常的），每台顯示 機台名 + 相符/已比對。多機台時原本完全看不出「這個數字是誰的」（使用者原話：「我要看誰的，有不符跟相符」）；正常的用中性色不搶注意力，有問題的才上色',
    ],
  },
  {
    version: '4.104.0',
    date: '2026-09-03',
    changes: [
      'fix(autospin): reconcile_front_records 補上 UNIQUE 索引。這張表原本完全沒有索引，但寫入用 INSERT OR IGNORE——沒有衝突對象等於什麼都沒擋，每次輪詢回「最近 15 筆」跟上次重疊的部分就再存一份。實測 120 列裡只有 92 個不重複時間點，而 16 筆「多筆候選」全部是同一輪被存兩次造成的。清掉重複＋建索引後降到 3 筆',
      'note(autospin): UNIQUE 鍵含 gmid（sessionId, machineType, gmid, recordTime）。historyListReq 回的是玩家帳號的歷史不是機台的，多台共用帳號時 A 台會撈到 B 台的輪次；只用 recordTime 的話「A 自己某輪跟撈到的 B 某輪同一秒」會互相擠掉',
      'fix(autospin): SLS 查詢失敗不再靜默吞掉。原本 catch { return } 一個字都不印，憑證沒設／逾時／被限流全部長得一樣就是「數字不動」。現在分類記錄（no_credentials／throttled／timeout／other）並回報到畫面',
      'feat(autospin): SLS 連續失敗時指數退避（20s→40→80…上限 5 分鐘），憑證未設定直接用上限。請求量本來是「使用者數 × 機台數 × 3 次/分鐘」線性成長且零節流，多人同時用會一直打',
      'fix(autospin): 逐筆明細補上 unmatched／ambiguous_match 的狀態顯示。v4.103.0 新增這兩個狀態時只改了摘要徽章，明細的狀態欄沒有對應分支所以整格空白——使用者回報「看起來還是會有空的」有一半是這個',
      'feat(autospin): 逐筆明細新增「配對依據」欄，顯示時間差與候選數。配對是靠時間近似做的，不給依據使用者只能盲信（原話：「只有這些資訊我不確定到底有沒有對上真正的數值」）',
    ],
  },
  {
    version: '4.103.1',
    date: '2026-09-03',
    changes: [
      'fix(autospin): 三路對帳不再把「session 開始之前的輪次」算成配不到。SLS 是依機台抓最近 600 秒，Pinus 只查這個 session——兩邊範圍不對稱，session 剛啟動時會撈到上一個 session 打的輪次，那些這次的 agent 根本沒觀測過。真實案例：164 筆裡 147 筆是這種，使用者看到「148 筆配不到」以為配對壞了',
      'note(autospin): 範圍內的 17 筆其實是 match 10 / ambiguous 7 / unmatched 0——matcher 是好的，錯的是統計範圍。修完同一台機台顯示相符 19 / 配不到 0',
      'note(autospin): 這個問題在 v4.103.0 之前就存在，只是全部叫「缺資料」混在一起看不出來；把狀態拆細反而讓它顯形',
      'note(autospin): 已寫進 DB 的範圍外紀錄刻意不刪（跟 CodeX 討論定案）——那是當時規則下真實產生的結果，刪掉會讓排查紀錄斷掉。改的是報表口徑，不是竄改歷史；統計與逐筆明細同口徑，否則數字沒了、展開卻還是一排 unmatched',
    ],
  },
  {
    version: '4.103.0',
    date: '2026-09-03',
    changes: [
      'fix(autospin): 三路對帳改用「同機台＋時間相近」配對。Pinus 的 historyListReq 根本沒有 order id（實測回傳欄位只有 time/gameid/gmid/bet/win/gmname），原本的 pinusByOrderId.get(sls.roundId) 精確比對永遠不可能命中',
      'feat(autospin): 狀態拆成 unmatched（找不到可配對的紀錄）／ambiguous_match（時間窗內多筆，系統拒絕猜）／missing_data（配到了但某一路缺欄位）。三者的下一步完全不同，混成一個看不出該做哪件事',
      'note(autospin): 規則一律保守——寧可 unmatched 不要假相符。bet/win 只當配對後的驗證不當配對鍵（連續同注額的 bet 完全一樣，拿來縮候選會製造精準的錯覺）；還會反向檢查「同一筆 Pinus 被兩輪搶走」，那種情況兩輪都拒絕',
      'perf(autospin): 時間窗依實測分布定為 ±1000ms。用 285 輪真實資料重算：±1000ms 可配對 101 筆、±3000ms 只有 49 筆——放寬反而更糟，因為 spin 間隔實測 3~4 秒，窗一大就必然抓到相鄰輪次。上線後 ambiguous 從 21 筆降到 0',
      'feat(autospin): 每筆留配對診斷（matchMethod／windowMs／candidateCount／contested／timeDeltaMs），之後要調窗才不是黑箱',
      'test(autospin): 新增 scripts/ui-checks/pinus-sls-matching.mjs（24 項，fixture 相對窗寬表達），已驗證把「多筆候選取第一筆」注入後會變紅 3 項',
    ],
  },
  {
    version: '4.102.0',
    date: '2026-09-03',
    changes: [
      'fix(autospin): 三路對帳的 Pinus 側終於會有資料。historyListReq 送出的 uid 一直是空字串（取自 window._uid / window.pinus.uid，這個遊戲兩個都沒有），伺服器每次回 errcode 15 參數錯誤——實測某 session 打了 10 次全失敗、reconcile_front_records 一筆都沒有，三路對帳因此 111 筆全部顯示「缺資料」',
      'fix(autospin): 非 0 的 errcode 一定印出來（含 route/uid/errcode/描述）。原本錯誤回應沒有 list 欄位就直接落到 `if not records: return` 靜默結束，一行日誌都沒有——這才是它拖這麼久沒被發現的原因',
      'fix(autospin): 取不到 uid 就不送 historyListReq，改印一行節流過的說明。原本照送空字串，等於每 20 次 spin 打一個註定失敗的請求',
      'note(autospin): uid 只從 gate.gateHandler.loginReq 的回應擷取，刻意不「看到任何帶 uid 的封包就記」（CodeX review）——broadcast 那類廣播裡的 uid 可能是別的玩家，真實日誌就同時出現過兩個 uid。泛抓會把「撈不到資料」變成更危險的「撈到別人的戰績」',
      'test(autospin): 新增 server/python/test_pinus_history.py（18 項，假 page）與 scripts/ui-checks/pinus-uid-capture.mjs（11 項，直接從 toppath-agent.py 抽出那段 JS 來跑）。後者已驗證把條件放寬成「任何封包都認」時會變紅 3 項',
    ],
  },
  {
    version: '4.101.0',
    date: '2026-09-03',
    changes: [
      'fix(jira): 對帳補回填改用 Lark values_batch_update 批次寫入，131 列從 655 次循序呼叫降到 7 次。原本會超過反向代理的 60 秒逾時被切斷，前端拿到 HTML 錯誤頁、r.json() 爆 SyntaxError（使用者實際回報）',
      'feat(jira): 每一列的寫入結果即時落 DB（pending → done/failed，帶 apply_run_id）。逾時的只是連線、伺服器還在寫，結果只活在 HTTP response 裡的話使用者永遠不知道成功幾筆；現在重新整理「待補記錄」就看得到，還沒補完的可以直接按全部重試',
      'feat(jira): 前端改成先讀 text 再自己解析，拿到 HTML 時給明確訊息「連線在補回填完成前就中斷了，請開待補記錄查看實際狀態」，不再是無助於判斷的 SyntaxError；成功失敗都會重查待補清單',
      'note(jira): 刻意新增 multiWritebackLarkBatch 而不是改舊的 multiWritebackLark（CodeX review）——舊的被批次開單／批量修改共用，呼叫端可能依賴它的錯誤模型，表面型別一樣但錯誤語意變了是最難發現的破壞。等這支穩了再回頭讓舊的切過來',
      'note(jira): 中途狀態用既有的 pending 而不是新增 writing——面板查的是 status=pending,failed，新狀態值不會被列出來，process 掛掉會產生看不見也重試不到的孤兒',
      'test(jira): 新增 scripts/ui-checks/lark-batch-writeback.mjs（18 項，假 fetch 不連 Lark），另用「真實試算表 + 不存在的分頁」對真的 Lark API 驗過 payload 形狀（回 sheetId not found，對照組回 Missing required parameter，沒有寫到任何地方）',
    ],
  },
  {
    version: '4.100.1',
    date: '2026-09-03',
    changes: [
      'style(jira): 待補記錄「列的是全部 Sheet、包含其他人建立的」改成明顯的警告方塊，不再是一行淡黃色小字（CodeX review 建議）。使用者原本的困擾就是「我以為這些是我的」——普通說明文字掃過去跟一般提示長得一樣，等於沒講',
    ],
  },
  {
    version: '4.100.0',
    date: '2026-09-03',
    changes: [
      'fix(jira): 補回填的「待補記錄」面板改成只列目前這份 Sheet。原本三個查詢點都寫死 status=pending,failed、沒帶 sheetUrl，列的是所有人所有 Sheet 所有時間的未完成紀錄（使用者看到 248 筆），而畫面上完全看不出範圍',
      'feat(jira): 沒有 Sheet 網址可篩時（直接開面板），明確標示「範圍：全部 Sheet（N 份）——包含其他人建立的」，不再讓人誤以為是自己的',
      'feat(jira): jira_pending_writebacks 加保留期——done 超過 30 天自動清掉。這張表原本完全沒有清理邏輯，done 的也不刪只是被畫面條件濾掉，所以會無限成長',
      'note(jira): pending / failed 一律不自動刪（跟 CodeX 討論定案），只在表上多一欄「停留時間」標示逾期（7 天）／長期未處理（30 天）。那兩種狀態代表「還沒補進 Sheet」，自動清掉救不回來而且不會有人發現',
      'note(jira): 這張表沒有「誰建立的」欄位，所以現階段只篩得了 Sheet、篩不了人。加 created_by 是另一件事（既有紀錄沒有擁有者，要先決定怎麼處理，CodeX 建議不要藏起來）',
      'test(jira): 新增 scripts/ui-checks/pending-writeback-retention.mjs（11 項，合成資料、跑完確認真實資料筆數不變），已驗證把 status=done 條件拿掉時會變紅（6 項）',
    ],
  },
  {
    version: '4.99.1',
    date: '2026-09-03',
    changes: [
      'fix(jira): 對帳補回填的「無法確認是否完整」改成真正的第三態，不再被靜默放行。v4.99.0 我把它做成 null、而橫幅與危險確認都寫成 `info && !info.complete`，結果舊版後端那條路（查詢其實在第 100 筆就被截斷）橫幅跟確認全部被跳過——同一種壞法換個地方發生（CodeX review 抓到：條件要涵蓋 !== yes 不是只看 === no）',
      'fix(jira): 不確定時標題改顯示「讀取範圍不明（後端版本較舊）」，不再顯示一個看起來很完整的筆數；橫幅用黃色跟明確不完整的紅色分開，兩者嚴重度不同',
      'test(jira): 新增 scripts/ui-checks/jira-reconcile-completeness.mjs（17 項），三種後端回應各驗一輪，全程 route 攔截不打 Jira 不碰 Lark',
    ],
  },
  {
    version: '4.99.0',
    date: '2026-09-03',
    changes: [
      'fix(jira): 對帳補回填的 Jira 查詢改成分頁，不再靜默截斷在 100 筆。原本只發一次 maxResults:200，但 /rest/api/3/search/jql 的伺服器端硬上限是 100——實測 DSFT 某兩天實際有 231 筆、工具只看到 100，漏掉 131 筆（57%）',
      'note(jira): 這個截斷完全沒有徵兆，因為新端點的回應沒有 total 欄位，只有 nextPageToken + isLast。不讀那兩個欄位的話「拿到 100 筆」跟「總共就 100 筆」長得一模一樣。而這支工具的用途正是補回遺失的單號，漏掉的列會一直空白沒人發現',
      'feat(jira): 回應多帶 jiraFetched / pageCount / reachedLimit / limitReason / isComplete，一路傳到 UI。標題從「找到 N 筆配對」改成「配對 N 筆 · 本次從 Jira 讀取 X 筆／Y 頁」——原本那句讀起來像「就這些」',
      'feat(jira): 命中上限（MAX_PAGES 20／MAX_ISSUES 2000）時，結果上方顯示紅色警告，且按補回填要先過一次確認對話框。拿不完整的集合去 reconcile 會造成「以為修完」的二次事故（跟 CodeX 討論定案）',
      'note(jira): 前端讀不到 isComplete 時當成「不確定」不是當成完整——預設 true 等於在舊版 server 上把截斷結果重新標成完整，比沒做這個功能更糟',
    ],
  },
  {
    version: '4.98.7',
    date: '2026-09-03',
    changes: [
      'fix(weekly-report): Discord 送出按鈕按下後立刻變成反灰的「發送中…」。原本用 deferUpdate() 只 ACK 不動訊息，整段送出期間按鈕還是可點的「確認送出到 Lark」，使用者怕重複點（改用 update()，它同時是 ACK 也是編輯）',
      'fix(weekly-report): 送出失敗的按鈕從「送出失敗」（永遠反灰）改成可點的「重試送出」——clearRetryableSubmissions() 本來就是為了讓失敗能重試而存在，把出口關掉等於那段程式碼白寫',
      'feat(weekly-report): process 死在送出途中留下的「發送中…」卡片，下次 bot 連上時自動復原成「重試送出」並註明「不確定完成到哪一筆、重試不會重複送」。刻意不做 timeout——能跑到 ClientReady 就代表舊 process 已經不在了',
      'note(weekly-report): 按鈕 disabled 只是視覺防呆不是正確性保證（CodeX 原話）；真正擋重複的一直是送出前「先 INSERT 搶 claim」那層，所以就算連點也不會在 Lark 長出重複的列',
      'refactor(weekly-report): pending 的清除改用 try/finally 包住整段，不再是每個出口各清一次——後者靠擺放位置成立，之後有人加一個 early return 就會靜默漏掉（CodeX review 點名的風險）',
      'test(weekly-report): 新增 scripts/ui-checks/weekly-submit-button-state.mjs（22 項，用假 client 不連 Discord，跑完還原 settings 表），含「清除必須在 finally 裡」的結構檢查，已驗證注入違規時會變紅',
    ],
  },
  {
    version: '4.98.6',
    date: '2026-09-03',
    changes: [
      'fix(weekly-report): 手動新增的項目不再被「P7-005-OSM 每人合併成一條」吃掉。使用者手動打的「熱更新測試」在預覽裡被改寫成「OSM需求」，看起來像資料掉了——合併的用意是收斂自動掃進來的批量內容，手動打字是明確的意圖表達，不同性質',
      'fix(weekly-report): 合併開關下方的說明原本寫「下面清單仍顯示原始逐筆，可繼續編輯」，但被合併的項目編輯完全不影響送出內容。文案往「以為有效」的方向錯，改成明講「被合併的項目在這裡編輯不會改變送出的內容」',
      'note(weekly-report): 刻意不豁免 Jira 套用與手動指派（跟 CodeX 討論定案）——那兩者仍是系統批量產物，一起豁免會把合併開關的效果稀釋掉',
      'test(weekly-report): 新增 scripts/ui-checks/weekly-merge-manual-exempt.mjs（16 項），已先在修正前的版本上驗證會變紅（6 項紅，含回報症狀本身）',
    ],
  },
  {
    version: '4.98.5',
    date: '2026-09-02',
    changes: [
      'fix(autospin): 切到「伺服器端（fallback）」不再把整個左半邊換成另一套版面。三張卡兩種模式都渲染，用不到的（Agent 選擇、LuckyLink JP 比對、截圖監控）改成反灰保留，切模式不用重新找東西在哪',
      'note(autospin): 這是同一個問題被回報的第二次——v4.98.4 只修好「切換鈕消失」，版面本身仍然整個換掉。使用者原話：「其他功能的介面不能保留嗎? 可以做成反灰的，而不是變成這樣呈現」',
      'test(autospin): 新增 scripts/ui-checks/autospin-mode-switch.mjs（14 項），實際切一次模式再切回來，驗卡片數／標題／切換鈕／反灰狀態。兩次回報都是 build 乾淨、型別乾淨，只有真的切一次才看得見',
    ],
  },
  {
    version: '4.98.4',
    date: '2026-09-02',
    changes: [
      'fix(autospin): 切到「伺服器端（fallback）」之後切換鈕整個消失、回不去。v4.98.3 我把它移進「執行模式」那張卡（照設計），但那張卡只在遠端 Agent 模式渲染——照設計把它放進卡裡是對的，但不能因此讓另一個模式沒有出口',
      'note(autospin): 修法是抽成一份實作、兩個分支各掛一次，不是複製兩份',
    ],
  },
  {
    version: '4.98.3',
    date: '2026-09-02',
    changes: [
      'fix(autospin): 遠端 Agent／伺服器端 切換鈕移進「執行模式」卡裡（照 CodeX 的設計）。原本浮在卡片外面獨佔一整排，而它本來就是那張卡在講的事，放外面等於同一個主題被切成兩塊',
      'fix(autospin): 切換鈕顏色從 #2563eb 改成全站的玉色。那個藍是別處帶來的，在這個配色裡是唯一一塊不屬於這套色票的顏色',
      'note(autospin): 新增 scripts/ui-checks/autospin-run-fixture.mjs——用塞滿的假資料驗版面。先前每次驗證都在空狀態下做（沒有 LuckyLink、沒有截圖、沒有對帳資料、沒有獎池），空的時候什麼版面都好看，會撐爆的是塞滿的時候',
    ],
  },
  {
    version: '4.98.2',
    date: '2026-09-02',
    changes: [
      'fix(autospin): Agent 選擇卡精簡。原本每台把 6 個 capability 全列出來（machine-test · scripted-bet · uat-record · uat-run · autospin · backend-uat），在那個欄寬會折成三行，是整張卡最寬也最高的東西——而這份清單本來就只列支援 autospin 的 agent，再列一次對「要挑哪台」完全沒幫助。移到 tooltip',
      'fix(autospin): 落後提示從整句話收成短標籤（待更新／需重開／版本未知）+ tooltip，完整說明留在 Local Agent 頁',
      'fix(autospin): 三卡改成寬螢幕時給明確比例（agent 最窄、控制最寬），不再等寬。等寬的結果是左邊空一大片、右邊擠成一團——三張卡的內容量差很多。窄螢幕仍自動疊回去',
    ],
  },
  {
    version: '4.98.1',
    date: '2026-09-02',
    changes: [
      'feat(autospin): 執行監控上半部改成三卡並排（執行模式／LuckyLink JP 比對・截圖／執行控制），原本是四段由上往下堆。上半部變矮之後日誌高度再從 420px 變 516px——這跟「日誌能見度小」是同一個問題的另一半',
      'note(autospin): 用 auto-fit 不寫死三欄，窄視窗會自動疊回去。寫死的話每欄都放不下（跟訊源欄那次同一個教訓）',
    ],
  },
  {
    version: '4.98.0',
    date: '2026-09-02',
    changes: [
      'feat(autospin): 執行日誌面板重做（照 CodeX 的設計）。原本標題列＋類別晶片列＋pinus 晶片列共三排，在這個高度下光工具列就吃掉一半、日誌本體只剩約 120px。收成一排之後日誌區從 120px 變 420px',
      'feat(autospin): 日誌改成 時間／類別／訊息 分欄，單行截斷不折行（完整內容用 hover）。原本是一整行純文字，只能靠顏色分辨',
      'feat(autospin): 新增「只看重點」——使用者的困擾不是捲太快，是訊號被稀釋。實測 53 行裡只看重點剩 8 行。規則不發明新分類，只是把既有的警告/錯誤加上狀態真的改變了的事件組合起來',
      'feat(autospin): 暫停跟隨時顯示「期間新增 N 行、其中 X 筆錯誤」＋跳到最新——不然停下來讀就等於失去掌握',
      'feat(autospin): 導出拆成兩顆：「依目前篩選導出」給畫面上這些、「完整紀錄檔」給整場原始紀錄（走 v4.97.0 的後端）',
      'fix(autospin): 篩選改用 shared/ 那份，元件內不再自己寫一套。第一版只把「只看重點」加進共用檔、畫面還在用舊的那套，結果按鈕按下去完全沒反應——兩份實作漂掉的第一個症狀',
    ],
  },
  {
    version: '4.97.0',
    date: '2026-09-02',
    changes: [
      'feat(autospin): 執行日誌落檔。畫面只留最近 10,000 行、再多就丟掉，但事後查問題最需要的往往正是被丟掉那段。現在完整紀錄寫成檔案（server/autospin-logs/，保留 14 天，沿用 cctv-saves 那套 GC 慣例）',
      'feat(autospin): 新增 GET /api/autospin/session-log/:id 下載完整紀錄，並支援依畫面篩選導出——沒篩選就全導。篩選規則抽到 shared/autospin-log-rules.ts 前後端共用，兩邊各寫一份會出現「畫面 12 筆、導出 15 筆」這種沒人查得出來的落差',
      'note(autospin): 擁有者寫在檔案第一行，不是只靠記憶體 session 判斷——session 兩小時就被 GC，但檔案留 14 天，只靠記憶體會變成「知道 sessionId 就能下載別人的紀錄」',
    ],
  },
  {
    version: '4.96.0',
    date: '2026-09-02',
    changes: [
      'feat(autospin): 執行日誌畫面保留行數從 500 拉到 10,000（server 端 2000 也一起拉到 10,000，不然前端放寬也拿不到更多）',
      'fix(autospin): 日誌分類改成「收到當下算一次」。原本存純字串、在 render 裡重新跑一次正規表示式分類，而每收到一行就 render 一次——整場是 O(N²)。這才是原本不敢把上限拉高的真正原因',
      'fix(autospin): 「下載」按鈕拿的是畫面上那份被截斷的資料——原本上限 500，所以按下載其實只有最後 500 行，畫面卻沒說。現在行數旁邊標明上限，達到上限會顯示「（已達上限）」',
      'note(autospin): 刻意不做「無限」——無限只是把記憶體爆掉的時間延後，而且會讓瀏覽器承擔不該承擔的儲存責任。真正完整的紀錄要靠 server 落檔，那是另一版（跟 CodeX 討論定案）',
    ],
  },
  {
    version: '4.95.2',
    date: '2026-09-02',
    changes: [
      'fix(agent): 兩端對「檔案讀不到」的處理不一致——server 端跳過那個 key、agent 端補空字串留著 key。只要白名單指到一個不存在的檔案，指紋就永遠對不起來，畫面會固定顯示「需要更新」而且按了更新也不會好',
      'note(agent): 那是最糟的一種壞法——使用者按了沒用，最後只會學會忽略這個提示。現在兩端都留 key，並加測試守住',
    ],
  },
  {
    version: '4.95.1',
    date: '2026-09-02',
    changes: [
      'fix(agent): 「目前版本」顯示未知但指紋跟伺服器一模一樣、狀態又寫「已是最新」——自相矛盾。指紋相同就代表版本相同，直接推出來，不必等 agent 自己記',
      'note(agent): 原本那套「agent 把版本記在本機」有雞生蛋問題：要先拿到新的 agent-runner.ts、再重啟、再更新一次才寫得下去，等於永遠慢一輪。保留成落後時的補充資訊（那時才需要知道它停在哪一版）',
    ],
  },
  {
    version: '4.95.0',
    date: '2026-09-02',
    changes: [
      'feat(agent): Local Agent 卡片列出「目前版本 / 目標版本」與各自的原始碼指紋。原本畫面上那個版號是寫死的 2026-05-agent-owner-v1，看了等於沒看',
      'note(agent): 版本號是 agent 上次更新時記下來的宣稱值，指紋才是事實——檔案被手動改過的話版本會說謊，所以狀態一律以指紋判定。沒更新過的 agent 顯示「未知」，不編一個數字出來',
      'feat(agent): 派工選單也會標出落後的 agent——AutoSpin、UAT、腳本化投注、前端錄製四支端點都帶上狀態',
      'note(agent): 派工時顯示但不擋，訊息寫「可能吃不到新功能」不是「會失敗」——落後不一定影響這次要跑的東西，急著測時被擋住更煩（跟 CodeX 討論定案）',
      'fix(agent): 伺服器版本從 src/version.ts 讀，不用 package.json——後者停在 4.21.0，實際已經 4.9x',
    ],
  },
  {
    version: '4.94.2',
    date: '2026-09-02',
    changes: [
      'fix(agent): 「更新程式碼」按下去畫面永遠卡在「更新中…」。v4.94.0 我在 worker 加了一段接收指紋的攔截，卻順手寫了 return，把下面既有那段「回覆前端」的處理整個擋掉——agent 端其實成功了（終端機 19 個檔案全部更新），只有畫面永遠等不到回應',
      'note(agent): 錯不在新功能，錯在加攔截時切斷了既有路徑。同一個 handler 裡對同一種訊息做兩件事時，前面那段不能 return',
    ],
  },
  {
    version: '4.94.1',
    date: '2026-09-02',
    changes: [
      'fix(agent): agent-source-hash.ts 自己也被 agent-runner.ts 靜態 import，卻沒列進「需要重啟」清單——演算法改了不重啟，agent 會繼續用舊算法卻被判成不用重啟',
      'feat(agent): 需重啟清單改成從程式碼推導出來對答案，不再只是一份手寫的 Set。手寫清單跟手動版號是同一個病：有人加了 import 它不會自己跟上，而且不會報錯，只會靜靜把「該重啟」判成「不用重啟」（CodeX review 提醒）',
    ],
  },
  {
    version: '4.94.0',
    date: '2026-09-02',
    changes: [
      'feat(agent): Local Agent 落後時會提示。判斷改用「白名單原始碼的指紋」不是版號——原本那個 AGENT_VERSION 寫死成 2026-05 的字串，從那之後沒動過，而 agent 的原始碼改了很多次，手動版號一定會漂',
      'note(agent): 「需要更新」跟「需要重啟」分成兩種提示，因為下一步不一樣——前者按更新程式碼，後者要重開 agent。update_sources 只寫檔案不重啟，所以會有「檔案是新的、跑的是舊的」這個中間狀態，原本完全看不見（只在 agent 自己的終端機印一行）',
      'note(agent): 需要重啟的判斷依據是 agent-runner.ts 有沒有靜態 import 它，不是看檔名。net-capture.js/pinus-probe.js 名字在 uat-runner/ 底下但被直接 import，要重啟；run-lark-tc-backend.js/toppath-agent.py 每次執行才 spawn，寫完就生效',
      'note(agent): 指紋對「實際 serve 出去的內容」算（含 runner.ts 的 import 改寫）並正規化換行——不然 agent 的副本永遠對不上，會固定顯示需要更新',
      'note(agent): 舊版 agent 沒回報指紋時顯示「版本未知」，不當成最新——當成最新會讓真正落後的 agent 看起來正常',
    ],
  },
  {
    version: '4.93.1',
    date: '2026-09-02',
    changes: [
      'fix(uat): 每次 agent 派工都會出現一行看起來像報錯的「config/backend-test-params.json 讀取失敗」。那個檔案裡是真實帳密、刻意不送到 agent（帳密改走派工訊息帶），所以在 agent 上讀不到是設計如此——但它印在 stderr，畫面上會被標成 ❌',
      'note(uat): 現在分兩種：帳密已從環境變數拿到就印在 stdout 說明來源；連環境變數也沒有才是真的有問題，維持 stderr 警告。把預期內的狀況印成錯誤，代價是讓人習慣忽略錯誤訊息，那比不印還糟',
    ],
  },
  {
    version: '4.93.0',
    date: '2026-09-02',
    changes: [
      'fix(uat): 網路面板「訊源」欄改成路徑在上、主機在下。原本整欄都在顯示同一段 origin，被截斷後每一列都是 https://u…，等於零資訊——真正能分辨彼此的是路徑，而它剛好被截掉',
      'note(uat): 根因是 commonOrigin() 全有全無：只在「全部列同源」時才縮短。真實資料 21 筆裡 20 筆同源、1 筆不同，整個機制就失效了',
      'fix(uat): 兩張網路表格改成放不下就自動疊成一欄。原本寫死 1.3fr 1fr，面板只有 667px 時訊源欄只剩 110px，最長的路徑光文字就要約 300px，會逐字斷行比原本截斷還難讀',
      'feat(uat): API 呼叫清單改成最新的排在最上面',
      'note(uat): 跟多數列同一個主機就淡化，不一樣的才標色——整欄都一樣時，不一樣的那筆才是要注意的',
    ],
  },
  {
    version: '4.92.0',
    date: '2026-09-02',
    changes: [
      'feat(uat): 補上「未歸戶的自訂 TC」區塊。錄製後另存的自訂 TC 原本存進 DB 就從畫面上消失了——customTcs 這個 state 載入之後 JSX 一次都沒用到，使用者錄了 26 顆積木存成「Test」然後到處找不到',
      'fix(uat): 修掉錯誤文案。原本寫「自訂 TC 跟其他 TC 一起跑」，但執行時只帶掛在真實 Lark TC 上的積木，runner 裡沒有自訂 TC 的概念——寫成會跑比看不到更糟，會讓人以為錄好的積木已經在測了',
      'note(uat): 新區塊可以補歸戶關鍵字、找歸戶對象（列出文字命中的 Lark TC，並標示對方已有幾顆積木避免蓋掉）、刪除。歸戶預設是接在既有積木後面，要取代得二次確認',
      'note(uat): 「不歸戶就直接執行自訂 TC」刻意沒做——Lark 上沒有對應的列，結果沒地方寫回，要先決定結果去處才動得了',
    ],
  },
  {
    version: '4.91.1',
    date: '2026-09-01',
    changes: [
      'fix(uat): 錄製標記選單沒標 data-toppath-recorder-ui，於是標記模式下點選單裡的選項會被當成「標記新元素」——capture 監聽器的 stopPropagation() 讓選項自己的 onclick 永遠不會執行，斷言沒送出、選單沒關，還對選單自己的按鈕又開了一個',
      'note(uat): 使用者看到的是「點一個就會產生第二個」，但真正的後果是標記模式下根本錄不出任何斷言——零斷言的腳本跑起來一定 PASS，跟 v4.41.0 那次是同一種假成功',
      'fix(uat): 同一時間只留一個標記選單；close() 一併解除外部點擊監聽器（原本從選項按鈕呼叫時不會解除，會累積殘留）',
      'note(uat): 回歸測試加在 browser-test 而不是單元測試——後者只驗轉換邏輯，不會真的派發事件走完 capture/target 兩階段，看不到這個問題',
    ],
  },
  {
    version: '4.91.0',
    date: '2026-09-01',
    changes: [
      'fix(uat): 積木路徑收工前自動截一張，補回積木化時掉掉的截圖證據。舊的 builtin 路徑是無條件先截圖再判定，拆成積木後截圖變成要自己加的一顆積木——79 筆有積木的 TC 裡只有 3 筆加了，其餘 76 筆的證據默默不見了。跟 agent 無關，伺服器端跑也一樣',
      'note(uat): 拆解時的基準比對只比了 pass/manual/skip，沒比截圖產出，所以「判定一致」的結論是對的但看不見證據少了。之後做等價重構，驗收條件要包含產出物不只判定結果',
      'note(uat): 已有截圖積木的 TC 不重複自動截——顯式截圖代表作者指定了證據點；MANUAL/SKIP 也不截，那類本來就不上傳；截圖失敗只吞掉不影響判定，它是證據不是斷言',
      'note(uat): 只截一張且就在收工前。stop 模式（預設）失敗時迴圈當場中斷，所以「失敗關鍵點」跟「收工前」是同一個時間點，分開截會得到兩張一樣的圖',
    ],
  },
  {
    version: '4.90.1',
    date: '2026-09-01',
    changes: [
      'fix(uat): Backend UAT 派工到 Local Agent 直接失敗——detect-manual.js 沒在 AGENT_SOURCE_WHITELIST 裡，agent 端 import 當下就炸（Cannot find module）。這個檔案是 v4.52.0 新增的，當時漏了加進白名單，隔幾天真的派工才爆出來',
      'feat(uat): 新增 scripts/ui-checks/agent-source-closure.mjs——從 agent 實際會 spawn 的進入點做 BFS 算相依閉包，跟白名單比對。這類漏檔已經發生兩次（net-capture/pinus-probe 那次、這次），而且症狀只出現在 agent 的 stderr，server 端完全看不出原因',
      'note(uat): 守門已驗證在修正前的版本上確實抓得到這個缺檔，不是裝飾用的檢查',
    ],
  },
  {
    version: '4.90.0',
    date: '2026-09-01',
    changes: [
      'feat(autospin): 對帳歷史紀錄新增「狀態」欄（正常／不完整／查詢失敗）。畫面上雖然已經會顯示紅色警告，但失敗那次照樣被存進歷史，之後回看只剩「後台 0」——跟剛修好的問題一模一樣，只是晚一步才發生',
      'note(autospin): 既有紀錄一律顯示「—」不是預設成「正常」。那些列是加這欄之前跑的，我們不知道當時成不成功，標成正常等於幫過去的資料做出沒有根據的宣稱',
      'note(autospin): 這個工具沒有匯出功能，歷史紀錄就是結果被帶離現場的唯一路徑（CodeX review 提醒 partial 結果不要被誤用）',
    ],
  },
  {
    version: '4.89.0',
    date: '2026-09-01',
    changes: [
      'fix(autospin): 後台對帳的「測試連線」會謊報成功。fetchBackendRecords 失敗時是回空陣列不是拋錯，所以 token 沒有／登入失敗／權限不足通通被說成「連線成功，測試查詢回傳 0 筆」——這不只是沒幫助，是主動把排查引到錯的方向',
      'fix(autospin): 「查詢失敗」跟「這段時間真的沒資料」原本在畫面上長得一模一樣。現在失敗會在摘要上方顯示警告，說明是哪一種失敗（沒設定／token 失效／後台錯誤碼／網路），並帶出代碼與頁數',
      'note(autospin): 抓到一部分才失敗時照常比對但標成「資料不完整」（跟 CodeX 討論定案）——已抓到的仍有診斷價值，但不標示的話會有人拿不完整的資料下結論。partial 用黃色、failed 用紅色，兩種嚴重度分開',
      'note(autospin): 後台原始錯誤訊息只進 server log，前端只拿受控文字——外部系統的訊息可能含內部欄位、路徑或帳號資訊',
      'fix(autospin): auto_login 這個 key 在兩張設定表裡都不存在（永遠 undefined），但 fetchBackendRecords 當它預設開、測試連線當它預設關——同一組設定下測試連線比實際查詢還弱。統一成預設開',
      'fix(autospin): 「完全沒設定過」跟「帳密不對」改成分開的訊息。兩者下一步完全不同，先前都回「請確認帳密」，在全新環境上等於把人導去檢查一組還不存在的帳密',
    ],
  },
  {
    version: '4.88.0',
    date: '2026-08-31',
    changes: [
      'feat(autospin): 定時彙總報告新增「延遲推定完成」。原本 8 秒內收不到任何訊號就固定記成「不確定」，但那一局常常只是結算晚到——現在下一次 spin 前若觀察到 coin 更新，就把它改判成延遲推定完成',
      'note(autospin): 刻意不併進「完成局數」（跟 CodeX 討論定案）。__coinUpdatedAt 是任何一則帶 coin 欄位的 pinus 訊息都會更新，route 與 reason 都沒過濾，只能證明「這段期間曾經有 coin 更新」，證據等級低於 8 秒內收到的結算。併進去會讓完成局數從確定訊號變成混合訊號，而且改版前後不可比',
      'note(autospin): 只補上一筆不做待判佇列。一次 coin 更新無法歸屬到特定某一局，連續多筆 unknown 時拿它去分配只會做出更精緻的錯覺；而補判點是「每次 spin 前檢查上一筆」，所以連續 unknown 也不會漏判',
      'note(autospin): 距離點擊超過 30 秒、或中間卡過 FG/JP 等待與 fallback bonus，一律不補判——那段一定有派彩造成的 coin 更新，拿它補判會把派彩誤記成上一局的結算',
    ],
  },
  {
    version: '4.87.1',
    date: '2026-08-31',
    changes: [
      'fix(xianxia): 靈氣進度條在低百分比時左端是方角不是圓弧。中段是一張硬邊矩形貼圖，本來靠 border-radius 裁成膠囊，但圓角半徑會依元素尺寸等比縮小——3px 寬時只剩約 1.5px，等於沒有圓角；而 cap 素材左端是漸變的，遮不住底下那塊全高的不透明矩形',
      'note(xianxia): 修法是 padding-left + background-clip: content-box，讓中段完全不畫在最左邊 6px，左端一律交給 cap。極窄時中段內容框寬度是 0，只剩 cap，自然就是圓的',
      'note(xianxia): 順手把 cap 的 z-index 提到 tail 之上。tail 的 left 是 calc(100% - min(11.25px, 100%))，fill 夠窄時會算成 0，41.25px 寬的 tail 會蓋住 23.5px 的 cap',
      'note(xianxia): 這個只在 0.5%~2% 這個窄帶出得來（真實案例：靈脈壓力 4 req/min → 1%）。本機當下 req/min 較高、fill 有 47.9px，照當下數值看重現不出來——要掃過寬度才驗得到',
    ],
  },
  {
    version: '4.87.0',
    date: '2026-08-31',
    changes: [
      'fix(autospin): 後台對帳的字在深色底上讀不到。摘要列是淺灰字（#cbd5e1）配近白底（#f1f5f9），對比只有 1.36:1——WCAG 對內文的最低要求是 4.5:1，等於看不見。異常明細是深褐字配深底 1.60:1、歷史表的 0 值 1.42:1。現在分別是 10.01 / 8.04',
      'note(autospin): 根因是這個分頁整份是淺色主題時代寫的，全站換深底之後從沒更新。同一頁還有 3 條近白色（#e5e7eb）表格框線、3 個亮藍/亮綠色塊，一併換掉',
      'feat(autospin): AutoSpin 頁補上普通版／修仙版差異。這頁原本完全沒有接 themeMode，兩版看起來一模一樣；先前的些微差別只是 xianxia-complete.css 的全域規則意外掃到，不是設計出來的',
      'note(autospin): 皮膚只換標題用詞與字體（對帳結果↔◈勘帳結果、比對明細↔逐局明細、執行對帳↔起帳勘校）。資料欄位用詞兩版完全相同——相符／掉單／僅後台有／查詢區間／機台篩選 都是剛反映過看不懂才改清楚的，再套一層修仙詞會把可讀性弄丟',
    ],
  },
  {
    version: '4.86.0',
    date: '2026-08-31',
    changes: [
      'feat(autospin): 後台對帳改成雙向。原本只從前端紀錄那一側迭代，所以前端 0 筆時清單完全是空的——摘要寫「後台 34 筆」但畫面一筆都沒有，看起來就像壞掉。現在後台有、前端沒有的也會列出來（含局號）',
      'note(autospin): 「掉單」跟「僅後台有」分開算。前者是前端有後台沒有＝真的問題；後者在 AutoSpin 沒跑的期間本來就會有（真人玩家的紀錄），混成一個「未匹配」會讓人看到 34 就以為有 34 筆異常（跟 CodeX 討論定案）',
      'note(autospin): 「僅後台有」用中性灰不用紅色。紅色只留給真正的掉單，不然警示色會失去意義',
      'feat(autospin): 前端 0 筆時主動顯示說明，不讓使用者自己從「34 筆但沒有異常」去推是不是壞了',
      'fix(autospin): 歷史紀錄欄名改清楚——「機台」顯示「全部」其實是篩選條件不是機台名，改成「機台篩選／不限」；「範圍」改成「查詢區間」。使用者原話：「機台寫全部根本看不懂，範圍的用意也看不懂」',
      'fix(autospin): 預設日期快捷沒有同時填入日期，導致一載入頁面按「執行對帳」完全沒反應——請求根本沒發出去，只有一行容易錯過的小字。按鈕看起來是選中的但 state 是空的',
    ],
  },
  {
    version: '4.85.1',
    date: '2026-08-31',
    changes: [
      'fix(autospin): 後台對帳查不到資料。根因是這工具原本完全沒有設定——它自己的 reconcile_config 表是空的，所以連 base_url、帳密、token 都沒有，自然查不到也登入不了。v4.85.0 改讀共用設定之後就通了，實測回傳 34 筆、跟後台畫面一致',
      'fix(autospin): 共用設定的 key 是 snake_case（osm_channel_id），但程式讀的是 camelCase（cfg.channelId），不轉換的話永遠 fallback 到寫死的 873。OSM 剛好就是 873 所以看不出來，但 GCP 會靜默查到別的渠道（應為 892）',
      'fix(autospin): 後台查詢的 catch 原本是 `catch { break }`，把所有例外靜默吞掉、回 0 筆且不留痕跡；非 20000 的錯誤碼也會被當成「沒資料」。兩者都補上 log——這正是「後台明明有 34 筆卻回 0」查不出原因的障礙之一',
      'note(autospin): 參數格式不是問題。實測用新 token 時「空白分隔」與「ISO UTC」、dateTimeType 0 與 1，四種組合都回 total 34，所以這支端點兩種格式都吃',
    ],
  },
  {
    version: '4.85.0',
    date: '2026-08-31',
    changes: [
      'feat(autospin): 後台對帳整塊手填的「後台 API 設定」換成選環境（OSM／GCP）。原本要填 Base URL／Origin／Token／Channel／Player Studio ID／登入帳密，但那份設定 Meter／DayCount 早就有一份完整的、值還一模一樣，而且兩邊打的是同一組 API',
      'note(autospin): 它自己的 reconcile_config 表實際上是 0 筆——從沒被存過。等於使用者被要求重填一份已經存在的設定，填了才會發現沒人存過',
      'feat(autospin): 日期改成快捷（今天／昨天／近 7 天／自訂）＋ 真正的日期選擇器，預設昨天。原本是純文字框要自己打「2026-04-06 00:00:00」，格式錯了也不會有人提醒',
      'note(autospin): 近 7 天會標示「資料量大，查詢會比較久」——這種後台 game record 對帳日常排查多半是某一天，長範圍是事故追查才用（跟 CodeX 討論定案）',
      'fix(autospin): 環境有確實串進請求與「測試連線」。只做下拉不帶進 API 的話，選了 GCP 卻永遠在測 OSM，會給出「連線正常」但根本沒測到要用的那組',
    ],
  },
  {
    version: '4.84.0',
    date: '2026-08-31',
    changes: [
      'feat(autospin): 執行監控頁的執行日誌上方新增三路對帳摘要，不用再跟對帳分頁來回切。點摘要跳原分頁；有異常的機台會列在右邊，點了跳過去並聚焦那一台',
      'note(autospin): 放日誌上方不放右欄（CodeX 判斷）——右欄是「觀察輔助資訊」，左欄才是跑測試時的主流程，而對帳摘要本質上是「本次執行的健康度」。而且右欄已經有三個面板、之前才因為擠爆修過一次，再塞一個會重演',
      'note(autospin): 顏色只標異常。全部相符時保持中性，不然一排彩色 chip 反而看不出哪一台要處理',
      'fix(autospin): 對帳狀態原本只在「三路對帳」分頁輪詢，所以摘要列放到執行監控後會永遠顯示「尚無資料」。這個 bug 在本機看不出來——本機真的沒有比對資料，「尚無資料」剛好也是正確顯示，只有餵合成資料驗非空狀態才抓得到',
    ],
  },
  {
    version: '4.83.0',
    date: '2026-08-31',
    changes: [
      'feat(autospin): 報告把「按了幾次 SPIN」跟「跑了幾局」拆開。實體機台上按 SPIN 可能落在動畫中或 FG/JP，那一下不會起局，但原本 spin_count 照樣 +1——所以「spins 90（ok 90，100.0%）」其實是按了 90 次，不是跑了 90 局',
      'feat(autospin): 依 do_spin() 的結束訊號分四類：完成局數（coin_update，有 moneyNtc 結算）／疑似完成（button_disabled_toggle，局跑過但缺結算證據）／不確定（timeout_8s）／未起局（spin_rejected）',
      'note(autospin): 疑似完成一定要單獨列，不能跟未起局併一起。前者有「按鈕 disabled→enabled」的狀態轉換證據（局跑過了），後者是伺服器直接拒絕（根本沒起），兩者相反，併起來會低估局數',
      'note(autospin): 疑似完成變多本身就是訊號——代表 moneyNtc 收不到，那正是熱更新後 pinus 補丁失效的典型症狀（v3.90.x 那批問題）。合併掉就看不到這個早期警訊',
      'note(autospin): ok% 已拿掉。它是「非拒絕 ÷ 按鈕次數」，但 button_disabled_toggle 跟 timeout_8s 都不等於成功跑一局卻都被算進 ok；而且「ok」聽起來像品質判定，實際只是結束原因。一個百分比蓋不住四種狀態（跟 CodeX 討論定案）',
    ],
  },
  {
    version: '4.82.0',
    date: '2026-08-31',
    changes: [
      'feat(autospin): 定時彙總報告的 errcode 從「只有次數」升級成「影響結論」——每個 errcode 現在會顯示扣款疑慮幾次、最長多久才恢復、伺服器自己怎麼描述這個錯誤。開發問「對玩家有什麼影響」時可以直接回答',
      'note(autospin): 影響資料其實一直都抓得到，只是沒被綁在一起——get_last_spin_err() 早就存了 errcodedes、do_spin() 早就回傳 balance_before/after，但報告只留了一個計數器。這版把它們綁成一筆現場快照',
      'note(autospin): 餘額前後是關鍵。它把錯誤分成三種嚴重度完全不同的情況：扣了沒轉成（玩家真損失，要查帳）／沒扣沒轉成（按了沒反應，重按就好）／扣了也轉成（errcode 無害）。原本的計數器完全分不出來',
      'note(autospin): 查帳採「異常升級」不是每筆都查（跟 CodeX 定案）——只有扣款疑慮、餘額讀不到、或超過 30 秒沒恢復才標記 needsReconcile。熱更新期間本來就會有一堆預期內的錯誤，全部打成查帳事件等於沒有訊號',
      'note(autospin): 快照分兩層存：Discord 只出統計結論（訊息會爆），本機保留最近 300 筆完整快照',
    ],
  },
  {
    version: '4.81.2',
    date: '2026-08-31',
    changes: [
      'fix(xianxia): 進度條數值很小時，尾端靈氣會戳出軌道左邊。tail 原本用 right:-30px 定位，左緣永遠固定在 fill 右緣往左 11.25px（寬 41.25 − 外凸 30），fill 一旦比 11.25px 窄就會往左跑出去——實測 0% 凸 11px、1% 凸 8px',
      'note(xianxia): 改成用 left 定位並以 min() 把重疊量夾在 fill 自己的寬度內。fill 夠寬時照樣重疊 11.25px 讓接縫順，很窄時重疊量自動縮到最多貼齊 fill 左緣',
      'note(ui-checks): 新增 bar-overflow-check.mjs 攔截 dashboard summary 塞 0/1%/3%/60% 四種寬度一次驗。⚠️ 這支第一版在 CSS 改用 left 定位之後給出假的全綠——它只讀 right、拿到 auto 變成 NaN 再退成 0，算出一個看起來正常的假位置。量測工具本身也要跟著改動驗一次',
    ],
  },
  {
    version: '4.81.1',
    date: '2026-08-31',
    changes: [
      'fix(xianxia): 修仙版 CSS 加上版號查詢字串，改版後不會再拿到快取的舊樣式。這支放在 public/ 所以檔名沒有 content hash（Vite 只對打包進 bundle 的資源加 hash），而伺服器回 Cache-Control: max-age=14400——改了 CSS 之後已經開過網站的人最多 4 小時看不到新樣式',
      'note(xianxia): 症狀很難聯想：JS 是 hash 檔名所以立刻更新、CSS 卻是舊的，畫面變成「新功能都在、但樣式停在上一版」。2026-08-31 正式站合併後實際踩到——中文徽章/金色數字/修為都上了，只有進度條還是舊的扁平色塊',
      'note(xianxia): CSS 裡面 url() 引用的圖片仍是固定檔名，之後如果原地換掉同名素材一樣會遇到快取。真的要換內容時建議改檔名，不要原地覆蓋',
    ],
  },
  {
    version: '4.81.0',
    date: '2026-08-31',
    changes: [
      'fix(permissions): 權限頁的三筆 Jira 權限收成一筆「Jira 批量工具」。原本「批量開單（QA 模式）」「批量開單（PM 模式）」「批次更新票」在 canAccess() 裡是 OR、而且都指向同一頁——關掉其中一個沒有任何效果，等於給管理員三個假開關',
      'note(permissions): 合併規則是 OR 不是挑一個。實際資料裡 jira-update 對 pm 是 0，單留它會當場撤掉 PM 的存取權而且沒人會發現是這次造成的。OR 保證每個角色改動前後的實際存取結果完全一樣',
      'note(permissions): 原本有一段反方向的 migration（把 jira 拆成 jira-qa + jira-pm，PM 模式時代寫的）已刪除。留著會跟新的合併互相推翻——插入的 jira 列會在下次啟動被拆回去，而且不會有任何錯誤訊息',
      'note(permissions): 舊 key 的 DB 資料保留不硬刪，但已從 ALL_PAGE_KEYS / PAGE_META / canAccess 移除，不再參與判斷。逐工具權限（頁內 4 個分頁各自 gate）範圍大得多，要做該獨立一版',
    ],
  },
  {
    version: '4.80.2',
    date: '2026-08-30',
    changes: [
      'fix(uat): 網路監測兩張表的網址不再被截斷。做法不是加寬欄位，而是把每一列都重複的 origin 抽出來只在表格標題旁寫一次，每列只留路徑——實測 origin 佔整串網址 50%，被截掉的正好是唯一有區別、也唯一有用的 endpoint 名稱',
      'note(uat): 只有全部列同源時才抽。混到不同 host 時抽掉會讓人分不出哪一筆打去哪裡，那種情況維持完整網址繼續截斷。滑鼠移上去的 title 一律仍是完整網址',
    ],
  },
  {
    version: '4.80.1',
    date: '2026-08-30',
    changes: [
      'fix(uat): 日誌自動捲動不再把整頁一起拉走。scrollIntoView 少了 block:nearest，預設值會連視窗一起捲——日誌以前在頁面最底下所以看不出問題，v4.79.2 搬到第一屏之後，每來一行日誌就把整頁往下拉 760px，等於把使用者從剛搬上來的日誌旁邊拖走',
      'chore(ui-checks): 新增 uat-run-preview.mjs——攔截 SSE 餵合成資料，可以看到「執行中」的畫面而不用真的跑一次（真的跑會用真實帳密登入 CP/NC 後台，UAT_DRY_RUN 也只保證不寫 Lark）',
    ],
  },
  {
    version: '4.80.0',
    date: '2026-08-30',
    changes: [
      'feat(uat): 「編輯術式計畫」改成彈框開啟。原本是在左欄裡往下展開，整包動作列＋模板清單接在說明文字後面，把欄位拉得很長；而它是「管理／編輯」的情境，跟旁邊「本次要跑什麼」的閱讀動線本來就該分開',
      'note(uat): 一定要用 createPortal 掛到 body——這個版面的祖先有 backdrop-filter，會把 position:fixed 困在容器裡，不走 portal 的彈框會被裁掉。這頁的積木編輯器與風險佇列彈框都是為了同一個原因用 portal',
      'note(uat): 按鈕文字不再在「編輯／收起」之間切換——彈框一開就蓋住那顆按鈕，切換後的文字根本看不到',
    ],
  },
  {
    version: '4.79.4',
    date: '2026-08-30',
    changes: [
      'fix(uat): 「編輯術式計畫」從左欄最底下移到標題列右上。它原本在清單＋說明文字之後，位置最不顯眼，而它是這一欄唯一的入口動作',
      'note(uat): 標題列本來就是 flex + space-between、右邊留著空插槽（先前因為插槽是空的才被改成 display:block），按鈕搬進去剛好補上，還原成 flex 即可，不用新增版面結構',
    ],
  },
  {
    version: '4.79.3',
    date: '2026-08-30',
    changes: [
      'fix(uat): 修正 v4.79.2 造成的模組卡片跑版——卡片被壓成 31px（內容需要 67px），副標被切掉、看起來互相重疊',
      'note(uat): 根因是 flex 捲動容器的經典陷阱：.uat-backend-module-list 是 flex column，子項預設 flex-shrink:1，容器一有 max-height 瀏覽器會先把子項壓扁再考慮捲動。max-height 與 flex-shrink:0 是一組，不能只加一個',
      'note(uat): 線索本來就在量測數字裡——限高後清單 scrollHeight 只有 497，而限高前內容是 995。內容沒有溢出而是被壓縮了。當時只確認「可以捲動 ✅」就過關，沒追問這個落差',
    ],
  },
  {
    version: '4.79.2',
    date: '2026-08-30',
    changes: [
      'fix(uat): 執行日誌與網路量測搬到三欄之前。原本在最下面，實測日誌頂端在 y=1580、要捲 580px 才看得到——而那正是跑測試時最需要盯的東西',
      'fix(uat): 模組清單加上高度上限 460px ＋ 內部捲動。它原本沒有上限、實測長到 995px，而三欄是 grid 同列、高度會被最長的那欄綁架，整排被撐到 1234px，中間那欄因此空了 724px',
      'note(uat): 頁面總高 2007px → 1848px。三欄從 1234 降到 1074，但**沒有降到預估的 655**——因為現在最高的變成執行設定欄（表單本身 803px）。要再降就得連表單一起限高，那會讓填表變成在小框裡捲，這版沒做',
      'note(uat): 積木編輯器其實是彈框（role=dialog）不是頁面區塊，所以「擺在積木上面」實際上是指「移到工作台上方」——從 JSX 讀順序會判斷錯，要實際量',
    ],
  },
  {
    version: '4.79.1',
    date: '2026-08-30',
    changes: [
      'fix(xianxia): Jira 批量開單／評論／修改／更新狀態這 4 個工具的進度條，先前在修仙版下是原封不動的藍色——它們是行內樣式寫死 #3b82f6、完全沒有 class，所以 CSS 主題碰不到。加上 class 後改成青玉漸層',
      'note(xianxia): 也因為沒有 class，我第一次用 class 掃描全站進度條時完全掃不到這幾條。全站共有 10 處這種行內寫死顏色的進度條，另外 5 處（GS 統計／OSM 版號同步／UI 截圖的三色狀態條）這版未動——UI 截圖那三條是綠/橘/紅的語意色，不該被統一成青玉',
      'note(xianxia): 覆寫必須用 !important——行內樣式優先權高於 class，不加會靜默失效。而且這幾條只有真的在跑批次時才看得到，失效可以很久沒人發現，所以另外寫了驗證腳本（注入同結構元素比對 computed style，不用真的跑批次去建 Jira 單）',
    ],
  },
  {
    version: '4.79.0',
    date: '2026-08-30',
    changes: [
      'feat(xianxia): 新增「修為」系列——側邊欄境界徽章旁多一個依累計操作次數變化的副稱號（閉關中／勤修／破境在即），下方多一條今日功課進度（3 次吐納／5 次小周天／10 次大周天）',
      'feat(xianxia): account_cultivation.total_actions 這個欄位存在很久但從來沒被寫入過（全部帳號都是 0，程式裡零處寫入），這版把它接上',
      'note(xianxia): 境界規則完全沒動，仍然只看累計登入天數。跟 CodeX 討論定案第一版不動——境界現在等於資歷，突然改成看工作量會讓既有排名跳動，管理員可手動調天數那個功能也會變得語意矛盾',
      'note(xianxia): 修為累加掛在 addHistory() 不是全站 middleware。middleware 每支已登入 API 都會過，包含 Dashboard 每 30 秒輪詢與 heartbeat——光開著網頁不做事一天就 ~2880 次，修為會變成「開著網頁的時間」。掛在 addHistory 的定義剛好是「有留下操作歷史才算一次」，40 個呼叫端都不用動',
      'note(xianxia): 修為記在 cookie 認證的帳號上（RequestContext 新增 authEmail），不是 addHistory 的 operatorKey——後者來自 ctx.user 吃得到 header，等於可以把修為記到別人頭上（跟 v4.10.0 收緊 Jira 身分邊界同一類問題）。背景工作沒有登入身分，自然不計入',
      'note(xianxia): 今日次數存在 account_cultivation 而不是從 operation_history 回算——那張表的 operator_key 來源不同，而且 7 天會被清',
    ],
  },
  {
    version: '4.78.0',
    date: '2026-08-30',
    changes: [
      'feat(xianxia): 進度條改用 CodeX 的圓弧三段素材——左端圓弧 / 中段可平鋪 / 右端靈氣發散，全部是動畫 WebP。條身從 3px 提到 12px（3~5px 下素材只剩一條淡線，等於白貼）',
      'feat(xianxia): 進度條每次進到 Dashboard 都從 0 長出來。首次渲染沒有前一個寬度可比對，CSS transition 不會觸發，所以要先畫一次 0% 下一幀才給目標值；兩層 rAF 缺一不可，同一幀內改值會被合併成一次樣式計算',
      'fix(xianxia): 進度條改回圓弧條狀。不能用 overflow:hidden 裁圓角——尾端發散是要往外溢出的絕對定位偽元素，會被一起裁掉。改用 border-radius，背景圖會被圓角 border-box 裁掉而偽元素不受影響',
      'note(art): 切 atlas 不能假設是規則格線——生成模型排出來的精靈大小間距都不一致（mid 300~335、tail 334~354），按 rows/cols 均分會切歪。用 alpha 投影偵測實際邊界',
      'note(art): 分離精靈的門檻不能用 128——實測 tail 那列會量到 5 段，其中 17px 的間隙其實是同一張圖內部的空隙，等於把一張圖切成兩半。降到 32 才穩定',
      'note(art): atlas 裡精靈間距只有 30~36px，光暈本來就跨到隔壁，切圖門檻再低都會切到——完美分離做不到。改用外緣羽化讓被切處淡出，邊界殘留 alpha 從最高 78 降到 ≤5',
      'note(art): mid 刻意不羽化上下緣。它要填滿整條軌道，留透明邊會讓軌道底色透出來變成黑邊（第一輪踩過，成因是裁切留太寬讓靈氣只覆蓋 44% 高度）',
      'note(art): 三段是分開生成的，色調不同、直接拼會在接縫處出現色差方塊。要色調對齊＋內側羽化才接得順',
      'note(art): 補幀是相鄰幀交叉淡化，不是真的重繪中間動作——變化大的地方會像疊影。CodeX 一組只給 4 幀，補到 24 幀',
      'note(art): 動畫烘在 WebP 裡，CSS 停不掉也調不了速度。prefers-reduced-motion 只能整組換成靜態圖並隱藏兩端',
    ],
  },
  {
    version: '4.77.0',
    date: '2026-08-30',
    changes: [
      'feat(xianxia): 修仙感原本只做在第一屏，往下捲一屏就變回一般深色後台。這版補上縱深：數據卡數字改金色襯線、角飾補上右下角（先前只有左上一道，單邊看起來像沒畫完）、表頭改襯線、徽章改方角印章樣式',
      'feat(xianxia): 徽章文字中文化——LIVE/SESSION/LOW/WATCH/HIGH → 在線/在冊/安穩/留意/亢盛。卡片標題已經寫「靈脈負荷」，旁邊卻掛英文縮寫，同一張卡裡兩種世界觀在打架。判定門檻完全沒動，只換顯示文字',
      'feat(xianxia): 資源面板改「中文主標 + 英文小字」（丹爐負載 Server RSS）。英文刻意不翻掉——那是查問題時要用的名字，翻掉會跟 log/文件對不起來',
      'feat(xianxia): 進度條改靈脈式——細線 + 刻度 + 端點會呼吸的金菱（吐納）。原本是 8px 圓角膠囊實心填充，那是 Material 的語彙，跟「靈脈負荷」這個詞完全不搭。已加 prefers-reduced-motion',
      'note(xianxia): 徽章字距用 .07em 不是 .14em——字距是中文排版手法，套在拉丁字上會變形，實測「0 running / 0 queued」在 .14em 下明顯被撐開',
      'note(xianxia): --green/--yellow/--indigo 這三個進度條修飾類別是「每列固定一色」不是嚴重度（Server 恆綠、Worker 恆黃），所以既有那條統一成青玉的規則是對的，沒有「還原成三色」',
      'note(xianxia): 刻意沒做「超過門檻改成脈動」——markup 裡沒有門檻狀態，要做得先有那個訊號，那是資料層不在純樣式範圍',
      'note(xianxia): CodeX 生成的靈氣貼圖實測後不採用於常駐進度條——3~5px 高度下只剩一條淡線，要 14px 以上才看得出質感，為此加高會讓素材反過來主導版面。素材保留給強調態/儀式態',
    ],
  },
  {
    version: '4.76.0',
    date: '2026-08-30',
    changes: [
      'fix(xianxia): 修仙版整份 CSS 都在用 --xx-serif（Noto Serif TC），但先前從來沒有任何地方載入這個字體——有裝的機器看起來是對的，沒裝的會掉到新細明體，等於每個人看到的修仙版不是同一個東西。改成跟主題一起掛 Google Fonts，普通版不載',
      'fix(xianxia): h1 的 font-weight 從 760 改成 900。Noto Serif TC 沒有 760 這個實體字重，瀏覽器是拿 700 合成假粗體，大字級下邊緣會糊（App.css 那條 .dashboard-intro h1 是普通版漸層標題用的，選擇器要同樣具體才蓋得掉）',
      'fix(xianxia): button/input/select/textarea 補上 font-family: inherit——表單控制項不會繼承 body 字體，先前實測是 Arial，連中文 fallback 都沒有',
      'fix(xianxia): h2/h3 與區塊標題改用襯線。先前只有 h1 是襯線，往下捲一屏襯線的氣質就消失了',
      'chore(ui-checks): 新增 xianxia-typography.mjs 量測實際生效的字體',
      'note(ui-checks): 判斷字體有沒有真的載到，getComputedStyle 跟 document.fonts.check() 兩種都會給假答案——前者不管載沒載到都回報同一個名字，後者對本機字體一律回 true（實測連 Windows 上不存在的 Songti TC 都回 ✅）。可靠的是用 canvas 量文字寬度比對',
    ],
  },
  {
    version: '4.75.1',
    date: '2026-08-30',
    changes: [
      'fix(ui): 清掉先前移除 emoji 時留下的孤立單字標籤——AutoSpin 戰績的「警」改成「（異常）」、機測狀態的「警」/「訊」改成「警告」/「未知」（順帶把還是符號的「⏭」改成「略過」）、Jira 帳號 PIN 鈕的「鎖」/「啟」改成「已鎖」/「未設」',
      'fix(knowledge): 類型徽章加 nowrap 不再斷行；快取狀態的「 警」改成「（已過期）」；分類數字改用 inline-flex 置中，不再偏下',
      'chore(ui-checks): 新增 orphan-glyph-scan.mjs 掃這類殘骸，並分成「畫面上看得到」與「只在字串裡」兩層——後者多半是欄位名或 log 關鍵字，混在一起看會有 100 多筆雜訊而失去意義',
      'note(ui-checks): 掃描器自己會先用已知樣本驗三條 regex——它的 regex 被 shell 吃掉反向參照三次，每次症狀都是「安靜地回報乾淨」，而那正是最難察覺的失敗方式。驗不過就直接 exit 2，不准輸出「沒問題」',
      'note(ui-checks): 這輪第一次跑回報「沒有可疑」是假的；修好 regex 後同一份程式碼掃出 103 處。工具說乾淨不等於乾淨',
    ],
  },
  {
    version: '4.75.0',
    date: '2026-08-30',
    changes: [
      'feat(uat): 風險佇列改成設計圖版本——每欄固定顯示 5 筆、三欄等高，超出的用「查看全部 N 筆」壓縮成一行連結',
      'feat(uat): 新增查看全部彈框，逐筆完整顯示失敗原因；標題列另有「查看全部」把三類合在一起看',
      'note(uat): 等高是重點——全部攤開的話待人工那欄會拉很長、另外兩欄空著，一眼看過去反而看不出三類的比重',
      'note(uat): 不用「…另有 N 筆」那種寫法——那句話沒有出口，使用者知道還有卻不知道去哪看',
    ],
  },
  {
    version: '4.74.0',
    date: '2026-08-30',
    changes: [
      'feat(uat): 版面照設計圖重排——行動列跨頂、下面三欄（模組計畫／總覽＋風險佇列／執行設定）、最下面兩欄（即時輸出｜網路量測）',
      'note(uat): 總覽與風險佇列從「捲到最底」搬到「正中間」。原本要捲到底才看得到這次跑得怎樣，等於資訊在畫面上的位置跟它的重要性相反',
      'feat(uat): 左欄合併成單一「模組計畫」，拖曳排序保留；模組庫與管理動作（新增/還原/錄製/匯出匯入/清空）收到「編輯模組計畫」後面',
      'feat(uat): 本次耗時加進總覽，並顯示跟上一輪比快了還是慢了——變慢往往比失敗更早出現，是退化最早的訊號',
    ],
  },
  {
    version: '4.73.0',
    date: '2026-08-30',
    changes: [
      'feat(uat): 新增「風險佇列」——失敗的測試／需人工確認／Flaky 候選三欄並列，列的是待辦清單不是統計數字',
      'note(uat): 三欄的資料來源刻意不同並各自標明時間範圍：失敗＝這一輪的實際結果、需人工＝靜態分類（跟這輪跑不跑無關）、Flaky＝跨輪歷史。不標的話會被誤以為三個都是這次跑出來的',
      'feat(uat): 覆蓋率三分法顯示在結果區底部：65.29% 機器驗過 ／ 機器驗過 79 ／ 已分類待人工 31 ／ 未涵蓋 11',
      'note(uat): 失敗清單改用執行歷史而不是解析日誌——日誌只有計數，而且正則比對很脆；歷史本來就逐筆存了失敗原因',
    ],
  },
  {
    version: '4.72.0',
    date: '2026-08-30',
    changes: [
      'feat(uat): 新增機器覆蓋率端點，三分法：機器驗過 79 / 已分類待人工 31 / 未涵蓋 11',
      'note(uat): 刻意不壓成單一百分比——把人工判讀灌進 coverage 數字會很好看但騙人（那些機器一個斷言都沒跑），而且單一數字會被優化：把難驗的標成人工判讀反而讓覆蓋率上升',
      'refactor(uat): detectManual 抽成 runner 與 server 共用的模組。各寫一份的話，畫面上算的「需人工」筆數會跟實際跑出來的對不起來，而且那種不一致沒有任何錯誤訊息',
    ],
  },
  {
    version: '4.71.0',
    date: '2026-08-30',
    changes: [
      'feat(uat): 每次執行存成歷史紀錄。原本只寫一份結果檔而且整個覆蓋，所以「這條是一直在壞還是今天才壞」「這次比上次多壞幾條」全部答不出來',
      'feat(uat): 逐筆記錄耗時與失敗原因。以前 pass:false 卻沒說為什麼，事後想分析「這幾條是不是同一個原因」只能翻 log',
      'feat(uat): 新增不穩定測試偵測——最近 N 輪裡有通過也有失敗的才算，MANUAL/SKIP 不列入。歷史不足兩輪時明講算不出來，不回空陣列假裝沒有',
      'fix(uat): TC 整筆炸掉時走 catch，原本那裡沒有記進結果——炸掉的 TC 會從結果裡消失，統計數字對不上而且事後查不到它跑過',
    ],
  },
  {
    version: '4.70.0',
    date: '2026-08-30',
    changes: [
      'feat(uat): 第一屏加上行動列——「開始執行」從 y=1298（要捲兩屏）移到 y=268，並寫明按下去會跑幾個模組、幾筆 TC、跑在哪台機器',
      'feat(uat): 起手三步（選模組 → 選機器 → 執行）會跟著狀態變色，而且按鈕是灰的時候直接寫出原因。以前按鈕 disabled 時畫面上沒有任何地方說明為什麼',
      'feat(uat): 破壞性動作「清空流程」移到最後、用分隔線隔開並改成紅色描邊。刻意不加確認彈窗——那只會養成無腦點確認的習慣',
      'note(uat): 執行設定裡原本那組執行/停止按鈕已移除，全頁只留一顆主要按鈕。兩顆做同一件事會讓人不確定哪顆才是對的',
    ],
  },
  {
    version: '4.69.0',
    date: '2026-08-29',
    changes: [
      'fix(uat): 積木找按鈕時「按鈕」要優先於「連結」。預約頁上有一個跟按鈕同名的 <a>Operation Log</a> 排在前面，混在一起找就會點到連結、面板永遠不會開',
      'feat(uat): 預約「操作日志」拆成積木（先前因為上面那個問題卡住）。積木化累計 79/121',
      'fix(版面): 更新日誌頁改成滿版、拿掉重複的頁面標題（頂欄本來就有顯示）',
      'docs: 補提交視覺風格規範與 UAT 決策紀錄三份文件',
    ],
  },
  {
    version: '4.68.0',
    date: '2026-08-29',
    changes: [
      'feat(uat): 新積木「匯出內容要跟畫面一致」——用某一欄當對照鍵在匯出檔裡找到同一列，比對數值。7 項單元測試，把「畫面沒資料」「檔案沒下載」「真的對不上」分成三種結果，不混成一種',
      'feat(uat): 拆掉 Jackpot Ranking 的匯出比對那筆。積木化累計 78/121，可拆的都拆完了',
      'docs(uat): 剩下 12 筆逐筆寫明為什麼不拆（會改後台資料 2、要真實玩家或交易資料 6、跨頁長輪詢 1、其他 3），另外 31 筆本來就是人工判讀',
    ],
  },
  {
    version: '4.67.0',
    date: '2026-08-29',
    changes: [
      'fix(uat): 8 筆已拆的 TC 用「包含」找按鈕，改成用實測到的按鈕全名精準比對。包含比對會讓「Add」命中「Add Reservation」——驗的是 A、實際通過的可能是 B',
      'note(uat): 每一筆的全名都取自基準跑實際命中的文字，不是用猜的。實測發現「Batch」命中的其實是「Batch Set Jackpot Model」、「Maintenance」是「Server Maintenance」、Jackpot Moment 那顆「Add」是「Add Jackpot Moment」',
    ],
  },
  {
    version: '4.66.0',
    date: '2026-08-29',
    changes: [
      'feat(uat): 新積木「這一欄不能有重複值」，7 項單元測試。「一個遊戲只能配一個視頻」這種規格靠它驗',
      'feat(uat): 拆掉 How To Play 那筆，**按鈕存在與 Game ID 不重複兩件一起拆**——只拆一半會讓覆蓋率變好但驗證變薄。積木化累計 77/121',
      'fix(uat): 積木的導頁補上跟 builtin 一樣的收尾（關掉站台層級的 Warnning 彈窗）。少了這步，積木是在跟 builtin 不一樣的畫面狀態下跑的，比對就沒有意義',
    ],
  },
  {
    version: '4.65.0',
    date: '2026-08-29',
    changes: [
      'feat(uat): 新積木「對話框要打得開」——有些 TC 只要求面板打得開、沒規定裡面該有哪些欄位，硬用既有的欄位檢查會被逼著編一份不存在的規格出來',
      'feat(uat): 對話框積木可以指定「按鈕是圖示沒有文字」——表格每列的 Edit 常常只是圖示，照文字找不到',
      'feat(uat): 再拆 2 筆（Daily Ranking 匯出、EGM List 編輯機台資訊），比對基準一致。積木化累計 76/121',
      'feat(uat): runner 新增 UAT_TC_ONLY，可以只跑指定的幾筆 TC。取基準時不用連帶跑到同組裡會改後台資料的那幾筆',
      'fix(uat): 「預約 → 操作日志」查出是假通過（既有檢查抓到的是一直開著的 Warnning 彈窗），這版先維持原狀不動，另案處理',
    ],
  },
  {
    version: '4.64.2',
    date: '2026-08-27',
    changes: [
      'fix(普通版): 日期／時間輸入框的原生選擇器圖示在深色底上幾乎看不見——color-scheme: dark 原本只寫在修仙版的樣式表裡，普通版拿到的是 light 配色',
      'note(普通版): 補在基礎樣式而不是複製一份到普通版——整個 app 不論哪個版面都是深色底，這條屬於基礎設定，不該只掛在其中一套皮膚上。連帶下拉面板與捲軸也一起正常了',
    ],
  },
  {
    version: '4.64.1',
    date: '2026-08-27',
    changes: [
      'fix(版面): 操作歷史紀錄改成滿版（原本鎖 860px，是全站最窄的一頁），卡片底色也跟其他頁對齊',
      'fix(版面): 順手把同樣有內層寬度限制的圖片刪除驗證（900px）與知識庫（1280px＋自己多加一層 padding）一起改掉',
      'note(版面): 逐頁量過一輪，現在每一頁的內容都填滿可用寬度。更新日誌頁刻意保留 720px——那是長文閱讀頁，拉寬反而難讀',
    ],
  },
  {
    version: '4.64.0',
    date: '2026-08-27',
    changes: [
      'fix(版面): Performance Meter 對帳／Egm DayCount 對帳／系統管理 三頁改成滿版自適應，不再用 maxWidth 鎖成中間一條窄欄',
      'fix(版面): 這三頁的卡片外框與底色沿用其他頁面那一套（#2d3f55 / #10182a），不再每頁自己挑一組',
      'fix(版面): 拿掉頁面裡重複的大標題——頂欄已經顯示頁名與副標了。系統管理頁的 h2 是區塊標題不是頁名，保留',
    ],
  },
  {
    version: '4.63.2',
    date: '2026-08-27',
    changes: [
      'fix(腳本化投注): 勾選框的勾勾偏右下沒對齊方框中心，改成使用者在 DevTools 調好的位置',
    ],
  },
  {
    version: '4.63.1',
    date: '2026-08-27',
    changes: [
      'fix(修仙版): 純文字被誤套上按鈕的漸層底色——CSS 規則用「行內樣式含某個藍色」來抓主要按鈕，但那比對的是顏色不是角色，任何把文字染成那個藍的元素都會中',
      'note(修仙版): 受影響的不只 URL 帳號池的「我的 N」——TestCase 表格裡的 Jira 單號、Local Agent 的步驟編號也被套到。收窄成只吃 button/a/[role=button]，量過：6 個真按鈕全部保留，6 個誤傷全部消失',
    ],
  },
  {
    version: '4.63.0',
    date: '2026-08-27',
    changes: [
      'feat(週報): Discord 提醒逐筆完整列出，不再「…等 N 筆」（使用者要求：省略對他沒有意義）。一個人一個欄位，每行還帶專案名稱',
      'feat(週報): 按下按鈕之後的結果也一樣完整——已送出/跳過/失敗/待處理逐條列，訊息本體只留一行結論',
      'note(週報): Discord 有硬上限（單欄 1024 字、單 embed 25 欄/6000 字、單訊息 10 個 embed），超過會整包被拒、訊息完全發不出去。改成自動切成多個欄位與多個 embed——切的是容器不是內容，不會因此少列任何一筆',
    ],
  },
  {
    version: '4.62.0',
    date: '2026-08-27',
    changes: [
      'feat(週報): 「Jira 標籤歸集」與「P7-005-OSM 每人合併」改成預設勾起（使用者要求）。不開的話 Jira 那段寫進週報的是一串裸單號',
      'fix(週報): 來源 Sheet 的欄位下拉頂穿卡片——原生 select 不設寬度會撐到最長的那個 option，而這份 Sheet 有一欄的欄名長達兩百多字元',
      'fix(週報): 同一個超長欄名做成 chip 會佔滿一整排把其他欄位擠掉，改成截斷＋滑鼠移上去看完整欄名',
    ],
  },
  {
    version: '4.61.0',
    date: '2026-08-27',
    changes: [
      'fix(權限): 「Jira 代理張貼授權」新增時的用途寫死成「批量評論」，畫面上根本開不出「跨帳號讀取」那種授權——但週報撈單要的正是後者。表格早就會顯示兩種用途，只有新增那邊漏掉，所以會出現「開好了、狀態有效、但撈單還是被擋」',
      'note(權限): 兩種用途是分開的，開了一種不會涵蓋另一種——寫入（用他的身分張貼）跟讀取（撈他的單）本來就該分開授權。說明文字補上這點',
    ],
  },
  {
    version: '4.60.0',
    date: '2026-08-27',
    changes: [
      'fix(週報): Discord 那條路少了「頁籤日期式報表」的項目——我原本把它歸類成「手動指派、後端做不到」，但頁面上根本不用人選，全自動載入本來就會自動套給 Eric/Lusa/Siara。那是規則不是判斷，接上去就好',
      'note(週報): 掃頁籤的邏輯（文件寫死、標題抓日期）本來就在後端，這次只是接進 buildWeeklyDraft，沒有另寫一套',
    ],
  },
  {
    version: '4.59.1',
    date: '2026-08-27',
    changes: [
      'chore(週報): 拿掉訊息裡的網址之後，TOPPATH_BASE_URL 在這條路徑上就沒人用了，一併刪掉那行死程式碼——server 的 tsconfig 沒開 noUnusedLocals 不會被抓到，留著會讓人以為週報還需要設它',
    ],
  },
  {
    version: '4.59.0',
    date: '2026-08-27',
    changes: [
      'feat(週報): 定時提醒設定多一個「以誰的身分撈 Jira」，明確指定而不是沿用「誰最後在頁面跑過掃描」——後者會讓授權身分被誰路過決定，畫面上還完全看不出來變了',
      'feat(週報): 只能指定自己；要指定別人需要管理員權限（前端下拉限制＋後端再擋一次，不只靠 UI）',
      'note(週報): 還沒明確指定時畫面會標黃字提醒目前沿用的是誰，不會安靜地用一個看不見的身分去撈',
    ],
  },
  {
    version: '4.58.0',
    date: '2026-08-27',
    changes: [
      'feat(週報): Discord 那條路也會撈 Jira 了，用跟頁面同一套預設帳號（Eric/Lusa/Siara）',
      'feat(週報): 背景撈 Jira 受既有的代理授權機制約束——來源設定記下「設定當下的登入者」當授權者（從 cookie 判定，不吃前端傳的值），撈別人的單要有 jira.read.asOther 授權，沒有就跳過並在訊息裡明講是誰、為什麼',
      'note(週報): 前景頁面為了相容舊流程有 warning 放行的 fallback，背景排程刻意不套用——背景靜默放行比前景危險得多',
      'fix(週報): 提醒訊息拿掉網址（使用者要求），文案改成講按鈕怎麼用',
    ],
  },
  {
    version: '4.57.0',
    date: '2026-08-27',
    changes: [
      'feat(週報): Discord 提醒改由 Bot 發送並帶「確認送出到 Lark」按鈕，按一下就寫進週報表，按完按鈕反灰',
      'feat(週報): 部分送出——能自動判定的先送，需要手動指派或比對不到專案的留著並在訊息裡列出原因，不會因為一筆卡住整週',
      'feat(週報): 防重複用「先搶 unique key 再送」，不是查了再寫（連按/多人按/Discord 重送 interaction 中間會有 race）',
      'feat(週報): 新增 GET /api/weekly-report/submit-preview 乾跑端點——按鈕按下去就真的寫進共用表收不回來，要有不產生副作用的方式先看會送什麼',
      'note(週報): Webhook 仍保留為 fallback。Bot 沒設定或還沒連上時照樣發得出提醒，只是沒有按鈕',
    ],
  },
  {
    version: '4.56.0',
    date: '2026-08-27',
    changes: [
      'refactor(週報): 專案名稱比對、Jira 標籤歸集、P7-005-OSM 合併這幾條規則抽到 shared/，前後端 import 同一份。行為零變化，22 項單元測試守著',
      'note(週報): 這是「Discord 按鈕直接送出」的第一步——後端要算得出跟頁面一模一樣的內容，在 server 再寫一份的話，之後改規則會漏一邊，症狀是送出去的跟看到的不一樣',
    ],
  },
  {
    version: '4.55.0',
    date: '2026-08-27',
    changes: [
      'feat(週報): 定時提醒的訊息附上預覽——掃到誰、幾筆、內容前幾條，以及「幾筆缺專案／幾筆填寫人對不到」這些真正需要開頁面處理的事',
      'note(週報): 這是預覽不是週報本身。專案預設、合併開關、Jira 標籤歸集、手動指派都只在頁面上跑，數字不保證跟最後送出的一樣，訊息裡有寫明',
      'note(週報): Jira 撈單刻意不放進預覽——那要用個人的 Jira token，而身分綁登入 cookie，cron 沒有登入者，不繞過那條邊界',
    ],
  },
  {
    version: '4.54.0',
    date: '2026-08-27',
    changes: [
      'feat(週報): 定時備稿提醒——設定每週幾幾點，到點發一則 Discord 提醒去開週報頁。**不會自動送出**，內容仍由自己確認後按送出',
      'fix(週報): 預設那份來源 Sheet 自動讀表頭時漏存分頁名稱，導致 v4.53.0 的「只用表單名稱」勾選框在它上面顯示不出來',
    ],
  },
  {
    version: '4.53.0',
    date: '2026-08-27',
    changes: [
      'feat(週報): 來源 Sheet 可勾「只用表單名稱，不讀裡面的內容」——這份表不逐列掃描，改成一筆內容就是分頁名稱，手動勾成員套用（可複選）',
      'note(週報): 逐份獨立，勾這份不影響其他份；套用的項目算「手動指派」來源，重跑掃描不會被清掉',
    ],
  },
  {
    version: '4.52.0',
    date: '2026-08-27',
    changes: [
      'fix(uat): 12 筆 TC 原本跑起來是綠的，但一個斷言都沒執行——驗證器只寫了一行提示、沒有任何失敗條件。現在誠實標成「需人工判讀」，每筆附具體理由（要切到別的渠道才比得出來／要真的新增到第 21 筆才知道有沒有擋／需要離線機台當樣本…）',
      'note(uat): 報表上會多 12 筆需人工判讀，但那才是實情——原本那 12 個綠燈會讓人以為這些事情有在測',
    ],
  },
  {
    version: '4.51.0',
    date: '2026-08-26',
    changes: [
      'feat(uat): 「表格列要有這些按鈕」積木可以選擇檢查第一列或每一列。「每一列都可以編輯／刪除」這種規格只看第一列會漏掉後面壞掉的列',
      'feat(uat): 再拆 3 筆（Jackpot Ranking 的上傳／編輯刪除按鈕、Announcement 對話框），比對基準 9/9 一致。積木化累計 74/121',
    ],
  },
  {
    version: '4.50.0',
    date: '2026-08-26',
    changes: [
      'feat(uat): 新增「表格列要有這些按鈕」積木，支援「每個都要有」與「這幾個至少要有一個」（有些頁面是 Hidden 或 Show 二選一）。表格沒資料時預設記警告不擋——沒有列就看不到列上的按鈕，那不是功能壞了',
      'feat(uat): 表格筆數積木補上上限，可以驗「只能新增一個廣告配置」這類規格',
      'feat(uat): 拆掉 5 筆列按鈕與筆數上限類的 TC，比對基準 20/20 一致。積木化累計 71/121',
    ],
  },
  {
    version: '4.49.0',
    date: '2026-08-26',
    changes: [
      'feat(uat): 新增「執行匯出」積木，一顆涵蓋跨三支驗證器的匯出檢查。拆掉 7 筆匯出 TC，比對基準 44/44 一致，積木化累計 66/121',
      'feat(uat): 新增「送出查詢」積木。報表頁要先按 View／Search 送出查詢，匯出按鈕才會出現——兩種按鈕文字都會試，不同報表頁用的不一樣',
      'feat(uat): 匯出時「等不到下載」改記成警告而不是成功。它本來就不是失敗條件（判定不變），但原本記成 ✅ 會讓人以為檔案一定下載好了',
    ],
  },
  {
    version: '4.48.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 自動預約拆掉 4 筆，比對基準 19/19 一致。積木化累計 59/121',
      'fix(uat): 點擊被彈窗遮罩擋住時改用 JS 直接觸發下層元素。後台永遠開著一個警告彈窗，它的遮罩會讓點擊一路等到逾時——既有驗證器全都是這樣繞過去的，積木也要跟上',
      'fix(uat): 開對話框積木新增「在前一步打開的面板裡找按鈕」選項，而且會在所有開著的面板裡找。原本取「最後一個開著的」會拿到那個站台警告彈窗',
      'fix(uat): 按鈕文字改成精準比對優先——「Add」用包含比對會先命中「Add Reservation」',
    ],
  },
  {
    version: '4.47.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 遊戲與後台設定（verifyGameSettingPage）拆掉 11 筆，比對基準 20/20 一致。積木化累計 55/121',
      'note(uat): 其中 4 筆（Sort ID／Name／Param／Type）的 TC 掛在「小額推薦影片」底下，但實際驗的是 Special Entrance Set 頁面的欄位——原本的驗證器是跨頁去查再跳回來，積木直接開那一頁',
    ],
  },
  {
    version: '4.46.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 錄製時點任一筆 API 就直接產生一顆斷言積木——「這支 API 必須被呼叫，而且狀態碼要符合」。只看得到清單的話，使用者還是得自己把「這支應該回 200」翻譯成積木，中間那段轉換正是最卡的地方',
      'feat(uat): 新積木「這支 API 必須被呼叫」，可設狀態碼要求（2xx／指定碼／不限）與至少幾次。網址用 * 當萬用字元，其餘字元照字面比對',
      'feat(uat): 點過來時的預設值分兩種——錄到 2xx 就設成「要 2xx」，錄到非 2xx 則固定成當下那個碼。後者你要的多半是「這裡本來就會這樣」或「這裡不該錯」，預設成 2xx 等於幫你猜',
    ],
  },
  {
    version: '4.45.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 錄製期間即時列出打到的 API（method／狀態碼／耗時／網址），就在「已錄到 N 顆」旁邊。錄製只看得到 DOM 操作，但很多成功失敗根本不在畫面上、在 API 有沒有送出跟回什麼碼',
      'feat(uat): 非 2xx 的請求會標紅——那通常就是最值得下斷言的地方',
      'feat(uat): 網址會收斂成可比對的樣式（拿掉 query、id 換成 *），滑鼠移上去看原始網址。之後要把某筆 API 變成斷言時才不會因為 id 或時間戳而隔天全紅',
    ],
  },
  {
    version: '4.44.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 回寫 Lark 改成勾 PASS / FAIL 兩個新欄位（原本的 UAT測試 欄位保留在表上但不再寫入）',
      'feat(uat): 失敗現在也會回寫了。原本只有通過才寫，沒勾的格子同時代表「測失敗」跟「還沒跑過」，表上分不出來',
      'feat(uat): 勾一邊會清掉另一邊。同一筆 TC 重跑時，上次 FAIL 這次 PASS 不清的話兩個框都是勾的；人工判讀則兩個都清，因為機器判不了既不算通過也不算失敗',
      'fix(uat): 回寫 Lark 失敗以前只印一行 warning，執行結果照樣顯示綠色——欄位型別或權限一有問題就會「畫面全通過、表上什麼都沒寫」而且沒人發現。現在會明顯報錯並在收工時再列一次',
    ],
  },
  {
    version: '4.43.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 子類型篩選從手打改成彈框複選——列出全部 25 個子類型與各自 TC 筆數，可搜尋、可複選、可一鍵全部清除。原本要自己打字，既不知道有哪些可選也容易打錯',
      'feat(uat): 選項來自已載入的 TC 清單（離線快照就有），不用先掃描 Lark 就能選',
    ],
  },
  {
    version: '4.42.1',
    date: '2026-08-24',
    changes: [
      'fix(uat): 按停止之後還在跑。Playwright 預設會攔 SIGTERM 去關瀏覽器，而只要有人攔了，node「收到訊號就結束」的預設行為就沒了——瀏覽器關掉、腳本繼續跑下一筆，每筆都噴 Target page has been closed。現在改成腳本自己接訊號，關瀏覽器後明確結束',
      'fix(uat): Agent 送出停止後多留一手——8 秒內沒結束就強制終止。單筆 TC 可以跑好幾分鐘，訊號也可能被函式庫攔走，沒有這層「停止」會變成「看起來停了但還在跑」',
    ],
  },
  {
    version: '4.42.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 網路監測面板列出實際打了哪些 API——method 徽章（GET/POST/PUT/DELETE 各自顏色）、狀態碼（非 2xx 標紅）、耗時、完整網址。要基於 API 下 pass/fail 之前得先看得到有哪些可以下',
      'feat(uat): 「Subtype 追加篩選」有填值時，執行設定會出現明顯警示說明「模組流程裡其他的都會被跳過」，並提供一鍵清除。這個欄位存在瀏覽器裡會一直記著，忘記填過就會以為「執行模組流程」抓不到設定好的模組',
    ],
  },
  {
    version: '4.41.1',
    date: '2026-08-24',
    changes: [
      'fix(uat): 掃描 Lark TC 後清單顯示的是一串 recordId 而不是任務文字。掃描讀的欄位名寫成「測試項目／任務描述／描述／內容」，但真實欄位叫「任務」——用 134 筆真實資料確認過，前面那四個一筆都沒有值，所以 text 永遠是空字串、畫面只好 fallback 顯示 recordId',
      'feat(uat): 網路監測面板會列出實際打了哪些 API（method／狀態碼／耗時），不再只列超過門檻的。全部都在門檻內時原本整片空白，等於看不到這頁到底打了哪些後端',
    ],
  },
  {
    version: '4.41.0',
    date: '2026-08-24',
    changes: [
      'fix(uat): 錄製的標斷言功能其實一直是壞的。注入腳本在最外層 appendChild，但那個時機 document.documentElement 還是 null，整行拋錯之後所有標斷言的監聽器都沒被註冊——一般操作照錄，只有標檢查條件完全沒反應，所以錄出來的腳本永遠零斷言、跑起來一定 PASS',
      'feat(uat): 錄製視窗右下角新增常駐的「標記模式」徽章，點一下切換，開著時點任何元素都是標檢查條件。不用再依賴 Alt——Mac 鍵盤那顆鍵印的是 option／⌥，而且 Option+click 點到連結會被瀏覽器攔去下載',
      'feat(uat): 錄完可以「另存成新 TC」。原本只能接到既有的 Lark TC，錄一個 Lark 上沒有的新流程只能硬塞給不相干的 TC，會蓋掉那筆原本該驗的東西',
      'feat(uat): 自訂 TC 可以填「歸戶關鍵字」，之後掃到文字命中的 Lark TC 就能一鍵把積木搬過去。歸戶預設是接在既有積木後面不覆蓋，而且會留稽核紀錄',
    ],
  },
  {
    version: '4.40.2',
    date: '2026-08-24',
    changes: [
      'fix(uat): 錄完之後選 TC 的彈框改用 portal，跟積木編輯器一致——這個版面的祖先有 backdrop-filter，position: fixed 會被困在容器裡',
      'fix(uat): 點彈框外面只收起來，不再把錄到的積木丟掉。錄一次要花好幾分鐘，一個誤點就整批消失不能接受；要丟掉得按「捨棄」並確認',
      'feat(uat): 彈框收起來之後，狀態列會出現「選擇 TC（N 顆待放）」把它叫回來——不然錄好的積木等於卡在半空中',
    ],
  },
  {
    version: '4.40.1',
    date: '2026-08-24',
    changes: [
      'fix(uat): 錄製派工出去但 agent 沒接到時，會在 25 秒後明確失敗並說「Local Agent 沒有回應，通常是更新程式碼後還沒重啟」。之前這種情況跟「正在錄但你還沒操作」在畫面上完全一樣，都是「停止錄製（0 顆）」，只能自己去讀 agent 的終端機才知道',
      'fix(uat): 錄製失敗時顯示真正的原因，不再顯示「這次沒錄到任何操作」——那把一個明確的失敗說成使用者自己沒操作',
    ],
  },
  {
    version: '4.40.0',
    date: '2026-08-24',
    changes: [
      'fix(uat): 後台錄製改派工給 Local Agent，瀏覽器會開在你自己的機器上。原本是開在伺服器那台的桌面，從別台連進來完全看不到，但按鈕會變成「停止錄製」看起來像成功——回報的「點了錄製沒反應」就是這個',
      'feat(uat): 錄製會用「執行位置」選的那台 agent；狀態列直接寫出瀏覽器開在哪台機器',
      'feat(uat): 挑不到可用的 Local Agent 就直接擋下並說明原因，不退回伺服器端執行——那條路只會製造看不見的瀏覽器',
      'note(uat): agent 需要按「更新程式碼」再重啟才會有錄製能力（舊版 agent-runner 不認得新的錄製指令）',
    ],
  },
  {
    version: '4.39.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 報表與匯出比對（verifyReportPage）拆掉 19 筆——12 筆搜尋欄位存在 + 7 筆日期篩選元件，比對基準 28/28 一致。積木化累計 44 筆',
      'feat(uat): 新增「元素數量」積木。日期篩選那類驗的是 .el-date-editor 有幾個，不是查標籤文字，既有積木涵蓋不到',
      'note(uat): 元素數量積木的失敗訊息會講明「驗的是 DOM 元素數量」——頁面之後若改成單一 range picker，數量從 2 變 1 但功能沒壞，那時要改的是期待值不是當成功能故障',
    ],
  },
  {
    version: '4.38.1',
    date: '2026-08-24',
    changes: [
      'fix(uat): 更正 v4.38.0 的數字——實際零斷言的 TC 是 0 筆不是 19 筆。那 19 是掃描工具自己的兩個 bug 造出來的：只認 if 開頭漏掉 else if（虛報 11 筆），以及 flags 抽取把訊息字串裡的英文字母也算進去導致 detectManual 的 pattern 被丟掉（虛報 8 筆）',
      'fix(uat): 修好掃描工具。121 筆裡 20 筆先被 detectManual 攔成人工判讀，其餘全部都對得到分支條件——「零斷言不得通過」這條防線是防未來迴歸，不是在修現存破口',
    ],
  },
  {
    version: '4.38.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 內建驗證器跑完但一個斷言都沒執行時，不准判定為通過。之前只要 criticalFails 是空的就算過——驗證器什麼都沒驗也算過，這種綠燈比直接失敗還糟',
      'feat(uat): 新增零斷言掃描工具（server/uat-runner/scan-zero-assertion.mjs）。靜態掃出 19 筆 TC 現在是「跑完什麼都沒驗卻判定通過」，其中 11 筆集中在 Game Setting',
      'note(uat): 這條防線目前只套在積木路徑，舊路徑先不套——一次把 19 筆翻成 FAIL 是測試政策變更，要獨立決定、獨立版號',
    ],
  },
  {
    version: '4.37.0',
    date: '2026-08-24',
    changes: [
      'feat(uat): 內建驗證器可以宣告自己吃哪些參數，編輯器照宣告自動長出表單，單筆 TC 可以覆寫。取值順序是「這筆 TC 填的 → backend-test-params.json → 宣告的預設」，必填缺值會明確說缺什麼，不會拿空值往下跑',
      'feat(uat): 自動預約驗證器的五個寫死值改成可調參數（真實機台號、兩個假值、兩段預期錯誤訊息）。後台文案改了改參數就好，不用動程式碼',
      'feat(uat): 環境相依的參數會標「換環境要重填」。這種值最危險的不是缺，是沿用舊環境的值還測得過——畫面綠燈，驗的卻是一個不存在的東西',
    ],
  },
  {
    version: '4.36.1',
    date: '2026-08-23',
    changes: [
      'fix(uat): 內建驗證器積木收到的引數是錯的，而且兩個錯法都不會報錯、只會靜默通過。第二個引數傳的是截圖檔名（tc12_XXX_YYY）而不是 TC 描述文字，驗證器裡每一條分支比對都不會命中 → 一個斷言都沒跑 → 沒有 criticalFails → 判定為通過。第一個引數 page 在該範圍內根本不存在（參數叫 p）',
    ],
  },
  {
    version: '4.36.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): verifyMeterPage 的 8 筆全部拆成積木（另 2 筆本來就是人工判讀，不動），比對基準 10/10 一致。積木化累計 25 筆',
      'feat(uat): 新增「表單控制項必須有這些」積木——搜尋欄位／勾選框／單選鈕三種來源用同一顆，靠 source 參數切換。Meter 那 8 筆裡有 6 筆是這個形狀，只差來源不同',
      'feat(uat): 新增「表格筆數」積木，預設 warn 不擋——沒資料通常是當下環境沒樣本，不是功能壞了。實測 Meter 兩個頁面目前確實是 0 筆，正確走 ⚠️ 不失敗，跟原本 verifier 的行為一致',
    ],
  },
  {
    version: '4.35.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 積木新增 warn 結果——「查了、沒過、但不擋」。既有 verifier 裡大量的「找不到就寫一行 ⚠️、照樣通過」就是這個語意，原本只有 pass/fail/manual 表達不出來，轉換時只能在「當成一般斷言」跟「不拆」之間二選一。warn 不影響 pass 判定，也不做數量門檻升級（那會變成畫面顯示 PASS 卻被別的規則翻掉）',
      'feat(uat): 開對話框積木把兩種失敗分開——「對話框開不起來」（功能壞了）跟「開了但少一個欄位」（可能只是規格調整）可以各自設嚴重度。一顆總開關會逼人在全都擋跟全都不擋之間選',
      'feat(uat): 補上這兩項之後，Jackpot Ranking／Jackpot Moment 的 Add Dialog 兩筆拆得動了，A 類積木化 11 → 13 筆，重跑比對仍然 41/41 一致',
    ],
  },
  {
    version: '4.34.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 把兩個 note-only 檢查升級成會擋下的斷言——EGM Status 的「可維護/喚醒機台」與 EGM List 的「批量設置小面額」。原本查不到只寫一行 ⚠️、照樣通過，等於有看但沒擋；現在按鈕不見會真的判定失敗。這是刻意的行為變更，跟 v4.33.x 的等價拆解分開記',
    ],
  },
  {
    version: '4.33.1',
    date: '2026-08-23',
    changes: [
      'fix(uat): A 類拆解收回兩筆，改回內建驗證器（EGM Status 的 Maintenance、EGM List 的 Batch）。這兩個原本查不到只寫一行 ⚠️、不算失敗，拆成積木後會真的擋下來——那是測試政策變更，不該混在「拆前拆後要一致」的重構裡。本輪拆解回到純等價的 9 筆',
    ],
  },
  {
    version: '4.33.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 41 筆 A 類 TC 拆掉 11 筆成積木，逐筆跟拆解前的結果比對過，41/41 完全一致（PASS/MANUAL/SKIP 都沒變）',
      'feat(uat): 新增「開對話框檢查欄位」積木——點按鈕→等對話框→比對欄位→關掉，這段在八支 verifier 裡各抄了一份',
      'fix(uat): 對話框積木只認「點擊之後才出現」的那個。後台登入後有一個站台層級的警告彈窗（Currently N machines are abnormal）一直開著，取「最後一個開著的」會取到它，症狀是欄位永遠讀成空的',
      'fix(uat): 下拉選項數量積木改用欄位標籤定位。同一頁好幾個下拉時抓第一個會抓錯——EGM JP Percent 就是這樣數到 0 個選項',
      'feat(uat): 積木改用種子檔隨程式碼帶到各環境（server/uat-tc-steps-seed.json）。積木存在各環境自己的 DB，沒有這個檔的話拆解成果只活在拆的人那台機器上；已在 DB 裡的一律不覆蓋',
    ],
  },
  {
    version: '4.32.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 新增三顆控制項類斷言積木——控制項必須存在（按鈕/連結，用可見文字比對）、表格必須有這一欄、下拉選項數量。既有 verifier 驗的多半是這種「畫面上有沒有這個控制項」，不是原本積木做的「讀色塊→欄位有值」，少了這三顆就沒辦法把 TC 拆得等價',
      'fix(uat): read_table 與 assert_column_exists 改成吃得下 Element UI——後台的表頭與表身是兩個獨立的 <table>（.el-table__header / .el-table__body），實測 querySelector("table") 抓到的是表頭那張、tbody tr 是 0 筆。表頭沿用既有 getBaseInfo() 的取法，不另創一套',
      'fix(uat): assert_option_count 改成先展開再數——實測後台頁面沒有任何原生 select，Element UI 的選項要點開才會出現在掛在 body 底下的 .el-select-dropdown 面板裡',
    ],
  },
  {
    version: '4.31.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 積木匯出／匯入——積木存在各環境自己的 DB（本機一份、Spug 正式環境一份），拆好的成果不會自己過去。工具列新增兩顆按鈕：匯出成一個 JSON 帶走，到另一個環境匯入',
      'feat(uat): 匯入預設是合併（同一筆以檔案為準，檔案沒提到的保留），回報新增／覆蓋幾筆；帶 replace 旗標才會清掉本地多出來的',
      'fix(uat): 匯入時就擋掉不認得的積木並指名是哪一顆——存進去要等到執行才炸，那時已經離匯入很遠了',
      'feat(uat): 拆解 verifyDashboard 的 4 筆 TC 成積木（藍底/綠底/紅底各讀一個色塊驗欄位有值，橘底標需人工），拆解前後跑同一輪實測比對，9 筆結果與摘要行完全一致',
    ],
  },
  {
    version: '4.30.2',
    date: '2026-08-23',
    changes: [
      'fix(uat): 積木引擎的 pass 欄位語意對齊 runner——原本 manual 時回 pass:false，但 run-lark-tc-backend.js 的計數是「pass && manual → 需人工、pass → 通過、其餘 → 失敗」，等於每一筆需人工的 TC 拆成積木後都會被算成失敗。pass 在這個 codebase 裡的意思是「有沒有硬失敗」不是「最終判定」',
      'test(uat): 這個問題只有「拆解前後跑同一輪實測比對」才抓得到，光看程式碼看不出來；已把 Dashboard 4 筆的拆解前後比對納入驗證流程',
    ],
  },
  {
    version: '4.30.1',
    date: '2026-08-23',
    changes: [
      'fix(uat): 還沒拆成積木的 TC 打開不再是一片空白——改成把它現在實際在跑的那支內建驗證器擺成一顆 builtin_verifier 積木顯示出來。121 筆現在全都是這個狀態，顯示成空的會讓人以為這筆 TC 什麼都不做',
      'fix(uat): 這顆是把既有行為顯性化，不標成未儲存變更（儲存鈕維持「已儲存」）；使用者可以在它前後插積木、把它換掉、或全部刪光回到原本行為',
    ],
  },
  {
    version: '4.30.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 錄製按鈕移到工作台工具列，不用先選一筆 TC 才能開錄——錄製本身跟 TC 完全無關（後端收的 recordId 存進 session 之後從來沒被讀過），先選 TC 純粹是把錄製做在編輯器裡留下的門檻',
      'feat(uat): 停止錄製後才問「放到哪一筆 TC」，跳一個帶搜尋的選擇器（121 筆一定要能搜）；選定後積木接到那筆後面並開啟編輯器，刻意不自動儲存，讓人看過再按儲存',
      'feat(uat): 編輯器裡的錄製按鈕保留——已經在編某一筆時直接錄進去比較順，不用再選一次',
      'fix(uat): 後端 /api/osm-uat/record/start 的 recordId 改成選填（原本沒帶就 400）',
      'feat(uat): 錄製期間工作台頂端顯示狀態列（閃爍紅點 + 目前已錄幾顆 + Alt 標斷言的提示）',
    ],
  },
  {
    version: '4.29.1',
    date: '2026-08-23',
    changes: [
      'feat(uat): 積木庫加搜尋——比對標籤、說明與 action 名稱（使用者可能記得中文標籤，也可能記得 JSON 裡看過的 action key），找不到時明講「沒有符合的積木」',
      'feat(uat): 參數欄新增「這顆沒過的話」白話說明，跟著 onFail 即時變。表單上只有 stop/continue/manual 三個字對不熟的人等於沒說，尤其 continue 最容易被誤會成放行——說明裡直接寫「整筆 TC 仍然是 FAIL，不是放行」',
      'feat(uat): 步驟欄空狀態改成列出三種加積木的方式（積木庫／錄製／從其他 TC 複製），並說明「目前走內建驗證器，加了積木才改照積木跑」，不再只寫一句「尚未加入」',
      'fix(uat): 彈框欄寬調成 208/1fr/288——積木庫窄一點、參數欄寬一點，中間的步驟欄拿到更多空間',
    ],
  },
  {
    version: '4.29.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 積木編輯器改成彈框並重新設計佈局——三欄（積木庫／步驟／參數）放在工作台欄位裡怎麼調都太窄（右側設定欄只有 280~320px），中間那欄曾被擠成一個字寬、文字直排。彈框拿得到整個視窗寬度，三欄各自捲動、整個框不捲，拉到一半不會找不到剛剛在編的積木',
      'feat(uat): 彈框支援點背景關閉與 Esc 關閉；有未儲存變更時兩者都會先確認',
      'fix(uat): 彈框用 React portal 掛到 body——修仙版外殼有 backdrop-filter，被它包住的話 position: fixed 會相對那個祖先而不是視窗，實測彈框跑位而且被側邊欄蓋住；層級也提到既有 z-index: 9999 的元素之上',
      'fix(uat): portal 之後彈框不再是 .uat-studio 的子孫，那組 --uat-* 變數解析不到，修仙版整個框變透明——彈框改成同時掛 .uat-studio 拿回 token（data-theme-mode 在 documentElement 上，修仙版覆寫照樣命中）',
      'test(uat): 瀏覽器檢查擴充到普通版與修仙版各一組，驗到寬度、三欄不被擠扁、沒被其他元素蓋住、完整在視窗內、底色不透明、可加積木、無 JS 例外，共 20 項',
    ],
  },
  {
    version: '4.28.1',
    date: '2026-08-23',
    changes: [
      'fix(uat): 模組卡片上的「N TC」徽章一直不出現，導致積木編輯器與錄製按鈕完全點不到——v4.27.1 把 TC 清單從掃描結果改成掛載時載入的離線快照，但徽章的顯示條件還掛在只有掃描後才有的 groups 上。改成看 tcs，並用實際歸到該模組的筆數',
      'test(uat): 補上瀏覽器端到端檢查（真的載入頁面、點側邊欄進 UAT、展開模組、點 TC、確認編輯器與錄製按鈕在）——前兩版都只驗 API 就交出去，這個 bug 是使用者回報才發現的',
    ],
  },
  {
    version: '4.28.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 後台 TC 新增錄製功能——開一個有頭的瀏覽器並自動登入後台，你的操作直接變積木；要標檢查條件就按住 Alt 點那個元素，當場選「必須有值／等於某數／排序要正確／不能出現／這裡要人工看／只記下來」。停止後整串接到那筆 TC 的積木後面',
      'feat(uat): 新增 4 顆積木——點擊元素、輸入文字、套用篩選、不能出現（反向斷言）。原本只有正向斷言，表達不出「不能跳錯誤提示」「不能顯示查無資料」這類後台很常見的條件',
      'feat(uat): 選擇器用策略階梯（穩定屬性 → label 關聯 → 可見文字 → 表格欄位名+列 → 結構路徑），每顆積木記下 selectorStrategy；座標只當診斷資料不參與定位——後台的座標在表格分頁、資料筆數、換螢幕下都會漂',
      'fix(uat): 錄製不再把自動登入的帳密錄進積木——實測第一版真的把後台密碼寫成 type_text 的 value，那會存進 DB 也會顯示在編輯器上。改成登入完成後才開始錄，且密碼欄位一律不記值',
      'feat(uat): 停止錄製時如果一顆斷言都沒標會跳提示——沒有斷言的腳本跑起來永遠 PASS，那不是測試是重播，安靜收下比報錯更糟',
    ],
  },
  {
    version: '4.27.1',
    date: '2026-08-23',
    changes: [
      'fix(uat): 編積木不用先掃描 Lark 了——新增 GET /api/osm-uat/tc-list 直接讀 tc-registry.json 快照，進頁面就有 121 筆可編。原本要先掃描純粹是我把 TC 清單接在既有掃描流程上的副作用，不是設計考量',
      'feat(uat): 掃描變成「重新整理」——掃完以線上結果為準並補上快照之後新增的 TC（實測 registry 快照 121 筆 vs Lark 現有 134 筆，差 13 筆）；只存在於快照、這次沒掃到的仍保留在清單上並標「快照」，因為那多半是已從 Lark 移除的 TC，直接消失會讓人以為自己編的積木不見了',
      'feat(uat): 尚未掃描時，流程區底部會標出 TC 清單來自哪一天的離線快照',
    ],
  },
  {
    version: '4.27.0',
    date: '2026-08-23',
    changes: [
      'feat(uat): 後台積木化第二、三階段——畫面上可以編單筆 TC 的積木了。模組卡片的「N TC」可展開看到實際收到哪幾筆（之前整個畫面只有模組層級，掃描也只回分類統計，積木沒有地方可以掛），點進某一筆就開積木編輯器',
      'feat(uat): 積木編輯器三欄——積木庫／步驟堆疊（可上移下移移除）／參數表單。積木定義與參數表單全部照後端 /api/osm-uat/blocks 回的 BLOCK_DEFS 自動長，前端不另抄一份，不會出現「畫面上有這顆積木、跑起來說不認得」',
      'feat(uat): 支援「從其他 TC 複製積木」——121 筆只對應 23 支驗證器，同一支底下步驟高度重複，沒有複製就是逐筆手工 121 次',
      'fix(uat): 積木改存 DB（uat_tc_steps）而不是寫回 tc-registry.json——那個檔案在 runtime 是 dist-server/ 的建置產物，npm run build 每次都會整個刪掉重建，第一版寫回去等於使用者編好的積木下次部署就無聲消失。實測時才發現',
      'feat(uat): 執行時由 server 把 DB 裡的積木包成 UAT_TC_STEPS 環境變數帶給 runner（跟 UAT_MODULE_PLAN 同一套做法），agent 派工走 backend_uat_start 的 payload，agent 端不需要有任何積木檔案',
      'fix(uat): 積木編輯器放在工作台下方的整寬區塊，不放右側設定欄——那欄只有 280~320px，三欄編輯器塞不下',
    ],
  },
  {
    version: '4.26.0',
    date: '2026-08-22',
    changes: [
      'feat(uat): 後台測試積木化第一階段——新增 block-engine.js 積木執行器，tc-registry.json 一筆 TC 多一個 steps 陣列，有 steps 就照積木跑、沒有就走原本的 verifierName/SUBTYPE_MAP。行為完全不變（目前 0 筆 TC 帶 steps），只是引擎換好了',
      'feat(uat): 9 顆積木——開啟後台頁面／讀取色塊／讀取表格／欄位必須有值／兩值必須相等（可設容差）／排序必須正確／截圖／標記需人工／內建驗證器；每顆都宣告參數表與輸出入 kind，前端積木庫之後直接讀 BLOCK_DEFS，不另外抄一份',
      'feat(uat): 內建驗證器積木讓 23 支既有 verifier 原樣可用，是遷移期的橋不是常駐相容層——終點是全部積木化，屆時 verifierName 與 SUBTYPE_MAP 一併移除',
      'fix(uat): onFail 為 continue 時一樣要計入 criticalFails（只是不中止）——早期版本讓 continue 不算失敗，結果是「驗證失敗但整筆 TC 顯示通過」，這種假通過比直接報錯還糟（CodeX review 抓到）',
      'fix(uat): 引用不存在的變數、變數型別不符、變數重名、缺必填參數、不認得的積木，一律 criticalFail 並中止且訊息指名是哪一顆積木的哪個欄位——這些都是寫錯積木而不是執行期狀況，靜默跳過會讓沒跑到的檢查看起來通過',
      'feat(uat): 判定優先序明確化——有 criticalFails 就 FAIL，否則有 manual 就 MANUAL，否則 PASS；manual 代表「機器判不了」不是「這件事錯了」',
    ],
  },
  {
    version: '4.25.0',
    date: '2026-08-22',
    changes: [
      'feat(uat): 網路量測與 pinus 訊息新增即時面板，不再只有日誌文字——統計磚（API/圖檔/其他）顯示平均值與「p95 相對門檻」的位置條，左側色條標嚴重度（正常／逼近門檻 80%／超標）；另有超標請求清單與 pinus route 統計。Backend / H5 / PC 三個分頁共用同一個元件',
      'feat(uat): 資料每 2 秒推一次，跟執行日誌走同一條 SSE、用獨立的 stats event。中途才打開面板的人會先收到目前的快照，不會空白到下一次廣播',
      'feat(uat): Backend runner 跟 server 之間只有 stdout，改用行前綴（@@UAT_STATS@@）夾帶結構化快照，由 osm-uat.ts 在 appendLog 之前攔掉轉成 SSE event——不攔的話會把執行日誌洗版而且面板拿不到。前綴與序列化/解析都由 net-capture.js 統一提供，印的端與解析的端共用同一個常數',
      'feat(uat): 排除筆數（疑似快取／轉址／預檢）做成 chip 並附滑鼠提示說明為什麼排除，避免使用者看到「擷取 381、統計 163」以為漏抓',
      'fix(uat): 每次開跑前清空上一輪的快照，否則舊數字會留在畫面上被誤讀成這一輪的',
    ],
  },
  {
    version: '4.24.1',
    date: '2026-08-22',
    changes: [
      'feat(uat): Backend runner 新增 UAT_DRY_RUN=1——照常跑測試、照常產出日誌與網路量測，但完全不動 Lark（不上傳截圖、不把 pass/fail 回寫 TC 表）。原本每跑一次都會寫回團隊共用的 TC 表，想驗證腳本本身就沒辦法不弄髒那張表',
      'fix(uat): dry-run 的上傳與回寫必須一起擋——只擋回寫的話截圖仍會進 Lark Drive，變成沒掛在任何記錄上的孤兒檔案，比兩者都做還糟（第一版只擋回寫，實跑時發現）',
      'fix(uat): 上傳截圖的「✅ 上傳成功」改成只在真的上傳時才印，且不再把 null 塞進 fileTokens——dry-run 下沒有真的上傳卻報成功，假訊息比沒訊息更糟',
    ],
  },
  {
    version: '4.24.0',
    date: '2026-08-22',
    changes: [
      'feat(uat): 新增網路載入量測——逐筆記錄每支 API 與每張圖的載入時間，超過門檻的當下就印進執行日誌，收工時出統計摘要（API/圖檔/其他各自的筆數、平均、p95、最慢，加上超標清單與最慢前 10 筆）。Backend / H5 / PC 三個分頁都有',
      'feat(uat): 新增 pinus 協定攔截（只有 H5/PC，Backend 測的後台管理站沒有 pinus）——攔 request/response/push 並記錄每筆 request 的往返時間，那是 HTTP 層量不到的。補丁打在 prototype 上，熱更新或斷線重連換了新的 pinus 物件也不會失效（沿用 AutoSpin 花了 12 個版本才確定的做法）',
      'feat(uat): 量測與攔截抽成共用模組 server/uat-runner/net-capture.js 與 pinus-probe.js——放這個目錄是因為它是唯一一份 Backend runner(純 node)、agent(tsx)、server(編譯後) 三邊都載得到的位置，同一份邏輯不用抄三次；兩個檔案也加進 AGENT_SOURCE_WHITELIST',
      'fix(uat): 統計刻意排除「疑似快取命中／轉址跳轉／CORS 預檢」三種——快取命中的圖看起來一定快但不代表首次載入快，另外兩種不是使用者實際等待的內容，混進去會讓平均值失真。快取判定是推測不是事實（Playwright 沒有暴露 fromDiskCache），所以欄位叫 likelyCached',
      'fix(uat): 門檻用固定值（API 2000ms／圖檔 1500ms／其他 3000ms，可用環境變數覆寫）而不是 p95 之類的相對統計——UAT 要的是「這次有沒有異常」的判斷，樣本少時相對統計會飄到不能用',
    ],
  },
  {
    version: '4.23.1',
    date: '2026-08-21',
    changes: [
      'fix(agent): macOS 安裝檔結尾的分隔線多了一個引號，產出的 install-mac.command 整支 bash 語法錯誤（line 91: unexpected EOF while looking for matching "），安裝跑到最後會中斷',
      'fix(agent): 兩支安裝檔不再把 AGENT_CAPABILITIES 寫死進 start.command / start.bat——寫死會覆蓋 agent-runner.ts 的預設值，導致之後每新增一個 capability，就算跑過「更新程式碼」舊的啟動腳本仍回報舊清單，症狀是「Agent 明明連上了、功能卻挑不到它」。這正是 backend-uat 選不到 Agent 的原因',
      'fix(uat): H5/PC 的 Playwright 錄製，執行節點選「自動選擇」時後端沒有真的自動挑 agent——只有「指名」那條路會派工，所以從 LAN/公網開啟時永遠掉到 403「公網環境不支援直接錄製」，連著 Agent 也沒用。現在沒指名且本機錄製不可用時會自動挑一台空閒的 uat-record agent',
      'fix(uat): 錄製失敗的 403 訊息改成講清楚是哪一種狀況（沒有 Agent／Agent 都在忙／有 Agent 但缺 uat-record 能力需要更新程式碼），不再一律顯示「公網環境不支援」',
      'fix(uat): Backend UAT 的「執行位置」在挑不到 Agent 時，若有自己的 Agent 連著但缺 backend-uat 能力，直接顯示還有幾台以及該去哪裡更新，不再只顯示「目前沒有」',
    ],
  },
  {
    version: '4.23.0',
    date: '2026-08-21',
    changes: [
      'feat(uat): Backend UAT 改走 Agent 派工——Playwright 真正跑在有 backend-uat capability 的 Local Agent 上，server 只負責建 session、挑 agent、把 log 轉進既有的 SSE；公網主機不用再裝瀏覽器。伺服器端 spawn 保留當 fallback',
      'feat(uat): 新增 4 支 WS 訊息 backend_uat_start / backend_uat_log / backend_uat_done / backend_uat_stop；執行設定頁新增「執行位置」下拉（自動挑一台／指定某台／伺服器端），清單每 10 秒刷新並顯示忙碌狀態',
      'feat(uat): run-lark-tc-backend.js 與 tc-registry.json 加進 AGENT_SOURCE_WHITELIST（安裝檔與「更新程式碼」都吃這份白名單），agent package.json 補 xlsx',
      'fix(uat): 指名的 Agent 不在線／忙碌一律回 409，不默默改跑在伺服器端——否則使用者以為跑在自己機器上，實際在公網主機開了一顆 Chromium',
      'fix(uat): 停止改成分模式——agent 模式送 backend_uat_stop 並等 agent 回報 done 才收尾（才拿得到真實 exit code），fallback 模式才 kill 本機程序；agent 斷線在 worker 的 close handler 優先攔截，避免 UUID 形式的 sessionId 掉進機測分支誤呼叫 cancelDistSession',
      'security(uat): 後台帳密隨派工走 WS 到 agent，但只在記憶體、不進 session record／logs／SSE／歷史紀錄，log 由 agent 與 server 各做一次 redaction；agent 上不留 config 檔。⚠️ CENTRAL_URL 預設仍是 ws://（明文），hub 換 wss:// 列為後續必修，詳見 docs/decisions.md',
    ],
  },
  {
    version: '4.22.3',
    date: '2026-08-21',
    changes: [
      'fix(uat): Backend / H5 / PC 三個分頁的頁籤文字改成垂直置中——.uat-main-tabs button 用 flex + align-items: baseline，baseline 對齊不會分配剩餘空間，整組文字會貼著 46px 方塊的頂端；改成 grid + align-content: center，兩個標籤之間仍是基線對齊但整組置中',
      'fix(uat): .uat-studio 補上基準 font-size: 13px——原本沒設，任何沒有明確字級規則的文字都會掉回瀏覽器預設 16px（.uat-field 就是這樣壞的），H5/PC 分頁同樣受影響，補上基準值就不會再有漏網的元素',
      'fix(uat): 術式庫／區塊庫／素材卡的標題從 12px 補齊到 13px，跟模組卡、腳本列、空狀態的卡片標題對齊——上一版機械式 +2 只把它們從 10px 帶到 12px',
    ],
  },
  {
    version: '4.22.2',
    date: '2026-08-21',
    changes: [
      'fix(uat): UAT 三個分頁（Backend/H5/PC）的字級校準到全站級距——原本 UatStudio.css 自成一套 7~12px 六階，比其他頁面（App.css 11/12/13、週報彙整 10~13.5）整體小一階，壓成 11(微標籤) / 12(說明與 meta) / 13(卡片標題、輸入框、按鈕) / 15(區塊標題) 四階',
      'fix(uat): .uat-field 補上 font-size: 13px——原本完全沒設，28 處輸入框全部吃瀏覽器預設 16px，比全站輸入框（App.css 的 13px）大一階，才會出現「輸入框偏大、旁邊的字偏小」',
      'fix(uat): 上移／下移／複製／移除從 8px（全站最小 10px）改成 11px 並補左右內距；模組序號、規則預覽、執行日誌等 5 處 font 簡寫寫法一併校正',
    ],
  },
  {
    version: '4.22.1',
    date: '2026-08-21',
    changes: [
      'fix(uat): 「後台登入帳密」卡片改成每個後台一張子卡（帳號整行、密碼＋儲存同行）——原本是四欄橫排 grid，塞進 280~320px 的右側設定欄後兩個輸入框各只剩約 60px，帳號與 placeholder 全被截斷',
      'fix(uat): 「已設定／未設定」從接在標籤字串後面改成右上角狀態膠囊；密碼 placeholder 改寫成「密碼留空＝不修改」，說明文字裡那句移除',
      'fix(uat): 儲存結果訊息帶出是哪個後台並區分成功／失敗顏色，不再跟上方灰色說明文字長得一樣',
    ],
  },
  {
    version: '4.22.0',
    date: '2026-08-21',
    changes: [
      "security(uat): 後台測試帳密改成依登入帳號存 DB（uat_backend_credentials 表），在 UAT 執行設定頁自己填——原本真實帳密躺在 server/uat-runner/config/backend-test-params.json 且沒被 gitignore，一次 git add . 就會推上 GitHub。已確認該檔與 40MB 的 data/ 從來沒被 commit 過，所以不算外洩，加 .gitignore 就擋掉了",
      "security(uat): 密碼只進不出——GET 只回帳號與 hasPassword，PUT 密碼留空代表沿用舊密碼（設定頁看不到舊密碼，所以空字串不能當成清空）；跑腳本時才由後端讀出來，經環境變數注入 spawn 的子程序，不進 log／SSE／歷史紀錄",
      "chore(uat): run-lark-tc-backend.js 改成優先讀 UAT_CP_USERNAME/PASSWORD、UAT_NCH_USERNAME/PASSWORD 環境變數，沒有才 fallback 回 config 檔；新增 backend-test-params.example.json 當結構範本（帳密留空）",
    ],
  },
  {
    version: '4.21.0',
    date: '2026-08-21',
    changes: [
      'feat(uat): Backend 流程升級為可編輯模組實例，可修改雙版本名稱、說明、識別色與 TC 匹配規則。',
      'feat(uat): 新增自訂模組、模板重複加入與模組複製，設定自動保存並可繼續拖曳排序。',
      'feat(uat): API 與 runner 改由模組契約篩選及排序 TC，保留舊版模組 ID 計畫相容能力。',
    ],
  },
  {
    version: '4.20.0',
    date: '2026-08-21',
    changes: [
      'feat(uat): Backend 依 run-lark-tc-backend 實際能力拆成 11 個可加入、移除與拖曳排序的執行模組。',
      'feat(uat): 模組順序與範圍會傳入全新 spawn 的 runner process，真正控制 TC 篩選及執行順序。',
      'feat(uat): UAT 頁面改為滿版自適應工作台，寬螢幕三欄、中螢幕雙欄、窄螢幕單欄。',
    ],
  },
  {
    version: '4.19.2',
    date: '2026-08-21',
    changes: [
      'fix(uat): 普通版改回 ToppathTools 既有深藍操作型色票，移除大面積白色卡片與淺色編輯畫布',
      'fix(uat): 修仙版改為共用全站墨黑、青玉、古金與赤霄主題變數，避免 UAT 頁面產生獨立偏綠配色',
    ],
  },
  {
    version: '4.19.1',
    date: '2026-08-21',
    changes: [
      'fix(uat): 完整落實普通版與修仙版雙視覺，修仙版加入玉簡、術式、陣眼、啟陣與靈流術語。',
      'fix(uat): 修仙版依規範補上青玉、墨黑、符金、細金銘線、角符與命燈視覺語言。',
    ],
  },
  {
    version: '4.19.0',
    date: '2026-08-21',
    changes: [
      'feat(uat): 重構 UAT 整合測試頁面，加入模組化積木編輯器、巢狀群組與重複區塊拖曳。',
      'feat(uat): 串接 Playwright 錄製、腳本建立／編輯、Local Agent 執行、視覺資產與執行紀錄。',
      'feat(uat): 積木流程會在執行前編譯為既有 action，保留舊腳本、SQLite schema 與 Agent 協定相容性。',
      'feat(uat): 普通版與修仙版採用同一資訊架構，並支援桌面與窄螢幕排版。',
    ],
  },
  {
    version: '4.18.3',
    date: '2026-08-21',
    changes: [
      "fix(jira): 批量評論選了填寫人欄位後，Sheet 該格空白改成「未設定」並擋住送出，不再自動帶入登入者自己——自動帶入等於幫使用者決定「這則留言用誰的名義發」，而那正是要避免的（用錯身分回覆）。沒選填寫人欄位時維持「整批用自己」，那是明確的選擇不是漏填",
    ],
  },
  {
    version: '4.18.2',
    date: '2026-08-21',
    changes: [
      "fix(jira): 批量評論 Step 3 不再用處理階段二次過濾——toComment 那條 filter（stage 必須是空白或已開單）早就存在，但以前 stage 被寫死空字串所以形同虛設；v4.18.0 讓它真的讀處理階段之後這條 filter 被啟用，已評論過的列在 Step 3 整個消失，連使用者手動勾回去也沒用，跟 v4.18.0「預設不勾但可手動勾回」的設計直接矛盾。批量評論改成只看 Step 2 的勾選，開單流程維持原本的 stage 分流（那邊是流程門檻不是使用者選取清單）",
    ],
  },
  {
    version: '4.18.1',
    date: '2026-08-21',
    changes: [
      "fix(jira): 批量評論用來分辨「舊列/新列」的 previous keys ref，在重新讀取一份新 Sheet 或「重新開始」時沒有 reset——不同資料批次之間 key 剛好重複時會被誤判成舊列、沿用上一批的勾選狀態。改成每次進入讀取流程與清空工作流程時都先清掉（CodeX review 指出的邊界情況）",
    ],
  },
  {
    version: '4.18.0',
    date: '2026-08-21',
    changes: [
      "fix(jira): 批量評論從來沒有讀過 Sheet 的「處理階段」欄位——extractJiraIssuesFromRecords() 建物件時 stage 寫死空字串，導致已經標成「添加評論」的列還是被讀進來而且預設全部勾選，很容易重複送出評論（使用者實際遇到：DSFT-8134/8135 已於 8/20 17:04 評論過，仍被預設勾選）。改成誠實讀取處理階段，已評論或更後面階段的列預設不勾選並在清單標示「已處理：◯◯」，但不強制擋掉，可手動勾回去（跟批量修改既有行為一致）",
      "chore(jira): 預設勾選用白名單（只有處理階段空白或「已開單」才勾）而不是列黑名單——這個欄位的值域會越加越多（批量修改就自己加了「已修改欄位」），黑名單漏一個值就等於預設幫使用者重複送出評論，而評論送出去收不回來",
      "fix(jira): 批量評論的「重新讀取 Sheet」原本會把所有列重新勾回來——[...prev, ...freshKeys] union 之後每個 fresh key 都會通過過濾，使用者手動取消勾選的動作等於白做（跟那段程式碼自己的註解「保留已勾選 Issue」相矛盾）。改成本來就在清單裡的沿用使用者選擇、這次新出現的列才套白名單",
    ],
  },
  {
    version: '4.17.0',
    date: '2026-08-21',
    changes: [
      "minor(jira): 批量評論預覽表新增「填寫人（以誰的身分送出）」欄位，逐列顯示這一列實際會用哪個帳號張貼，並可用下拉逐列調整。下拉選項只列「我能用的帳號」（自己＋已被授權代理的），名單由後端算（GET /api/jira/comment-as-candidates 加回來），前端不拿全帳號清單自己篩",
      "fix(jira): Sheet 上的填寫人對不到後台帳號、或我沒有代理授權時，該列顯示「未設定」而不是把 Sheet 上的原始名字顯示出去——顯示原始名字會讓人以為那個身分已經可用，實際送出才失敗。未設定的列直接擋住送出，但可以在該列下拉直接補選一個授權帳號，不用回頭改 Sheet",
      "chore(jira): 擋送出的依據從「名字清單有紅字」改成「逐列真的解析不出身分」，補選之後就放行；送出前一樣重新跑一次 personEmailForRow() 解析，不只相信 UI 下拉狀態（CodeX review 要求）。逐列覆寫是暫時性的，重進預覽就清掉——rowIndex 不是穩定識別，重讀 Sheet 後沿用舊指定有機會把評論用錯人的身分送出",
    ],
  },
  {
    version: '4.16.0',
    date: '2026-08-20',
    changes: [
      "minor(weekly-report): 撈 Jira 單的條件加上「經辦人（assignee）是我」——原本只有回報者或 QA驗證人員，被指派做但不是回報者也不是驗證人員的單撈不到（使用者決定擴大範圍）",
      "fix(weekly-report): role 判定跟著收緊——v4.13.1 用的「不是 reporter 就推定是驗證人員」反推，在加了 assignee 之後不再成立（可能只是被指派的）。改成實際比對 assignee 的 accountId，反推條件收成「不是 reporter、也不是 assignee、且已知驗證人員欄位裡沒有我」，role 值新增 assignee",
      "minor(weekly-report): Jira 標籤歸集遇到「標題沒有中括號」的單，改成直接寫該張單的標題、一張單一條（原本保留單號）——標題本身就是人看得懂的描述，而它們彼此沒有共同標籤可以合併，串成一句只會變成很長一行（使用者指定）",
    ],
  },
  {
    version: '4.15.0',
    date: '2026-08-20',
    changes: [
      "minor(weekly-report): 新增「Jira 單依標題中括號標籤歸集」開關——撈回來的 Jira 單依標題開頭的 [xxx] 標籤歸集後再寫進多維表格。先依第一個標籤分組，每組取共同標籤組成「◯◯相關需求測試」；沒有共同標籤的不是串成一句，而是拆成不同項目各寫一條（使用者當面確認的規則）。標題沒有中括號的單保留原本的單號內容，不硬生出沒有依據的描述",
      "chore(weekly-report): DraftItem 新增 jiraIssues（單號+標題成對存，不是兩個平行陣列，避免對應關係變隱性）——Jira 套用進草稿時原本只留單號、標題沒帶進來，沒有原始資料就無法做可逆的標籤歸集。content 仍然是使用者看得到、可編輯的單號串，歸集只是送出前的呈現規則",
      "chore(weekly-report): 兩個合併開關的套用順序定為「原始草稿 → Jira 標籤歸集（依 summary 語意，較細）→ P7-005-OSM 每人合併（依專案，較粗）」，P7 那段改讀標籤歸集後的結果而不是原始草稿，否則同時開啟時前者會被整個蓋掉",
    ],
  },
  {
    version: '4.14.0',
    date: '2026-08-20',
    changes: [
      "minor(weekly-report): 草稿清單新增「P7-005-OSM 每人各自合併成一條」開關——同一人一週十幾筆 OSM 需求逐條寫進週報沒有意義，開啟後每個人的 P7-005-OSM 項目合併成一筆，補充說明統一寫「OSM需求」。預設關閉（使用者要的是可以選，不是自動幫他改），選擇存 localStorage 記住",
      "chore(weekly-report): 合併做成 flatPreviewItems 這一層的衍生轉換，不動 draftEdits 原始資料——關掉開關完全恢復逐筆、草稿裡個別編輯過的內容不會消失；因為 flatPreviewItems 同時是預覽與送出 payload 的唯一來源，畫面跟實際寫進 Lark 的內容一定一致。專案名稱比對加 trim，避免來源字串帶空白漏合併",
    ],
  },
  {
    version: '4.13.2',
    date: '2026-08-20',
    changes: [
      "fix(weekly-report): 撈 Jira 單時若取不到自己的 accountId（/myself 失敗），原本會讓 isReporter 一律 false、配合角色反推把所有單都標成「驗證人員」——等於用一個假答案蓋掉「不知道」。改成這種情況直接標 unknown（CodeX review 指出的邊界情況）",
    ],
  },
  {
    version: '4.13.1',
    date: '2026-08-20',
    changes: [
      "fix(weekly-report): 撈 Jira 單長期漏抓「QA驗證人員是我」的單——JQL 寫死查 cf[10440]，但這個 Jira 實例裡「QA驗證人員」是每個專案各自一個自訂欄位（同名的 people 欄位有三十幾個），10440 只是 DSFT 專案在用的那一個，其他專案一律查不到（真實案例：P5MA-9303 的 QA驗證人員有 Eric Wu，該專案用的是 cf[10087]）。改用欄位名稱查詢 \"QA驗證人員\" = currentUser()，Jira 會跨所有同名欄位比對；已實測確認是超集合不是替換（DSFT 專案用舊 ID 與用名稱查回傳完全相同的單）",
      "fix(weekly-report): 撈回來的單標示 reporter/verifier 角色時，其他專案的驗證人員欄位值不在回應裡（每個專案 customfield id 不同），改用 JQL 語意反推——條件是 reporter 或 QA驗證人員，所以「不是 reporter 卻被撈出來」必然是驗證人員。已知代價是「同時是 reporter 又是驗證人員、但驗證人員在其他欄位 id」的單會標成 reporter 而不是 both，只影響標籤精細度",
    ],
  },
  {
    version: '4.13.0',
    date: '2026-08-20',
    changes: [
      "minor(jira): 代發改成「逐列依填寫人」——Step 3 選一個「填寫人欄位」，每一列各自用該列填寫人的身分張貼評論（v4.12.0 那個「整批一個身分」的下拉移除，避免兩套機制並存）。名字→帳號比對：完全相等 → 大小寫/空白正規化後相等 → 後台名稱的第一個單字相等（Eric → Eric Wu），刻意不用包含比對避免 Jack 誤中 Jackson；命中多筆一律標成需人工確認，不自動挑",
      "minor(jira): 新增送出前檢查 POST /api/jira/comment-as-resolve——逐個填寫人回狀態（查無此人／對應多個帳號／沒建 Jira API Token／沒有代理授權），有任何一個不 ok 就擋住送出並說明要去哪裡處理。比對與授權判斷全在後端，前端只顯示結果",
      "fix(jira): batch-comment 每一筆的代發身分後端一律重新驗證（授權 + token），不信前端傳來的 commentAsEmail——使用者可以跳過畫面檢查直接改 payload。整批任一筆過不了就全部擋下，不會跑到一半才發現第 37 列沒授權（前面 36 則已經貼出去收不回來）",
      "fix(jira): 代發驗證失敗的早退路徑改到搶重任務鎖之前——原本驗證在拿鎖之後，403/400 直接 return 會把鎖留在原地沒人釋放，使用者後續所有批次操作都會被自己的殭屍鎖擋成 429（本機測試時實際踩到）",
      "chore(jira): 操作歷史紀錄改成逐筆記錄實際使用的身分（含失敗的列），一個 job 可能有多個 Jira 身分，記在 job 層級會追不到；summary 也會標示其中幾筆是代發",
    ],
  },
  {
    version: '4.12.0',
    date: '2026-08-20',
    changes: [
      "minor(jira): 批量評論新增「以誰的身分送出」——被授權的人可以用別人的 Jira 帳號張貼評論（Jira 上顯示被代理的帳號）。候選名單由後端算（自己 ＋ 對我有 jira.comment.batch 有效授權的帳號），前端不拿全帳號清單自己篩；沒有被授權過的人完全看不到這個欄位",
      "minor(admin): 系統管理頁新增「Jira 代理張貼授權」——指定誰可以用誰的身分，撤銷用 revoked_at 標記不刪資料，畫面上區分有效／已撤銷／已過期／停用。同一組 (代理人, 被代理人, 用途) 重複新增會復活既有那筆，不會長出第二筆",
      "minor(security): 代理張貼的授權驗證在後端（x-jira-email 是執行身分、登入 cookie 是實際操作者，兩者不同就查授權表，沒授權回 403），job 歸屬與 SSE／status 擁有者檢查一律記發起人——以他人身分送出時，被代理者不會看到不是自己發起的 job。內部稽核同時記 actor 與 commentAs，Jira 上看不出代發但系統內查得到",
      "chore(jira): 建立 job 當下就把解析後的執行身分固化進 job payload，背景執行不再從前端參數或當下授權狀態重新推導，避免長時間 job 執行中授權變動造成狀態漂移（CodeX review 建議）",
    ],
  },
  {
    version: '4.11.0',
    date: '2026-08-20',
    changes: [
      "minor(jira): 批量評論的「AI 優化」拆成兩個獨立項目——「AI 排版評論」（用 Prompt 模板重寫本文）與「AI 完整性分析」（另外貼一則獨立評論）。schema 新增 aiFormat／aiReview，保留 useAi 當 legacy fallback，舊呼叫端行為不變。行為定義：只開分析時第一則貼原文、第二則分析原文；兩個都開時分析的是 AI 改寫後實際貼出的正文",
      "minor(admin): 新增個人權限覆寫層 account_permissions（email × perm_key × allowed），疊在既有角色權限之上——沒有覆寫就沿用角色預設，allowed=1 加、allowed=0 減。系統管理頁帳號列新增「功能權限」按鈕，每個 key 三態（繼承角色／強制開啟／強制關閉）。admin 一律全開且不套個人 deny，避免把管理員自己鎖在系統外",
      "fix(security): 批量評論的 AI 功能補上後端權限驗證——先前後端對 useAi 完全沒有檢查，只有前端把選項藏起來，改 payload 就能繞過。權限一律以登入 session 的帳號為準（getAuthAccount），不吃 x-jira-email，否則權限本身也能被 header 偽造；沒權限直接回 403 說明是哪一項，不靜默把旗標降成 false",
      "chore(admin): PUT /api/admin/accounts/:email/permissions 只接受 ALL_PAGE_KEYS 裡的 key（sysadmin 這類管理身分不可透過這支修改，不認得的 key 回 400 不靜默忽略）、禁止管理員修改自己的覆寫、email 一律小寫、整批寫入包 transaction",
    ],
  },
  {
    version: '4.10.0',
    date: '2026-08-20',
    changes: [
      "minor(security): Jira 身分邊界修正——userJiraAuth() 先前完全信任前端送的 x-jira-email，而 /api/jira/* 沒有全域 auth gate，等於任何人改一個 header 就能用別人的 token 操作 Jira。改成預設「header 必須等於登入 session 的帳號」（直接讀 cookie 對 auth_sessions 表，不看前端說什麼），只有端點明確傳 allowDelegationScope 才可能放寬。已確認前端沒有切換操作帳號的入口，這個預設不會擋掉任何既有正常流程",
      "minor(security): 新增代理授權表 jira_account_delegates（actor/target/scope + enabled/expires_at/revoked_at，撤銷用狀態不刪資料），與集中式的 hasJiraDelegation() 判斷（啟用／未撤銷／未過期／scope 精準匹配）。scope 分成 jira.comment.batch（代理寫入）與 jira.read.asOther（代理讀取），寫入與讀取的授權刻意分開",
      "fix(weekly-report): 週報「依時間範圍撈 Jira 單」標成 jira.read.asOther 代理讀取——這支是既有的跨帳號讀取功能（全自動載入會用 Eric／Lusa／Siara 三個帳號各自的 token 平行撈單），身分邊界加嚴後若不標註會當場壞掉。過渡期查不到授權仍放行，但印出可 grep 的 JIRA_DELEGATION_FALLBACK_ALLOW 警告（含 actor／target／scope／route／時間），等實際用到的關係補進授權表後再關掉 fallback",
      "chore(version): 版號從 4.6.3 直接跳到 4.10.0，刻意避開 4.7.0~4.9.3——那個區間的版號在 git 歷史裡已經被 f39d37a 用在完全不同的內容上（多裝置／心跳／proxy 修復，後來整批退版），重用會讓之後查 git log 的人對不上",
    ],
  },
  {
    version: '4.6.3',
    date: '2026-08-19',
    changes: [
      "fix(machine-test): machine_test_profiles 反向遷移補上原子性——整段表重建包進 transaction（失敗整個回滾，不留半成品），開頭先 DROP TABLE IF EXISTS 暫表，避免上一次在極端情況（process 被硬砍）留下同名殘骸時，之後每次啟動都卡在 table already exists 起不來（CodeX review 指出的風險）",
    ],
  },
  {
    version: '4.6.2',
    date: '2026-08-19',
    changes: [
      "fix(machine-test): 儲存機台配置一律 500（ON CONFLICT clause does not match any PRIMARY KEY or UNIQUE constraint）——v4.7.0 曾把 machine_test_profiles 的 PRIMARY KEY 重建成 (machineType, enterMachineType) 複合鍵，退回 v4.5.0 只退得回程式碼、資料表結構是單向遷移退不回來，route 的 ON CONFLICT(machineType) 因此對不上任何 UNIQUE 約束。shared.ts 新增反向遷移把表降回單一主鍵（有重複 machineType 時優先保留 enterMachineType 空白那筆，其餘印出被丟棄的內容不靜默覆蓋）",
    ],
  },
  {
    version: '4.6.1',
    date: '2026-08-19',
    changes: [
      "fix(jira): 批量開單 Step 3「AI 生成的摘要被判定為空值」——AI 摘要只存進 generatedSummaries，validateDynamicFields() 卻只讀 cellValues，畫面上明明看得到摘要、送出時整批被「摘要 為必填」擋下（Sheet 沒有「摘要」欄、改用 AI 生成時必然踩到；以前 Sheet 有摘要欄會被 applyLarkPrefill 寫進 cellValues 剛好遮住這條縫）。不是 v3.87 拆檔造成的 regression，從 v3.40.0 AI 摘要上線就存在。修法：新增共用 resolveRowSummary()（generatedSummaries → cellValues.summary → Sheet 摘要），驗證/動態模式送出/傳統模式送出/Sheet 回填四處統一走同一套 fallback，不再各寫一組順序",
    ],
  },
  {
    version: '4.6.0',
    date: '2026-08-18',
    changes: [
      "minor(autospin): 補回退版時一併撤掉的「截圖監控依帳號開關」——GET/PUT /api/autospin/screenshot-prefs，跟三路對帳 compareEnabled 同一套模式，預設開啟；關閉後不再上傳截圖到截圖監控畫廊，模板偵測/戰績紀錄/對帳資料不受影響；只在下次啟動 AutoSpin session 生效，執行中切換不即時",
    ],
  },
  {
    version: '4.5.2',
    date: '2026-08-18',
    changes: [
      "fix(autospin): 補回退版時一併撤掉的「執行監控右側欄版面修正」——截圖監控獨立限高 420px 自己捲動，不再把 LuckyLink JP／SLS 錯誤日誌兩個面板擠出可視範圍",
    ],
  },
  {
    version: '4.5.1',
    date: '2026-08-18',
    changes: [
      "perf(app): 26 個功能頁面改成 React.lazy 依路由拆 chunk（只有 DashboardPage 首頁維持靜態 import）——原本全部靜態 import 打包進單一 entry chunk，解壓後 1.35MB，不管打開哪個分頁都要整包抓完+parse+執行完才能顯示任何東西；改完 entry chunk 降到 534KB（gzip 182KB），使用者只需要抓 App shell + Dashboard + 實際打開的那個分頁 chunk。跟 CodeX 討論後定案先只做 route-level 這一層，manualChunks 留到之後真的看到需要再做",
    ],
  },
  {
    version: '4.5.0',
    date: '2026-08-17',
    changes: [
      "minor(weekly-report): 全自動載入延伸到「依時間範圍撈 Jira 單」與「頁籤日期式報表」——頁面載入時自動勾選帳號/成員（Eric/Lusa/Siara，用名字關鍵字模糊比對現有清單，因為本機跟正式服帳號名單不同）、自動查詢/查探、自動套用成草稿，最終送出仍需手動確認",
    ],
  },
  {
    version: '4.4.4',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): 顯示名稱調整——「頁籤日期式報表」的「測種測試表」改叫「線上機台測試表單」，「來源 Sheet」第一筆（原本也叫線上機台測試表單，避免撞名）改叫「OSM需求單」",
    ],
  },
  {
    version: '4.4.3',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): 「頁籤日期式報表」成員下拉選單被外層卡片的 overflow:hidden（原本用來裁切圓角）切掉看不到選項——改成只在標題列自己套圓角，外層不再裁切",
    ],
  },
  {
    version: '4.4.2',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): 「頁籤日期式報表」與「來源 Sheet 第一筆」（線上機台測試表單）的項目自動預設專案——前者固定「P7-007-第三方測試」，後者固定「P7-005-OSM」，因為這兩個來源的內容欄位（頁籤標題/摘要）不是乾淨關鍵字，既有的專案自動比對抓不到",
    ],
  },
  {
    version: '4.4.1',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): 「來源 Sheet」第一筆自動導入欄位對應後，連「開始掃描」也自動觸發一次（只在 Step1 已解析＋唯一一筆 Sheet 就是預設帶入那份＋欄位都已套用好時觸發一次，不會重複自動重跑）",
    ],
  },
  {
    version: '4.4.0',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): 移除誤加進「頁籤日期式報表」固定來源清單的「線上機台測試表單」——這份其實是一般的一欄式 Sheet（有 日期/填寫人 欄位），不是頁籤日期式結構",
      "minor(weekly-report): 「來源 Sheet」第一筆固定帶入「線上機台測試表單」網址，頁面載入時自動讀表頭並套用已知欄位對應（日期=日期、填寫人=填寫人、內容=摘要），不用使用者手動設定；仍可手動改成別的網址重新讀取",
    ],
  },
  {
    version: '4.3.2',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): 「頁籤日期式報表」勾選成員改成搜尋式下拉多選（新增 SearchableMultiSelect 元件），取代原本不好用的原生 <select multiple> 清單框",
    ],
  },
  {
    version: '4.3.1',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): 「頁籤日期式報表」第二份文件的顯示名稱從佔位文字「報表 2」改成使用者確認的真實名稱「線上機台測試表單」",
    ],
  },
  {
    version: '4.3.0',
    date: '2026-08-17',
    changes: [
      "minor(weekly-report): 新增「頁籤日期式報表」來源類型——文件寫死在後端（GET /api/weekly-report/tab-date-scan），沒有填寫人欄位，頁籤標題開頭日期落在本週範圍內即命中，命中的頁籤標題整串當內容，手動勾選一或多個成員套用（跟現有一欄式 Sheet 來源並存）",
    ],
  },
  {
    version: '4.2.1',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): CodeX review 補修 4.2.0 的 Jira 撈單面板狀態文字——原本 week-range 讀取失敗時面板內文字仍固定顯示「讀取中…」，看起來像卡住而不是失敗；改成區分讀取中/失敗兩種狀態，查詢按鈕被鎖住時也補上明確原因文字",
    ],
  },
  {
    version: '4.2.0',
    date: '2026-08-17',
    changes: [
      "minor(weekly-report): 「依時間範圍撈 Jira 單」拿掉手動選日期，固定跟 Sheet 掃描同一套「週五~週四」週期（新增 GET /api/weekly-report/week-range 複用 getFridayAnchoredWeekRange()）；頁首新增常駐 banner 顯示即時時鐘＋本次撈取範圍，週期讀取失敗時查詢按鈕鎖住並提示，不 fallback 成今天/空值",
    ],
  },
  {
    version: '4.1.2',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): 移除頁面上僅存的原生 emoji（📅/⚠，共 6 處），改用 currentColor inline SVG（CalendarIcon/WarningIcon），符合 docs/visual-style.md「一律禁用原生emoji」規範；✓/✕ 屬於允許的文字符號未變動",
    ],
  },
  {
    version: '4.1.1',
    date: '2026-08-17',
    changes: [
      "fix(weekly-report): CodeX review 補修 4.1.0 的併發／清理邊界——handleRunScan 改成 functional setDraftEdits 更新，避免 Sheet 掃描 request 還在等回應時使用者又套用 Jira／手動新增，回來後用過期 state 合併把期間新增的項目吃掉；assignUnidentified 手動指派未識別人員時 sourceRowId 改成「手動指派 · ...」而不是沿用原本的 Sheet 格式，避免重跑 Sheet 掃描時被誤判成舊 Sheet 產物一併清掉",
    ],
  },
  {
    version: '4.1.0',
    date: '2026-08-16',
    changes: [
      "minor(weekly-report): 移除「個人自助（舊流程）」整個模式與後端 sheet-analysis／sheet-analysis-draft／submit 端點，批次掃描成為唯一流程（使用者確認不需要保留舊流程）",
      "fix(weekly-report): 修正批次掃描先套用 Jira 單、再執行 Sheet 掃描時，Jira 加入的項目會被 Sheet 掃描結果整包覆蓋消失的問題——改成 Sheet 重掃時只重建 Sheet 來源的項目，Jira／手動新增的項目保留併回（跟 CodeX 討論定案）",
    ],
  },
  {
    version: '4.0.1',
    date: '2026-08-16',
    changes: [
      "fix(weekly-report):「預期結果」預覽表格 No 欄位拿掉「+」前綴，改回單純數字（1、2、3...），不再用 +N 表示新增列",
    ],
  },
  {
    version: '4.0.0',
    date: '2026-08-16',
    changes: [
      "major(weekly-report): 週報彙整整個資料模型架構重寫——從「一人一週固定一列、全部工作項目塞進同一格文字」改成「掃描來源資料、依人員/專案拆分成多列」，並新增可多選帳號的 Jira 整合，屬於 CLAUDE.md 版本規則定義的「架構重寫」等級變更。詳細變更內容見下方 3.99.0～3.101.2 各版紀錄（批次掃描審核模式、滿版版面、CodeX review 修正、公式儲存格評估、Jira 多帳號整合＋依專案自動分組＋多人拆分＋大小寫不敏感比對）——這些先前逐一以獨立版號記錄的變更，累積起來構成這次的架構重寫，故在此標記為 Major 進版節點，不重複貼一次完整內容",
    ],
  },
  {
    version: '3.101.2',
    date: '2026-08-16',
    changes: [
      "fix(weekly-report): Jira 帳號自動比對成員名單改成不分大小寫——已用真實資料證實 Jira 帳號 label 跟 Lark 成員名字大小寫可能不一致（帳號是「lusa」，Lark 選項是「Lusa」），原本用大小寫敏感的 Set 比對會誤判成「不在名單裡」而被錯誤擋下；比對到後一律用 Lark 那邊的真實大小寫寫回草稿，確保送出時對得上真實選項",
    ],
  },
  {
    version: '3.101.1',
    date: '2026-08-16',
    changes: [
      "fix(weekly-report): 修正多選 Jira 帳號查詢時，一張單被多個帳號查到（都是 reporter/verifier）卻只有第一個帳號實際拿到項目、其他共同帳號被吃掉的問題——改成每個帳號各自拿到一份，跟 Sheet 掃描「填寫人」欄位多人時拆成多筆是同一個原則",
    ],
  },
  {
    version: '3.101.0',
    date: '2026-08-16',
    changes: [
      "feat(weekly-report): Jira 撈單套用邏輯改成「同一人同一專案的多張單合併成一個項目」（單號用「、」分隔），不同專案各自獨立項目——專案認定不是用單號前綴猜，是抓 Jira 單真實所屬專案名稱（issue.fields.project.name，jira-by-range 端點新增回傳 jiraProjectName）比對 Lark 專案選項，正規化（去空白/連字號、轉小寫）後比對；已用真實資料驗證 DSFT 專案的 Jira 真實名稱是「P7-007 第三方測試」，正規化後跟 Lark 選項「P7-007-第三方測試」完全相等，8 張 DSFT 單會正確合併成一個項目、專案自動帶入 P7-007-第三方測試",
    ],
  },
  {
    version: '3.100.1',
    date: '2026-08-16',
    changes: [
      "fix(weekly-report): 批次掃描的「依人員分組草稿」「預期結果預覽」「確認送出」三塊改成常態顯示，不再綁定「跑過 Sheet 掃描」這個條件——原本只用 Jira 撈單、沒跑過 Sheet 掃描的話畫面會完全看不到任何草稿內容，改成只要 draftEdits 有資料就會顯示，沒有資料時顯示空狀態文字而不是整塊消失",
    ],
  },
  {
    version: '3.100.0',
    date: '2026-08-16',
    changes: [
      "feat(weekly-report): 批次掃描新增「依時間範圍撈 Jira 單（可多選帳號）」——沿用既有 /api/jira/accounts 帳號清單，可多選帳號各自用自己的 token 平行查詢（沒有動後端邏輯，前端對既有單帳號查詢 API 平行呼叫多次），結果合併顯示（同一張單被多個帳號查到會標示是哪些帳號）。「自動套用（依帳號建立項目）」直接用查詢帳號的 label 當成員，比對不到 Lark 成員名單的會擋下來（不靜默寫入），保留在清單裡改用「加入到哪個人」手動處理——刻意不永久用帳號 label 自動對應 Lark 成員名字，因為已用真實資料證實兩份名單不完全對得上（例如 Jira 帳號有「Eric Wu」但目標 Lark Base 成員名單沒有這個名字）",
    ],
  },
  {
    version: '3.99.2',
    date: '2026-08-16',
    changes: [
      "fix(weekly-report): 修正 Lark Sheets API 讀公式儲存格（例如常見的「摘要」欄位）只給公式原始文字、不是算好的值的問題——新增 evaluateConcatFormula() 處理最常見的「字串字面值＋同列儲存格參照、用 & 串接」窄範圍公式樣式（不是通用公式引擎，遇到看不懂的樣式直接放棄評估、保留原始文字），已用真實資料驗證 `\"[\"&F2&\"][\"&E2&\"]\"&I2` 正確算出 `[OSM][H5]修改loading图`，跟 Lark 前端顯示一致",
    ],
  },
  {
    version: '3.99.1',
    date: '2026-08-16',
    changes: [
      "fix(weekly-report): CodeX review 後修正批次掃描四個問題——① Sheet 讀取失敗不再靜默略過，新增 sourceErrors 明確顯示是哪個來源失敗；② 專案關鍵字 fallback 比對從「任一內容欄值 ≥2 字元命中」改成「最長命中優先＋最短 3 字元才參與比對」，避免 v2/QA 這類泛用短字誤配（已驗證 OSM 這類合法短代碼不受影響）；③ 批次送出部分失敗時不再整批保留重送——已成功的項目用送出當下 flatPreviewItems 的順序對應後端逐筆 index，直接從清單移除，避免重送造成重複建立（最關鍵的一個修正）；④ batch-submit 整個 handler 包進 try/catch，跟其他端點錯誤格式一致",
    ],
  },
  {
    version: '3.99.0',
    date: '2026-08-16',
    changes: [
      "feat(weekly-report): 新增「批次掃描審核」模式，取代原本「一人一列、全部項目塞進同一格文字」的做法——使用者提供真實 Lark Base 截圖證實團隊實際用法是一人一週多列、各自獨立專案+補充說明，工具原本的單列合併設計判斷錯誤。新流程：貼來源 Sheet 網址 → 選欄位對應（日期/填寫人/內容欄位，不同 Sheet 格式可能不同，故可自訂不寫死）→ 掃描週五起始 7 天時間窗內的列（用本地時區固定算，今天所在週期的週五 00:00 到下週四 23:59:59，畫面明確顯示今天日期與撈取範圍，範圍外/日期無法解析的筆數也會列出不靜默過濾）→ 依「填寫人」欄位拆分（已用真實資料證實這欄位是純文字逗號分隔如 'Eric Wu,Jack'，不是 Lark 結構化多選欄位；也已證實日期欄位是 Excel/Lotus 序列數字、可沿用 Jira 開單帶入功能驗證過的同一套轉換公式；也已證實公式儲存格如「摘要」欄位 API 讀到的是公式原始文字不是算好的值，因此改用使用者自選的「內容欄位」自己組字串，不依賴公式評估結果）→ 人名比對只允許命中既有成員名單（不用 substring，避免 Jack 誤中 Jackson），比對不到的人列在獨立「未識別人員」區塊可手動指派或忽略，不會被吞掉→ 依人員分組顯示可編輯草稿清單（專案下拉選單沿用真實 Lark 選項、關鍵字比對自動帶入、比對不到會擋住標紅要求手動選）→ 送出前有唯讀「預期結果」預覽表格（欄位對齊真實 Lark Base：No/專案/成員/補充說明）→ 一次批次建立多筆記錄（append-only 不 PATCH，逐筆送出各自記錄成功/失敗）。與 CodeX 討論定案：sourceRow/draftItem 資料分離、人名比對防呆、送出前統計、疑似重複用法後續再補。舊的「個人自助」單列流程（含依時間範圍撈 Jira 單、舊版 Sheet AI 摘要）保留在獨立分頁，未刪除，可切換使用；批次模式的 Jira 整合與跨 session 持久化去重提示列為後續項目，本版未做",
      "feat(weekly-report): 頁面改成滿版（只套用在這頁，透過 App.tsx 條件 class main-content--full 覆寫全站共用的 max-width，不影響其他頁面），並將本週 Lark Base 網址改為預設帶入固定連結、開啟頁面自動讀取一次，不用每次手動貼（欄位仍可編輯、仍可手動改連結重新讀取）",
    ],
  },
  {
    version: '3.98.1',
    date: '2026-08-12',
    changes: [
      "fix(osm): LuckyLink SAS/MML/G2S 版本統計補齊「一鍵全部取得」與「版本達標總覽」整合——上一版新增協定版本統計時，只做了獨立按鈕，沒接進 handleFetchAll（一鍵全部取得漏了這塊資料）也沒接進 VersionDashboard 的未達標彙整（沒把協定機台的未達標算進去）。補上 handleFetchLlProto 進 handleFetchAll 的 Promise.allSettled、按鈕 disabled 條件加 llProtoLoading；VersionDashboard 新增 llProto prop，計算在線且有目標版本又不吻合的協定機台，新增第 4 個統計卡「LuckyLink 機台」與「未達標機台（LuckyLink 協定）」分組列表（按協定+遊戲+版本分組，跟既有 OSM 機台分組同樣式）。同時調整協定版本區塊 UI：section header 說明文字過長導致 flex-wrap 換行、按鈕位置跑掉，已縮短文案；dashboard 改成依遊戲分組、SAS/MML/G2S 在內層展示（原本是協定→遊戲兩層反過來）；協定 accordion 列改用扁平樣式（.osm-proto-row），不再沿用 .osm-comp-ver-card 的大邊框卡片造成框中框",
    ],
  },
  {
    version: '3.98.0',
    date: '2026-08-12',
    changes: [
      "feat(osm): LuckyLink 新增 SAS/MML/G2S 版本統計——新分頁區塊，後端 GET /api/luckylink/protocol-versions 登入 LuckyLink 後台，分頁撈完整台 /slot/egmList（依 total 動態算頁數，pageSize=50，已用真實資料驗證 1480/1480 台、30 頁），依 sasversion 分類通訊協定：'mml'→MML、'g2s'→G2S、非空其他值（如 '602' 這類 SAS 協定規格版號）→SAS、空字串→NO_DATA。版號比對用 clientversion 欄位（sasversion 只用來分類，不是版號本身——已用真實資料驗證 MML 機台 clientversion='1.1.10' 與使用者提供範例吻合）。SAS/MML/G2S 三組各自依遊戲 name 分組、組內列出 gmid/clientversion/連線狀態，比對 machine_type_targets 表 category='LuckyLink' 的 sas/mml_server/g2s_server 目標版本（沿用既有 Lark 同步機制，key-value 結構本來就支援新 key，零額外改動）；isactive 只影響上線/離線徽章顯示，不影響達標判斷。NO_DATA（1300 台，多數機台尚未回報協定資料）不列出逐筆明細，只顯示一行統計數字（總數＋其中離線數），避免畫面塞入上千筆無意義資料；遊戲分組預設收合，展開後才顯示逐機台表格",
    ],
  },
  {
    version: '3.97.0',
    date: '2026-08-12',
    changes: [
      "fix(jira): 批量開單 Step 3「從 Lark 帶入」修正 select/multiselect/date 三種型別的格式轉換——原本 select/multiselect 直接把 Sheet 打的文字（例如「簡單」）當成 Jira 內部選項 id 送出去，但 Jira 的 id 是內部代碼，兩者不會相等，一定送出失敗；date 完全沒轉換，直接把 Sheet 原始值送給 Jira。改成 select/multiselect 用 rawVal 比對 field.options[].label（找不到再 fallback 比對 .id 本身），date 新增 normalizeDateValue()——已用真實 Lark Sheet 資料驗證，Lark Sheets API 的日期欄位原始值是「序列數字」（Excel/Lotus 慣例，day 0 = 1899-12-30），不是格式化字串，畫面上看到的日期是 Lark 前端自己轉換顯示的。任一值解析/比對失敗，applyLarkPrefill() 不會寫進 cellValues（反正 <select>/<input type=date> 也放不進去格式不對的值），改寫進 cellErrors 讓使用者送出前就看到明確原因（欄位名/Sheet原值/可選清單），不會靜默漏資料；validateDynamicFields() 送出前也會再次擋下同樣的問題，兩層都不放行",
    ],
  },
  {
    version: '3.96.1',
    date: '2026-08-12',
    changes: [
      "fix(weekly-report): 「從 Sheet 分析本週內容」AI 草稿改成條列格式——使用者用真實 OSM 週更新資料實測後回報原本輸出的一大段流暢摘要文字太冗長，改成固定格式「本週工作內容如下：」開頭、每個工作項目各佔一行用數字編號，prompt 明確禁止合併成段落、禁止加前言結語（例如不要寫「以下是整理結果」），降低模型加贅字的機率。已用真實內容重新測試確認格式正確",
    ],
  },
  {
    version: '3.96.0',
    date: '2026-08-12',
    changes: [
      "feat(weekly-report): 「從 Sheet 分析本週內容」新增第四級「無使用者」——原本完全沒比對到任何別名的列會直接被丟棄、使用者看不到也沒機會手動救回（例如 sheet 裡名字打法跟設定的別名不一致，明明是自己的列卻被漏掉）。改成 analyzeSheetRows() 不再過濾零命中的列，一律回傳（confidence: 'none'，獨立值不塞進 'low'，避免跟「同列命中多個別名」的語意混淆），依信心排序（high/mid/low 在前、none 一律排最後）。前端「無使用者 N 筆」獨立收合區塊，跟高/中/低信心分開顯示、預設收合＋不勾選，避免真正命中的列被大量雜訊淹沒；展開後可逐列手動勾選撿漏",
    ],
  },
  {
    version: '3.95.1',
    date: '2026-08-12',
    changes: [
      'fix(weekly-report): 「從 Sheet 分析本週內容」的「讀取並比對」按鈕沒反應——實際案例：打開面板時 Step 2 還沒選成員，別名清單是空的，按鈕被 disabled 正確擋住送出，但按鈕樣式（opacity/cursor）只吃 sheetLoading，沒反映 alias/URL 為空這兩個 disabled 條件，看起來還是亮著可點，點了以為沒反應。改成 disabled 判斷跟樣式共用同一個 sheetSubmitDisabled 變數；別名自動帶入 Step2 成員名的時機從「只在打開面板那瞬間」改成 useEffect 依賴 [sheetOpen, member]，面板開著時才選成員也能自動補上（只在清單仍是空的時候才自動帶入，不覆蓋使用者手動編輯過的清單）；別名或網址為空時額外顯示明確原因文字，不用使用者自己猜',
    ],
  },
  {
    version: '3.95.0',
    date: '2026-08-12',
    changes: [
      'feat(weekly-report): Step 3 新增「從 Sheet 分析本週內容」——貼最多 3 個 Lark Sheet 網址（各自獨立資料來源），依「比對別名」（預設帶入 Step2 選的成員名，可自行新增，少於 3 字元視為無效別名不參與比對）在每份 sheet 的每一格找精確比對（trim + 不分大小寫），依信心分三級：高信心（唯一別名命中、且命中在姓名類欄位，如負責人/填寫人/QA驗證人員等）預設勾選；中信心（唯一別名命中，但命中欄位非姓名類，如備註/描述）預設不勾、標「建議確認」；低信心（同一列命中多個不同別名，疑似多人任務/會議紀錄）預設不勾、標「可能多人相關」。每筆命中列都顯示 matchedCells 細節（命中欄位＋別名），不是黑箱判定。使用者確認勾選後按「AI 生成草稿」，只把確認過的列（依來源分開，不混成一坨）丟給 Gemini，prompt 明確要求依來源分開理解、合併成草稿、不確定的事項不要寫成已完成事實；AI 只負責摘要文字，「這列屬於誰」完全由後端 alias 規則決定，不交給 AI 猜。草稿顯示在預覽框，按「插入到內容」才真的塞進文字框（游標位置插入，不覆蓋已打的文字）',
    ],
  },
  {
    version: '3.94.0',
    date: '2026-08-12',
    changes: [
      'feat(jira): 批量更新狀態 Step 2 新增欄位篩選——比照批量修改/批量評論既有的 Sheet 欄位篩選模式（自動偵測 2~15 個唯一值的欄位），可依 Sheet 欄位縮小預覽清單範圍；全選改成只作用於篩選後可見的列，不會誤選被篩掉的隱藏列；「重新讀取」保留篩選條件，回到 Step 1 換網址重新讀取則清空',
      'feat(jira): 批量更新狀態、批量修改 兩個工具新增「Jira 目前狀態篩選」——跟上面的 Sheet 欄位篩選是不同資料來源（這個篩的是即時從 Jira API 抓回的單子狀態，不是 Sheet 本身欄位），獨立一排並標明來源避免混淆；選項從已載入的 Jira 資料動態收集，資料陸續回來時選項自動補齊；篩選啟用時，還沒抓到 Jira 狀態的列直接排除，不會模糊顯示造成筆數跳動',
    ],
  },
  {
    version: '3.93.0',
    date: '2026-08-11',
    changes: [
      'feat(weekly-report): 「本週工作內容」Step 3 新增「依時間範圍撈 Jira 單」，直接取代原本手動貼單號的「帶入摘要」——選開始/結束日期（預設本週一~今天），撈這個人 reporter 或 QA驗證人員符合其一的 Jira 單（沿用批次開單既有的 customfield_10440 驗證人員欄位，不用另外動態偵測），created 或 updated 落在範圍內都算、不限工作流程階段，不限制單一 project（撈這個人 token 能看到的所有專案）。查詢結果 checkbox 呈現（單號/摘要/狀態/更新時間/因 Reporter 或 QA驗證人員身份被撈出），可全選/取消勾選，「套用到內容」把選取的單號用「、」分隔組成一行插入文字框游標位置，自成一行不黏在既有文字後面。飛書多維表格純文字欄位無法嵌入可點擊超連結（已查證官方文件——要超鏈接必須是專門的「超鏈接」欄位類型），所以套用內容只放純單號，不放摘要/狀態/連結',
    ],
  },
  {
    version: '3.92.4',
    date: '2026-08-11',
    changes: [
      'fix(weekly-report): 成員/主要專案搜尋下拉改成自刻 combobox，取代原本的 input+datalist——實測發現 Chrome 下 datalist 建議清單要點兩次同一欄位才會跳出來，第一次點沒反應，體驗不直覺；根因是原生 datalist 開啟時機不可控，不是樣式能修的問題。改成自己控制 open/filter/highlight 狀態：單擊立即打開清單、打字即時篩選、可用滑鼠點選或鍵盤（ArrowUp/ArrowDown/Enter/Esc）操作、點外部自動關閉。範圍限定在 WeeklyReportPage.tsx 內部，不抽共用元件庫',
    ],
  },
  {
    version: '3.92.3',
    date: '2026-08-11',
    changes: [
      'fix(weekly-report): 成員（45 個）／主要專案（59 個）下拉選單改成可打字篩選——原生 select 選項太多很難找，改成 input+datalist（跟 CodeX 討論後選的方案：只有這兩個欄位需要，先用瀏覽器原生篩選機制而不是自刻 combobox）。新增驗證：datalist 允許打進去的值不在清單裡，成員為必填欄位打了不存在的名字會標紅框+提示文字並擋住送出，主要專案選填但填了一樣要驗證',
    ],
  },
  {
    version: '3.92.2',
    date: '2026-08-11',
    changes: [
      'fix(weekly-report): 寬螢幕下左右留白過多——原本整頁卡片寫死 maxWidth:720px 置中，改成 maxWidth:1200px，Step 2（選成員/主要專案）改左欄固定寬度、Step 3（本週工作內容文字框）改右欄自適應寬度＋加高，兩欄式排版比單純加大單欄寬度更好利用空間，也不會把下拉選單拉到不合理的寬度。同時移除頁面內重複的大標題（topbar 已經顯示標題），只保留說明文字',
      'fix(weekly-report): 補上窄螢幕斷點——上面兩欄排版原本純靠 flexbox 自然縮小，小筆電寬度（約 1024px）下文字框會被壓到只剩 ~340px，堪用但偏窄；新增 `useIsNarrow()` hook 監聽視窗寬度，<1100px 時 Step2/3 改回上下堆疊（左欄變滿寬），比純 flex 縮小更可預期，也不會在縮放/側邊欄開啟等情境下出現尷尬寬度',
    ],
  },
  {
    version: '3.92.1',
    date: '2026-08-11',
    changes: [
      'fix(design): [仙俠版] 頂欄（topbar）會隨頁面內容一起捲動，不會固定在頂部——根因是 `xianxia-complete.css` 的 `.app-main > * { position: relative; z-index: 1; }`（給裝飾覆蓋層設計的全域規則）跟 `.app-topbar` 本來在 App.css 就有的 `position: sticky` 特異度打平，仙俠版 CSS 是執行期動態插入、載入順序在後，後蓋前贏，意外把 topbar 的 position 蓋成 relative。修法是在 xianxia-complete.css 既有的 `.app-topbar` 專屬區塊補上 `position: sticky !important; top: 0 !important;`，不動 `.app-main > *` 那條（避免影響其他裝飾覆蓋層元素），全站所有頁面都受惠，已用真實捲動測試驗證',
    ],
  },
  {
    version: '3.92.0',
    date: '2026-08-11',
    changes: [
      'feat: 新增「週報彙整」——獨立工具（不掛在 OSM Tools 底下），每週貼上當週 Lark Base 網址，動態讀取「成员」/「专案」欄位的下拉選項（不寫死，因為每週是新表），選擇自己（必填）+ 主要專案（選填，橫跨多專案時可留空、細項各自在文字裡標專案），本週工作內容可混寫 Jira 單摘要（貼單號按「帶入摘要」，呼叫既有 /api/jira/batch-fetch-fields，用目前登入帳號的 email 當 Jira 帳號，不需要另外選 Jira 帳號）與手寫文字，插入時不覆蓋既有內容（插在游標位置）。送出直接新增一列到該 Lark Bitable。普通版／仙俠版兩版視覺同一套結構，只換配色與術語',
    ],
  },
  {
    version: '3.91.2',
    date: '2026-08-10',
    changes: [
      'feat(autospin): 三路對帳新增依帳號的啟用開關（`autospin_notify_prefs.compareEnabled`，預設開啟）——比對群組定義仍是全域共用（團隊量測標準），但要不要背景執行比對本身依帳號各自決定；關閉後該帳號執行中的機台完全不會再打 SLS/Pinus 查詢也不會寫入新的比對紀錄，畫面上有明確提示，重新開啟即繼續累積',
    ],
  },
  {
    version: '3.91.1',
    date: '2026-08-10',
    changes: [
      'fix(autospin): 三路對帳 SLS 憑證改成後端寫死（server/lib/sls.ts 常數 + env var 覆蓋管道），移除前端「SLS recordBet 憑證設定」面板——使用者不需要、也看不到/改不了這組憑證，跟其餘工具建置時就先準備好連線設定的慣例一致',
      'fix(autospin): 三路對帳比對群組的欄位新增從 window.prompt 手打路徑，改成依來源（SLS/Pinus/盒子）列出實際已知欄位的下拉選單（例如 SLS 的 requestJSON.amount／responseJSON.balance、Pinus 的 bet／win），使用者用選的不用自己猜路徑打錯字',
    ],
  },
  {
    version: '3.91.0',
    date: '2026-08-10',
    changes: [
      'feat(autospin): 新增「三路對帳」——AutoSpin 底下新分頁，跟執行同步即時比對三個資料來源（SLS recordBet log／機台盒子硬體日誌／前端 Pinus history），支援多機台並行、每台獨立統計，展開查看逐筆 Spin 明細。比對欄位不寫死，使用者自訂「比對群組」（例如「下注金額」= SLS requestJSON.amount + Pinus bet），伺服器每 20 秒背景跑一次比對（用 SLS roundId ↔ Pinus orderId 對應同一筆下注，兩邊都有資料且在容許誤差內才算相符），也可手動「試算目前資料」立即跑一次。機台盒子硬體日誌來源目前尚未串接，任何包含「盒子」欄位的比對群組會固定顯示「缺資料」並在畫面上明確標示，不會假裝已經比對過。SLS 走官方 @alicloud/sls20201230 SDK（新增憑證設定 UI，可測試連線），比對群組/結果存 autospin_compare_groups / autospin_compare_results 兩張新表；不新增獨立頁面權限位，跟既有的「後台對帳」分頁一樣掛在 autospin page key 底下',
    ],
  },
  {
    version: '3.90.14',
    date: '2026-08-07',
    changes: [
      'fix(autospin): v3.90.12 的「WS open 事件 + 30ms 輪詢搶時機」補丁實測仍會漏接 moneyNtc——用真實日誌驗證：熱更新（serverUpdateNtc）發生的同一秒，moneyNtc 就此完全消失、之後每次 Spin 全部 timeout_8s，證實事件驅動/輪詢這類非同步觸發，天生贏不了「遊戲建立新 pinus 物件後在同一個 tick 內同步呼叫 .on(\'moneyNtc\', ...)」這種情境，本質是在跟同步程式碼賽跑，永遠有機會賽輸。改用 patchMethod()：沿 prototype chain 找到「實際定義 .on()/.request() 的物件」直接補在那裡，而不是補在 instance 上——使用者 DevTools 截圖證實新 pinus 物件是 Object.create(EventEmitter.prototype) 建立的，同一個 prototype 物件會被之後每次 center update/斷線重連的新 instance 共用，.on() 幾乎必然定義在 prototype 上，只要補丁生效過一次就永久有效，之後所有重連建立的新 instance 自動繼承補丁版本，不再需要重新賽跑時機，徹底消除 race condition（.request() 若是 instance-level 則 fallback 回舊行為，靠輪詢/WS事件在每次重連後重新補一次，跟目前已知情況一致，且風險較低——request 是「發送後等回應」，沒有 on() 這種一次性註冊視窗問題）',
    ],
  },
  {
    version: '3.90.13',
    date: '2026-08-07',
    changes: [
      'fix(autospin): Agent 選擇清單「忙碌」文字修仙版下太淡看不清楚——誤用 var(--xx-gold-soft, #ead8a6) 當文字顏色，但 --xx-gold-soft 在修仙版實際定義成 12% 透明度的背景色調（給 badge/卡片背景用），不是給文字用，修仙版下這個變數有定義所以 fallback 的 #ead8a6 根本沒機會生效，變成幾乎看不見的淡色字；普通版沒載入這個變數才會意外顯示正常。改成直接用 #ead8a6，不再透過這個語意不對的 CSS 變數',
    ],
  },
  {
    version: '3.90.12',
    date: '2026-08-07',
    changes: [
      'fix(autospin): 修正熱更新切換 connector 後 moneyNtc 訊號永久收不到的問題——tryPatchPinus() 只靠固定 200ms 輪詢去抓新的 window.pinus 物件，但遊戲會在建立新物件後很快就呼叫 .on(\'moneyNtc\', ...) 註冊自己的監聽器；.on() 補丁只包裝「補丁生效之後」才呼叫的註冊，補丁生效前就註冊好的監聽器永遠不會被追溯包裝，等於跟遊戲賽跑，賽輸就永久漏接 moneyNtc（do_spin() 的訊號②完成判定也連帶失效，等於只剩訊號①能用，某些機種如 RISINGROCKETS 訊號①天生用不上，會固定卡滿 8 秒逾時）。改成在 PatchedWS 建立時、以及 WS open 事件當下都立即嘗試補丁（實測 DevTools 追蹤過，遊戲準備新 window.pinus 物件的時機早於呼叫 new WebSocket()，這兩個時機點都比固定輪詢更可能搶在遊戲註冊監聽器之前完成），輪詢間隔也從 200ms 收緊到 30ms 當保底',
    ],
  },
  {
    version: '3.90.11',
    date: '2026-08-07',
    changes: [
      'fix(autospin): v3.90.6 拿掉「找到有訊息的 frame 就提前 return」之後，實測發現熱更新切換 connector 時 page.frames 會把同一個實際頁面同時列出兩份 frame 物件，導致同一批 pinus/console 訊息被 drain 兩次、每一行都印出兩次一模一樣的內容（包含新增的「⚡ 偵測到熱更新」標記）。改成用 frame.url 在同一輪 poll_monitor_logs() 呼叫內去重，同一輪內 URL 相同的 frame 只處理第一個',
    ],
  },
  {
    version: '3.90.10',
    date: '2026-08-07',
    changes: [
      'feat(autospin): 執行日誌新增「下載」按鈕，一鍵下載完整原始日誌成 .txt 檔案——先前只能手動選取複製，長日誌貼到 Discord 會被自動截斷成 message.txt 附件，格式跟時間範圍都不方便對照。下載內容是完整未篩選的全部日誌（不受目前搜尋/分類篩選影響）',
    ],
  },
  {
    version: '3.90.9',
    date: '2026-08-07',
    changes: [
      'feat(autospin): 新增熱更新（center update）連線切換偵測——serverUpdateNtc pinus push 事件（遊戲收到後台通知換 connector 時推播，含新 host/port）除了照常併入一般的 [pinus:push] 那行，額外補一行明顯標記「⚡ 偵測到熱更新連線切換」，不用特地展開 pinus 分類篩選（預設全部收合）就能一眼看到熱更新切換時機，方便熱更新 TC 測試對照時間點',
    ],
  },
  {
    version: '3.90.8',
    date: '2026-08-07',
    changes: [
      'feat(autospin): 新增自動點掉 Jackpot 中獎通知彈窗（.notification-close 關閉鈕，例如「WIN THE JACKPOT」彈窗顯示中獎機台/帳號資訊）——這個彈窗會蓋住畫面含 Spin 按鈕，且可能在任何時候彈出，比照既有的選面額遮罩處理方式，每次 Spin 前都主動偵測並點擊關閉，不用等點擊失敗才處理。目前只加在 AutoSpin（長時間連續執行，較容易遇到），Machine Test 的 Spin 測試步驟較短暫未同步加入',
    ],
  },
  {
    version: '3.90.7',
    date: '2026-08-07',
    changes: [
      'fix(autospin): handleSetLiveInterval()（Spin 間隔「套用」按鈕）原本完全沒有錯誤處理——agentSessionId 還沒同步到時直接 silent return，API 失敗/網路錯誤也不檢查回應就結束，使用者會看到按鈕正常跑完 loading，但實際上這次設定可能完全沒送出去，且沒有任何提示。改成明確顯示錯誤訊息（未取得 Session / API 失敗原因），方便後續排查「套用後機台實際頻率沒變」這類回報是不是卡在這裡',
    ],
  },
  {
    version: '3.90.6',
    date: '2026-08-07',
    changes: [
      'fix(autospin): pinus 訊息監控在 poll_monitor_logs() 掃描多個 frame 時，找到第一個「有任何訊息」的 frame 就直接 return，不再繼續掃剩下的 frame——原本假設 pinus/console 訊息一定同時出現在同一個 frame，但大廳 frame 也有自己的 console.warn，遊戲的 window.pinus 卻在另一個子 iframe，只要大廳 frame 排在遊戲 iframe 前面且剛好有 console 訊息，就會在抵達真正有 pinus 資料的 frame 之前提前中斷，造成「console 有訊息、pinus log 永久是空的」。這才是真正根因，v3.90.1 修的「重連後補丁遺失」是另一個真實存在但不是唯一根因的問題。改成掃完所有 frame，不再提前 return',
    ],
  },
  {
    version: '3.90.5',
    date: '2026-08-07',
    changes: [
      'fix(autospin): 執行日誌「自動捲到底」按鈕修仙版下選中狀態也看不出來——這顆按鈕跟前兩個修過的不一樣，完全沒有掛 --active/--active-soft 修飾 class，純靠 inline style 切換顏色，v3.90.2 的 :not() 排除規則排除不到它。改成跟其他兩顆篩選 pill 一樣，選中時掛上 cr-pill--active class',
    ],
  },
  {
    version: '3.90.4',
    date: '2026-08-07',
    changes: [
      'fix(autospin): v3.90.2 修正按鈕狀態對比度時漏掉一個變體——.cr-pill 選中狀態實際用了兩種修飾 class（.cr-pill--active 給日誌分類篩選、.cr-pill--active-soft 給 pinus 分類篩選），上一版 :not() 只排除了前者，pinus 分類篩選 pill 選中時還是被蓋掉沒有高亮。補上 .cr-pill--active-soft',
    ],
  },
  {
    version: '3.90.3',
    date: '2026-08-07',
    changes: [
      'fix(uat-runner): Daily Ranking「每5分鐘更新」TC3(5分鐘後回查Bonus欄位是否真的更新)使用者明確決定：新表(獨立UAT PASS/FAIL兩checkbox)等滿5分鐘後若沒偵測到欄位變動，直接標記FAIL，不再留白等人工複核——production script(單一UAT測試checkbox，無獨立FAIL欄位可標)維持原樣不受影響',
    ],
  },
  {
    version: '3.90.2',
    date: '2026-08-07',
    changes: [
      'fix(autospin): 派工啟動後畫面短暫顯示啟動中、又立刻跳回派工啟動——handleDispatchAgent() 原本自己另開一個 2 秒輪詢計時器偵測 running，跟頁面本來就有的全域 4 秒輪詢（fetchStatus()）互相競態：兩個計時器都會設 agentRunning，先設 true 的那個之後，另一個用比較舊的資料把它蓋回 false，畫面就會閃一下又跳回去。拿掉重複的計時器，改成 agentRunning 一變 true 就用 useEffect 收掉「派工中…」狀態，只留單一輪詢來源',
      'fix(autospin): 修仙版下「派工啟動」「停止」「暫停」按鈕與日誌分類篩選 pill 的啟用/選中狀態對比度太弱、看不出來有沒有選到——.cr-btn/.cr-pill 有一條全站共用的「預設樣式」規則用了 !important，優先權跟 .cr-btn--jade/--cinnabar/--gold/.cr-pill--active 這些「實際狀態顏色」規則相同，只看誰在 CSS 檔案裡寫在後面就贏，剛好把這些狀態色蓋掉、全部變成同一種暗灰色。改成用 :not() 排除這些狀態 class，讓狀態顏色規則不再被蓋掉',
    ],
  },
  {
    version: '3.90.1',
    date: '2026-08-07',
    changes: [
      'fix(autospin): 修正 pinus 訊息監控在 center update／斷線重連後永久停止轉發的問題——注入腳本 tryPatchPinus() 原本只在第一次成功補丁 window.pinus 後就 clearInterval 停止輪詢，但遊戲收到 serverUpdateNtc（切換 connector）或重新連線時會建立全新的 window.pinus 物件，__toppathTracked 旗標掛在舊物件上不會延續，新物件從未被補丁過，pinus log 從此永久停止（WebSocket/console 補丁掛在不會被取代的全域物件上不受影響，這就是「console 有訊息但 pinus log 完全沒有」的落差）。改成持續輪詢不停止（tryPatchPinus() 本身已有 __toppathTracked 判斷是否已補過，重複呼叫成本可忽略），server/machine-test/runner.ts 的 PINUS_TRACKER_SCRIPT 同步修正',
    ],
  },
  {
    version: '3.90.0',
    date: '2026-08-07',
    changes: [
      'refactor(jira): 移除 Jira 批量開單頁的 PM 模式——原本 QA/PM 雙模式切換與 PM 模式專屬「從 Lark PM 規格自動建立 Epic + Story」流程（前端 JiraPmModeTab.tsx、後端 /api/jira/pm-read-bitable + /api/jira/pm-batch-create）整個拿掉，現在只保留 4 大批量工具（開單/評論/更新狀態/修改）。帳號管理的 role 欄位（qa/pm）與全域權限系統的 jira-pm 權限位刻意保留未動，供未來若要重新加回類似功能時使用',
    ],
  },
  {
    version: '3.89.3',
    date: '2026-08-07',
    changes: [
      'fix(uat-runner): MANUAL/SKIP的TC不再上傳截圖到Lark附圖欄位——這類TC本來就無法從後台單方面驗證(需前端/硬體才能確認)，留著後台截圖反而讓人誤以為有留下驗證證據；同時修正updateRecord()改成一律先清空附圖(不只在有新圖時才清)，確保這類TC上一版本殘留的舊截圖也會在下次執行時被清掉，不會清不掉；真正的FAIL(非MANUAL/SKIP、單次沒截到圖，例如navigation timeout)則不主動清空，保留前一次可能仍有效的驗證證據',
    ],
  },
  {
    version: '3.89.2',
    date: '2026-08-06',
    changes: [
      'fix(uat-runner): 逐筆審視「TC Registry」機制標記出的5筆重大drift TC時，發現Daily Ranking「Bonus settings可以正常設置」的doBonusSettings()有真實bug——新版表格(細分ALL/CP/BP後)是Start Ranking/End Ranking/Bonus三欄一組，原本邏輯對每個偵測到的input一律click+fill，遇到disabled的唯讀欄位會卡住逾時30秒；修好disabled偵測後，又發現Start/End Ranking兩欄有跨欄位驗證「start必須<=end」，原本對每欄各自填獨立隨機值容易產生無效組合、被後台悄悄拒絕(Save後無toast，實際是表單驗證錯誤但先前完全沒偵測)。最終修法：只修改Bonus欄位本身、Ranking等其他欄位保留原值不動，並新增錯誤訊息/表單驗證錯誤偵測，讓「Save後無toast」不再是無法追查原因的黑盒子；Game Record「可導出Excel表(沒有千分位)」、Player Credit Log「如果跟Egm Detail不同是正常的...AFT問題」補上note誠實記錄TC文字補充說明的內容與驗證範圍界線；5筆drift TC的registry快照已刷新為新表(UAT PASS/FAIL雙欄位表)的最新文字版本',
    ],
  },
  {
    version: '3.89.1',
    date: '2026-08-06',
    changes: [
      'fix(uat-runner): 修正tc-match-lib.cjs讀取APP_TOKEN/TABLE_ID時沒吃到LARK_APP_TOKEN/LARK_TABLE_ID環境變數覆蓋（regex只抓得到程式碼裡`process.env.X || \'預設值\'`的字串fallback部分），導致覆蓋率檢查工具不管有沒有指定非預設Lark表，永遠都在檢查正式表；補上EGM Status「kickout功能需正常」MANUAL偵測規則因TC文字內有實際換行、原本用.*漏配的bug（改用[\\s\\S]*跨行匹配）；Advert Set「每個渠道獨立設置」regex放寬吸收「每個主渠道獨立設置」新寫法，並在note文字誠實區分兩種寫法語意可能不同（未驗證是否真限定主渠道）；覆蓋率檢查工具新增「main()特判分支處理」分類，修正積分VIP（走main()獨立REWARD_POINTS_MAP分支、不經過SUBTYPE_MAP）被誤報成「無verifier對照」的問題',
    ],
  },
  {
    version: '3.89.0',
    date: '2026-08-06',
    changes: [
      'feat(uat-runner): OSM 後台 UAT TC 自動化腳本新增「TC Registry」穩定比對層——過去verifier內部直接用regex比對Lark即時抓到的TC文字挑分支，文字只要被PM/QA潤飾幾個字regex就會默默失效（同一天內已發生3次真實案例）。新增以record_id（天然穩定、TC沒被整筆刪除重建就不會變）為key的凍結文字快照(tc-registry.json)，執行時優先用凍結版文字跑regex比對；文字僅小幅潤飾（trigram相似度>=0.75）會自動吸收改用凍結版，不影響判定邏輯；相似度過低（疑似意圖真的變了）則不自動吸收，照舊用即時文字（可能對不到規則，變成可見的缺口，而非靜默用舊意圖誤判新測試）。新增 build-tc-registry.cjs（建立/人工確認後刷新快照）、tc-match-lib.cjs（比對邏輯共用lib，避免check-tc-coverage.cjs跟runtime各自維護一份導致邏輯分歧）；check-tc-coverage.cjs 同步擴充 registry drift 偵測報告。現有~30個verifier函式邏輯完全未變動，只有main()內2處呼叫改用解析後的有效文字。',
    ],
  },
  {
    version: '3.88.13',
    date: '2026-08-05',
    changes: [
      'fix(scripted-bet): v3.88.12 修正勾選框置中時算錯參考框大小，改得更低了——全站 `* { box-sizing: border-box }`，.scripted-check 宣告的 16×16px 已經包含 1px 邊框，實際內距框（絕對定位子元素的參考框）只有 14×14px，中心點在 (7,7) 不是 (8,8)。重新算出正確座標 left: 3.5px; top: 5px',
    ],
  },
  {
    version: '3.88.12',
    date: '2026-08-05',
    changes: [
      'fix(scripted-bet): 帳號執行清單的自訂勾選框（.scripted-check，border-left+border-bottom 旋轉 -45deg 畫出的打勾樣式）打勾符號沒有置中——算過座標後，畫勾的方框（7×4px）旋轉中心點是 (7.5, 6)，跟外層 16×16px 方框的真正中心 (8, 8) 差了 (-0.5, -2)，尤其垂直方向差了 2px 很明顯。改成 left: 4.5px; top: 6px，讓旋轉中心對齊外框中心',
    ],
  },
  {
    version: '3.88.11',
    date: '2026-08-05',
    changes: [
      'fix: 步驟圓圈（.step-dot，批量開單/評論/更新狀態/修改等多步驟流程共用）裡的數字看起來沒有置中——雖然已經用 flex align-items/justify-content 置中，但沒有明確設定 line-height，繼承瀏覽器預設值時，字型的行高上下留白不對稱，數字視覺上會偏移，且修仙版跟普通版套用不同 font-family、偏移量還不一樣。補上 line-height: 1，去除這個行高留白造成的偏移，兩個主題都會置中',
    ],
  },
  {
    version: '3.88.10',
    date: '2026-08-05',
    changes: [
      'fix(osm): 渠道同步重新整理按鈕在修仙版垂直位置偏下——根因是 ↻ 這個 Unicode 符號實際用哪個字型的哪個字符外框繪製，取決於瀏覽器當下的 font-family fallback 鏈；修仙版額外套用 body { font-family: Noto Sans TC/Microsoft JhengHei/PingFang TC } + font-variant-emoji: text，普通版沒有這兩條規則，兩邊選到的實際字符外框不同、內部留白高度不同，才會看起來位置不一樣。改用跟 AutoSpin 執行監控頁「重新整理」同一顆手繪 SVG 圖示（純向量線條，不吃字型渲染），兩個主題保證像素級一致，徹底解決這類字符渲染差異問題',
    ],
  },
  {
    version: '3.88.9',
    date: '2026-08-05',
    changes: [
      'fix(osm): v3.88.8 拿掉按鈕文字內容改成純 CSS 裝飾菱形，結果普通版沒有載入 xianxia-complete.css、::before 規則不生效，變成整顆按鈕空白看不到任何圖示——改回真正的文字內容（↻ 字元本身，兩個主題都吃得到），只在修仙版關閉會疊加在上面的裝飾菱形（.osm-btn--icon-only::before 移到 xianxia-complete.css），並把 ↻ 字元放大（App.css font-size 12px→16px，全域生效不分主題），解決原本字太小的問題',
    ],
  },
  {
    version: '3.88.8',
    date: '2026-08-05',
    changes: [
      'fix(osm): v3.88.6 移除渠道同步重新整理按鈕的 ↻ 文字後，按鈕左右內距與裝飾圖示的 margin-right 都還是照原本搭配文字標籤時的尺寸留著，變成一個裡面大部分是空白的長方形。新增 .osm-btn--icon-only 修飾類別，把內距收緊成貼合圖示本身的緊湊尺寸',
    ],
  },
  {
    version: '3.88.7',
    date: '2026-08-05',
    changes: [
      'fix(machine-test): 機台自動化測試「機台設定檔」表格（新增機型/上傳基準圖/上傳參考音頻/編輯/複製/刪除按鈕）移除 .btn-ghost 的圓形裝飾圖示——這張表格按鈕多且欄位擠，每顆按鈕前面都疊一個圓圈反而顯得雜亂。新增 .machine-profile-panel 範圍類別只關閉這個面板內的裝飾圖示，.btn-ghost 是全站 22 個檔案共用的設計元素，不動全站其他按鈕',
    ],
  },
  {
    version: '3.88.6',
    date: '2026-08-05',
    changes: [
      'fix(osm): v3.88.5 修正重複圖示時選錯留哪個——改成保留 .osm-btn::before 統一的裝飾方塊圖案，移除按鈕文字內容裡的 ↻ 字元本身，拿掉上一版新增但現在用不到的 .osm-btn--icon 修飾類別',
    ],
  },
  {
    version: '3.88.5',
    date: '2026-08-05',
    changes: [
      'fix(osm): 修仙版下 OSM Tools 渠道同步列表的單台「↻」重新整理按鈕出現重複圖示——.osm-btn::before 全站統一加上裝飾用菱形，對有文字標籤的按鈕（例如「告警設定」）是合理的圖示替代，但這顆按鈕整個內容就只有 ↻ 一個字元，疊加後變成看起來像兩個圖示黏在一起。新增 .osm-btn--icon 修飾類別關閉裝飾菱形，只套用在這顆按鈕；巡查全站其餘 .osm-btn 用法皆有文字標籤，沒有其他遺漏',
    ],
  },
  {
    version: '3.88.4',
    date: '2026-08-05',
    changes: [
      'fix(osm-uat): 總綱試煉（UAT 整合測試）點擊「執行測試」後，按鈕沒有正確切成「執行中」外觀（執行測試維持高亮、停止一直沒亮起）——handleRun() 先呼叫 connectSSE() 重新連線，才送出 POST /api/osm-uat/run，GET /api/osm-uat/stream 開頭送出的「目前狀態」快照有機會讀到伺服器端還沒被 POST handler 更新的舊 session 狀態（例如上一輪的 done/error），把剛設成 running 的畫面立刻蓋回去；改成等 POST 成功（此時伺服器端 session.status 保證已經是 running）才連線 SSE，GET /stream 本來就會重播完整歷史 log，不會漏看任何一行',
    ],
  },
  {
    version: '3.88.3',
    date: '2026-08-05',
    changes: [
      'fix(osm-uat): 後台 UAT TC 測試腳本（run-lark-tc-backend.js）截圖上傳 Lark 一律失敗——uploadAttachment() 用的是 Node 原生全域 FormData（沒有 import form-data 套件），卻用 form-data 套件的寫法呼叫 form.append(\'file\', fileBuffer, {filename, contentType}) 直接塞 Buffer 進去（原生 FormData 只吃 Blob）+ 呼叫原生 FormData 不存在的 form.getHeaders()，從一開始就沒有真的成功上傳過（"Expected value (...) to be an instance of Blob" 報錯）。改成 new Blob([fileBuffer], {type}) 包裝後 append，並移除手動設定的 headers（原生 fetch+FormData 會自動算出正確的 multipart boundary，手動塞舊寫法的 headers 反而會蓋掉）。TC 通過/失敗判斷邏輯本身不受影響，只有附圖沒有真的寫入 Lark',
    ],
  },
  {
    version: '3.88.2',
    date: '2026-08-05',
    changes: [
      'fix(jira): SheetUrlEntryStep（批量評論/更新狀態/修改 Step 1 共用元件）錯誤訊息框跟上方來源切換按鈕、下方網址輸入框+讀取按鈕之間沒有留間距，畫面貼太緊，補上 marginTop/marginBottom',
    ],
  },
  {
    version: '3.88.1',
    date: '2026-08-05',
    changes: [
      'fix(jira): 修正 v3.88.0 上線後的正式環境報錯「n.trim is not a function」——SheetUrlEntryStep 共用元件的讀取按鈕 onClick={onSubmit} 會把 React 點擊事件物件當成第一個參數轉發進去，剛好 v3.88.0 把 handleCommentTabLoad/handleUpdateFetchBitable/handleEditTabLoad 改成接受 urlOverride 參數，導致事件物件被當成網址字串呼叫 .trim() 而炸掉；改成 onClick={() => onSubmit()} 不轉發事件',
      'fix(jira): 「最後使用的 Sheet」自動帶入邏輯改成依 (分頁, 網址, 來源) 組合記錄，不再是單純「這個分頁本輪讀過了嗎」——先前若中途換成另一份 Sheet，切回已經自動讀過的分頁不會抓到最新網址，需要手動重讀；現在只要換了新 Sheet，切到任何分頁都會自動抓最新的，同一份 Sheet 才不會重複觸發（Codex code review 建議修正）',
    ],
  },
  {
    version: '3.88.0',
    date: '2026-08-05',
    changes: [
      'feat: Jira 批量開單/評論/更新狀態/修改 4 個工具切換時自動帶入「最後使用的 Sheet」網址，不用每次切換都重貼——切到批量評論/更新狀態/修改時會自動帶入網址並自動重新讀取一次（每個分頁這次頁面停留期間只自動觸發一次），切到批量開單只自動帶入網址（Step 1 選專案/Issue 類型要先完成，不自動送出讀取請求）。每個工具原本的手動「讀取」/「重新讀取」按鈕都還在，可以隨時換一份不同的 Sheet',
    ],
  },
  {
    version: '3.87.13',
    date: '2026-08-05',
    changes: [
      'refactor: 抽出共用元件 SheetUrlEntryStep——批量評論/更新狀態/修改 3 個工具的 Step 1（貼 Sheet URL 整個畫面：標題/說明/來源切換/URL 輸入框/讀取按鈕/操作說明）版面結構完全一樣，只有文字內容不同，現在共用同一份實作，取代先前只抽出來源切換按鈕的做法。批量開單的 Step 2 版面明顯不同（獨立表格說明區塊），維持自己的實作',
    ],
  },
  {
    version: '3.87.12',
    date: '2026-08-05',
    changes: [
      'refactor: 抽出共用元件 SheetSourceToggle（Lark Spreadsheet / Google Sheets 來源切換按鈕）——批量開單/評論/更新狀態/修改 4 個工具的 Step 1 都有一模一樣的兩顆按鈕，只有 state 變數名字不同，現在共用同一份實作。只抽按鈕組本身，URL 輸入框版面差異較大維持各自實作，不硬塞進同一個元件',
    ],
  },
  {
    version: '3.87.11',
    date: '2026-08-05',
    changes: [
      'refactor: JiraPage.tsx 拆分批量開單 Step 4（建立結果 + 待回填重試，約 105 行）到 JiraCreateStep4.tsx，用 sed 逐字搬移確認零內容變動。至此批量開單四個步驟（Step 1-4）與 PM 模式皆已拆成獨立元件，加上先前拆完的批量評論/更新狀態/修改，JiraPage.tsx 從最初的 6123 行降到 3687 行，5 個批量工具全數模組化完成',
    ],
  },
  {
    version: '3.87.10',
    date: '2026-08-05',
    changes: [
      'refactor: JiraPage.tsx 拆分批量開單 Step 3（動態欄位開單，這個流程最大最複雜的一段，約 680 行）到 JiraCreateStep3.tsx。這次改用 sed 直接搬移 JSX 內容（不是手動重打），從根本避免大範圍手動搬移時手滑打錯字的風險，逐字比對確認零內容變動。getField/needsCreate/stageBadgeClass/stageLabel/SHEET_FIELD/UserFieldSearch 一併 export 供新檔案匯入',
    ],
  },
  {
    version: '3.87.9',
    date: '2026-08-04',
    changes: [
      'refactor: JiraPage.tsx 開始拆分「批量開單」（最大最複雜的主流程）——Step 1（選擇專案/Issue 類型）與 Step 2（選擇資料來源）先搬到 JiraCreateStep12.tsx，逐字比對確認零內容變動。Step 3（動態欄位開單，約 700 行）與 Step 4 留在下一輪處理',
    ],
  },
  {
    version: '3.87.8',
    date: '2026-08-04',
    changes: [
      'refactor: JiraPage.tsx 拆分 PM 模式（從 Lark PM 規格批次建立 Epic + Story，約 173 行）到 JiraPmModeTab.tsx，狀態以 props 傳入。這個模式的狀態本來就是獨立一份，跟 QA 模式的 trackedIssues 完全無關，逐字比對確認零內容變動',
    ],
  },
  {
    version: '3.87.7',
    date: '2026-08-04',
    changes: [
      'refactor: JiraPage.tsx 拆分第四步——「批量修改」整個分頁（Step 1~4，約 576 行，含跟批次開單流程共用的摘要前綴功能）搬到 JiraBatchEditTab.tsx，狀態以 props 傳入。附件預覽 Lightbox 因為 render 本身就在共用區塊、不屬於這個分頁，維持留在 JiraPage.tsx，只傳觸發用的 setter。逐字比對確認搬移過程零內容變動',
      'refactor: JiraPage.tsx 從最初的 6123 行降到 4672 行，批量開單以外的 3 個批量工具（評論/更新狀態/修改）皆已拆成獨立元件',
    ],
  },
  {
    version: '3.87.6',
    date: '2026-08-04',
    changes: [
      'refactor: JiraPage.tsx 拆分第三步——「批量更新狀態」整個分頁（Step 1~3，約 345 行）搬到 JiraBatchUpdateTab.tsx。這個分頁的狀態本來就是獨立一份，不像批量評論那樣跟批次開單流程共用，逐字比對確認搬移過程沒有任何內容變動',
    ],
  },
  {
    version: '3.87.5',
    date: '2026-08-04',
    changes: [
      'refactor: JiraPage.tsx 拆分第二步——「批量評論」Step 3（設定評論內容 + 預覽送出，原本最大最複雜的一段，約 470 行）搬到 JiraBatchCommentStep3.tsx，狀態仍以 props 傳入不改行為。同時移除這段 JSX 裡跟批次開單流程共用但已經不可達的死分支（批次開單本身的 Step 5 畫面早就不存在，見 CLAUDE.md 記錄），順便清掉只被這些死分支使用的 refreshingSheet/handleRefreshSheetForComment 死代碼',
      'refactor: JiraPage.tsx 從原本 6123 行降到 5488 行（批量評論相關邏輯已全數拆到獨立檔案）',
    ],
  },
  {
    version: '3.87.4',
    date: '2026-08-04',
    changes: [
      'refactor: JiraPage.tsx（6123 行）拆分第一步——把「批量評論」Step 1/2 的畫面搬到獨立元件 JiraBatchCommentTab.tsx，狀態仍留在 JiraPage.tsx 以 props 傳入，不動共用的 trackedIssues 狀態，行為不變。同時把 StepGuide/ReloadSheetButton 兩個共用元件（原本在 JiraPage.tsx 內重複定義，20 處使用）移到 components/JiraStepWidgets.tsx',
    ],
  },
  {
    version: '3.87.3',
    date: '2026-08-04',
    changes: [
      'fix: 頂欄「靈脈穩定」/「系統正常」原本是寫死的裝飾文字，沒接任何真實健康檢查。改成每 30 秒打一次 /api/health，失敗時顯示「靈脈紊亂」/「連線異常」+ 紅點，滑鼠移上去顯示原因',
    ],
  },
  {
    version: '3.87.2',
    date: '2026-08-04',
    changes: [
      'fix: 全站盤點清除「開頭多餘一個字」的殘留字元（疑似先前 emoji 替換未完全清乾淨），共 12 個檔案、約 30 處——AutoSpinPage/JackpotPage/JiraAccountModal/ImageCheckPage/GeminiSettingsModal/HistoryPage/MeterReconcilePage/EgmDayCountPage/OsmUatPage/MachineTestPage/JiraPage/GsStatsPage/GsPdfTestCasePage。逐一人工確認排除「在/以/若/跟/請」等正常中文開頭的句子，只清掉真正的殘留字',
    ],
  },
  {
    version: '3.87.1',
    date: '2026-08-04',
    changes: [
      'fix: 移除 Discord 通知設定標題「訊 Discord 通知設定」與 AutoSpin「人 目前帳號」開頭的多餘字元',
      'fix: 機台測試頁「日誌 API 環境」QAT/PROD 選項的 radio 按鈕加上主題色 accent-color，邊框改回跟其他區塊一致的深色，不再顯得突兀',
      'fix: URL 帳號池「使用中」統計數字為 0 時不再顯示紅色（0 台使用中是正常狀態，不該用警示色）',
    ],
  },
  {
    version: '3.87.0',
    date: '2026-08-04',
    changes: [
      'feat: 系統管理頁新增「調整境界」——管理員可直接改某帳號的累計登入天數（或用下拉選單快速帶入境界門檻），之後該帳號正常登入仍會從新天數繼續累計，不是額外的覆寫欄位',
    ],
  },
  {
    version: '3.86.1',
    date: '2026-08-04',
    changes: [
      'fix: 移除 Dashboard（修仙版）Hero 橫幅的「觀照全境」／「巡覽道錄」捲動捷徑按鈕——目標區塊本來就緊接在 Hero 下方，按鈕的捷徑效果很小，移除後畫面更簡潔',
    ],
  },
  {
    version: '3.86.0',
    date: '2026-08-04',
    changes: [
      'feat: 新增「每日仙語」功能——Dashboard（修仙版）Hero 橫幅下方顯示每日一則國漫/仙俠小說經典語錄（凡人修仙傳/仙逆/斗破蒼穹/誅仙），語錄庫存 DB 可隨時新增，抽選採不重複循環制（整輪抽完才重新洗牌），普通版整個隱藏',
      'feat: 新增「每日仙語管理」頁（系統分區），可手動新增/編輯/刪除語錄，或用 AI 建議候選語錄草稿（僅供參考，需人工確認出處後才存入，避免 AI 編造不存在的句子）',
    ],
  },
  {
    version: '3.85.5',
    date: '2026-08-04',
    changes: [
      'fix: 機台自動化測試「最後更新」時間不準——原本是用瀏覽器收到 SSE 推送的當下時間，只要重新整理頁面/SSE 重新連線就會被誤設成「現在」，即使 OSMWatcher 早就已經斷線資料是舊的也一樣。改成伺服器記錄「真正最後一次收到 OSMWatcher webhook」的時間，透過 SSE payload 帶給前端，這個時間只有 OSMWatcher 真的還在推送才會往前跳',
    ],
  },
  {
    version: '3.85.4',
    date: '2026-08-04',
    changes: [
      'fix: 普通版 Dashboard 仍殘留仙語——先前只把 Hero 橫幅段落做了 themeMode 切換，底下的 4 張統計卡標籤（在線弟子/在冊道契/靈脈負荷/靈力儲量）與「在場弟子錄」面板標題是獨立的 JSX，沒有一起處理，普通版下還是顯示修仙用詞。改成依 themeMode 顯示對應的白話版本（在線人數/登入 Session/請求負載/記憶體用量/在線使用者列表）',
    ],
  },
  {
    version: '3.85.3',
    date: '2026-08-04',
    changes: [
      'fix: 修仙版登入畫面菱形徽章圖片歪掉——.auth-login-lock 用 rotate(45deg) 把方形容器轉成菱形，原本靠 ::first-letter 把內容文字反向轉正，但實際內容是 <img>（XianxiaIcon），::first-letter 對元素節點不生效，圖片跟著容器一起歪了 45 度。改成直接對 .xianxia-icon 圖片元素套用反向旋轉',
    ],
  },
  {
    version: '3.85.2',
    date: '2026-08-04',
    changes: [
      'fix: 登入畫面普通版隱藏修仙圖示——「太玄道樞」印記圖示（帳號/新增帳號/PIN 驗證三種畫面各一個）先前沒有跟著版面模式切換，普通版下也會顯示，補上 themeMode 判斷只在修仙版顯示',
    ],
  },
  {
    version: '3.85.1',
    date: '2026-08-04',
    changes: [
      'fix: 版面模式預設改回普通版——首次進站（或清過 localStorage）之前預設是修仙版，改成沒有存過偏好時預設普通版，使用者自己選擇要不要切換成修仙版。登入畫面（AuthLoginModal）之前完全沒有跟著版面模式切換，「太玄道樞」標題與「擇一道契入樞，啟封 Jira 與諸般術器」文案不論哪個模式都會顯示；補上 themeMode prop，普通版下改回「Toppath Tools」與「選擇帳號登入」。design/xianxia 分支已於本次合併進 main（fast-forward，main 先前沒有其他變動），版號從此拿掉 -xianxia 分支後綴',
    ],
  },
  {
    version: '3.85.0-xianxia.9',
    date: '2026-08-04',
    changes: [
      'feat(design): [design/xianxia 分支] 收錄 CodeX 產出的境界突破動畫最新調整（CultivationBreakthroughOverlay 元件精修）與九境突破背景素材 breakthrough-bg-v1，準備合併進 main',
    ],
  },
  {
    version: '3.85.0-xianxia.8',
    date: '2026-08-04',
    changes: [
      'fix(design): [design/xianxia 分支] OSM Tools 頁面「全部同步」等 9 個按鈕移除重複圖示——這些按鈕都是 .osm-btn class，已經會自動套用 CSS 畫的圖示，但文字裡還留著 ⟳ Emoji（掃描範圍先前沒涵蓋到這個 Unicode 區段），變成雙圖示。',
      '修正 .two-col 兩欄沒有真的對半分的問題——grid-template-columns 原本是 1fr 1fr，但 grid 項目預設 min-width:auto，內容夠寬（長網址、不換行的按鈕列）時會撐大該欄，把另一欄擠小；改成 minmax(0, 1fr) minmax(0, 1fr) 強制真正的 50/50（TestCase 生成頁的「輸入規格書網址」/「執行結果」等所有用到 .two-col 的地方都受惠）',
    ],
  },
  {
    version: '3.85.0-xianxia.7',
    date: '2026-08-04',
    changes: [
      'fix(design): [design/xianxia 分支] 普通版隱藏 Dashboard Hero 橫幅——這塊是直接寫死在 DashboardPage.tsx 的 JSX 結構（人物立繪/「萬法歸樞，諸事可觀」標題/巡覽按鈕），不受 CSS 開關影響，先前是已知限制。改成 DashboardPage 接收 themeMode prop，普通版下改用原本（改版前）那種單純標題＋說明文字，不顯示 Hero 橫幅內容',
    ],
  },
  {
    version: '3.85.0-xianxia.6',
    date: '2026-08-04',
    changes: [
      'fix(design): [design/xianxia 分支] 普通版仍殘留修仙用語與未上色元件——子分頁（OSM Tools 展開後那些）走的是獨立於 NavLabel 元件的內聯判斷式，先前調整雙標籤時漏掉這裡，還是顯示卷宗/靈脈校準等修仙名稱；補上 themeMode 判斷。頂欄「TAIXUAN CONTROL CENTER」字樣、術式風搜尋框提示文字、「靈脈穩定」狀態、裝飾用印章圖示，普通版下改為隱藏或替換成中性文字（搜尋功能頁面／系統正常）。全域搜尋下拉結果、頂欄標題副標，題名跟副標相同時不重複顯示。另外補上 .sidebar-version-link/.app-global-search/.app-topbar-status 的基礎版樣式（先前只有 xianxia-complete.css 有樣式，沒載入時長得像沒套用過任何樣式的原生按鈕/輸入框）',
    ],
  },
  {
    version: '3.85.0-xianxia.5',
    date: '2026-08-04',
    changes: [
      'fix(design): [design/xianxia 分支] 修正境界稱號登入天數只在「重新登入」才會計算的問題——原本 recordLoginDay() 只掛在 /api/auth/login，但登入 session cookie 有效期 7 天，這期間內重新整理/重開瀏覽器不會再打登入 API（cookie 還有效），導致「有在用但沒重新登入」的天數沒被算到，變成不登出重登就不會累加。改成掛在 server/index.ts 的全站共用 middleware，只要當天打過任何一支已登入的 API（含 heartbeat）就算，才是「今天真的有在用」的正確訊號',
    ],
  },
  {
    version: '3.85.0-xianxia.4',
    date: '2026-08-04',
    changes: [
      'feat(design): [design/xianxia 分支] 新增「普通版／修仙版」切換——側邊欄底部新增版面模式開關，可即時切回原本 main 分支的樣子，選擇存在 localStorage。xianxia-complete.css 改放 public/ 由 App.tsx 動態插入/移除 <link>（不再靜態 import 打包進主 CSS，那樣永遠會生效無法整份關掉）。普通版下會隱藏：側邊欄雙標籤（只顯示原功能名）、境界稱號徽章、群英榜排行榜（含側邊欄入口）、背景境界切換、側邊欄品牌名稱改回 Toppath Tools。已知限制：目前只做全站共用外殼的切換，個別頁面更深層的修仙化改動（如 Dashboard Hero 橫幅結構）在普通版下會變成無樣式排版，不是逐頁精準復原成 main 分支原貌。同一批一併收錄 CodeX 產出的群英榜九境動態美術（realms-v1/animated-v1/v2、effects-v1/v2 等素材資料夾）',
    ],
  },
  {
    version: '3.85.0-xianxia.3',
    date: '2026-08-04',
    changes: [
      'feat(design): [design/xianxia 分支] 新增境界排行榜「群英榜」頁面——側邊欄「宗門維運」分區新增獨立頁面，列出所有帳號依累計登入天數排名（不含 token），目前登入的帳號那一列會高亮。新增 GET /api/account/cultivation/leaderboard 端點與 server/shared.ts 的 getCultivationLeaderboard()。跟其他系統頁面一樣走 ALL_PAGE_KEYS/SystemAdminPage 權限表控管可見性（新增 cultivation-board page key）。已本機驗證排行榜資料正確（依真實帳號資料排序）',
    ],
  },
  {
    version: '3.85.0-xianxia.2',
    date: '2026-08-04',
    changes: [
      'feat(design): [design/xianxia 分支] 帳號境界稱號改成依「累計登入天數」推進，不再是操作次數——同一天內重複登入只算一天。改成掛在 auth-session.ts 的 createAuthSession()（每次登入成功時）呼叫新的 recordLoginDay()，account_cultivation 表欄位改為 active_days/last_login_date（舊的 total_actions 欄位保留但不再使用）。9 階門檻改成天數：7/30/90/180/365/730/1460/2555 天。已跑過 ALTER TABLE 遷移確認舊資料庫升級不會壞',
    ],
  },
  {
    version: '3.85.0-xianxia.1',
    date: '2026-08-04',
    changes: [
      'feat(design): [design/xianxia 分支] 新增帳號境界稱號——側邊欄帳號區塊顯示一個小徽章，依累計操作次數自動晉升，靈感取自《凡人修仙傳》修煉境界（練氣期→築基期→金丹期→元嬰期→化神期→煉虛期→合體期→大乘期→渡劫期，共 9 階）。計數來自 addHistory() 每次呼叫時對新增的 account_cultivation 表做 upsert 遞增（operation_history 本身每 7 天會被清空，不能拿來算累計，這張新表永不清除）。新增 GET /api/account/cultivation 端點。純展示用途，不影響任何權限判斷',
    ],
  },
  {
    version: '3.84.0-xianxia.16',
    date: '2026-08-04',
    changes: [
      'fix(design): [design/xianxia 分支] 版面滿版適配 + 背景再調亮——.main-content 原本固定 max-width:1280px（.dashboard-page 想放寬到 1420px 也沒用，父層先卡住），寬螢幕下右側會留一大塊空白；放寬到 1800px，.dashboard-page 改成跟隨父層 100%，一般 1920 螢幕看起來接近滿版。背景圖再調亮一階（頂部不透明度 .16→.04，全黑位置 82%→88%），細節更明顯',
    ],
  },
  {
    version: '3.84.0-xianxia.15',
    date: '2026-08-04',
    changes: [
      'fix(design): [design/xianxia 分支] 兩個全站性樣式漏洞——① 原生 checkbox/radio 全站從未套用主題（系統管理權限表、機台設定測試項目、URL 帳號池彈窗、Jackpot 監控「發 LARK」等多處都還是瀏覽器原生藍色方塊/圓點），改用 accent-color 重新上色，風險低、涵蓋全站。② `.main-content button:not([class])` 這條「給完全沒有樣式的陽春按鈕一個預設外觀」的規則，background/color 用了 !important，蓋掉所有「用 inline style 依選取狀態切換底色」的分段選擇按鈕（Performance Meter 對帳的 OSM/GCP 來源、Gaming Day/自然日 查詢範圍等），變成不管有沒有選中看起來都一樣、只有滑鼠移過去那瞬間會變色。拿掉 background/color 的 !important，讓真的有自己背景色的按鈕保留原色，只有完全沒設定背景色的按鈕才會落到預設樣式',
    ],
  },
  {
    version: '3.84.0-xianxia.14',
    date: '2026-08-04',
    changes: [
      'fix(design): [design/xianxia 分支] 開關按鈕的圓形滑塊改回統一白色——上一版把 ON 狀態的滑塊改成深色（在亮色軌道上取對比），結果 OFF 狀態的滑塊反而是較亮的灰色，兩者一比看起來像顏色邏輯反了（較亮的滑塊卻是關閉狀態）。改成滑塊不分開關狀態一律白色，只靠軌道顏色（玄月青=開/深灰=關）判斷狀態，符合一般開關元件的慣例',
    ],
  },
  {
    version: '3.84.0-xianxia.13',
    date: '2026-08-04',
    changes: [
      'fix(design): [design/xianxia 分支] 修正登入後第一次進 Dashboard 顯示「監控資料載入失敗：unauthenticated」——App.tsx 原本頁面內容（含 Dashboard）不管有沒有登入都會掛載，AuthLoginModal 只是疊在最上層的浮層，所以 App 一啟動 DashboardPage 就會先發一次注定失敗的 /api/dashboard/summary（此時還沒登入），這次失敗的錯誤會留在畫面上，直到登入完成、下一次 30 秒輪詢才會自動清掉，中間這段時間使用者看到的就是這行過期的錯誤訊息。改成整個頁面內容區塊（main-content 與 Game Show 特例）都包在 globalAccount 判斷內，登入完成前不掛載，避免任何頁面提前打出一定會失敗的已登入限定 API',
    ],
  },
  {
    version: '3.84.0-xianxia.12',
    date: '2026-08-03',
    changes: [
      'fix(design): [design/xianxia 分支] 全站背景圖調亮、AutoSpin/Discord 通知設定的開關按鈕改為高對比——背景原本上到下黑色漸層太重（62% 就幾乎全黑），降低不透明度並把全黑的位置往下推到 82%，垂直取景位置從 18% 調到 28% 帶出更多雲霧樓閣細節；開關按鈕原本 ON/OFF 兩色（藍/深灰）在暗色底下不容易一眼分辨，改成 ON＝發光玄月青、OFF＝明顯深灰，兩者對比拉大，AutoSpinPage.tsx 與 DiscordNotifySettingsPage.tsx 各自獨立的 ToggleSwitch 元件都同步修正',
    ],
  },
  {
    version: '3.84.0-xianxia.11',
    date: '2026-08-03',
    changes: [
      'fix(design): [design/xianxia 分支] 移除重複圖示——.section-title 全站已透過 CSS ::before 自動加上小菱形符印，機台自動化測試「操作流程」與 TestCase 生成「Lark Bitable 欄位結構」兩處另外手動插入 XianxiaIcon，變成同一個標題前面出現兩個圖示。拿掉多餘的手動圖示，保留自動符印即可；MachineTestPage.tsx 移除不再使用的 XianxiaIcon import',
    ],
  },
  {
    version: '3.84.0-xianxia.10',
    date: '2026-08-03',
    changes: [
      'fix(design): [design/xianxia 分支] Dashboard hero 人物立繪淡出改用 mask-image，不再是色塊疊加——原本用一塊「深色→透明」漸層色塊蓋在圖片上，色塊實色跟圖片本身的藍色調疊加後變成看得出來的長方形色差，色塊左右邊界也都是硬邊界；改成直接用 CSS mask-image 淡出圖片本身的透明度，讓 .dashboard-intro 自己的背景直接透出來，才是真正的溶接，沒有額外色塊。已於 1039/1440/2560px 驗證',
    ],
  },
  {
    version: '3.84.0-xianxia.9',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/xianxia 分支] CodeX 完成太玄道樞全站整合——真實 React 元件全面套用（Dashboard/Jira/TestCase/OSM 全工具群/Game Show/Local Agent/歷史/知識庫/Discord 通知/系統管理/登入等），新增 12 枚統一圖示取代單字圖示與 Emoji，移除舊遊戲模式入口。額外修正 Dashboard hero 人物立繪邊緣淡出在窄螢幕斷點沒有跟圖片寬度同步的問題（改用共用 CSS 變數），已於多種螢幕寬度驗證',
    ],
  },
  {
    version: '3.84.0-xianxia.8',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/xianxia 分支] OSM Tools／Game Show 子分頁補齊雙標籤——OSM Tools 12 個子項（靈脈校準/試煉玉簡/幻影勘察/陣圖比對/傀儡監院/靈脈調度/傀儡演武/天財監守/總綱試煉/萬象顯影/天秤校帳/日冊校帳）與 Game Show 3 個子項（幻境勘影/密探竊訊/骰數天算）都加上修仙名稱＋原功能名副標，跟上一版頂層導覽同一套 SubTab.themeLabel 欄位、共用 sidebar-nav-label--dual 樣式（依巢狀層級微調字級）。至此側邊欄全部導覽項目（頂層＋子分頁）皆已套用雙標籤',
    ],
  },
  {
    version: '3.84.0-xianxia.7',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/xianxia 分支] 側邊欄導覽改成雙標籤——主要顯示修仙主題名稱（卷宗管理/試煉手札/靈機巡檢/幻境試煉/傀儡召喚/行跡天錄/藏經閣/靈訊符籙/太玄樞機/天機總覽/陣法設定），下方保留原本功能名當副標（Jira 批量開單/TestCase 生成/OSM Tools/... 等），沉浸感與辨識度兩者兼顧，同事不用重新學一套對照表。新增 Group.themeLabel 欄位 + 共用 NavLabel 元件，7 處側邊欄按鈕統一改用。順手把「AI 模型和 Prompt 設定」按鈕的 陣 Emoji 換成手繪 SVG 齒輪圖示。此次僅涵蓋頂層導覽項目，OSM Tools/Game Show 底下的子分頁名稱尚未套用（子項目較多，留待下一批）',
    ],
  },
  {
    version: '3.84.0-xianxia.6',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/xianxia 分支] 全站字體改用 xianxia-theme.css 同一套字型堆疊——src/index.css 的 body font-family 從 \'Segoe UI\' 領頭改成 \'Noto Sans TC\'/\'Microsoft JhengHei\'/\'PingFang TC\' 領頭（Segoe UI 退到 fallback），跟 CodeX 產出的主題文件一致，中文顯示質感更貼近設計稿，不影響可讀性（都是系統既有字型，沒有新增字型載入）。維持先前決定：動態背景影片先不用，只用靜態背景圖，省資源',
    ],
  },
  {
    version: '3.84.0-xianxia.5',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/xianxia 分支] 全站背景改接 CodeX 生成的太玄道樞背景圖——之前只換了 token 顏色，版面骨架/卡片質感跟原本沒差，看不出修仙感；這次把 public/themes/xianxia/xianxia-dashboard-bg.png 實際接進 .main-content::before（暗色 vignette + 背景圖，取代原本純色空白），光暈疊在圖上面的 ::after。順手修正 dashboard-chip--good/warn 跟 dashboard-event-dot--success/warn 先前忘記接 token、還是硬編碼原生 Tailwind 綠/黃的問題。Dashboard 頁的卡片/面板背景從純色 slate-blue 改成半透明墨色（rgba ink），邊框從藍灰改成中性暖調，跟背景圖銜接更自然。全站生效（main-content 是共用 layout），卡片本身仍不透明（維持全站文字可讀性、不冒險改 section-card 等其他頁面共用的透明度）',
    ],
  },
  {
    version: '3.84.0-xianxia.4',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/xianxia 分支] AutoSpin 執行監控頁套用太玄道樞視覺 + 移除 Emoji 圖示——Agent 選擇卡片改用 hover 浮起+選中青色光暈（.autospin-agent-card）、派工啟動/停止/暫停/繼續按鈕改用玄月青/赤霄紅/古金三色（.cr-btn 系列）、狀態指示全部改成會呼吸的狀態圓點（.cr-status-dot）取代 綠白橙、日誌篩選 pill 與截圖縮圖 hover 光暈（.cr-pill/.autospin-shot）、最新截圖角落加脈動指示。原本 ▶⏹⏸錄更新察刪警失敗通過 等 Emoji 字元全部移除，改成純文字或手繪 SVG 幾何線條圖示（重新整理/搜尋），純樣式改動不動任何資料邏輯/handler',
    ],
  },
  {
    version: '3.84.0-xianxia.3',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/xianxia 分支，原 design/control-room 改名] 視覺方向改為太玄道樞（修仙風）——沿用既有的 token 架構（--cr-cyan/--cr-violet/--cr-emerald/--cr-amber/--cr-rose），把顏色值換成玄月青 #75d7cf / 古金 #c7a96b / 赤霄紅 #df765e，全站共用 class（badge/submit-btn/btn-ghost/step-dot/sidebar active/dashboard-* 等）不用逐一改就自動套用新色。CodeX 已在 public/themes/xianxia/ 產出完整素材（xianxia-theme.css/js、MP4 動態背景、Dashboard 背景圖）與設計文件 docs/xianxia-theme-design.md，後續逐頁整合會參照該文件的 token/動態/Emoji 規則（不用 Emoji 字元，圖示用幾何線條/文字印章/狀態圓點，缺的按鈕圖示交給 CodeX 生成）',
    ],
  },
  {
    version: '3.84.0-control-room.2',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/control-room 分支] Dashboard 頁面套用 Control Room 視覺——KPI 卡片改用 mono 字體 + hover 浮起發光、面板 hover 有青色光暈邊框、進度條改成青紫漸層、事件列表加上依序滑入動畫（尊重 prefers-reduced-motion）、成功/警告事件圓點會呼吸、主標題改漸層文字。純 CSS 改動，JSX/資料邏輯完全沒動（DashboardPage.tsx 本身已經用共用 class 沒有 inline style，只需要改 App.css 的 .dashboard-* 規則）',
    ],
  },
  {
    version: '3.84.0-control-room.1',
    date: '2026-08-03',
    changes: [
      'feat(design): [design/control-room 分支] 新增 Control Room 視覺主題基礎層——青(#22d3ee)+紫(#a78bfa)雙色調 token、全域 keyframes（狀態燈呼吸、連接線填色動畫）、背景環境光暈，套用到既有共用 class（badge/submit-btn/btn-ghost/step-dot/sidebar active 狀態/brand-dot/version-badge），全站自動套用新色調不需逐頁修改。後續逐頁的卡片/KPI/log 面板等客製化樣式交給 Codex 分批處理，不在這次一次性完成',
    ],
  },
  {
    version: '3.83.0',
    date: '2026-08-03',
    changes: [
      'fix(jira): 批量更新狀態沒選目標狀態不再誤標成功——新增 skipped 狀態區分「跳過」與「真的切換成功」，Sheet 回填只算真的成功的列',
      'feat(jira): 批量修改新增處理階段追蹤，防止同一份 Sheet 重複執行造成附件/描述重複疊加',
      'feat(jira): 批量評論 background job 改成持久化到 DB，worker 重啟後能回報明確的中斷進度（已完成幾筆/剩餘幾筆），不再是含糊的 job not found',
      'fix(jira): 批次開單/批次轉換狀態的重任務鎖範圍從「每筆」修正為「整批」（新增 begin/end batch session），避免兩個分頁同時執行時交錯、重複開單；批次轉換狀態原本完全沒上鎖也一併補上',
      'feat(jira): 批量修改送出前重新確認 Issue 是否還存在/可存取，比照批量更新狀態既有的 pre-flight 驗證模式',
      'feat(jira): 批次開單/批次轉換狀態/批量修改補上 Jira API 節流，避免大批量時撞到 rate limit',
      'feat(jira): 批次開單/批量評論/批量修改/批次轉換狀態的歷史紀錄補上實際變更內容（摘要/留言預覽/欄位變更/新增轉換狀態紀錄），不再只有 ok/error',
    ],
  },
  {
    version: '3.82.0',
    date: '2026-08-03',
    changes: [
      'feat(autospin): AutoSpin agent session 改成每 5 秒快照持久化到 DB（新表 autospin_agent_sessions），worker 重啟時優先從 DB 復原，不再需要仰賴 Python 端斷線重連才能恢復——今天部署多次修復重啟 worker，正在跑的 session 每次都要走一次有風險的重連流程，改成直接復原後這個風險大幅降低',
      'feat(heavy-task-guard): 重任務鎖（activeTasks）同步改成開機時從 heavy_tasks 表復原未結束的 row，跟 agentSessions 持久化搭配，session 復原後對應的重任務鎖也一起恢復，不會出現「session 還在跑但鎖已經消失，可能被誤觸發第二個重任務」的縫隙',
      'fix(autospin): AutoSpin agent 斷線重連的成功/失敗訊息改寫進本機檔案 agent-reconnect.log（不只印終端機）——重連失敗當下沒有有效 session，訊息本來就送不到網頁「執行日誌」面板，終端機視窗又常被多台機台的日誌洗版蓋過去很難找，寫成固定檔案之後才能可靠地搜尋確認實際發生過什麼',
    ],
  },
  {
    version: '3.81.0',
    date: '2026-08-03',
    changes: [
      'feat(autospin): 多進程架構新增每台機台心跳機制 + 斷線自動重連——長時間執行下某台機台 process 卡死或終止時，parent 每 20 秒偵測心跳過期/process 已終止，自動重啟該台（最多 5 次），不會再讓一台掛掉後就少了那台的紀錄；wait_for_normal_osm_status() 內最長 15 分鐘的特殊遊戲等待迴圈也會持續更新心跳，不會被誤判成卡死',
    ],
  },
  {
    version: '3.80.1',
    date: '2026-07-31',
    changes: [
      'fix(heavy-task-guard): 重任務鎖 fallback key 改成優先看帳號（body.userLabel / x-user-label header），不再退回用來源 IP——兩個不同帳號的 Local Agent 若剛好在同一個辦公室網路後面（同一個對外 IP），先前會被誤判成同一個操作者，其中一個帳號的重任務鎖擋住另一個帳號，導致連線失敗（Python 端 KeyError: sessionId）；同時 AutoSpin 引擎遇到伺服器拒絕註冊時，改印出實際原因，不再是難懂的 KeyError',
    ],
  },
  {
    version: '3.80.0',
    date: '2026-07-31',
    changes: [
      'feat(autospin): Discord 通知啟用開關/顯示欄位、定時彙總報告啟用開關/間隔/顯示欄位/自訂備註/AI 分析開關，改成依帳號分開設定（新表 autospin_notify_prefs），不同帳號各自決定自己派工的 session 要不要通知、顯示哪些欄位；Webhook URL/標題模板/頁尾文字仍是全員共用',
    ],
  },
  {
    version: '3.79.8',
    date: '2026-07-31',
    changes: [
      'fix(machine-test): Spin 測試遇到面額選擇遮罩（.select-main）會卡滿逾時點不到——這種遮罩點擊不會拋「intercepts pointer events」例外，原本只在例外處理時才 force click 的邏輯完全不會被觸發；改成每次點 Spin 前主動檢查並關閉遮罩（同步 AutoSpin.py 既有作法），iDeck 測試原本局部的關閉遮罩邏輯也抽成共用函式',
    ],
  },
  {
    version: '3.79.7',
    date: '2026-07-31',
    changes: [
      'fix(autospin): 補齊 pause/resume/spin-interval/stream/screenshot 等帶 sessionId 的 agent API 帳號權限檢查，知道別人 sessionId 也無法直接操作/讀取其他操作者的 session（v3.79.6 只修了自動偵測/停止，這批是 Codex review 後補的完整版）',
    ],
  },
  {
    version: '3.79.6',
    date: '2026-07-31',
    changes: [
      'fix(autospin): 執行監控畫面依帳號隔離——「/api/autospin/agent/status」與「停止」改成只認自己帳號派工的 session，不會再自動接上/顯示其他操作者正在跑的機台日誌與截圖，「停止」也不會誤停別人的 session',
    ],
  },
  {
    version: '3.79.5',
    date: '2026-07-31',
    changes: [
      'fix(autospin): 定時彙總報告標題加上 gmid（gameTitleCode），避免機台類型名稱相近（如 RISINGROCKET / RISINGROCKETS）時無法分辨是哪一台機器的卡片',
    ],
  },
  {
    version: '3.79.4',
    date: '2026-07-30',
    changes: [
      'fix(autospin): 定時彙總報告 errcode 明細改成每個一行（Discord 引用格式），有發生時間點的話換行列在下面，不再擠成一長串分號分隔的文字',
    ],
  },
  {
    version: '3.79.3',
    date: '2026-07-30',
    changes: [
      'fix(autospin): 修正多進程架構下 session 遺失後重連會卡死的問題——伺服器重啟時所有機台 process 各自搶著重新登錄，只有第一個成功、其他都被同一個操作者的 heavy-task 鎖擋下（Python 端出現 KeyError: sessionId，永遠重連失敗）；改成偵測到「衝突對象也是 autospin-agent 且已有同 userLabel 的 running session」時直接讓該 process 加入既有 session，不再卡死；同時避免重連加入時把已經在跑的機台 Discord 通知誤蓋回「排隊中」',
    ],
  },
  {
    version: '3.79.2',
    date: '2026-07-30',
    changes: [
      'fix(sysadmin): 「啟用 AI 分析區塊」開關跟文字間距太擠，調整間距',
    ],
  },
  {
    version: '3.79.1',
    date: '2026-07-30',
    changes: [
      'feat(autospin): 定時彙總報告新增「啟用 AI 分析區塊」開關（預設關閉）——關閉時完全不呼叫 Gemini，零額外開銷，避免正式環境長時間跑多台機台時累積 AI 費用',
    ],
  },
  {
    version: '3.79.0',
    date: '2026-07-30',
    changes: [
      'feat(autospin): 定時彙總報告/即時彙報通知新增「帳號 → Discord Tag 對照表」（Discord 通知設定頁）——依 session 是哪個帳號派工啟動的，訊息開頭 @ 對應的人（寫進 content，會真的觸發 Discord 通知，不是塞在 embed 裡不會 ping 的那種）',
      'feat(autospin): errcode 明細新增最近 5 次發生時間點（window.__spinErrTimes），定時彙總報告一併顯示',
      'feat(autospin): 定時彙總報告新增 AI 分析區塊——把統計數字丟給 Gemini，判斷是否異常、哪個時間段可能機器異常導致中斷，best-effort（沒有可用 key/呼叫失敗不影響報告照常送出）',
    ],
  },
  {
    version: '3.78.1',
    date: '2026-07-30',
    changes: [
      'fix(autospin): 多進程啟動改成分批（每台間隔 2 秒），避免同時開多個 Chromium 造成資源尖峰、部分裝置卡住',
    ],
  },
  {
    version: '3.78.0',
    date: '2026-07-30',
    changes: [
      'refactor(autospin): 多機台執行架構改成多進程（每台機台一個獨立 process），取代原本單一 process 內用 for 迴圈輪流服務所有機台的做法——Playwright sync API 官方只支援單執行緒操作，原本機台越多、每台實際被輪到 Spin 的頻率越低，任一台卡住/逾時還會拖慢其他台；改成 machine_worker() 每台各自獨立 sync_playwright + browser + context + page，一台掛掉不影響其他台，停止/暫停透過既有 /should-stop 心跳各自獨立收斂不需跨 process 通訊',
    ],
  },
  {
    version: '3.77.1',
    date: '2026-07-30',
    changes: [
      'fix(autospin): execute_bet_random() 30% 機率命中但畫面上找不到可見元素、或點擊失敗時，新增執行日誌——原本這兩種情況完全不出聲，跟「機率沒中」看起來一樣，無法判斷隨機下注到底有沒有真的嘗試過',
    ],
  },
  {
    version: '3.77.0',
    date: '2026-07-30',
    changes: [
      'refactor(autospin): 隨機下注（BetRandom）XPath 改成完全共用 machine_test_profiles.ideck_xpaths，不再有獨立的 bet_random.json + 「隨機下注」頁面——該欄位當初設計就是要取代這個機制，只是先前一直沒真的接上；已將舊資料一次性遷移進 machine_test_profiles，確認沒有 XPath 遺失',
      'fix(autospin): 移除獨立的 GET/PUT /api/autospin/bet-random 端點與 AutoSpin 頁面的「隨機下注」Tab，機台設定表格的「隨機下注」開關保留，改為說明文字指向機台自動化測試的機種設定檔',
    ],
  },
  {
    version: '3.76.0',
    date: '2026-07-30',
    changes: [
      'feat(autospin): 機台設定列表新增「複製配置」按鈕——帶入既有機台的所有設定（模板/RTMP/隨機下注等）當新機台的起點，只需重新輸入機台類型，不用從頭重新填一次',
    ],
  },
  {
    version: '3.75.0',
    date: '2026-07-29',
    changes: [
      'feat(meter-reconcile): Coin Out 對帳新增「自訂起始時間」（選填 HH:mm）——機台當天有 meter reset 時，可手動輸入實際 reset 時間，只 narrow Game Record／Jackpot Abnormality 查詢起點，EGM Hourly Meter 邊界不受影響；已用 Cartin Gold-2002NCH 2026-07-29 真實案例驗證（15:00 起算後 pass=true, delta=0）',
      'fix(meter-reconcile): 更正先前「gameRecordList 的 dateTime[] 忽略時分秒」的錯誤結論——原本雙重驗證測的是格式差異而非真正縮小時間窗，這支 API 其實真的支援秒級篩選',
    ],
  },
  {
    version: '3.74.1',
    date: '2026-07-29',
    changes: [
      'feat(autospin): 定時彙總報告設定新增「自訂欄位」（選填備註文字，原樣附加在每則報告最下方）與「試 試發送」按鈕——用假資料立即送一則測試彙總報告到 Discord 確認格式與效果，不受啟用開關影響、不影響真實回報邏輯',
    ],
  },
  {
    version: '3.74.0',
    date: '2026-07-29',
    changes: [
      'feat(autospin): 新增定時彙總報告——被動追蹤 errcode 次數（dealGMActionReq 回應）、pinus WebSocket 斷線重連（RECOVER）次數、低餘額離機重進（kickout）次數、CR checks（daily-analysis 按鈕確認事件含「無回應」偵測，60 秒無事件視為異常，不主動點按鈕）、Spin/中獎/總贏分統計，每隔可調間隔（預設 20 分鐘，Agent 心跳即時生效不用重啟）發一則新的 Discord 彙總訊息，跟啟動/結束通知獨立開關；顯示欄位可自訂勾選（server/routes/autospin.ts status-report-settings、server/python/toppath-agent.py maybe_send_status_report）',
      'feat(sysadmin): Discord 通知設定頁新增「定時彙總報告」設定卡片——啟用開關、間隔（分鐘）輸入、欄位勾選、獨立儲存按鈕',
    ],
  },
  {
    version: '3.73.0',
    date: '2026-07-28',
    changes: [
      'feat(egm-daycount): 新增 Game Type 篩選下拉選單（資料來自 /public/gameNameAlias 公開端點），可依機種篩選 Egm DayCount 對帳，三支報表 API 都會套用同一個篩選',
    ],
  },
  {
    version: '3.72.0',
    date: '2026-07-28',
    changes: [
      'feat(egm-daycount): Jackpot Amount 改成真的比對 jackpotRecordList（Jackpot Record 報表）逐筆中獎紀錄加總，不再只是單純顯示；新增「有下注的帳號」彙整表格（按 UserId 跨機台加總 Bet Number/Bet），不用自己從逐筆明細裡挑不重複帳號',
    ],
  },
  {
    version: '3.71.0',
    date: '2026-07-28',
    changes: [
      'feat(egm-daycount): 「Egm DayCount 對帳」從 Performance Meter 對帳頁面內的分頁拆成獨立頁面（OSM Tools → Egm DayCount 對帳），新增「All」全渠道查詢勾選（已用真實 Network request 確認做法是 channelId=0 + isall=true，不是拿掉 playerstudioid 參數）',
    ],
  },
  {
    version: '3.70.1',
    date: '2026-07-28',
    changes: [
      'fix(meter-reconcile): Coin Out 對帳卡片標題改成「EGM Hourly Meter（差異值）」，不再誤標成「EGM Performance Meter」——資料其實是從 EGM Hourly Meter 算差值來的，EGM Performance Meter 那支日報表通常要等到約 15:15 才有當日數據，標題寫錯會誤導使用者',
    ],
  },
  {
    version: '3.70.0',
    date: '2026-07-28',
    changes: [
      'feat(meter-reconcile): 新增「Egm DayCount 對帳」分頁——比對後台 Egm DayCount 彙總報表（gameCount）與 User Detail 逐筆列（playerMachineCount）回推加總是否一致（Total Bet User/Bet Number/Bet Amount/Transfer In-Out/Win Or Lose/Win Lose Ratio），已用真實資料驗證 allPass=true；同時修正 gameCount 的 sumData 與 items[] 範圍不一致的問題（單日查詢改用 items[0]）',
    ],
  },
  {
    version: '3.69.0',
    date: '2026-07-28',
    changes: [
      'feat(autospin): daily-analysis 輪詢新增按鈕健康度追蹤——解析 success_json 事件（is_ideck/is_touch + error + cmd），error≠0 立即印警告（附 cmd 方便定位是哪顆按鈕），累積每 20 次按鈕確認事件印一次「iDeck X/Y 正常，觸屏 X/Y 正常」摘要，不用逐行看原始日誌判斷按鈕是否正常',
    ],
  },
  {
    version: '3.68.1',
    date: '2026-07-28',
    changes: [
      'fix(meter-reconcile): 修正 OSM 公式沒有正確處理「Jackpot Wins 有沒有被併入同一筆 Game Record」的情況——改成 預期 Coin Out = Game Record 總 Win + Attendant Paid JP − Jackpot Wins（兩者互補：沒被 Game Record 吃掉的 Jackpot Wins 會走 Attendant Paid JP），同時驗證 Triple Treasure Pot（Jackpot Wins 走 Attendant Paid JP）與 DFDC3 88 Fortunes（Jackpot Wins 併入 Game Record）兩個相反案例皆 pass',
    ],
  },
  {
    version: '3.68.0',
    date: '2026-07-28',
    changes: [
      'feat(meter-reconcile): 拿掉「查詢小時」輸入（會讓人誤以為 Coin Out 比對能做到小時級精準，但 Game Record 側永遠是整天，兩邊範圍本來就對不齊），改成「查詢範圍」二選一：Gaming Day（本地 06:00~隔天 06:00）／自然日（00:00~24:00），比照 OSM/GCP 後台 EGM Hourly Meter 頁面本身的選項；Coin Out 比對永遠用整天範圍最後一個 bucket，跟 Game Record 的整天加總完全對齊——已用 Dragons-NCH23 2026-07-27（Gaming Day 模式）真實案例驗證，pass=true, delta=0',
    ],
  },
  {
    version: '3.67.3',
    date: '2026-07-28',
    changes: [
      'fix(meter-reconcile): Game Record／Jackpot Abnormality 查詢改用真正的 ISO UTC 時間格式（例如 2026-07-26T22:00:00.000Z），對齊後台 Game Record 頁面實際送出的請求格式，並用正確的 gaming day 邊界（本地 06:00 到隔天 06:00）取代先前的日期字串邊界（先前用純日期字串在 gaming day 頭尾各有約 2 小時的邊界誤差空間）；已測試確認舊有驗證案例（Triple Treasure Pot）仍維持 pass',
    ],
  },
  {
    version: '3.67.2',
    date: '2026-07-28',
    changes: [
      'fix(meter-reconcile): 前端「公式攤開」文字沒有跟上 v3.67.1 的後端公式修正，還在顯示舊的「− Jackpot Wins − Attendant Paid JP」，跟實際算出來的數字對不上，肉眼核對會覺得公式錯誤；改成跟後端一致的「預期 Coin Out = Game Record 總 Win」',
    ],
  },
  {
    version: '3.67.1',
    date: '2026-07-28',
    changes: [
      'fix(meter-reconcile): 修正 OSM 公式誤扣 Jackpot Wins/Attendant Paid JP 的問題——預期 Coin Out 統一為 Game Record 總 Win，OSM/GCP 皆同，不再另外扣減；用 Triple Treasure Pot 2026-07-27 18:00（Jackpot Wins 非 0）真實案例驗證通過（delta=0）',
    ],
  },
  {
    version: '3.67.0',
    date: '2026-07-27',
    changes: [
      'feat(meter-reconcile): Game Record 加總卡片新增「Bet Reward Credits（泥碼下注額）」欄位，取自 gameRecordList sumData.bet_nima（已用真實 API 回應核對過欄位名稱）',
    ],
  },
  {
    version: '3.66.4',
    date: '2026-07-27',
    changes: [
      'fix(autospin): Spin 按鈕被「選面額遮罩」（.select-main，例如 SELECT A DENOMINATION）蓋住時完全沒反應的問題——這種遮罩點擊不會拋例外，只是遊戲收不到，原本的「native click 失敗才 JS 強制點擊」邏輯不會被觸發，等滿 8 秒仍判定 timeout_8s；完整移植 machine-test/runner.ts 的 dismissDenomOverlay() 邏輯，do_spin() 開頭先偵測並點掉這個遮罩（點第一個選項）再找 Spin 按鈕',
    ],
  },
  {
    version: '3.66.3',
    date: '2026-07-27',
    changes: [
      'ux(autospin): 執行監控（遠端 Agent 模式）控制區依 mockup 方向合併成一個緊湊區塊——原本 Agent 選擇/LuckyLink JP 比對/按鈕列/Spin 間隔各自獨立有外框的 4 個區塊，改成同一個容器內用細分隔線區分，Spin 間隔併進按鈕列同一行，整體堆疊高度變矮，日誌面板可以佔到更多空間',
    ],
  },
  {
    version: '3.66.2',
    date: '2026-07-27',
    changes: [
      'ux(autospin): 執行監控（run tab）改成固定視窗高度＋內部 flex 撐滿，不再讓整個頁面往下捲很長一段才看到執行日誌——根因是上層 .main-content/.app-main 只有 min-height（會隨內容長高），下面既有的 flex:1/overflow:hidden 一直沒有實際邊界可撐滿；只加高度邊界在 run tab 自己身上，不動全域版面，其他分頁不受影響',
    ],
  },
  {
    version: '3.66.1',
    date: '2026-07-27',
    changes: [
      'fix(autospin): daily-analysis 輪詢查詢失敗（網路連不到 API、逾時、非 200）先前會整個吞掉不出聲，導致「完全沒有效果」時很難排查是不是這台 Agent 的網路連不到 qat/prod-osmtrace.osmslot.org；現在失敗時每 60 秒印一次警告到執行日誌',
    ],
  },
  {
    version: '3.66.0',
    date: '2026-07-27',
    changes: [
      'feat(autospin): 新增 QAT/PROD 日誌 API（daily-analysis）同步——AutoSpin 遊玩期間會每 5 秒背景輪詢對應機台的 daily-analysis 時間軸，把新出現的日誌印到執行日誌（[machineType][daily-analysis] 時間 type 內容），跟 Machine Test 用同一支 API；機台設定表單新增「日誌 API 環境」QAT/PROD 選項（預設 QAT）',
    ],
  },
  {
    version: '3.65.4',
    date: '2026-07-24',
    changes: [
      'fix(autospin): 修正 wait_for_span_text() 誤判觸屏元素找不到的問題——觸屏測試用的 .screen-touch 疊加層 span 完全透明，Playwright 的 is_visible() 對這種 span 一律回傳 False（machine-test/runner.ts 的 waitForSpanText() 早已針對這點特別處理、只檢查元素是否存在），但 AutoSpin 這邊的 Python 版本先前多檢查了 is_visible()，導致 entryTouchPoints/bonusAction touchscreen 的座標點永遠找不到元素、全部略過，現在移除該檢查對齊 Machine Test 行為',
    ],
  },
  {
    version: '3.65.3',
    date: '2026-07-24',
    changes: [
      'fix(autospin): 偵測 Spin 請求被遊戲伺服器直接拒絕的情況（例如 errcode:100「請求超時或未確認錯誤」）——這種情況下按鈕 disabled 切換、餘額更新兩個完成訊號都不會觸發，先前會傻等滿 8 秒才逾時，現在偵測到拒絕會立即中斷並記錄真正原因；同時避免這種情況被誤判為「連續無變化→特殊遊戲」而亂執行 bonusAction',
    ],
  },
  {
    version: '3.65.2',
    date: '2026-07-24',
    changes: [
      'fix(autospin): 機種設定檔（spinSelector/balanceSelector/entryTouchPoints/bonusAction/touchPoints/clickTake）的對應改用 Game Title Code 中段（例如 "873-DFDC-0003" 取 "DFDC"），不再用使用者手打、格式不受控的機台類型欄位，避免拼字/大小寫不同導致對不到 Machine Test 那邊的機種設定',
    ],
  },
  {
    version: '3.65.1',
    date: '2026-07-24',
    changes: [
      'ux(autospin): 機台設定列表新增「隨機下注」「隨機離開」欄位，跟「錄影」「模板偵測」一起改成可直接點擊切換的開關按鈕（比照原本「啟用」的做法），不用點進編輯視窗；編輯表單移除這 4 個重複的勾選框',
    ],
  },
  {
    version: '3.65.0',
    date: '2026-07-24',
    changes: [
      'feat(autospin): 新增 Spin 前後餘額記錄，算出每次輸贏差額並記錄在執行日誌',
      'feat(autospin): 新增 OSMWatcher 特殊遊戲偵測 + bonusAction 執行（spin/takewin/touchscreen/auto_wait），行為對齊 Machine Test 的 checkOsm 機制，只讀取共用的 osmMachineStatus 資料源，未修改 Machine Test 程式碼',
      'feat(autospin): 新增相容 fallback ——沒有 OSMWatcher 資料時，連續 10 次 Spin 餘額都沒變化就自動判斷為特殊遊戲並執行 bonusAction',
    ],
  },
  {
    version: '3.64.2',
    date: '2026-07-24',
    changes: [
      'fix(local-agent): Windows install.bat 的 AutoSpin Python 依賴安裝結果改成明顯警告框 + 安裝完成摘要再提醒一次（原本只有一行灰字容易被洗掉），並改成實際驗證 python -c "import playwright" 是否成功，不是只檢查 pip 有沒有找到',
    ],
  },
  {
    version: '3.64.1',
    date: '2026-07-24',
    changes: [
      'fix(local-agent): Windows 安裝腳本改用 curl 下載 source files/agent.py，取代原本的 PowerShell Invoke-WebRequest —— 後者在部分環境會把含中文註解的 .py 檔用錯誤編碼寫入，導致 toppath-agent.py 出現 "Non-UTF-8 code" SyntaxError、AutoSpin 完全無法啟動。已受影響的機器可直接到「Local Agent」頁面點「更新 source files」修復（該路徑本來就是用 Node fetch，不受影響），不用重新安裝',
    ],
  },
  {
    version: '3.64.0',
    date: '2026-07-23',
    changes: [
      'feat(osm): 新增「Performance Meter 對帳」頁籤（OSM Tools）—— 比對 OSM/GCP EGM Metering 的 Coin Out 與 Game Record + Jackpot Abnormality 加總算出的預期值是否完全一致，一次性手動查詢（機台名稱 + 來源 + 日期/小時），三邊資料並排顯示、公式攤開、原始欄位除錯表；OSM/GCP 兩組後台憑證分開設定',
    ],
  },
  {
    version: '3.63.2',
    date: '2026-07-21',
    changes: [
      'perf(autospin): console.warn/error 攔截改用便宜的 String() 轉換取代 JSON.stringify（避免遊戲若印出大型物件時佔用遊戲本身主執行緒時間），並把 pinus 與 console 的日誌輪詢合併成單一 evaluate，取消原本各自掃一輪 frame 的作法，減少每 2 秒對 Playwright 的往返次數，降低 v3.63.0 新增 console 攔截後可能造成的 Spin 節奏變慢',
    ],
  },
  {
    version: '3.63.1',
    date: '2026-07-21',
    changes: [
      'feat(autospin): 每次 Spin 完成後新增診斷日誌，記錄實際耗時與判定訊號（button_disabled_toggle / coin_update / timeout_8s），方便分辨「還是偵測卡住等滿 8 秒」還是「這台機台本身動畫/結算就是這麼久」',
    ],
  },
  {
    version: '3.63.0',
    date: '2026-07-21',
    changes: [
      'fix(autospin): 執行日誌 SSE 連線斷線後（例如伺服器/worker 重啟）原本不會自動重連，畫面會停在最後一筆日誌不再更新；改成斷線 2 秒後自動重連並清空重新接收，不用整頁重新整理',
      'feat(autospin): 新增瀏覽器 console.warn/console.error 攔截（WebSocket 斷線、502、"Game exception" 等遊戲端原生報錯），導進執行日誌歸類為錯誤/警告，之前這類資訊完全沒被記錄',
    ],
  },
  {
    version: '3.62.3',
    date: '2026-07-21',
    changes: [
      'feat(autospin): 執行日誌的「隱藏 pinus」單一開關改成 7 類分別勾選（Spin 動作/餘額異動/狀態廣播/進入遊戲/連線登入/心跳列表/其他），可以只看想看的 pinus 訊息類型，不用全部展開或全部收合',
    ],
  },
  {
    version: '3.62.2',
    date: '2026-07-21',
    changes: [
      'fix(autospin): v3.61.4 新增的「每 10 秒回報進度」呼叫 post_history() 時是同步阻塞的網路請求，等於又把 Spin 迴圈跟網路 I/O 卡在一起，重現類似先前 pinus 日誌拖慢節奏的問題；連同 send_screenshot()/send_lark() 一起全部改成背景執行緒非同步呼叫，主 Spin 迴圈不再被任何回報用的網路請求卡住',
    ],
  },
  {
    version: '3.62.1',
    date: '2026-07-21',
    changes: [
      'fix(autospin): Spin 按鈕被上層元素（選面額面板、宣傳彈窗等）攔截時，改用 JS click() 直接觸發下層按鈕本身，取代原本用真實滑鼠座標硬點（force click）容易誤點到上層的問題',
    ],
  },
  {
    version: '3.62.0',
    date: '2026-07-21',
    changes: [
      'fix(autospin): 修正執行監控頁日誌框 CSS 少了 minHeight:0，flex 排版鏈斷掉導致框高失控、把整個頁面往下撐開；改好後日誌固定在面板高度內，只有框內捲動',
      'feat(autospin): 執行日誌新增分類篩選 chips（全部/系統/Spin/截圖/錯誤警告）+ 關鍵字搜尋 + 自動捲到底開關 + 清空按鈕；預設隱藏 pinus 監控雜訊（每次 Spin 平均 5~6 行 pinus 封包，佔日誌 9 成以上），可一鍵展開',
      'feat(autospin): 截圖監控改為 2 欄縮圖網格（原本每張獨占一列），最新一張標示「最新」，縮圖角落顯示 Spin 數與相對時間',
    ],
  },
  {
    version: '3.61.4',
    date: '2026-07-21',
    changes: [
      'fix(autospin): 修正部分機台（如 RISINGROCKETS）Spin 按鈕動畫全程不切換 disabled 屬性，導致每次 Spin 固定卡滿 8 秒才返回的問題 —— 改為按鈕 disabled→enabled 或 pinus coin 更新兩個訊號取先到者，大幅縮短實際 Spin 間隔（此為真正拖慢節奏的原因，先前 v3.61.3 的日誌背景佇列修正並未解決此問題）',
      'fix(autospin): Discord 通知的 Spin 數原本只跟著截圖週期（每 20 次）更新，短時間測試會一直卡在 0；改為獨立每 ~10 秒回報一次進度，不受截圖週期影響',
    ],
  },
  {
    version: '3.61.3',
    date: '2026-07-21',
    changes: [
      'fix(autospin): Local Agent 端日誌上傳（含 pinus 監控訊息）改成背景執行緒佇列批次非同步上傳，不再逐行同步 POST 卡住主 Spin 迴圈 —— 修正 pinus 日誌量大時拖慢機台操作節奏的問題',
    ],
  },
  {
    version: '3.61.2',
    date: '2026-07-21',
    changes: [
      'feat(autospin): Discord 通知設定頁新增「訊息格式」設定 —— 可勾選要顯示的欄位（Spin數/Game URL/錯誤摘要/截圖連結）、自訂訊息標題模板（支援 {machineType} 佔位符）、自訂頁尾文字，右側預覽即時同步',
    ],
  },
  {
    version: '3.61.1',
    date: '2026-07-21',
    changes: [
      'feat(autospin): Discord 通知設定頁新增「啟用通知」開關，關閉後即使 Webhook URL 有設定也不會發送，不用清空網址就能暫停/恢復',
    ],
  },
  {
    version: '3.61.0',
    date: '2026-07-20',
    changes: [
      'feat(autospin): 新增 Discord 即時彙報通知 —— AutoSpin 每台機台開始測試時發一則 Discord 訊息，之後同一則訊息隨狀態更新（排隊中/執行中/已完成/失敗/已停止），不會洗版；訊息含機台、Game URL、Spin 數、錯誤摘要、截圖連結',
      'feat(sysadmin): 新增「Discord 通知」設定頁（後台系統頁面），可設定/測試 Webhook URL，不寫死頻道，換頻道只需改 URL；已加入權限矩陣（discord-notify page key）',
    ],
  },
  {
    version: '3.60.8',
    date: '2026-07-20',
    changes: [
      'feat(autospin): 機台設定表單的 Game URL 欄位新增「冊 從帳號池選取」按鈕，跟 Machine Test 大廳 URL 同一套 UrlPoolPickerModal（已抽成共用元件 src/components/UrlPoolPickerModal.tsx），不用再手動複製貼上帶 token 的長網址',
    ],
  },
  {
    version: '3.60.7',
    date: '2026-07-20',
    changes: [
      'feat(autospin): 執行監控的截圖監控新增點擊放大預覽（沿用既有 lightbox），並修正遠端 Agent 模式截圖縮圖網址錯誤（原本打錯路徑導致一直是壞圖，改用正確的 /api/autospin/agent/screenshot/:id/:name）',
      'feat(autospin): 伺服器端 fallback 模式的截圖資料夾（stream_captures/screenshots）新增定時清理，超過 48 小時的檔案在讀取截圖清單時自動刪除，避免硬碟持續累積',
    ],
  },
  {
    version: '3.60.6',
    date: '2026-07-20',
    changes: [
      'ux(autospin): 移除編輯機台表單裡的「啟用」勾選框（已改用列表上的開關按鈕切換，表單裡留著是重複的）',
    ],
  },
  {
    version: '3.60.5',
    date: '2026-07-20',
    changes: [
      'ux(autospin): 機台設定列表「啟用」欄改為可直接點擊的開關按鈕（切換即送出，不用進編輯視窗），失敗會自動還原',
    ],
  },
  {
    version: '3.60.4',
    date: '2026-07-20',
    changes: [
      'fix(autospin): Join 按鈕點擊邏輯改為與 Machine Test 完全同步 — 原本用 Playwright :text() 子字串比對+DOM順序第一個+一般 click()，容易誤中其他含 Join 文字的按鈕、或點到不可見元素而卡住；改為文字須完全等於「Join」、逐一找第一個可見的、並用 JS evaluate click 繞過 pointer-events 攔截',
    ],
  },
  {
    version: '3.60.3',
    date: '2026-07-20',
    changes: [
      'fix(autospin): 進入機台時新增清除已知浮動彈窗步驟（Game Preview/Jackpot 宣傳面板等），完整移植自 machine-test/runner.ts CCTV 步驟的 overlay/close-btn selector（原本只在 CCTV 步驟用，範圍窄不會誤點遊戲 UI），解決部分機種（如 RISINGROCKETS）沒有 entryTouchPoints 設定時被宣傳面板卡住的問題',
    ],
  },
  {
    version: '3.60.2',
    date: '2026-07-20',
    changes: [
      'fix(autospin): enter_game() 每個子步驟都加上開始/結束與耗時 log（等待頁面穩定、大廳列表載入、找卡片、點擊、Join、進入觸屏、enterGMNtc 確認），方便追蹤整段進入流程實際花的時間與卡在哪一步',
    ],
  },
  {
    version: '3.60.1',
    date: '2026-07-20',
    changes: [
      'fix(autospin): 移除大廳廣告/公告彈框自動關閉邏輯（dismiss_popups），依需求不再需要',
    ],
  },
  {
    version: '3.60.0',
    date: '2026-07-20',
    changes: [
      'fix(autospin): 進入機台流程改為與 Machine Test 完全同步 — Python 引擎新增讀取機種設定檔的 entryTouchPoints/entryTouchPoints2 兩階段進入觸屏處理（原本沒有機種專屬彈框/選面額處理，需手動點掉），並加上 enterGMNtc WebSocket 事件確認進入成功',
      'fix(autospin): Spin 點擊與餘額讀取改為與 Machine Test 完全同步 — 改用 pinus WebSocket 攔截讀取餘額（window.__lastCoin），取代已停用的 DOM selector 邏輯；Spin 按鈕改用相同 selector fallback chain，點擊加上 overlay 攔截 force click 補救與動畫完成輪詢',
      'feat(autospin): 新增 pinus 訊息監控 — 攔截 window.pinus.request/on 的所有 request/response/push 訊息並定期轉發到執行日誌（每台機每 2 秒批次），不只讀 coin 欄位',
    ],
  },
  {
    version: '3.59.3',
    date: '2026-07-20',
    changes: [
      'fix(jira-comment): 批量評論刪除附件縮圖時，一併呼叫新增的 DELETE /api/jira/attachment-cache/:cacheId 立即刪除暫存檔案，不用等 2 小時 TTL 清理，避免磁碟容量持續增加',
    ],
  },
  {
    version: '3.59.2',
    date: '2026-07-20',
    changes: [
      'feat(jira-comment): 批量評論預覽表附件縮圖新增「×」刪除按鈕（圖片/影片/失敗附件皆可），誤上傳或誤帶入錯誤圖片時可直接移除，不需重新整理整批附件',
    ],
  },
  {
    version: '3.59.1',
    date: '2026-07-20',
    changes: [
      'fix(jira): 重新讀取 Sheet 按鈕從共用頂部步驟列改為各 Tab 各自獨立（含各自的 loading/成功訊息狀態），修正切換 Tab 後殘留其他 Tab「已重新讀取」訊息的問題',
      'ux(jira): 批量開單重新讀取 Sheet 按鈕移到 Step 3「從 Lark 帶入」同一列；重新讀取後（含 Step 2 首次進入 Step 3）自動套用 Lark 帶入，不需再手動點一次',
    ],
  },
  {
    version: '3.59.0',
    date: '2026-07-20',
    changes: [
      'feat(jira): 批量開單/批量評論/批量修改/批量更新狀態 新增「更新 重新讀取 Sheet」按鈕（顯示於 Step 2 以後，位於頂部步驟列），可在操作到一半時重新拉取最新 Sheet 資料，不會切換 step 或清空已選取/已填寫內容，僅同步新增/移除的列',
    ],
  },
  {
    version: '3.58.4',
    date: '2026-07-20',
    changes: [
      'fix(jira): 批量開單 Step 3 動態欄位表格，用搜尋選一位使用者後，同一欄位其他列（或其他人員欄位）全部顯示成 accountId 亂碼 — userOptionsForField 原本只要 field.options 有任何值就完全不 fallback 回 members 清單，改為 field.options 與 members 合併（去重），不再互斥',
    ],
  },
  {
    version: '3.58.3',
    date: '2026-07-17',
    changes: [
      'fix(jira): batch-fetch-fields 抓不到部分 Issue 欄位（如摘要/受託人/RD負責人 全部顯示空白）— JQL 搜尋（/rest/api/3/search/jql）預設不會回傳已封存（archived）Issue，但直接 GET 該單號可以；改為對 JQL 搜尋漏掉的單號，額外逐一用直接 GET 補查，兩邊結果合併',
    ],
  },
  {
    version: '3.58.2',
    date: '2026-07-17',
    changes: [
      'fix(jira): 操作說明卡片與下方功能按鈕貼太近 — StepGuide 補上 marginBottom + maxWidth/word-break，統一影響全部 14 個步驟，同時避免長文字內容爆版',
    ],
  },
  {
    version: '3.58.1',
    date: '2026-07-17',
    changes: [
      'ux(jira): 批量開單/批量評論/批量修改/批量更新狀態 四個功能共 14 個步驟，全部新增可摺疊的「操作說明」卡片（沿用既有 jira-sheet-guide 視覺風格）；批量開單 Step 2 的 Sheet 欄位說明表格內容更新為目前實際必填欄位（描述/受託人/RD負責人/回報人），並補上 Jira URL/處理時間/單子標題貼這 自動欄位',
    ],
  },
  {
    version: '3.58.0',
    date: '2026-07-17',
    changes: [
      'feat(jira): 批量評論、批量修改、批量更新狀態 三個 Tab 新增 Lark / Google Sheets 資料來源切換（與批量開單 Step 2 相同的版面與按鈕風格），Google Sheets 端一併補上 includeCreated 篩選邏輯以支援已開單資料的讀取',
    ],
  },
  {
    version: '3.57.19',
    date: '2026-07-16',
    changes: [
      'fix(jira): 批量開單進度條改為前端逐筆呼叫（每次 rows 陣列長度為 1），取代 POST+SSE inline stream — 與批量轉換狀態/批量修改/批量更新狀態同一套可靠模式，避免 Nginx 對 POST 回應緩衝導致進度不更新',
      'fix(jira): batch-create 移除 heavyLimiter（每分鐘 15 次上限），改為逐筆呼叫後大批次不會被卡住；欄位 metadata 改用既有 fieldMetaCache（10 分鐘快取）避免每筆重複查詢',
      'fix(jira): 批量更新狀態（QA子Tab）新增進度條 — 改為前端逐筆呼叫 /api/jira/bulk-update，每筆完成後更新 done/total 計數，與批量轉換狀態/批量修改一致',
    ],
  },
  {
    version: '3.57.17',
    date: '2026-07-16',
    changes: [
      'fix(jira): 批量開單進度條改為 SSE 即時更新 — server 每完成一筆 row 發 progress 事件，client 用 stream reader 解析；修正 wbWrites 作用域錯誤（宣告在 if block 內導致 fire-and-forget 無法存取）',
    ],
  },
  {
    version: '3.57.16',
    date: '2026-07-15',
    changes: [
      'fix(jira): 批量開單 Lark 回填改為非同步（fire-and-forget）— 原本 server 端在 HTTP 回應前同步跑完所有 row 的 Lark 寫入（N×5 API calls），大批次導致回應延遲數分鐘且 client 也重複呼叫；現在立即回傳結果讓 client 接手回填，server 端寫入改為背景執行',
    ],
  },
  {
    version: '3.57.15',
    date: '2026-07-15',
    changes: [
      'feat(jira): 批量更新狀態預覽表新增「察 偵測 RD 欄位」按鈕，掃描 Issue 所有 custom user fields 並顯示 fieldId / 欄位名稱 / 目前值',
    ],
  },
  {
    version: '3.57.14',
    date: '2026-07-15',
    changes: [
      'fix(jira): batch-fetch-fields 偵測所有同名 "RD負責人" custom field（Jira 可能有多個），依序 fallback 取有值的那個；確認 HTRL 專案實際用 customfield_13322',
    ],
  },
  {
    version: '3.57.13',
    date: '2026-07-15',
    changes: [
      'fix(jira): batch-fetch-fields 改為動態偵測 RD負責人欄位 ID（呼叫 /rest/api/3/field 查名稱），不再硬編 customfield ID，兼容所有 Jira 專案',
    ],
  },
  {
    version: '3.57.12',
    date: '2026-07-15',
    changes: [
      'fix(jira): AI 生成摘要 BATCH_DELAY_MS 從 1200 拉到 2500，減少 Gemini 429 機率',
      'fix(jira): AI 生成摘要完成後顯示失敗筆數（原本靜默跳過失敗行）',
    ],
  },
  {
    version: '3.57.11',
    date: '2026-07-15',
    changes: [
      'fix(jira): AI 生成摘要由 Promise.all 改為批次處理（每批 3 筆、間隔 1.2 秒），避免 Gemini 429 RESOURCE_EXHAUSTED',
    ],
  },
  {
    version: '3.57.10',
    date: '2026-07-15',
    changes: [
      'fix(osm): LuckyLink Bg Client 版本 API 已支援 — 新增 index 3 的對應，顯示實際版號取代「待 API 支援」',
    ],
  },
  {
    version: '3.57.9',
    date: '2026-07-09',
    changes: [
      'fix(jira): Lark 回填新欄位位置計算錯誤 — Lark API 回傳 A1:ZZ2 完整 702 欄，導致 headers.length=702 把新欄往第 703 欄塞；改為從最後一個有值的 header 往後一格開始新增，並以 nextAppendColIdx 遞增追蹤同批次多欄情況',
    ],
  },
  {
    version: '3.57.8',
    date: '2026-07-09',
    changes: [
      'fix(jira): Lark 回填 colIndexToLetter 修正 — 舊版只支援到 ZZ（702欄），第 703 欄產生非法字元「[A」導致 Lark API 90202 錯誤；改用正確的 base-26 轉換，支援 AAA、AAB… 無限欄位',
    ],
  },
  {
    version: '3.57.7',
    date: '2026-07-09',
    changes: [
      'fix(jira): 批量更新狀態 RD負責人始終空白 — batch-fetch-fields 修正兩個根本問題：(1) 搜尋 endpoint 從 /rest/api/2/search/jql（不存在）改為 /rest/api/3/search/jql；(2) RD負責人 custom field ID 從 customfield_10428 更正為 customfield_14103（CCRS 專案實際 ID）',
    ],
  },
  {
    version: '3.57.6',
    date: '2026-07-09',
    changes: [
      'fix(jira): 批量更新狀態 RD負責人再次誤判為空 — Jira API v2 回傳使用者物件為 name 而非 displayName，改為同時讀取 displayName → name fallback',
    ],
  },
  {
    version: '3.57.5',
    date: '2026-07-02',
    changes: [
      'feat(jira): 批量開單、批量更新狀態、批量修改 新增進度條 — 提交時顯示處理中 X/N 與動畫填充（與批量評論模式一致）',
    ],
  },
  {
    version: '3.57.4',
    date: '2026-07-01',
    changes: [
      'feat(autospin): JP Group 環境選擇改為三按鈕（QAT/UAT/PROD），選擇後自動填入對應 URL 與帳密預設值；新增 QAT Group（luckylink-backendserver.osmslot.org, admin/123456）',
    ],
  },
  {
    version: '3.57.3',
    date: '2026-07-01',
    changes: [
      'fix(autospin): luckylink-poller 修正 poolamount 單位 — rawValue（micro-PHP）÷ 1,000,000 + basevalue = 顯示金額（PHP）；新增 basevalue/maxValue/overageValue 欄位；前端 JP 面板改顯示 ₱ 格式金額',
    ],
  },
  {
    version: '3.57.2',
    date: '2026-07-01',
    changes: [
      'fix(autospin): luckylink-poller 改用 API 直連（取代 Playwright 截圖）— POST /auth/login + /auth/permissionInfo + /progressives/levelsListData，支援 Bearer token / Cookie / query token 三種驗證方式，自動 401 重登，DEBUG log 顯示首次 raw response 方便調整欄位名稱',
    ],
  },
  {
    version: '3.57.1',
    date: '2026-07-01',
    changes: [
      'fix(autospin): Phase 5 — LuckyLink SSE 重連補發；AgentSession 新增 luckylinkPoolSnapshot/luckylinkAlerts，broadcastLuckylinkEvent 同步更新；SSE stream 連線時自動 replay luckylink_start + 最新 pool + 告警，前端重整或斷線後面板不再空白',
    ],
  },
  {
    version: '3.57.0',
    date: '2026-07-01',
    changes: [
      'feat(autospin): Phase 4 — LuckyLink 實機閉環驗證 + UI 告警化；worker 同步發 structured SSE luckylink_event；AutoSpin 右側新增 JP 監控面板（pool 值、增減顏色、告警列表）；poller diff 附帶 matchedGameCodes，gameCodes 無匹配時發 warn alert',
    ],
  },
  {
    version: '3.56.1',
    date: '2026-07-01',
    changes: [
      'fix(autospin): Phase 3.1 — worker.ts 補上 luckylink_event 處理並轉發 broadcastAgentLog；agent-runner 將 gameCodes 以 LL_GAME_CODES 傳入 poller；luckylink-poller.mjs 在 start/pool 事件附帶 gameCodes',
    ],
  },
  {
    version: '3.56.0',
    date: '2026-07-01',
    changes: [
      'feat(autospin): Phase 3 — JP Group 新增 login_user/login_pass 欄位（DB migration + CRUD + UI）；新增 server/luckylink-poller.mjs（Playwright 輪詢 JP 獎池，結構化 JSON 事件印 stdout）；agent-runner 收到 luckylinkConfig.enabled 時 spawn poller，stop 時一併終止',
    ],
  },
  {
    version: '3.55.2',
    date: '2026-07-01',
    changes: [
      'fix(autospin): hub-dispatch luckylinkConfig 後端 validation — enabled=true 缺 jpGroupCode 回 400，pollIntervalSec 非數字回 400，合法值自動 clamp 至 10–3600s',
    ],
  },
  {
    version: '3.55.1',
    date: '2026-07-01',
    changes: [
      'feat(autospin): Phase 2 — hub-dispatch 帶入 luckylinkConfig（從 DB 解析 JP Group 完整資料），AutoSpin 執行監控新增 LuckyLink JP 比對開關＋JP Group 下拉＋輪詢間隔設定',
      'fix(autospin): fetchJpGroups / handleSaveJpGroup / handleDeleteJpGroup 加 try/catch 防網路錯誤',
    ],
  },
  {
    version: '3.55.0',
    date: '2026-07-01',
    changes: [
      'feat(autospin): 新增 JP Group 設定功能 — 管理 LuckyLink JP 群組（代碼/名稱/環境/URL/GroupName/GameCodes），供 AutoSpin LuckyLink 壓測使用；DB 新增 jp_groups 表；AutoSpin 頁面新增「JP Group」Tab',
    ],
  },
  {
    version: '3.54.29',
    date: '2026-06-29',
    changes: [
      'fix(jira): reconcile/preview 加入 Lark API 回應防護 — 非 2xx / 非 JSON（token 過期等）顯示明確錯誤，不再拋出 SyntaxError',
    ],
  },
  {
    version: '3.54.28',
    date: '2026-06-28',
    changes: [
      'ux(jira): 補回填工具改為預設折疊，批量開單時不干擾主流程；有 pending/failed 記錄時顯示警示；工具展開後才顯示內容',
    ],
  },
  {
    version: '3.54.27',
    date: '2026-06-28',
    changes: [
      'fix(jira): reconcile/apply 及 pending-writebacks/retry 補上 userJiraAuth 檢查，防止未登入觸發 Lark 回寫',
      'fix(jira): 全選 checkbox 只選高信心配對，不把低信心也帶進去',
    ],
  },
  {
    version: '3.54.26',
    date: '2026-06-28',
    changes: [
      'fix(jira): 對帳補回填低信心配對不預設勾選，避免寫錯 Jira Key',
      'fix(jira): reconcile/preview 改讀 A1:ZZ2（與 multiWritebackLark 一致），修正雙列表頭找不到欄位問題',
      'fix(jira): 舊版 DB 補建 UNIQUE INDEX + 刪除既有重複 pending_writebacks 記錄',
    ],
  },
  {
    version: '3.54.25',
    date: '2026-06-28',
    changes: [
      'feat(jira): 新增「回寫狀態 / 補回填」面板 — 查看 pending/failed 記錄、全部重試；新增對帳補回填工具（查詢 Jira + Sheet 空列位置比對，可勾選後寫回）',
    ],
  },
  {
    version: '3.54.24',
    date: '2026-06-28',
    changes: [
      'fix(jira): pending_writebacks 加入 UNIQUE(sheet_url,row_index,jira_key) 防止重複插入，新增 attempt_count 追蹤重試次數，ALTER TABLE 相容既有 DB',
    ],
  },
  {
    version: '3.54.23',
    date: '2026-06-28',
    changes: [
      'feat(jira): 批次開單加入 pending writeback queue — 開單成功後立即存 DB，斷線也不遺失；server 端嘗試即時回寫，失敗則保留 pending；Step 4 顯示「重試回寫」按鈕',
      'feat(jira): 新增 GET /api/jira/pending-writebacks 及 POST /api/jira/pending-writebacks/retry 端點，支援補回填失敗紀錄',
    ],
  },
  {
    version: '3.54.22',
    date: '2026-06-28',
    changes: [
      'fix(jira): Lark 回寫欄位新增時改為永遠 append 到最後，不再 reuse 中間空欄，避免覆蓋原本有資料的欄位',
    ],
  },
  {
    version: '3.54.21',
    date: '2026-06-26',
    changes: [
      'fix(machine-test): 移除設定檔 gmid fallback 比對，強制只用 machine-code（中段全大寫）或 enterMachineType 命中，避免誤選設定檔',
    ],
  },
  {
    version: '3.54.20',
    date: '2026-06-26',
    changes: [
      'fix(machine-test): CCTV overlay 清除改為最多重試 3 輪，優先點擊 close/OK 按鈕而非 overlay 本體，縮窄 selector 避免誤點遊戲 UI',
    ],
  },
  {
    version: '3.54.19',
    date: '2026-06-26',
    changes: [
      'fix(machine-test): CCTV 步驟截圖前自動清除浮動彈窗/動畫 overlay（div.bg / popup / dialog 等），再按 Escape fallback，確保比對畫面不被遮擋',
    ],
  },
  {
    version: '3.54.18',
    date: '2026-06-26',
    changes: [
      'fix(machine-test): Spin click 加 overlay 攔截 fallback — 遇到 intercepts pointer events 時自動改用 force click，避免 DFDC 等遊戲的動畫 overlay 卡死',
    ],
  },
  {
    version: '3.54.17',
    date: '2026-06-26',
    changes: [
      'fix(machine-test): Spin 按鈕點擊改用 Playwright 原生 elementHandle.click()（修正 DFDC 等用 pointer 事件的遊戲無法觸發 Spin）',
      'feat(machine-test): pinus tracker 新增 __coinUpdatedAt 時間戳，per-spin 記錄 coin 前後變化，post-spin 診斷同步輸出',
    ],
  },
  {
    version: '3.54.16',
    date: '2026-06-26',
    changes: [
      'feat(machine-test): Spin 測試改用 pinus WebSocket 攔截讀取餘額（window.__lastCoin），移除已失效的 DOM selector 邏輯',
    ],
  },
  {
    version: '3.54.15',
    date: '2026-06-25',
    changes: [
      'fix(jira): writeback-multi 加 fallback — URL/richtext 格式若被 P 欄型態拒絕（90204），自動改用純文字重試',
    ],
  },
  {
    version: '3.54.14',
    date: '2026-06-25',
    changes: [
      'fix(jira): 確認 Lark Sheets v2 API 不支援 richText，改回 URL cell（整格超連結）寫入 P 欄',
    ],
  },
  {
    version: '3.54.13',
    date: '2026-06-25',
    changes: [
      'feat(jira): 單子標題貼這改用 Lark Sheets v3 rich text API — Issue Key 超連結 + 摘要純文字，同一格分段顯示',
    ],
  },
  {
    version: '3.54.12',
    date: '2026-06-25',
    changes: [
      'fix(jira): Lark header 解析修正 — 物件類型 cell（URL cell）正確提取 text，避免 [object Object] 導致欄位名稱對應失敗',
      'fix(jira): 欄位名稱比對加 normalizeCol()，strip ↓/↑/→/←/換行，解決 P 欄「單子標題貼這」找不到問題',
    ],
  },
  {
    version: '3.54.11',
    date: '2026-06-25',
    changes: [
      'fix(jira): 單子標題貼這回填改用 richtext 格式，只有 Issue Key 為超連結，摘要為純文字 (同行第二段)',
      'fix(jira): Lark Sheet 欄位名稱比對加 trim() 修正帶空白的欄位無法對應問題',
    ],
  },
  {
    version: '3.54.10',
    date: '2026-06-25',
    changes: [
      'fix(jira): 批量修改 Step 3 預覽表移除 50 筆截斷限制，顯示全部選取筆數',
    ],
  },
  {
    version: '3.54.9',
    date: '2026-06-25',
    changes: [
      'fix(jira): 批量修改描述附件 — 重新上傳檔案後自動清除「警 需重新上傳」防呆警告',
    ],
  },
  {
    version: '3.54.8',
    date: '2026-06-25',
    changes: [
      'feat(jira): 批量更新狀態新增「回填單子標題」獨立按鈕 — 一鍵回填所選 Issue 的 Jira Key 超連結＋摘要到「單子標題貼這」欄位',
    ],
  },
  {
    version: '3.54.7',
    date: '2026-06-25',
    changes: [
      'feat(jira): 批量修改描述附件支援從 Sheet 欄位讀取圖片 — 選擇欄位後點「讀取附件」自動預快取，影片仍需手動上傳（附防呆提示）',
    ],
  },
  {
    version: '3.54.6',
    date: '2026-06-25',
    changes: [
      'fix(jira): 批量開單轉換狀態完成後，處理階段回填改為「已切換狀態」（原為「已完成」）',
    ],
  },
  {
    version: '3.54.5',
    date: '2026-06-25',
    changes: [
      'feat(jira): 批量開單完成後回填「單子標題貼這」欄位 — 寫入 Jira Key 超連結＋Issue 摘要兩行內容',
    ],
  },
  {
    version: '3.54.4',
    date: '2026-06-25',
    changes: [
      'feat(jira): 批量修改新增「描述附件」欄 — 每列可手動上傳圖片/影片，送出後自動上傳至 Jira 並以 wiki markup 嵌入描述',
    ],
  },
  {
    version: '3.54.3',
    date: '2026-06-25',
    changes: [
      'fix(jira): 批量更新狀態 RD負責人誤判為空 — customfield_10428 同時支援陣列與單一物件兩種 Jira 回傳格式',
      'fix(jira): 批量修改人員選擇器 autoCompleteUrl 移除 /user 路徑限制，groupuserpicker 等端點現可正確取得欄位允許人員清單',
    ],
  },
  {
    version: '3.54.2',
    date: '2026-06-25',
    changes: [
      'fix(jira): 批量開單 Step 3 附件欄中，Sheet 匯入影片改顯示「警 需重新上傳」警示，提示使用者手動補傳',
      'fix(jira): 批量開單送出前若有未上傳影片列，彈出確認對話框，與批量評論行為一致',
    ],
  },
  {
    version: '3.54.1',
    date: '2026-06-25',
    changes: [
      'fix(jira): 批量更新狀態描述欄位誤判為空 — batch-fetch-fields 改用 renderedFields 作 fallback，解決 ADF 解析無法取到描述文字的問題',
      'fix(jira): 批量開單附件流程加入詳細 log（快取檔存在與否、上傳成功/失敗、描述更新結果），方便排查描述嵌入失敗原因',
    ],
  },
  {
    version: '3.54.0',
    date: '2026-06-25',
    changes: [
      'feat(jira): 批量開單 Step 3 新增「描述圖片附件」面板 — 可從 Sheet 欄位預載（Lark/Google Drive）或逐列手動上傳；開單後自動上傳附件並以 !filename! markup 嵌入描述',
      'feat(jira): 批量修改 multiuser 欄位改為多選 chip picker（QA驗證人員等欄位可一次選多人）',
      'fix(jira): 批量修改預覽表格摘要欄顯示前綴組合後的最終結果',
      'fix(jira): 前綴面板類別選單容器加 overflow:hidden + minWidth:0，防止長欄位名稱溢出版面',
      'feat(jira): 批量更新狀態執行前驗證必填欄位（摘要/描述/受託人/RD負責人），缺漏時擋下並列出問題單',
      'refactor(jira): 描述圖片附件移入表格「附件」欄，移除獨立面板；自動偵測「圖」欄位並在「從 Lark 帶入」時自動預載',
      'fix(jira): 批量更新狀態執行前重新從 Jira fetch 最新資料再驗證，不使用快取',
      'fix(jira): 批量修改多人欄位選人後保持下拉開啟（不再需要清空才能繼續選）',
      'fix(jira): 批量修改多人欄位選完人後「確認修改」按鈕不再被誤 disabled',
      'fix(jira): 批量修改預覽表格欄位名稱改為顯示正式欄位名稱而非 customfield_XXXXX',
      'fix(jira): 批量開單附件下載失敗顯示帶檔名的 警 提示，影片類型顯示 啟 圖示',
      'fix(jira): 批量開單描述附件嵌入增加 v2 回應檢查及 v3 ADF fallback，方便排查失敗原因',
    ],
  },
  {
    version: '3.53.15',
    date: '2026-06-25',
    changes: [
      'feat(jira): 批量修改人員欄位改為可搜尋下拉選單（SearchablePicker），依 Issue 所屬專案自動載入完整可分配人員清單',
    ],
  },
  {
    version: '3.53.14',
    date: '2026-06-25',
    changes: [
      'feat(jira): 批量開單和批量修改新增共用「自動組合摘要前綴」功能，設定主題（手動輸入）+ 多個類別欄位（從 Sheet 選擇），組合成 [主題][類別1][類別2]...摘要格式',
    ],
  },
  {
    version: '3.53.13',
    date: '2026-06-25',
    changes: [
      'fix(jira): 批量修改全面修正各欄位類型格式 — labels 改為純字串陣列、multiuser 先解析 displayName→accountId 再送、number 無效值不填 0',
    ],
  },
  {
    version: '3.53.12',
    date: '2026-06-25',
    changes: [
      'fix(jira): 批量修改自訂人員欄位（如 RD負責人）改用 {accountId} 格式，修正 400「使用者不存在或不適用」錯誤',
    ],
  },
  {
    version: '3.53.11',
    date: '2026-06-24',
    changes: [
      'feat(jira): 批量修改欄位下拉改用 Jira editmeta 動態載入所有可編輯欄位；修正 description 400 錯誤（v2 API 用純字串）；select/multiselect/user 類型手動模式顯示對應選單',
    ],
  },
  {
    version: '3.53.10',
    date: '2026-06-24',
    changes: [
      'feat(jira): 批量修改欄位對應新增「手動設定」模式，受託人顯示 Jira 人員下拉、優先級顯示固定選單、其他欄位顯示文字輸入框，送出時自動組成正確 Jira API 格式（assignee 用 accountId，priority 用 name）',
    ],
  },
  {
    version: '3.53.9',
    date: '2026-06-24',
    changes: [
      'fix(jira): 批量更新狀態改用 Lark Sheet 讀取模式（與批量評論一致），以 <table> 重寫預覽表格，摘要/狀態/受託人改由 batch-fetch-fields 載入',
    ],
  },
  {
    version: '3.53.8',
    date: '2026-06-24',
    changes: [
      'fix(jira): 批量修改 Step 3 預覽表格一進頁面即顯示 Jira 現有資料，選欄位對應後即時追加舊值→新值欄',
    ],
  },
  {
    version: '3.53.7',
    date: '2026-06-24',
    changes: [
      'fix(jira): 切換至批量開單 Tab 時若 step >= 5 自動重置，避免殘留舊 Step 5/6 畫面',
      'fix(jira): 批量評論 writeback 改用批量評論自身的 Sheet URL（原本誤用批量開單 URL）',
      'feat(jira): 批量更新狀態執行成功後寫回 Lark Sheet 處理階段（已切換狀態）與處理時間',
    ],
  },
  {
    version: '3.53.6',
    date: '2026-06-24',
    changes: [
      'fix(jira): 批量修改 Step 3 預覽表格改用 <table> 元素，修正 header 與資料列欄位對不齊的問題',
    ],
  },
  {
    version: '3.53.5',
    date: '2026-06-24',
    changes: [
      'fix(jira): 批量修改/批量評論讀取 Sheet 時帶 includeCreated=true，正確回傳已開單列（原本被過濾掉）',
      'fix(jira): 批量修改/批量評論 Issue 選擇表格改用 <table> 元素，欄位 header 與資料列對齊',
      'fix(jira): Jira 資料載入失敗時顯示明確錯誤訊息，並提供「重新載入 Jira 資料」按鈕支援補選帳號後重試',
    ],
  },
  {
    version: '3.53.4',
    date: '2026-06-24',
    changes: [
      'feat(jira): 批量修改 Step 3 新增變更預覽表格 — 顯示各 Issue 現有 Jira 值 → Sheet 新值，有差異的欄位以綠色標示，最多顯示 50 筆',
      'feat(jira): 批量修改/批量評論以 __url 欄位優先偵測 Jira Key（超連結欄位），fallback 至文字開頭比對，解決顯示文字含標題時無法偵測的問題',
      'feat(jira): 批量修改 Step 2 讀取 Jira API 現有資料（摘要/受託人/狀態）並顯示於 Issue 選擇清單',
    ],
  },
  {
    version: '3.53.3',
    date: '2026-06-24',
    changes: [
      'feat(jira): 批量評論/批量修改 Issue 選擇步驟新增欄位篩選器 — 自動偵測 2–15 個唯一值的欄位顯示 dropdown 篩選，同時展示 Sheet 各欄內容，方便快速定位並勾選目標 Issue',
    ],
  },
  {
    version: '3.53.2',
    date: '2026-06-24',
    changes: [
      'feat(jira): 批量評論/批量修改/批量更新狀態三個 Tab 均新增 Issue 選擇步驟 — 讀取 Sheet 後先列出所有偵測到的 Issue Key 並提供全選/取消全選，使用者勾選後才進入評論/欄位設定步驟',
      'fix(jira): 批量修改欄位對應列 overflow 修正（minWidth: 0, flexShrink: 0）',
    ],
  },
  {
    version: '3.53.1',
    date: '2026-06-24',
    changes: [
      'fix(jira): 批量開單流程簡化為 4 步驟（移除 Step 5 評論和 Step 6 切換狀態），Step 4 完成後直接顯示「完成，重新開始」；評論和改狀態改由獨立 Tab 處理',
    ],
  },
  {
    version: '3.53.0',
    date: '2026-06-24',
    changes: [
      'feat(jira): QA 模式新增「批量評論」獨立 Tab — 貼入 Lark Sheet URL，自動偵測 Jira Issue Key 列，直接進入評論/附件流程，不需經過開單步驟',
      'feat(jira): QA 模式新增「批量修改」獨立 Tab — 貼入 Lark Sheet URL，設定 Jira 欄位與 Sheet 欄位對應，批量修改 Issue 摘要/描述/優先級等欄位',
      'feat(jira): 後端新增 POST /api/jira/batch-edit 端點（PUT /rest/api/2/issue/{key}），逐筆更新並回報結果',
    ],
  },
  {
    version: '3.52.9',
    date: '2026-06-24',
    changes: [
      'feat(jira): 批次評論預覽 - Lark 插入附件影片無法自動下載時，顯示「未上傳」黃色警示圖示與說明文字',
      'feat(jira): 批次評論送出前，若有未上傳影片則彈出確認提示，可選擇繼續送出（不含影片）或取消去手動上傳',
    ],
  },
  {
    version: '3.52.8',
    date: '2026-06-24',
    changes: [
      'fix(jira): 修正 Lark 附件超連結 cell 解析錯誤，extractCell 只取顯示文字導致 Drive API 404，現改為讀取 __url 欄位取得實際下載連結',
      'fix(jira): parseLarkFileToken 新增防護，filename 格式字串（含副檔名）不再被誤當 file_token 送 Drive API',
    ],
  },
  {
    version: '3.52.7',
    date: '2026-06-24',
    changes: [
      'fix(jira): Lark 帶入對 user/multiuser 欄位加入驗證，無效值不再送 Jira（先比對 accountId，再比對 displayName，找不到就跳過）',
    ],
  },
  {
    version: '3.52.6',
    date: '2026-06-24',
    changes: [
      'fix(jira): 修正 Lark rich-text array 格式欄位（URL 連結 cell）被解析為空字串，導致「單子標題貼這↓」過濾失效',
      'fix(jira): 同步修正摘要欄公式（IF/SPLIT/INDEX）因 Q 欄 array 格式而評估為空的問題',
      'fix(jira): Step 3 計畫執行改用 filteredRecords，已開單列不再進入 Jira 開單流程（防止重複建立）',
      'fix(jira): 「已勾選 X 筆」與「開始執行 X 筆」按鈕計數改為只統計過濾後的可見列',
    ],
  },
  {
    version: '3.52.5',
    date: '2026-06-24',
    changes: [
      'feat(jira): Step 2 新增「過濾已開單」選項，可指定欄位名稱，有值的列自動跳過',
      'fix(jira): 後端偵測 Lark 無法計算的複雜公式體（IF/IFERROR/SPLIT 等），自動清空不帶入欄位',
    ],
  },
  {
    version: '3.52.4',
    date: '2026-06-23',
    changes: [
      'feat(jira): 動態欄位必填驗證訊息列出具體列號，可點擊自動捲動到該列',
      'feat(jira): 有錯誤的列加深紅色底色 + 左側紅色邊框，更易識別',
    ],
  },
  {
    version: '3.52.3',
    date: '2026-06-23',
    changes: [
      'fix(autospin): agent 斷線重連 — 伺服器重啟後 session 失效時自動重新登錄，不中斷 Spin 循環',
    ],
  },
  {
    version: '3.52.2',
    date: '2026-06-22',
    changes: [
      'fix(jira): 批次評論格式驗證改為警告，不再擋下送出（前後端均移除強制驗證）',
      'fix(jira): 修正 handleSubmitFromPreview 內部仍有 errorCount 擋住送出的問題',
      'feat(jira): 批次評論送出進度條移至按鈕列上方獨立顯示，含百分比與動畫',
    ],
  },
  {
    version: '3.52.1',
    date: '2026-06-12',
    changes: [
      'fix(ai): Gemini Key 全部配額耗盡時，Ollama 自動 fallback 最多等待 20 秒，避免 TestCase 任務永久卡在執行中',
      'fix(testcase): AI 配額或 fallback 失敗後會正常結束 worker 任務，前端顯示明確錯誤訊息',
    ],
  },
  {
    version: '3.52.0',
    date: '2026-06-12',
    changes: [
      'feat(testcase): 自訂 Prompt 可依 AI JSON 回傳內容動態建立 TestCase 欄位，不再限制固定欄位',
      'feat(testcase): 動態欄位同步支援 Lark Bitable、CSV 匯出與前端結果預覽',
      'compat(testcase): 預設、差異比對、基線驗證與 Jira Prompt 維持原有固定格式流程',
    ],
  },
  {
    version: '3.51.0',
    date: '2026-06-12',
    changes: [
      'feat(lark): 文件上傳改為拖曳區塊（FileDropZone），支援拖曳 & 點擊上傳，拖入不合法格式顯示紅色提示 + 抖動動畫',
    ],
  },
  {
    version: '3.50.4',
    date: '2026-06-09',
    changes: [
      'fix(prompt): 新增分類儲存後自動切回下拉選單（不再卡在新增輸入狀態），新分類也即時出現在下拉中',
    ],
  },
  {
    version: '3.50.3',
    date: '2026-06-09',
    changes: [
      'fix(prompt): Prompt 模板分類下拉改用原生 select（明確下拉箭頭），選「＋ 新增分類…」切換為輸入框，比 datalist 直覺',
    ],
  },
  {
    version: '3.50.2',
    date: '2026-06-09',
    changes: [
      'feat(prompt): Prompt 模板「分類」欄位改為下拉（datalist）可選現有分類，仍可輸入新分類，免去手打對應名稱',
    ],
  },
  {
    version: '3.50.1',
    date: '2026-06-09',
    changes: [
      'fix(osm): ImageRecon 版本狀態統一顯示「通過 達標 / 警 未達標」（不再顯示 Match/Mismatch）',
    ],
  },
  {
    version: '3.50.0',
    date: '2026-06-09',
    changes: [
      'feat(osm): ImageRecon Server 版本改用 ImageRecon API（IMAGERECON_API_URL）取得各伺服器/服務版本，不再解析 Gmail 週報；最新版號取 API 多數版本，仍以 Lark Sheet 目標版本比對',
      'refactor(osm): 移除已停用的 Gmail 取信/解析程式（getGmailAccessToken/findPlainText/decodeQP/parseVersionReport）',
    ],
  },
  {
    version: '3.49.4',
    date: '2026-06-09',
    changes: [
      'fix(osm-uat): 錄製 URL「複製」按鈕加 http fallback（非 https 下 navigator.clipboard 不可用時改用 execCommand）',
    ],
  },
  {
    version: '3.49.3',
    date: '2026-06-09',
    changes: [
      'perf: 分頁隱藏時暫停全域輪詢（AI Agent 監控 health/monitor、AutoSpin 狀態），切回前景立即刷新，省電並減少 DevTools network 雜訊',
    ],
  },
  {
    version: '3.49.2',
    date: '2026-06-09',
    changes: [
      'fix(autospin): 修正遠端 Agent 狀態不同步（顯示未連線但仍在跑 / agent 卡在忙碌）',
      'fix(autospin): 狀態輪詢改為每 4 秒並同步刷新 agent 清單，偵測到新 session 會自動接上對應 SSE',
      'fix(autospin): hub-stop 立即釋放 agent；hub-dispatch 允許對指定 agent 重新派工（即使 busy 旗標殘留），agent 端會先關舊 Python 不會雙開',
    ],
  },
  {
    version: '3.49.1',
    date: '2026-06-09',
    changes: [
      'fix(autospin): 遠端 Agent「停止」改為輪詢實際狀態即時更新 UI（不再固定等 8 秒），按鈕顯示「停止中…」並停用，狀態列同步顯示',
    ],
  },
  {
    version: '3.49.0',
    date: '2026-06-09',
    changes: [
      'fix(autospin): agent 找不到 Python 引擎 — 將 toppath-agent.py 納入 agent installer 下載清單，安裝後即具備 AutoSpin 引擎',
      'fix(local-agent): 修正 macOS installer 的 bash 語法錯誤（下載指令引號），並自動 best-effort 安裝 Python 依賴（opencv/numpy/requests/playwright）',
      'feat(local-agent): 下載與安裝區塊重新設計 — OS 分頁（Windows/macOS）+ hero 下載卡 + 時間軸步驟 + 可複製指令框',
    ],
  },
  {
    version: '3.48.0',
    date: '2026-06-09',
    changes: [
      'feat(local-agent): Local Agent 頁面新增獨立的 macOS 安裝教學與 install-mac.command 安裝包（嵌入 token），與 Windows 並列',
      'feat(local-agent): Local Agent installer 加入 autospin capability，安裝後的 agent 可同時跑 MachineTest / Scripted Bet / AutoSpin',
      'refactor(autospin): 移除 AutoSpin 頁面的 agent 安裝說明區塊，統一改到 Local Agent 頁面管理',
    ],
  },
  {
    version: '3.47.0',
    date: '2026-06-09',
    changes: [
      'feat(autospin): 改用 agent-hub 派工執行（A2）— 在 UI 選擇線上 agent，agent 端 spawn 既有 Python 引擎，公網 Spug 上 server 不再需要跑瀏覽器/OpenCV',
      'feat(autospin): 執行監控頁面重新設計 — 遠端 Agent（hub）為主、伺服器端為 fallback，新增 agent 選擇器與步驟化版面',
      'feat(agent): 新增 macOS 啟動腳本 start-agent.sh / start-agent.command，agent-runner 加入 autospin capability',
    ],
  },
  {
    version: '3.46.0',
    date: '2026-06-08',
    changes: [
      'feat(jira-comment): 評論範本改為完整版，各區塊新增必填細項（功能目的/前置條件/測試步驟/說明與備註含子欄位）',
      'feat(jira-comment): 格式驗證升級，細項冒號後沒填內容會被偵測為「未完成」並擋下送出',
    ],
  },
  {
    version: '3.45.2',
    date: '2026-06-08',
    changes: [
      'fix(jira): 使用者搜尋移除 username 參數（Jira Cloud GDPR 嚴格模式會對受託人 user/assignable/search 回 400），修正受託人搜尋查無使用者',
    ],
  },
  {
    version: '3.45.1',
    date: '2026-06-08',
    changes: [
      'feat(jira): 使用者欄位即時搜尋也加到「每一列」單選/多選格子，下拉結果用 portal 浮層避免被表格裁切',
    ],
  },
  {
    version: '3.45.0',
    date: '2026-06-08',
    changes: [
      'feat(jira): 使用者欄位（回報者/受託人等）新增即時搜尋，向 Jira autocomplete 查名字，解決空查詢只回前 ~50 推薦人、其他人拉不到的問題',
      'feat(jira): 批量填入面板的使用者欄位下方加搜尋框，搜到並選取的人會併入所有下拉（含每列），可再「套用至全部列」',
    ],
  },
  {
    version: '3.44.0',
    date: '2026-06-08',
    changes: [
      'feat(jira): Step 3「新增選填欄位」下拉加入搜尋框，可依欄位名稱/key 即時過濾',
    ],
  },
  {
    version: '3.43.2',
    date: '2026-06-08',
    changes: [
      'fix(jira): Step 3 欄位篩選器的下拉選單加上最大寬度與標籤不換行，修正長文字欄位（摘要/描述）把篩選器撐爆、標籤直排的問題',
    ],
  },
  {
    version: '3.43.1',
    date: '2026-06-08',
    changes: [
      'fix(layout): .app-main 加上 min-width:0，動態欄位開單寬表格改為內部橫向捲動，修正整頁爆版',
    ],
  },
  {
    version: '3.43.0',
    date: '2026-06-08',
    changes: [
      'feat(jira): 動態欄位開單新增「回報人」欄位（解除後端 reporter 過濾，可指定回報人）',
      'feat(jira): 描述、受託人、RD負責人、回報人 改為強制必填並自動顯示，未填會擋下送出',
      'feat(jira): Lark 自動帶入支援上述強制必填欄位（內容/受託人/RD負責人/回報人 → 對應 Jira 欄位）',
    ],
  },
  {
    version: '3.42.2',
    date: '2026-06-08',
    changes: [
      'fix(jira-comment): 手動上傳錯誤改為顯示在上傳按鈕旁（per-row），並標示單檔上限 10MB',
    ],
  },
  {
    version: '3.42.1',
    date: '2026-06-08',
    changes: [
      'fix(jira-comment): 手動上傳超過 10MB 改回傳明確錯誤訊息（不再 500），前端顯示提示',
      'fix(jira-comment): 影片附件改用 [^filename] wiki markup，Jira 渲染為可點擊下載連結',
      'fix(jira-comment): 圖片嵌入改用 Jira 實際儲存的檔名（避免檔名被改而無法預覽）',
    ],
  },
  {
    version: '3.42.0',
    date: '2026-06-08',
    changes: [
      'feat(jira-comment): 預覽表格每筆評論可手動上傳圖片，上傳後即時顯示縮圖，送出時附加至 Jira',
      'feat(jira-comment): 新增評論模板區塊（含 5 區塊格式），支援複製與批量往下貼入所有評論',
    ],
  },
  {
    version: '3.41.2',
    date: '2026-06-08',
    changes: [
      'fix(jira-comment): 支援 Lark Sheet embed-image 內嵌圖片，正確使用 Lark media API 下載並上傳至 Jira',
      'fix(jira-comment): 圖片嵌入評論改為靠左對齊（!filename|align=left!）',
    ],
  },
  {
    version: '3.41.0',
    date: '2026-06-05',
    changes: [
      'feat(jira-comment): 新增評論預覽表格，送出前可 inline 編輯每筆評論並即時驗證格式',
      'feat(jira-comment): 附件預覽縮圖，Server 暫存 Lark/GDrive 圖片供預覽，送出後上傳至 Jira 附件區',
      'feat(jira-comment): 改用 Jira v2 wiki markup API，圖片以 !filename! 語法直接嵌入評論內文',
      'feat(jira-comment): 後端二次格式驗證（同五區塊規則），防止前端繞過格式檢查',
      'feat(jira-comment): 附件大小限制 10MB/檔（與 Jira Cloud 預設相同）',
    ],
  },
  {
    version: '3.40.11',
    date: '2026-06-05',
    changes: [
      'fix(lark-sheets): 改用 values_batch_get 批次解析跨 sheet 公式欄位（如 =\'填寫\'!H1），自動替換為計算結果',
    ],
  },
  {
    version: '3.40.8',
    date: '2026-06-05',
    changes: [
      'feat(jira): AI 優化評論功能鎖定為管理員限定，非管理員看不到 AI 優化選項',
    ],
  },
  {
    version: '3.40.7',
    date: '2026-06-05',
    changes: [
      'feat(jira): 批次評論改為兩步驟：格式驗證（五大區塊必填）+ AI 二次分析評論（完整性三點總結）',
      'fix(google-sheets): 加上 valueRenderOption=FORMATTED_VALUE，確保公式欄位顯示計算結果而非公式文字',
    ],
  },
  {
    version: '3.40.6',
    date: '2026-06-04',
    changes: [
      'feat(jira): 批次開單必填欄位驗證（摘要、描述、受託人、RD負責人），缺失時擋下並顯示錯誤',
      'feat(jira): 支援從 Lark Sheet「回報人」欄位設定 Jira reporter，回報者欄位不再重複',
      'fix(jira): 修正動態欄位「回報者」名稱導致 reporter 欄位重複出現的問題',
    ],
  },
  {
    version: '3.40.5',
    date: '2026-06-05',
    changes: [
      'fix(jira): PM 批次開單的 Jira 專案清單也改為分頁拉取，修復超過 100 個專案時專案 key 比對失敗',
    ],
  },
  {
    version: '3.40.4',
    date: '2026-06-05',
    changes: [
      'fix(jira): Jira 專案清單改為分頁拉取（每頁 100），解決超過 100 個專案顯示不完整',
    ],
  },
  {
    version: '3.40.3',
    date: '2026-06-05',
    changes: [
      'feat(jira): 批量更新狀態預覽表新增勾選功能（全選/單選），使用者可自定義要執行哪些單號',
      'feat(jira): 批量更新狀態預覽表「內容」欄改為從 Jira 抓取 Issue 摘要（背景載入）',
    ],
  },
  {
    version: '3.40.2',
    date: '2026-06-04',
    changes: [
      'fix(jira): SSE 改用 auto-reconnect 取代斷線即放棄，EventSource 斷線後自動重連並恢復 progress；30 分鐘無結果才 timeout 進 polling fallback，解決 100+ 筆 batch 中途斷線問題',
    ],
  },
  {
    version: '3.40.1',
    date: '2026-06-04',
    changes: [
      'fix(jira): 重新送出批次評論時清空舊結果，解決舊批次「警 已中斷」結果與新批次進度條同時顯示的問題',
      'fix(jira): 批次評論完成後立即釋放按鈕狀態，不再等待 Lark 回寫完成',
    ],
  },
  {
    version: '3.40.0',
    date: '2026-06-04',
    changes: [
      'feat(jira): Step 3 新增 AI 摘要生成功能，可選前綴欄位（[值1][值2]）+ 內容來源欄位，批量呼叫 Gemini 生成 Issue 標題，結果可手動修改單筆',
    ],
  },
  {
    version: '3.39.13',
    date: '2026-06-04',
    changes: [
      'fix(jira): description 欄位經由動態欄位對應時自動包裝成 ADF，解決「欄位值不是有效的 ADF 內容」錯誤',
    ],
  },
  {
    version: '3.39.12',
    date: '2026-06-04',
    changes: [
      'fix(jira): 專案人員名單改為分頁拉取（每頁 100），解決超過 100 人顯示不完整',
    ],
  },
  {
    version: '3.39.11',
    date: '2026-06-04',
    changes: [
      'feat(jira): Step 5 新增「重新讀取 Sheet」按鈕，過濾已評論完的單號，AI 中斷後可直接續跑',
    ],
  },
  {
    version: '3.39.10',
    date: '2026-06-04',
    changes: [
      'fix(jira): 回寫改為 Jira issue key 純文字 + 獨立 Jira URL 欄（完整網址），Lark 自動偵測 URL 為可點擊連結',
    ],
  },
  {
    version: '3.39.9',
    date: '2026-06-04',
    changes: [
      'feat(jira): 回寫 Jira issue key 改為 HYPERLINK 公式，Lark 欄位可直接點擊跳轉到對應 Jira 單',
    ],
  },
  {
    version: '3.39.8',
    date: '2026-06-04',
    changes: [
      'fix(jira): 修正 React duplicate key 警告 — sheetHeaders / columnUniqueValues 空字串 key 改用 index fallback',
    ],
  },
  {
    version: '3.39.7',
    date: '2026-06-04',
    changes: [
      'fix(jira): Lark 回寫空欄掃描跳過 column A（index 0），避免將 Jira issue key 寫入 Lark 勾選框/序號欄',
    ],
  },
  {
    version: '3.39.6',
    date: '2026-06-04',
    changes: [
      'feat(jira): Lark 回寫自動建立欄位優先填入空欄位 — 掃描 row 1 找第一個空欄位使用，避免塞在最末端；無空欄時才新增',
    ],
  },
  {
    version: '3.39.5',
    date: '2026-06-04',
    changes: [
      'fix(jira): Lark Sheet 讀取與回寫範圍從 AZ 擴展到 ZZ（702欄），修正超過 52 欄時 Jira issue key 被錯誤覆蓋且無法讀回的問題',
    ],
  },
  {
    version: '3.39.4',
    date: '2026-06-04',
    changes: [
      'fix(jira): datetime 欄位格式錯誤 — toJiraDateTime 修正 T 分隔符解析，動態欄位日期值自動轉換為 Jira 格式（+0800 timezone）',
    ],
  },
  {
    version: '3.39.3',
    date: '2026-06-04',
    changes: [
      'feat(jira): Step 3 UI 重設計 — 欄位管理 chips 區塊 + 批量填入收合面板，移出表格 header，不再需要橫向捲動才能新增欄位',
    ],
  },
  {
    version: '3.39.2',
    date: '2026-06-04',
    changes: [
      'feat(jira): Lark 回寫自動建立欄位 — 欄位不存在時自動往最後一欄延伸，寫入標題再寫入值',
    ],
  },
  {
    version: '3.39.1',
    date: '2026-06-04',
    changes: [
      'fix(jira): multiuser 欄位改為 chips + 下拉多選，可新增/移除多位成員',
      'fix(jira): datetime 欄位改用 datetime-local input，格式 2026-05-21 11:00',
      'feat(jira): Step 3 批量填入行 — 每欄有輸入框 + ⬇ 全套按鈕，一鍵套用至所有篩選列',
    ],
  },
  {
    version: '3.39.0',
    date: '2026-06-04',
    changes: [
      'feat(jira): Step 3 動態欄位 Grid — 從 Jira createmeta 取得所有可用欄位，逐列填寫取代硬編欄位對應',
      'feat(jira): 新增 GET /api/jira/fields 端點（10 分鐘 in-memory cache），後端 proxy Jira createmeta + normalize schema',
      'feat(jira): 支援欄位類型渲染：select / multi-select / user / date / text / string / number',
      'feat(jira): + 欄位 Picker — 選填欄位可按需加入 Grid 列',
      'feat(jira): Lark 預填按鈕 — 用 Lark 欄名對應 Jira field name，對不上的自動忽略',
      'feat(jira): Per-row 必填驗證 — 送出前逐列檢查必填欄位，inline 標紅提示',
      'feat(jira): batch-create 支援 dynamicFields per row，後端透明 merge 至 Jira fields payload',
    ],
  },
  {
    version: '3.38.5',
    date: '2026-06-03',
    changes: [
      'feat(gemini): 503 改用 exponential backoff + jitter（1s/2s/4s 最多 3 次）取代立即換 Key，避免打同一個過載節點；429 仍換 Key',
      'fix(ui): AI Agent 監控浮窗與 Dashboard 背景任務「執行中」改顯示為「running」',
    ],
  },
  {
    version: '3.38.4',
    date: '2026-06-03',
    changes: [
      'fix(gemini): 修正 503+429 混合錯誤時錯誤顯示「配額上限」的問題，改為各自獨立判斷並顯示正確原因；補上 503 完整 error message log',
    ],
  },
  {
    version: '3.38.3',
    date: '2026-06-03',
    changes: [
      'fix(dashboard): 伺服器負載改為只計算短請求（非 SSE），SSE 長連線獨立計數顯示於備註，避免 HIGH 常態亮著',
    ],
  },
  {
    version: '3.38.2',
    date: '2026-06-02',
    changes: [
      'fix(history): 修復 AutoSpin、TestCase 生成（Lark / 檔案）歷史紀錄「操作者：未記錄」問題，所有非同步回調均正確傳遞操作者資訊',
    ],
  },
  {
    version: '3.38.1',
    date: '2026-05-30',
    changes: [
      'fix(scripted-bet): entryTouchPoints 改為進房後偵測到 SPIN 按鈕後延遲 3 秒再執行，解決 SUPERBURSTLINK 等機種需在遊戲載入後才選面額的情況',
    ],
  },
  {
    version: '3.38.0',
    date: '2026-05-30',
    changes: [
      'feat(local-agent): 新增「更新 source files」按鈕，從 Local Agent 管理頁一鍵推送最新 runner.ts 至 Agent 機器，不需重新安裝',
    ],
  },
  {
    version: '3.37.9',
    date: '2026-05-30',
    changes: [
      'fix(scripted-bet): entryTouchPoints 改為在 card click 後、enterGMNtc 前執行（與 Machine Test 順序一致）',
      'fix(scripted-bet): clickConfiguredTouchPoints 改用輪詢等待（最多 10s），不再即時查詢找不到就跳過',
    ],
  },
  {
    version: '3.37.8',
    date: '2026-05-30',
    changes: [
      'feat(ai-monitor): AI 任務新增「排隊中」狀態，監控面板顯示排隊數量與各 provider 排隊分佈（黃色標籤）',
    ],
  },
  {
    version: '3.37.7',
    date: '2026-05-30',
    changes: [
      'fix(ollama): 允許空值儲存以清除設定，移除 confirm() 依賴，儲存/清除按鈕視覺改善',
      'fix(openai): 移除後 banner 不消失問題修正，移除 confirm() 依賴',
    ],
  },
  {
    version: '3.37.6',
    date: '2026-05-30',
    changes: [
      'fix(osm): 版本同步 Lark Sheet URL 改為唯讀，不允許手動修改',
      'fix(prompt): Prompt 模板分類名稱不分大小寫/空格，同名分類自動合併',
      'fix(url-pool): ADMIN 使用者可直接編輯 URL，不再需要 Jira PIN',
      'fix(scripted-bet): 移除帳號執行清單中的 URL 標籤欄',
      'feat(scripted-bet): 自動套用 Machine Test 機台配置（entryTouchPoints/退出補救/spinSelector）',
      'fix(gemini): 移除 round-robin 自動輪換，改名為 Gemini；出錯時仍 fallback 至下一個 Key',
      'fix(ollama): 儲存按鈕加入視覺 disabled 狀態',
      'fix(openai): 儲存按鈕加入視覺 disabled 狀態',
    ],
  },
  {
    version: '3.37.5',
    date: '2026-05-29',
    changes: [
      'fix(ui-screenshot): 修正截圖縮圖不顯示（SSE snapshot 補 run_id 欄位）',
      'fix(ui-screenshot): 修正 heatmap 11 欄版面溢出',
      'feat(ui-screenshot): 新增解析度 模擬A(414×730)、模擬B(376×636)、FOLD/Flip 折(344×882)、FOLD/Flip 展(884×1104)',
      'feat(osm-alert): 版本告警 Lark Webhook 可獨立設定，排程設定介面新增 Webhook URL 欄位',
    ],
  },
  {
    version: '3.37.4',
    date: '2026-05-29',
    changes: [
      'ui(ui-screenshot): 移除 gmid 清單手動確認按鈕與預覽區塊，保留文字框直接編輯與執行時解析',
    ],
  },
  {
    version: '3.37.3',
    date: '2026-05-29',
    changes: [
      'fix(ui-screenshot): UI 解析度截圖完成或停止時寫入主歷史紀錄，History 頁新增 UI 截圖篩選',
    ],
  },
  {
    version: '3.37.2',
    date: '2026-05-29',
    changes: [
      'fix(ui-screenshot): 修正進入機台與退出機台流程，精準比對 gmid、加入截圖前延遲，並確認回到大廳後才關閉頁面',
      'fix(ui-screenshot): 修正 Lark 回寫欄位從 B 欄開始，使用 Sheets image API 回貼圖片，並讓有截圖檔的 popup 結果也顯示與回寫圖片',
    ],
  },
  {
    version: '3.37.1',
    date: '2026-05-29',
    changes: [
      'fix(ui-screenshot): 修正截圖縮圖不顯示問題（SSE snapshot 缺少 run_id 欄位）',
      'fix(ui-screenshot): 修正 heatmap 版面橫向溢出問題',
      'feat(osm-alert): 版本告警 Webhook 獨立設定 — 可在排程設定中單獨配置 Lark Webhook URL',
    ],
  },
  {
    version: '3.37.0',
    date: '2026-05-29',
    changes: [
      'feat(ui-screenshot): 新增 UI 解析度截圖工具 — 從 Lark Wiki 讀取 gmid 清單，批量對 H5 遊戲進行 11 種解析度截圖（Mobile Portrait/Landscape + Tablet），Local Agent 運行 Playwright，支援面額彈窗自動關閉、推流偵測、結果熱圖 Grid、Lark Wiki TABLE 回寫',
    ],
  },
  {
    version: '3.36.0',
    date: '2026-05-28',
    changes: [
      'feat(jira): 批量更新狀態移入 QA 模式 — 頂部 tab 改為 QA / PM，QA 模式內新增子 tab「批量開單 / 批量更新狀態」，位置固定在 step indicator 上方',
    ],
  },
  {
    version: '3.35.0',
    date: '2026-05-28',
    changes: [
      'feat(jira): 新增「批次更新票」模式 — 讀取 Lark Bitable URL 欄取得單號，依填寫人自動對應 Jira 帳號，選擇 Transition 後批次更新狀態（3 步驟流程）',
    ],
  },
  {
    version: '3.34.5',
    date: '2026-05-28',
    changes: [
      'fix(ui): 機台版本 Dashboard 卡片字體修正 — 機種名稱從深藍 #1e40af 改為亮藍 #93c5fd（深色背景可見），缺少機台名稱從深紅 #7f1d1d 改為淺紅 #fca5a5，進度條 track 改為 #334155',
    ],
  },
  {
    version: '3.34.4',
    date: '2026-05-28',
    changes: [
      'fix(ui): 版本達標總覽改為深色主題 — 機台列/元件列改用 #1e293b 底色，文字改為高對比白/淺色，版本號紅綠更鮮明，section 標題改為琥珀色，台數 badge 改為半透明琥珀框',
    ],
  },
  {
    version: '3.34.3',
    date: '2026-05-28',
    changes: [
      'feat(alert): Lark 版本告警加入 ImageRecon Server 版本回報 — 查詢最近一筆 imagerecon 歷史紀錄，比對目標版本，顯示未達標伺服器清單及資料時效',
    ],
  },
  {
    version: '3.34.2',
    date: '2026-05-28',
    changes: [
      'fix(alert): Lark 版本告警機台清單改為聚合摘要 — 按 (渠道, 機種, 目前版本, 目標版本) 分組，台數 desc 排序，附落後/超前標示，移除 20 筆截斷限制',
    ],
  },
  {
    version: '3.34.1',
    date: '2026-05-28',
    changes: [
      'fix(testcase): 修正 Codex P1 — 部分 Bitable 寫入失敗仍標 completed、resume 建新表而非沿用原表、固定表缺少 idempotency 欄位、commit_failed 行不被 resume 重試',
      'fix(osm): VersionDashboard 加入 ImageRecon 資料後 hasAnyData 未更新，導致只有 ImageRecon 資料時仍顯示空畫面',
    ],
  },
  {
    version: '3.34.0',
    date: '2026-05-28',
    changes: [
      'feat(auth): 登入清單 — 上次登入帳號固定釘頂並顯示分割線，其餘帳號超過 5 筆自動分頁（每頁 5 筆，搜尋時重置頁碼）',
      'fix(auth): 登出後不再自動跳至 PIN 畫面（移除 auto-select effect），登出體驗恢復正常',
    ],
  },
  {
    version: '3.33.0',
    date: '2026-05-28',
    changes: [
      'feat(testcase): TestCase 生成新增斷點續跑機制 — 生成結果持久化至 DB，Bitable 寫入支援 per-case idempotency，中斷後可從上次進度繼續，不重跑 LLM。新增 GET /api/integrations/lark/generate-testcases/jobs 和 POST .../resume/:jobId 端點。',
    ],
  },
  {
    version: '3.32.2',
    date: '2026-05-27',
    changes: [
      'fix(auth): 調整帳號新增邏輯 — 允許自助新增新帳號，但覆蓋已存在帳號需要 admin 身份。',
    ],
  },
  {
    version: '3.32.1',
    date: '2026-05-27',
    changes: [
      'fix(auth): POST /api/jira/accounts 加入 admin 權限驗證；登入 rate limit 收緊至每分鐘 10 次；登出時清除 localStorage 上次登入紀錄。',
    ],
  },
  {
    version: '3.32.0',
    date: '2026-05-27',
    changes: [
      'feat(login): 登入頁面新增搜尋過濾 + 記住上次登入帳號（localStorage）。帳號多時可即時搜尋，有 PIN 的帳號下次自動跳至 PIN 輸入畫面。',
    ],
  },
  {
    version: '3.31.0',
    date: '2026-05-26',
    changes: [
      'feat(uat): UAT 腳本執行整合 Local Agent — 公網模式自動路由至已連線的 uat-run Agent 執行 Playwright，日誌即時串流回 SSE，無需在伺服器安裝 Playwright。',
    ],
  },
  {
    version: '3.30.6',
    date: '2026-05-26',
    changes: [
      'fix(uat): H5 錄製與執行解析度固定為 500x877，移除 H5 多尺寸選項並同步 server fallback。',
    ],
  },
  {
    version: '3.30.5',
    date: '2026-05-26',
    changes: [
      'fix(uat): 統一 H5/PC 錄製與 Headed 執行的瀏覽器啟動路徑，執行時改用與錄製相同的 Chrome/CDP viewport 同步，降低畫面框架差異。',
    ],
  },
  {
    version: '3.30.4',
    date: '2026-05-26',
    changes: [
      'fix(uat): 修正 H5/PC Headed 執行在瀏覽器初始化階段無日誌卡住，runner 會顯示啟動進度、捕捉初始化錯誤並釋放 RUNNING 狀態。',
    ],
  },
  {
    version: '3.30.3',
    date: '2026-05-26',
    changes: [
      'fix(uat): Headed 執行改用一般 Chrome 實際內容區，不再強制 390px mobile viewport，避免 Windows Chrome 最小寬度造成右側白邊。',
    ],
  },
  {
    version: '3.30.2',
    date: '2026-05-26',
    changes: [
      'fix(uat): H5/PC 執行腳本時也同步套用 platform viewport、mobile device metrics 與 headed Chrome 外框補償，讓執行畫面和錄製框選畫面一致。',
    ],
  },
  {
    version: '3.30.1',
    date: '2026-05-26',
    changes: [
      'fix(uat): 對齊 H5/PC 錄製與執行的 viewport 定義，錄製視窗自動補償 Chrome 外框並套用 device metrics，避免框選座標與執行畫面偏移。',
    ],
  },
  {
    version: '3.30.0',
    date: '2026-05-26',
    changes: [
      'feat(uat): UAT 錄製整合 Local Agent — 公網模式可選擇已連線的 uat-record Agent 執行 Chrome 錄製，步驟與框選截圖即時同步回 Server。沒有 Agent 且非本機時錄製按鈕完全停用。',
      'fix(uat): 修正錄製狀態因 AutoPanel 重建而重置 — 將錄製相關 state 提升至父元件，以 Record<AutoPlatform, ...> 索引，解決 recPolling 反覆歸零導致框選按鈕常態停用的問題。',
    ],
  },
  {
    version: '3.29.26',
    date: '2026-05-25',
    changes: [
      'fix(uat): 透過 LAN IP 存取時框選擷取按鈕可正常使用，改由 server 端 isLocalRecordRequest() 判斷錄製可用性。',
    ],
  },
  {
    version: '3.29.25',
    date: '2026-05-26',
    changes: [
      'feat(uat): H5/PC 基準圖擷取改為錄製視窗直接拖曳框選，自動截圖、回填座標大小並加入 find_baseline_scroll 步驟。',
    ],
  },
  {
    version: '3.29.24',
    date: '2026-05-26',
    changes: [
      'ui(uat): 將 H5/PC 錄製視窗局部截圖功能固定顯示在基準截圖管理區，未錄製時顯示停用狀態與原因，避免使用者找不到入口。',
    ],
  },
  {
    version: '3.29.23',
    date: '2026-05-26',
    changes: [
      'feat(uat): H5/PC 錄製中即時同步步驟到 Step Builder，新增錄製視窗局部截圖存基準圖，並支援 find_baseline_scroll 找圖不到就下滑直到頁底才失敗。',
    ],
  },
  {
    version: '3.29.22',
    date: '2026-05-26',
    changes: [
      'fix(uat): H5/PC 錄製只保留 viewport 座標點擊，runner 會略過舊腳本中緊跟座標點擊後的重複 selector 點擊，避免遊戲頁 strict mode selector 卡住流程。',
    ],
  },
  {
    version: '3.29.21',
    date: '2026-05-26',
    changes: [
      'fix(uat): H5/PC 錄製改以 viewport 座標產生 click_viewport 步驟，runner 以 page.mouse.click 執行並在 goto 後等待遊戲載入，降低遊戲 DOM selector 變動造成的無反應。',
    ],
  },
  {
    version: '3.29.20',
    date: '2026-05-26',
    changes: [
      'feat(uat): H5/PC 本機錄製改為自製 Chrome DevTools recorder，由 Node.js 啟動 Chrome、注入事件監聽並收集 click/type 步驟，不再依賴 Playwright codegen/Inspector。',
    ],
  },
  {
    version: '3.29.19',
    date: '2026-05-26',
    changes: [
      'fix(uat): H5/PC 本機 Playwright codegen 改用 npx.cmd/shell:false 啟動，避免 Windows shell 將含 & 的目標 URL 拆成多段導致 about:blank。',
    ],
  },
  {
    version: '3.29.18',
    date: '2026-05-26',
    changes: [
      'feat(uat): H5/PC 新增 Step Builder，可用表單建立 goto、click_xy、click、type、wait、screenshot、assert_visible 步驟，保留進階 JSON 編輯以相容既有腳本格式。',
    ],
  },
  {
    version: '3.29.17',
    date: '2026-05-26',
    changes: [
      'fix(uat): H5/PC 本機錄製改為直接以目標 URL 開啟 Playwright codegen，避免錄製視窗停在 about:blank；提示文案改為只有空白頁時才需手動貼 URL。',
    ],
  },
  {
    version: '3.29.16',
    date: '2026-05-26',
    changes: [
      'fix(uat): H5/PC 公網模式停用 server-side Playwright 錄製，避免 codegen 開在伺服器端導致未擷取步驟；/api/frontend-auto/record/start 新增非本機請求保護與清楚錯誤訊息。',
    ],
  },
  {
    version: '3.29.15',
    date: '2026-05-26',
    changes: [
      'fix(testcase): Jira 整合 TestCase 結果支援 test_cases、cases、testCases、測試案例清單等外層 alias 判斷，降低 prompt key 調整造成的 CSV/Bitable 輸出失敗',
    ],
  },
  {
    version: '3.29.14',
    date: '2026-05-25',
    changes: [
      'fix(imagerecon): ImageRecon 版本狀態不再顯示 Unknown，改依目標版本比對顯示「達標」或「未達標」',
    ],
  },
  {
    version: '3.29.13',
    date: '2026-05-25',
    changes: [
      'feat(dashboard): 新增登入後首頁監控儀表板，顯示在線使用者、有效登入、伺服器壓力、記憶體與背景任務佇列',
      'feat(dashboard): 新增 heartbeat 與 /api/dashboard/summary，整合 server/worker 狀態、request 壓力與最近系統事件',
      'ui(dashboard): Dashboard 成為登入後第一頁，使用者最多顯示 8 位、任務 5 筆、事件 6 筆，超過數量於區塊底部提示',
    ],
  },
  {
    version: '3.29.12',
    date: '2026-05-25',
    changes: [
      'style(testcase): 調整 TestCase 生成結果操作按鈕間距，Lark Bitable 與 CSV 備份按鈕不再貼齊',
    ],
  },
  {
    version: '3.29.11',
    date: '2026-05-25',
    changes: [
      'feat(testcase): TestCase 生成新增 CSV 備份輸出，Bitable 欄位不匹配或輸出空白時仍可從 AI JSON 保留資料',
      'feat(history): 歷史紀錄 TestCase 支援由 JSON 轉出 CSV，並支援 Jira 整合格式欄位 alias 對應',
      'fix(testcase): Jira 整合 TestCase 格式改以 test_cases JSON 結構判斷，降低 prompt 欄位命名調整造成的對應失敗',
    ],
  },
  {
    version: '3.29.10',
    date: '2026-05-25',
    changes: [
      'fix: 修正 gameshow.ts PDFParse import，消除最後一個 worker crash 來源',
    ],
  },
  {
    version: '3.29.9',
    date: '2026-05-25',
    changes: [
      'fix: 修正 integrations.ts 所有 PDFParse 舊寫法，worker 不再啟動 crash',
    ],
  },
  {
    version: '3.29.8',
    date: '2026-05-25',
    changes: [
      'fix(knowledge): 降級 pdf-parse 至 v1，修正 PDF 上傳「PDFParse cannot be invoked without new」錯誤',
    ],
  },
  {
    version: '3.29.6',
    date: '2026-05-25',
    changes: [
      'fix(auth): sessions 改為 SQLite 持久化，修正伺服器重啟後需重新登入的問題',
      'fix(knowledge): 操作欄標題明確 textAlign left',
    ],
  },
  {
    version: '3.29.5',
    date: '2026-05-25',
    changes: [
      'fix(knowledge): 操作欄標題與按鈕改為靠左對齊',
    ],
  },
  {
    version: '3.29.4',
    date: '2026-05-25',
    changes: [
      'fix(knowledge): 未分類計數改用 == null 判斷，修正伺服器未重啟時顯示 0 的問題',
      'fix(knowledge): 刪除按鈕加 whiteSpace nowrap 防止斷行',
    ],
  },
  {
    version: '3.29.3',
    date: '2026-05-25',
    changes: [
      'fix(knowledge): 調亮資料夾 tab、文件數、URL、標籤、快取狀態等文字顏色',
    ],
  },
  {
    version: '3.29.2',
    date: '2026-05-25',
    changes: [
      'fix(knowledge): 移除頁面重複標題，修正「新增文件」按鈕尺寸過大問題',
      'fix(knowledge): 資料夾 tab 計數改從 docs 陣列 fallback，避免伺服器未重啟時顯示 0',
      'fix(knowledge): 新增資料夾失敗時彈出錯誤提示',
      'fix(knowledge): 整體版面放大（maxWidth 1280、間距調整）',
    ],
  },
  {
    version: '3.29.1',
    date: '2026-05-25',
    changes: [
      'fix(knowledge): 知識庫頁面重新設計，改用 section-card + 橫向資料夾 tabs，符合 ToppathTools 排版風格',
    ],
  },
  {
    version: '3.29.0',
    date: '2026-05-25',
    changes: [
      'feat(knowledge): 知識庫改版為資料夾架構，左欄資料夾列表 + 右欄文件表格',
      'feat(knowledge): 新增/刪除資料夾，可選顏色標識，文件可分配至指定資料夾',
      'feat(knowledge): 文件列表改為表格格式，支援名稱搜尋 + 類型篩選',
      'feat(knowledge): 新增文件時可選目標資料夾，刪除資料夾後文件自動移至未分類',
    ],
  },
  {
    version: '3.28.5',
    date: '2026-05-25',
    changes: [
      'feat(knowledge): 知識庫新增「上傳文件」類型，支援 PDF / Word (.docx) / HTML 直接上傳並自動抽取純文字',
    ],
  },
  {
    version: '3.28.4',
    date: '2026-05-25',
    changes: [
      'fix(jira): 知識庫選擇器移回 Step 5 AI 優化區塊，Step 3 只保留人員設定',
    ],
  },
  {
    version: '3.28.3',
    date: '2026-05-25',
    changes: [
      'fix(jira): 人員設定優先順序改為 Step 3 picker > Lark 欄位 > Step 1 受託人',
    ],
  },
  {
    version: '3.28.2',
    date: '2026-05-25',
    changes: [
      'fix(jira): Lark 受託人/RD負責人/驗證人員欄位值先驗證是否為有效 accountId，避免 email/名稱直接送 Jira 報錯',
    ],
  },
  {
    version: '3.28.1',
    date: '2026-05-25',
    changes: [
      'feat(jira): Step 3 新增人員設定面板（受託人/RD負責人/驗證人員批次預設，Lark 欄位值優先）',
      'feat(jira): Step 3 新增知識庫選擇器，移出 Step 5 評論設定區',
    ],
  },
  {
    version: '3.28.0',
    date: '2026-05-25',
    changes: [
      'feat(knowledge): 新增知識庫頁面，可預存 Lark Wiki / PDF / Google Doc / 純文字文件供 AI 調用',
      'feat(knowledge): 文件儲存時自動抓取並快取純文字，支援手動重新抓取，7天以上顯示建議重抓提示',
      'feat(knowledge): 後端新增 /api/knowledge/* 路由（列出/新增/重抓/取內容/刪除）',
      'feat(knowledge): 側欄加入「典 知識庫」入口，系統管理頁加入知識庫權限管理',
    ],
  },
  {
    version: '3.27.13',
    date: '2026-05-22',
    changes: [
      'fix(autospin): 執行監控頁即時獎池 banner 改用 mt-osm-banner CSS class，與機台自動化測試頁風格一致；修正遊戲名稱文字顏色（原 #1e293b 深色不可見），Grand/Fortune 色調統一為黃/紫',
    ],
  },
  {
    version: '3.27.12',
    date: '2026-05-22',
    changes: [
      'fix(jira): 自動移除摘要中的換行字元（Lark 內容欄有 \\n 時 Jira 會拒絕），前後端同步處理',
      'fix(jira): 擴展 Lark Sheet 讀取範圍從 A:Z 至 A:AZ，支援欄位超過 26 欄（Actual end / 驗證人員 / 本機完成測試時間 / 上C服時間 / 上線日期 等位於 AA-AE 欄的欄位現在可正確讀取並回寫 Jira）',
      'fix(jira): 修正 multiWritebackLark 回寫 range 格式錯誤：Lark API 需要 `U2:U2` 格式而非 `U2`，Lark error code 90202 (wrong range)',
      'fix(jira): 正確處理 Lark Sheets v2 API 回傳的日期欄位格式：Excel OA 日期序號（如 `46092` = 2026-03-11），轉換為 Jira 格式 `2026-03-11T00:00:00.000+0800`，解決 Actual start/end 不合規格錯誤',
    ],
  },
  {
    version: '3.27.4',
    date: '2026-05-22',
    changes: [
      'fix(jira): 回退至 Lark Sheets v2 API，server 端自動解析 `"prefix"&G2` 型公式拼接，公式欄位顯示計算值',
    ],
  },
  {
    version: '3.27.3',
    date: '2026-05-22',
    changes: [
      'fix(jira): Lark Sheets v3 API range 改用 URL encoding，修復 JSON parse 錯誤',
    ],
  },
  {
    version: '3.27.2',
    date: '2026-05-22',
    changes: [
      'fix(jira): 改用 Lark Sheets v3 API + valueRenderOption=ToString，公式欄位正確顯示計算值而非公式字串',
    ],
  },
  {
    version: '3.27.1',
    date: '2026-05-22',
    changes: [
      'fix(jira): Lark Sheet 讀取加上 renderType=FORMATTED_VALUE，公式欄位（如摘要）顯示計算結果而非公式字串',
    ],
  },
  {
    version: '3.27.0',
    date: '2026-05-22',
    changes: [
      'feat(jira): Step 3 新增欄位篩選器 — 自動偵測下拉式選單欄位（2–15 個唯一值），可按嚴重度/類別/進度等篩選後再勾選',
    ],
  },
  {
    version: '3.26.19',
    date: '2026-05-21',
    changes: [
      'fix(jira): worker 加入 JSON 錯誤處理器，修復批次開單 500 回應導致「Row 0 網路錯誤」',
      'fix(jira): 批次開單允許空摘要欄位（略過並回報），不再整批失敗',
    ],
  },
  {
    version: '3.26.18',
    date: '2026-05-21',
    changes: [
      'feat(jira): 批次評論 platform 欄自動 fallback — 沒有「測試平台」欄時使用「類別」欄（H5/PC/後台）',
    ],
  },
  {
    version: '3.26.17',
    date: '2026-05-21',
    changes: [
      'fix(jira): Lark Sheet 讀取過濾空白列，修復物件格式 cell 解析（[object Object] 問題）',
    ],
  },
  {
    version: '3.26.16',
    date: '2026-05-21',
    changes: [
      'fix(lark): parseLarkSheetUrl 支援 /wiki/{token} 格式，Lark Wiki 頁面嵌入試算表的 URL 可直接使用',
    ],
  },
  {
    version: '3.26.15',
    date: '2026-05-21',
    changes: [
      'feat(jira): 批次評論新增規格書參考段落（specContext）輸入欄，支援 {{specContext}} 模板佔位符',
    ],
  },
  {
    version: '3.26.14',
    date: '2026-05-15',
    changes: [
      'fix(rate-limit): 在所有 rate limiter 加 validate.xForwardedForHeader:false，徹底防止 nginx 反向代理下的 X-Forwarded-For 驗證錯誤',
    ],
  },
  {
    version: '3.26.13',
    date: '2026-05-15',
    changes: [
      'fix(server): 新增 trust proxy 設定，修正公網 nginx 反向代理下 express-rate-limit X-Forwarded-For 錯誤',
    ],
  },
  {
    version: '3.26.12',
    date: '2026-05-15',
    changes: [
      'fix(ollama): 縮短 Ollama connect timeout 從 15s → 3s，防止內網 Ollama 不可達時 worker 長時間阻塞',
    ],
  },
  {
    version: '3.26.11',
    date: '2026-05-15',
    changes: [
      'fix(ocr-proxy): agent 呼叫 OCR proxy 時帶 x-jira-email header，AI 任務監控正確顯示使用者',
    ],
  },
  {
    version: '3.26.10',
    date: '2026-05-15',
    changes: [
      'fix(agent): OSMWatcher 狀態即時推送給 agent — 解決 FG/Jackpot 特殊狀態偵測失效問題',
    ],
  },
  {
    version: '3.26.9',
    date: '2026-05-15',
    changes: [
      'fix(agent): filter session_start events from agent runner，防止多台機器輪跑時清空前端結果',
    ],
  },
  {
    version: '3.26.8',
    date: '2026-05-15',
    changes: [
      'feat(gemini): callGeminiVision/Multi 支援 ownerEmail 參數，個人 key 優先，fallback 全域池',
      'fix(ocr-proxy): OCR proxy 驗證 agent token，使用 token owner 的個人 key 池，防止盜用他人配額',
      'ui(larkpage/machintest): 無個人 Gemini Key 時顯示警告 banner，提醒前往設定',
    ],
  },
  {
    version: '3.26.7',
    date: '2026-05-15',
    changes: [
      'feat(agent): OCR proxy — agent 的 CCTV/Audio AI 分析改走公網 server key 池，不再需要 agent 機器自備 GEMINI_API_KEY',
    ],
  },
  {
    version: '3.26.6',
    date: '2026-05-15',
    changes: [
      'fix(agent): runner.run() 傳入 sessionId，修正音頻檔名缺少 session prefix 問題',
    ],
  },
  {
    version: '3.26.5',
    date: '2026-05-15',
    changes: [
      'fix(audio-upload): Spin 路徑錄音存檔後未呼叫 uploadAudioToServer，補上上傳邏輯',
    ],
  },
  {
    version: '3.26.4',
    date: '2026-05-15',
    changes: [
      'ui(local-agent): Token 列表優化 — 顯示機台 hostname、截短 token ID、已撤銷預設隱藏可展開',
    ],
  },
  {
    version: '3.26.3',
    date: '2026-05-15',
    changes: [
      'fix(upload): audio/CCTV 上傳端點改用 type:*/* 避免 Content-Type 不匹配被拒；uploadToServer 增加 HTTP 狀態碼 log',
    ],
  },
  {
    version: '3.26.2',
    date: '2026-05-15',
    changes: [
      'refactor(local-agent): 移除 MachineTestPage 的安裝指南面板，改整合至 Local Agent 頁面',
      'feat(local-agent): 新增 Machine Test 額外安裝說明（VB-Cable / GEMINI_API_KEY / 版本更新）',
    ],
  },
  {
    version: '3.26.1',
    date: '2026-05-15',
    changes: [
      'fix(exit-test): leaveGMNtc errcode=0 後等 1.5s 再做 DOM 檢查，避免頁面過渡未完成誤判為 WARN',
      'fix(agent): Headed 模式現在正確讀取 session.headedMode，不再強制 headless',
    ],
  },
  {
    version: '3.26.0',
    date: '2026-05-12',
    changes: [
      'feat(scripted-bet): 新增腳本化投注頁面，多帳號依序進入指定機台 Spin 後退出',
      'feat(local-agent): 新增 Local Agent 管理頁面，查看已連線 Agent、管理 Token',
      'feat(agent-hub): AgentInfo 新增 ownerKey/ownerName/tokenId/capabilities，getAvailableAgents 支援過濾',
      'fix(audio/cctv): 本地執行時無 sessionId 也能找到音頻/截圖，改用目錄掃描找最新 *-{code} 檔案',
    ],
  },
  {
    version: '3.25.23',
    date: '2026-05-13',
    changes: [
      'feat(media-gc): cctv-saves / audio-saves 定時清除，預設保留 5 天，可用 MEDIA_RETENTION_DAYS env var 調整',
    ],
  },
  {
    version: '3.25.22',
    date: '2026-05-13',
    changes: [
      'feat(cctv): 分散式 Agent CCTV 截圖後自動 PUT 上傳至公網 server；新增 PUT /api/machine-test/cctv-upload 端點',
    ],
  },
  {
    version: '3.25.21',
    date: '2026-05-13',
    changes: [
      'feat(audio): 分散式 Agent 錄音後自動 PUT 上傳 WAV 至公網 server；新增 PUT /api/machine-test/audio-upload 接收端點',
    ],
  },
  {
    version: '3.25.20',
    date: '2026-05-13',
    changes: [
      'fix(lark-import): qaCol 偵測改用 includes("確認") 正確找 QA確認狀態（G欄），修正驗證通過機台未被排除的問題',
    ],
  },
  {
    version: '3.25.19',
    date: '2026-05-12',
    changes: [
      'fix(ui): AI Prompt 模板 / AI 模型下拉高度不一致 — ModelSelector 樣式對齊 .field select',
      'feat(log-compare): 移除 iframe，Log 結構比對內嵌於頁面，CSS 用 .lcw 隔離避免全域污染',
    ],
  },
  {
    version: '3.25.18',
    date: '2026-05-12',
    changes: [
      'fix(models/available): 個人 OpenAI Key 設定後 AI 模型下拉未顯示 OpenAI 選項 — 改用 resolveOpenAIKey(req) 識別個人 Key',
    ],
  },
  {
    version: '3.25.17',
    date: '2026-05-12',
    changes: [
      'fix(lark-writeback): 修正 QA 狀態欄位偵測錯誤 — msgColIdx/qaColIdx 使用不同關鍵字區分；qaStatus 改回中文符合 Lark 下拉選項；匯入篩選條件更新為驗證通過',
    ],
  },
  {
    version: '3.25.16',
    date: '2026-05-12',
    changes: [
      'fix(machine-test): expectedScreens 未存入 DB — 補 ALTER TABLE migration、profileSchema、INSERT/UPDATE 語句',
    ],
  },
  {
    version: '3.25.15',
    date: '2026-05-12',
    changes: [
      'fix(memory): autospin logs 陣列加 2000 行上限 + 舊 session 每 15 分鐘 GC；machine-test eventBuffer 加 5000 筆上限，修正 worker 記憶體持續增長至 800MB+',
    ],
  },
  {
    version: '3.25.14',
    date: '2026-05-12',
    changes: [
      'fix(personal-keys): 個人 Key 儲存無效 — 改用 cookie session (getAuthAccount) 識別使用者，修正 getUser 回傳 "—" 導致儲存失敗的問題',
    ],
  },
  {
    version: '3.25.13',
    date: '2026-05-12',
    changes: [
      'fix(ui): GeminiSettingsModal Ollama 清除後輸入框未清空 — 改為 DELETE 成功後直接清空本地 state，不再依賴 fetchOllamaConfig',
    ],
  },
  {
    version: '3.25.12',
    date: '2026-05-12',
    changes: [
      'feat(ai-keys): 個人 AI Key 管理 — 每帳號可設自己的 Gemini/OpenAI key，完全隔離互不干擾，未設定時 fallback 到全域 Key Pool',
    ],
  },
  {
    version: '3.25.11',
    date: '2026-05-12',
    changes: [
      'feat(machine-test): 機種設定檔新增「螢幕數量」欄位 — 雙屏機台設為 2 後，推流檢測僅偵測到 1 個 video 即判定 FAIL',
    ],
  },
  {
    version: '3.25.10',
    date: '2026-05-12',
    changes: [
      'feat(audio): 新增 POST /api/audio/analyze — WAV 檔案 RMS/Peak dBFS 分析工具，支援 8/16/24/32bit PCM 及 32bit Float',
    ],
  },
  {
    version: '3.25.9',
    date: '2026-05-12',
    changes: [
      'fix(ui): MachineTestPage OSMWatcher 監控面板 — 機台 ID 文字 #1e293b→#94a3b8，修正暗底看不見的問題',
    ],
  },
  {
    version: '3.25.8',
    date: '2026-05-12',
    changes: [
      'fix(ui): OsmUatPage H5/PC — 全面暗色化：tab、操作說明、Node.js 安裝列、腳本表格、步驟進度、warning box',
      'fix(ui): AutoSpinPage — 取消按鈕補上文字顏色 (#94a3b8)，修正暗底看不到字的問題',
    ],
  },
  {
    version: '3.25.7',
    date: '2026-05-12',
    changes: [
      'fix(ui): 全域暗色 scrollbar — 所有頁面 scrollbar 統一 #2d3f55 深色風格',
      'fix(ui): modal 表單元素暗色 — Portal modal 內 input/select/textarea 套用暗色底色',
      'fix(ui): GeminiSettingsModal — 全面暗色化：input、tab、table、badge、warning box',
      'fix(ui): GsLogCheckerPage — 標題、步驟、warning box 暗色化，tab 顏色統一',
      'fix(ui): SystemAdminPage — 帳號 email 文字、hover、標題、狀態 badge 暗色化',
      'fix(ui): MachineTestPage — Agent badge、warning box、OSM 機台狀態卡片暗色化',
    ],
  },
  {
    version: '3.25.6',
    date: '2026-05-12',
    changes: [
      'fix(ui): 更新日誌 modal — scrollbar 換暗色主題（track #0f172a、thumb #2d3f55），同步修正 modal 內文字與 badge 為暗色系',
    ],
  },
  {
    version: '3.25.5',
    date: '2026-05-12',
    changes: [
      'fix(ui): 移除 sidebar「更版日誌」nav 入口，統一由版本徽章（v3.x.x）點擊開啟 modal 查看',
    ],
  },
  {
    version: '3.25.4',
    date: '2026-05-12',
    changes: [
      'fix(ui): GsLogCheckerPage Log 結構比對面板（iframe log-compare.html）全面改暗色主題',
      'fix(ui): UrlPoolPage — 篩選按鈕 border 換暗色，警告/提示框改透明底色',
      'fix(ui): AI Agent 監控 widget — 整體改為暗色（#1e293b 底、#2d3f55 邊框），badge/狀態顏色統一',
    ],
  },
  {
    version: '3.25.3',
    date: '2026-05-12',
    changes: [
      'fix(ui): SystemAdminPage — 子分頁容器改為暗色（#162032），active tab 改為 #1e293b，表格分隔線換暗色',
      'fix(ui): HistoryPage — 天數/功能篩選按鈕 inactive 背景改為 #1e293b，文字調亮',
      'fix(ui): OsmConfigComparePage — 模板清單卡片改為暗色，diff 徽章改用透明色系',
      'fix(ui): ImageCheckPage — 截圖貼上區、error 提示、session 狀態改為暗色透明',
      'fix(ui): GsImgComparePage (iframe) — img-compare.html CSS 變數全部改為暗色主題',
      'fix(ui): GsBonusV2Page (iframe) — bonus-v2.html 全面改為暗色主題（body/card/table/btn/tabs）',
    ],
  },
  {
    version: '3.25.2',
    date: '2026-05-12',
    changes: [
      'fix(ui): 全站掃描並修正所有頁面殘留的淺色背景 — AutoSpin、MachineTest、History、JackpotPage、UrlPool、OsmPage、GsLogChecker、GsStats 等頁面',
      'fix(ui): 文字亮度提升 — .main-content base color: #cbd5e1，section-title、field labels、table cells 全部調亮',
      'fix(css): 全域 CSS 強制覆蓋 — .main-content 內所有 input/select/textarea 及 thead 一律套用暗色主題',
    ],
  },
  {
    version: '3.25.1',
    date: '2026-05-12',
    changes: [
      'fix(ui): 統一按鈕與表單設計 — LarkPage 所有 source cards、seg-control、diff/baseline panels、option cards 改用暗色 CSS 類別',
      'fix(ui): JiraPage QA/PM 模式切換、PM 確認表格、結果卡片、選擇器全部換為暗色主題',
      'style(css): 新增 seg-control、src-card、src-type-btn、diff-panel、baseline-panel、option-card、mode-toggle 等通用 CSS 類別',
    ],
  },
  {
    version: '3.25.0',
    date: '2026-05-12',
    changes: [
      'feat(ui): 全面暗黑主題 — main content 區域、卡片、表單、表格、按鈕、OSM/機台測試等所有頁面元件全部轉換為暗黑配色',
      'refactor(css): 統一設計語言：surface=#1e293b、bg=#0f172a、border=#2d3f55、accent=#3b82f6，移除所有白色/淺色背景殘留',
    ],
  },
  {
    version: '3.24.0',
    date: '2026-05-12',
    changes: [
      'feat(ui): 全面改版為側邊欄導覽佈局 — 固定左側 sidebar 取代原頂部 Tab Bar，含分組導覽、子頁展開、使用者區塊於底部',
      'refactor(layout): 移除 app-header / tab-bar / sub-tab-bar / tab-desc，新增 app-sidebar / app-main / app-topbar 架構',
    ],
  },
  {
    version: '3.23.0',
    date: '2026-05-12',
    changes: [
      'feat(auth): 權限管理系統 — 新增角色（admin/qa/pm/other），管理員可透過「系統管理」頁設定各角色可見功能頁；Other 為完全客製化角色',
      'feat(admin): 帳號管理 — 新增/編輯/刪除帳號，指派角色與 PIN，支援啟用/停用狀態',
      'feat(frontend): 依登入帳號角色動態過濾 Tab，無權限頁面自動隱藏',
    ],
  },
  {
    version: '3.22.0',
    date: '2026-05-10',
    changes: [
      'feat(uat): H5 / PC 前端自動化測試頁實作 — Script List、Run Config、Step Progress、Baseline 管理、PC Template Library、OCR Region Definitions',
      'feat(backend): frontend-auto API 路由 — scripts / baselines / templates / ocr-regions / runs / log-stream / setup 下載',
    ],
  },
  {
    version: '3.21.0',
    date: '2026-05-08',
    changes: [
      'feat(auth): 帳號自行設定 PIN — 申請帳號時改為使用者自行填入 PIN 作為登入密碼，不再需要管理員 PIN',
      'feat(seed): 機種設定檔 / Prompt 模板支援 Git 種子檔 — 新增 server/machine-profiles.json seed 載入，新增 scripts/export-db-seeds.mjs 匯出腳本',
    ],
  },
  {
    version: '3.20.0',
    date: '2026-05-08',
    changes: [
      'feat(settings): Ollama 設定 UI — AI 模型設定新增「Ollama」分頁，可設定 Base URL / 預設模型，支援偵測可用模型，設定值存 DB（不再依賴 .env）',
      'fix(jira): Step 2 按鈕版面 — submit-btn--step / btn-ghost--step 補充 App.css 定義，修正「上一步」折行、「讀取 Sheet」撐滿寬度的問題',
      'fix(ui): AI Agent 監控 widget 還原左下角預設位置',
      'chore: package.json name / version 對齊 app 版本',
    ],
  },
  {
    version: '3.19.0',
    date: '2026-05-08',
    changes: [
      'feat(autospin-agent): toppath-agent.py — AutoSpin.py 改用 Playwright + Chromium，移除 Selenium + Edge 依賴，新增 _PlaywrightDriver 相容層，所有機台操作流程程式碼不動',
    ],
  },
  {
    version: '3.18.0',
    date: '2026-05-08',
    changes: [
      'feat(autospin): SLS 錯誤日誌面板 — Run tab 右側新增 SLS Error Logs 區塊，可選機台查詢近 24h ERROR/WARN/Exception，每 60s 自動更新',
      'feat(autospin): machineNo 欄位 — 機台設定新增 Machine No. 欄位，用於 SLS 日誌查詢',
      'feat(backend): GET /api/autospin/sls-errors — 查詢阿里雲 SLS 4 個 project，自動列舉 logstore 並依機台編號篩選錯誤',
    ],
  },
  {
    version: '3.17.0',
    date: '2026-05-06',
    changes: [
      'feat(autospin): OSMWatcher 獎池面板 — Run tab 新增 Grand/Fortune 即時顯示，每 10 秒自動更新',
      'feat(osm): webhook 解析 gtype + jackpot.grand/fortunate，儲存於記憶體，GET /api/machine-test/osm-jackpot 供查詢',
      'feat(tunnel): generate-osm-api-key / build-and-tunnel 取得 Cloudflare URL 後自動 POST 到 /api/settings/tunnel-url 存入 DB',
      'fix(tunnel): cloudflared 改用 -WindowStyle Hidden 啟動，關閉腳本視窗不再中斷 tunnel',
    ],
  },
  {
    version: '3.16.0',
    date: '2026-05-06',
    changes: [
      'feat(gameshow): 圖片比對工具重寫 — 使用 GitHub app.js 原始碼，monkey-patch shim 對接 /api/gs/img-compare/* 端點',
      'feat(gameshow): 新增 SSE 串流擷取端點 POST /api/gs/img-compare/capture，即時推送 progress/done 事件',
      'feat(gameshow): GET /api/gs/img-compare/session 建立新 session，取代舊 POST 端點',
      'style(gameshow): 圖片比對 HTML 改為白底 app 風格（indigo 按鈕、border #e2e8f0 card）',
      'feat(ui): 圖片比對和 Bonus V2 頁面改為 iframe 全頁呈現，不套 main-content padding',
    ],
  },
  {
    version: '3.15.0',
    date: '2026-05-06',
    changes: [
      'feat(gameshow): 新增 Bonus V2 機率統計頁面 — Playwright WS 攔截，統計 m2/m3/任意 double/triple 骰型機率，Side Pool 觸發率，Detail 明細下載',
      'feat(gameshow): bonus-v2-app.js 保持原始代碼不變，monkey-patch shim 重定向 fetch/EventSource 路徑至 /api/gs/bonus-v2/*',
    ],
  },
  {
    version: '3.14.2',
    date: '2026-05-06',
    changes: [
      'fix(log-compare): 檔案上傳 grid 和外層欄位 grid 加上 compare-grid class，修正 app.js 啟動時 enableOuter.closest 找不到元素導致 TypeError crash，開始比對按鈕無法使用',
    ],
  },
  {
    version: '3.14.1',
    date: '2026-05-06',
    changes: [
      'fix(server): 完整 graceful shutdown — 關閉 WS clients、cron、Discord bot、active runners 再 exit，確保 port 3000 釋放',
      'fix(server): 移除 killPortSync，改由 dev:server script 在啟動前執行 dev:stop 一次性清 port',
      'fix(server): shutdown log 每步驟明確打印，方便診斷 tsx restart 卡住位置',
    ],
  },
  {
    version: '3.14.0',
    date: '2026-05-06',
    changes: [
      'feat(gameshow): Log 結構比對頁面重新設計，與 App 風格一致（白底 card、indigo 按鈕、統一 input 樣式）',
      'chore: app.js 同步原始 repo 最新版（773 行，零修改），改以獨立 /api/gs/log-compare-app.js 端點提供',
    ],
  },
  {
    version: '3.13.9',
    date: '2026-05-06',
    changes: [
      'feat(gameshow): Log Checker 前端全新設計 — Hero 功能標籤、步驟說明、複製＋下載按鈕、可折疊腳本預覽',
      'chore: intercept.js 同步原始 repo 最新版（646 行，零修改）',
    ],
  },
  {
    version: '3.13.8',
    date: '2026-05-06',
    changes: [
      'remove(gameshow): 移除 Game Show PDF TestCase 生成工具（含導覽入口）',
    ],
  },
  {
    version: '3.13.7',
    date: '2026-05-05',
    changes: [
      'feat(testcase): Second Pass 支援規格書來源（AI 依規格書判斷缺漏欄位）+ 待補填案例（JSON/Lark/CSV/XLSX）',
      'feat(testcase): Second Pass 支援 FormData 路徑（規格書為 PDF 時）',
    ],
  },
  {
    version: '3.13.6',
    date: '2026-05-05',
    changes: [
      'feat(testcase): AI 補填（Second Pass）從 checkbox 獨立為操作類型 tab，可單獨使用',
      'feat(testcase): Second Pass 模式支援規格書來源 + 待補填案例（JSON/Lark/CSV/XLSX）',
      'feat(testcase): 流程說明動態顯示 Second Pass 步驟說明',
    ],
  },
  {
    version: '3.13.5',
    date: '2026-05-05',
    changes: [
      'feat(testcase): AI 補填 Second Pass — 生成後自動偵測空白欄位，發第二次 Gemini 請求補完',
      'feat(testcase): 新增 testcase-second-pass Prompt（DB 自動更新）',
    ],
  },
  {
    version: '3.13.4',
    date: '2026-05-05',
    changes: [
      'fix(testcase): Diff 模式新規格書為 PDF 時，舊版規格書未傳送的 bug（FormData 路徑補傳 oldSources）',
      'fix(testcase): generate-testcases-file 端點支援 oldSources / existingCasesSource（Diff/Baseline 模式）',
      'fix(testcase): 全域上傳 PDF 上限從 20 MB 調整為 30 MB',
    ],
  },
  {
    version: '3.13.3',
    date: '2026-05-05',
    changes: [
      'feat(testcase): 基線驗證來源支援 JSON paste / Lark Bitable URL / CSV paste / XLSX 上傳',
      'feat(testcase): 安裝 xlsx (SheetJS)，後端解析 XLSX base64 轉 JSON；Lark Bitable 自動分頁讀取',
    ],
  },
  {
    version: '3.13.2',
    date: '2026-05-05',
    changes: [
      'fix(testcase): 差異比對 / 基線驗證 Prompt 改用 {{version_tag}} 模板變數，後端自動注入今日日期（格式 YYYYMMDD_v1）',
    ],
  },
  {
    version: '3.13.1',
    date: '2026-05-04',
    changes: [
      'fix(testcase): 更新差異比對 / 基線驗證 Prompt，輸出欄位新增 編號、規格來源、版本標籤',
      'fix(testcase): seedTestcasePrompts 改用 INSERT OR REPLACE，確保 DB 中舊版 Prompt 自動更新',
    ],
  },
  {
    version: '3.13.0',
    date: '2026-05-01',
    changes: [
      'feat(game): RPG 職業系統 — 5 職業（指揮官 / 駭客 / 守護者 / 遊俠 / 賢者）',
      'feat(game): 職業技能 — 每職業 3 個主動技能，含 XP 倍率 / 即時 XP / CD 縮短效果',
      'feat(game): 升級獎勵屬性點（statPoints），可手動分配 ATK / DEF / INT / SPD',
      'feat(game): 職業立繪動畫 — CSS sprite sheet steps() 動畫（Idle/Attack/Hit/Victory）',
      'feat(game): ClassSelectModal — 一次性職業選擇介面（5 張職業卡 + 屬性預覽）',
      'feat(game): SkillBar — 技能欄顯示冷卻計時、解鎖等級、技能效果',
      'feat(game): AWAKENED 成就 — 首次選擇職業觸發',
    ],
  },
  {
    version: '3.12.0',
    date: '2026-04-30',
    changes: [
      'feat(machine-test): 每機種音頻閾值設定（peakWarnDb / centroidWarnHz / rmsMinDb / rmsMaxDb）',
      'feat(machine-test): 音頻參考檔上傳 — 上傳 WAV 後取代現場第一次 Spin 錄音，直接以參考檔做閾值比對',
      'feat(machine-test): 新增 /api/machine-test/audio-refs GET/POST/DELETE 端點',
    ],
  },
  {
    version: '3.11.6',
    date: '2026-04-30',
    changes: [
      'revert(osm-status): remove API key auth from OSMWatcher webhook，恢復無需驗證',
    ],
  },
  {
    version: '3.11.5',
    date: '2026-04-30',
    changes: [
      'fix(ts): add jackpot to TabId, remove unused counts/useEffect/channelId to fix build errors',
    ],
  },
  {
    version: '3.11.4',
    date: '2026-04-30',
    changes: [
      'fix(osm-status)：OSMWatcher webhook 新增 API Key 驗證（OSM_WATCHER_API_KEY env），新增 generate-osm-api-key.bat 工具自動產生 key 並寫入 .env',
      '新增 build-and-tunnel.bat：自動 build 前端並啟動 Cloudflare Tunnel 外網版',
    ],
  },
  {
    version: '3.11.3',
    date: '2026-04-29',
    changes: [
      'fix(log-compare)：改用 CSS :has() 純 CSS 模式切換，修正雙檔比對切換後第二個上傳欄不顯示問題；移除 #cmp-new-file disabled 屬性使其可正常使用',
    ],
  },
  {
    version: '3.11.2',
    date: '2026-04-29',
    changes: [
      'fix(log-compare)：select onchange + body onload 直接掛 inline handler，修正 iframe 內 addEventListener 不觸發問題',
    ],
  },
  {
    version: '3.11.1',
    date: '2026-04-29',
    changes: [
      'fix(log-compare)：單檔驗證模式預設隱藏第二個上傳欄，改用 HTML class 直接控制避免 iframe JS 初始化時序問題',
    ],
  },
  {
    version: '3.11.0',
    date: '2026-04-29',
    changes: [
      '【新功能】Game Show 整合 bonus-v2：gs-stats 新增「ColorGame V2 電子骰」模式，解析 prepareBonusResult/d.v[10][143]，統計 Single 2同/3同、任意2同/3同，支援彩色分布圖與 CSV 匯出',
      '【新功能】Game Show 整合 front-log-compare：gs-logchecker 新增「Log 結構比對」分頁，內嵌 iframe 雙檔JSON比對/單檔欄位驗證工具（/api/gs/log-compare）',
      '更新 intercept.js 至最新 646 行版本，新增三層結構解析（root/data/jsondata）、排除噪音事件、自動推薦驗證欄位',
    ],
  },
  {
    version: '3.10.2',
    date: '2026-04-29',
    changes: [
      '音頻亮度改用 ZCR（零交叉率）替代 DFT，使用 4096-sample 窗格（93ms），完全避開暫態干擾',
      '判定門檻調整為 1500 Hz（ZCR-derived）；正常機台約 100~600 Hz，異常（清脆/金屬音）約 3000+ Hz',
      '靜音閾值調整：排除比最響窗格低超過 10 dB 的窗格，防止 decay 尾聲噪音拉高重心',
      '修正 stepAudio / stepCctv 參數傳遞錯誤（sessionPrefix undefined）',
      '修正 keepWav 固定為 true，確保音頻檔案必存、wavBase64 一定有值',
    ],
  },
  {
    version: '3.10.1',
    date: '2026-04-29',
    changes: [
      '特殊遊戲等待邏輯重構：一直等到 status=0（最長 15 分鐘），status=0 後再 Spin 10 秒 cooldown，全程標 PASS',
      'FG/JP 的真正問題判斷移至退出步驟（errcode 10002 退不出去才算異常）',
    ],
  },
  {
    version: '3.10.0',
    date: '2026-04-28',
    changes: [
      '【新功能】機台測試帳號級別鎖定：同帳號不可同時啟動多個測試，不同帳號可並行互不干擾',
      '【新功能】CCTV 截圖與音頻錄音改用 {sessionId}-{machineCode} 作為檔名，每次測試獨立一份不互蓋',
      'start 請求自動帶入 account email；前端 CCTV/音頻請求自動帶 ?sessionId= 參數，後端保留舊檔名 fallback',
    ],
  },
  {
    version: '3.9.69',
    date: '2026-04-29',
    changes: [
      '新增 machine_test_results 表，每台機器獨立一筆 DB 紀錄（含 overall/steps/duration）',
      'save-history 自動寫入 per-machine 紀錄，保留 90 天；新增 GET /api/machine-test/machine-results 查詢端點',
    ],
  },
  {
    version: '3.9.68',
    date: '2026-04-28',
    changes: [
      '[遊戲版] 新增 Jack 角色（牌師），SWITCH CLASS 改為三職業循環：Warrior → Mage → Jack',
    ],
  },
  {
    version: '3.9.67',
    date: '2026-04-28',
    changes: [
      '[遊戲版] 全域點擊音效 ui-click-arcane.wav，音量 35%，3 個 Audio 池支援快速連點',
    ],
  },
  {
    version: '3.9.66',
    date: '2026-04-28',
    changes: [
      '[遊戲版] 加入角色立繪系統：Warrior / Mage 4 幀 idle 動畫，升級/完成任務觸發動畫，點擊顯示台詞',
    ],
  },
  {
    version: '3.9.65',
    date: '2026-04-28',
    changes: [
      'Gemini API 所有 fetch 呼叫加入 30 秒 timeout，防止 CCTV OCR / 音頻分析卡住不動',
    ],
  },
  {
    version: '3.9.64',
    date: '2026-04-28',
    changes: [
      '音頻檢測：正常音量範圍改為 -60 ~ -20 dB，超出範圍判 WARN',
    ],
  },
  {
    version: '3.9.63',
    date: '2026-04-28',
    changes: [
      '音頻檢測：加入頻譜重心（Spectral Centroid）計算，> 1100 Hz 判定為音色偏亮/清脆 → WARN',
    ],
  },
  {
    version: '3.9.62',
    date: '2026-04-28',
    changes: [
      '音頻檢測：靜音閾值改為 RMS < -80 dB，AI 無法覆蓋靜音判定',
      '音頻檢測：AI prompt 加入 RMS/峰值/基準數值及正常範圍（-70~-30 dB）',
      '音頻檢測：錄音延長至 10 秒，改為第一次 Spin 前即開始錄製',
    ],
  },
  {
    version: '3.9.61',
    date: '2026-04-28',
    changes: [
      '[遊戲版] GameSidebar label-icons-18 圖示 margin-left 調整為 3px',
    ],
  },
  {
    version: '3.9.59',
    date: '2026-04-28',
    changes: [
      '[遊戲版] GameSidebar 導覽圖示全面換用 label-icons-18 像素圖示集（banner/castle/crystal/gear/mech 等 12 種）',
    ],
  },
  {
    version: '3.9.58',
    date: '2026-04-28',
    changes: [
      '[修復] LarkPage / JiraPage 還原 isGame 判斷：遊戲版顯示 DungeonIcon（plain），一般版保留原始 emoji，不互相影響',
    ],
  },
  {
    version: '3.9.57',
    date: '2026-04-28',
    changes: [
      '[遊戲版] GameSidebar 側邊欄導覽圖示、GameHeader 帳號圖示全部改為 plain 模式，移除所有剩餘 DungeonIcon 外框',
    ],
  },
  {
    version: '3.9.56',
    date: '2026-04-28',
    changes: [
      '[遊戲版] GameHeader CONFIG 按鈕、GameQuestPanel 浮動按鈕和任務標籤改用 plain 圖示，移除多餘外框',
    ],
  },
  {
    version: '3.9.55',
    date: '2026-04-28',
    changes: [
      '[DungeonIcon] 新增 plain 模式：直接顯示像素圖，不帶邊框/背景；LarkPage 和 JiraPage 所有內嵌圖示改用 plain 模式',
    ],
  },
  {
    version: '3.9.54',
    date: '2026-04-28',
    changes: [
      '[全版本] 將 LarkPage / JiraPage 的所有 emoji 改為 DungeonIcon，不再區分遊戲/一般模式，兩版本都顯示像素圖示',
      '[遊戲版] pixel.css 新增 .dng-icon 完整樣式，修正遊戲模式圖示無 CSS 問題（原本只在 App.css 定義）',
    ],
  },
  {
    version: '3.9.53',
    date: '2026-04-28',
    changes: [
      '[遊戲版] 全面替換 emoji → DungeonIcon：GameSidebar 導覽圖示、GameHeader CONFIG 按鈕、GameQuestPanel 任務/達成圖示',
      '[遊戲版] JiraPage：帳號按鈕、PM 開單成功/失敗圖示、成員搜尋圖示改用 DungeonIcon（一般版保留 emoji）',
      '[遊戲版] LarkPage：移除按鈕、選擇檔案、載入中、設定說明、執行結果摘要圖示全面改用 DungeonIcon',
    ],
  },
  {
    version: '3.9.52',
    date: '2026-04-27',
    changes: [
      '[遊戲版] LarkPage：修復來源類型選擇按鈕在遊戲版顯示 DungeonIcon 圖示（icon+emoji 雙模式）',
    ],
  },
  {
    version: '3.9.51',
    date: '2026-04-27',
    changes: [
      '[架構] 新增 GameModeContext：GameApp 包一層 Provider（value=true），共用元件用 useIsGameMode() 判斷是否在遊戲版',
      '[遊戲版] LarkPage：操作類型 tab 和來源類型 tab 在遊戲版顯示 DungeonIcon 像素圖示，一般版保留 emoji',
      '[遊戲版] JiraAccountModal / GeminiSettingsModal / ChangelogModal：關閉按鈕在遊戲版顯示 DungeonIcon，一般版保留 關閉',
    ],
  },
  {
    version: '3.9.50',
    date: '2026-04-27',
    changes: [
      '[修正] linter 誤將 DungeonIcon 加入共用元件（App.tsx、LarkPage.tsx、JiraAccountModal.tsx、GeminiSettingsModal.tsx、ChangelogModal.tsx），導致一般版本出現遊戲風格圖示 — 已還原這 5 個檔案至上一個 commit',
    ],
  },
  {
    version: '3.9.49',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正頭像選擇後未即時同步：localStorage.setItem 在同 tab 不觸發 storage 事件，改用 CustomEvent toppath:avatar-changed 廣播，所有 useAvatar 實例即時更新',
    ],
  },
  {
    version: '3.9.48',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 頭像庫升級：換用 20 款全新角色（Commander/Hacker/Medic/Pilot/Mechanic/Analyst/Scout/Security/Comms/Researcher，各兩性別）',
      '[遊戲版] 頭像選擇器改為 Modal（5×4 網格），適合 20 個選項，支援 Esc 關閉',
      '[遊戲版] Header 頭像改為獨立紫框按鈕，點擊開啟選擇 Modal；舊的 commander-vN 值自動 migrate 到預設',
    ],
  },
  {
    version: '3.9.47',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正側邊欄大頭像未連動：GameSidebar 補上 useAvatar，選擇後左側與右側同步更新',
    ],
  },
  {
    version: '3.9.46',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 新增自定義頭像功能：點擊 Header 的頭像圖示可切換 6 款像素風角色（commander ~ commander-v6）',
      '[遊戲版] 頭像選擇存於 localStorage（toppath.avatar），重整後保留，支援跨分頁同步',
      '[遊戲版] useAvatar hook：統一管理選擇邏輯、驗證存儲值、無效值自動 fallback 到 commander-v2',
    ],
  },
  {
    version: '3.9.45',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 增加按鈕內距：px-btn padding 8→10/18→24px，submit-btn 12→14/28→36px，modal submit 8→10/28→32px',
      '[遊戲版] 修正按鈕文字與邊框線太貼近問題',
    ],
  },
  {
    version: '3.9.44',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正步驟指示器 "123456" 和 "1234" 顯示為純文字：補上 .step-dot/.step-indicator/.step-label 的 CSS（App.css 未載入）',
      '[遊戲版] step-dot 改為 22px 圓形徽章，active=cyan 發光，done=green，視覺清晰',
      '[遊戲版] 整體間距改善：section-card padding 加大、form-stack gap 加寬、modal-body 子元素間距加大',
    ],
  },
  {
    version: '3.9.43',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正選擇委託人頭像過大：補上 member-list/card/avatar 的 game-mode CSS（App.css 未載入時沒有尺寸限制導致頭像撐大）',
      '[遊戲版] 委託人頭像改為 36px 緊湊格，深色主題 + cyan 選中效果',
    ],
  },
  {
    version: '3.9.42',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 彈窗內 submit-btn 改回純 CSS 樣式（PNG 框架在小尺寸下透明中心偏移，對齊不準）',
      '[遊戲版] 彈窗按鈕：綠色 border + glow，完美 flex 置中，無圖片偏移問題',
    ],
  },
  {
    version: '3.9.41',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正按鈕文字未置中：改用 display:flex + align-items:center + justify-content:center',
      '[遊戲版] 彈窗移除多餘 CSS 邊框和發光效果（已有像素藝術框架，不需要 CSS border/glow）',
      '[遊戲版] 彈窗移除 ::before 頂部漸層線（PNG 框架本身已有頂部裝飾）',
    ],
  },
  {
    version: '3.9.40',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正彈窗內 submit-btn hover 框架消失：移除 background: 簡寫（會覆蓋 background-image），改用 background-color',
      '[遊戲版] 修正彈窗內 submit-btn background-image: none 明確清除問題',
      '[遊戲版] submit-btn 字體加大至 10px，padding 加寬，視覺更清晰',
    ],
  },
  {
    version: '3.9.39',
    date: '2026-04-27',
    changes: [
      '[遊戲版] submit-btn 改為固定寬度（max 300px）並自動置中，避免像素框架被拉伸變形',
      '[遊戲版] submit-btn--wide 同步限制最大寬度（400px），不再全版面展開',
    ],
  },
  {
    version: '3.9.38',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 整合所有像素藝術圖片：btn-green/red/gold、badge-pass/warn/fail/info、modal-frame、dashboard-bg',
      '[遊戲版] .px-btn--primary/danger/gold 改用實際 PNG 框架（背景透明 + drop-shadow hover）',
      '[遊戲版] .submit-btn 改用 btn-green.png（同 px-btn 方式）',
      '[遊戲版] .px-badge 全系列改用像素藝術框架圖片',
      '[遊戲版] 彈窗框架改用 modal-frame.png（border-image，1448×1086）',
      '[遊戲版] 主背景更新為新的 dashboard-bg.png',
    ],
  },
  {
    version: '3.9.37',
    date: '2026-04-27',
    changes: [
      '[遊戲版] .px-btn 改用 border-image 正確方式套用 btn-cyan.png 框架（border-image-slice: 175 340）',
      '[遊戲版] .px-btn--primary/--danger/--gold 改用 CSS 邊框 fallback（移除不存在的 PNG 引用，避免框架消失）',
      '[遊戲版] .submit-btn 同步改用 CSS border 綠色邊框 fallback',
    ],
  },
  {
    version: '3.9.36',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正按鈕黑色邊框：改用 background-size: calc(100%+64px) 裁掉圖片外圍深色光暈，搭配 background-position: center',
      '[遊戲版] 修正 CONFIG 按鈕文字未置中：移除 inline padding 覆蓋，改用 minWidth 讓 flexbox 正確置中',
      '[遊戲版] 所有 px-btn 變體（primary/danger/gold）同步使用相同裁切技術',
    ],
  },
  {
    version: '3.9.35',
    date: '2026-04-27',
    changes: [
      '[遊戲版] .px-btn 改用像素藝術框架圖片 btn-cyan.png（background-image: 100% 100% 縮放，透明中心顯示暗色背景）',
      '[遊戲版] .px-btn--primary / --danger / --gold 改為等待各自 PNG 圖片（btn-green/red/gold.png），未到時保持 CSS 邊框',
      '[遊戲版] .submit-btn 同步改用 btn-green.png 框架圖片樣式',
      '[遊戲版] 按鈕 hover/active 改用 filter:brightness 和 box-shadow glow 做回饋',
    ],
  },
  {
    version: '3.9.34',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正 section-card 沒有內距：game mode 不載入 App.css 導致 padding:20px 遺失，補回 padding: 20px',
      '[遊戲版] 修正 form-stack 沒有 gap/margin：補回 flex + gap: 12px + margin-bottom: 16px',
      '[遊戲版] 修正 field 沒有 flex 佈局：補回 display:flex + flex-direction:column + gap: 5px',
    ],
  },
  {
    version: '3.9.33',
    date: '2026-04-27',
    changes: [
      '[遊戲版] Layer A：彈窗統一化 — 所有彈窗統一 max-height: 86vh、flex 佈局、.modal 寬度固定 480px、modal-box 最大 820px',
      '[遊戲版] Layer A：modal-body 統一 padding: 20px、overflow-y: auto、flex: 1 可捲動',
      '[遊戲版] Layer A：所有彈窗開啟時有像素淡入動畫',
      '[遊戲版] Layer B：OSM 頁面完整暗色主題 — osm-btn / osm-badge / osm-card / osm-channel-row / osm-comp-ver-card / osm-alert / osm-table / stat-chip 等全部覆蓋',
      '[遊戲版] Layer C：AutoSpin、History 等 8 個使用 inline style 頁面的白色背景、淡色文字、圓角、分隔線全部替換為遊戲主題色',
      '[遊戲版] Layer D：版面節奏統一 — page-layout gap、section-title margin、inline border-radius 統一歸零',
    ],
  },
  {
    version: '3.9.32',
    date: '2026-04-27',
    changes: [
      '[遊戲版] Phase 2 互動效果：切換頁面時有像素淡入滑動動畫（steps transition）',
      '[遊戲版] 按鈕點擊時光掃效果（白光横掃 mix-blend-mode:screen）',
      '[遊戲版] 側邊欄子選單啟用項目改為綠色左邊框指示器',
      '[遊戲版] px-panel hover 時頂部掃描線動畫',
      '[遊戲版] .px-corners 工具類：左上青色 + 右下金色角落裝飾',
      '[遊戲版] .px-loading 動態點點動畫（LOADING...）',
      '[遊戲版] .px-title-glitch 色差閃爍效果',
      '[遊戲版] XP 進度條加上 25/50/75% 金色 checkpoint 刻度',
      '[遊戲版] 表格行點擊時位移反饋',
      '[遊戲版] 輸入框 focus 時左邊框加粗青色指示器',
    ],
  },
  {
    version: '3.9.31',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正表格太擠：version-table / table-wrap 補上 padding: 8px 12px、vertical-align: top、word-break: break-word、line-height: 1.6，移除等寬字型覆蓋',
      '[遊戲版] 修正 tc-detail 展開列字型：移除 pixel font 和 monospace font，改為保持原字型只調整顏色與行高',
    ],
  },
  {
    version: '3.9.30',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正中文文字破版：移除 section-title / action-tab / field 標籤的 pixel font 和 text-transform 設定，改為只調整顏色和尺寸，確保中文字正常顯示',
      '[遊戲版] 修正 CSS attribute selector：改用結構選擇器（.form-stack > div）代替 hex 顏色字串比對（瀏覽器會將 hex 轉成 rgb 導致無法匹配）',
    ],
  },
  {
    version: '3.9.29',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 全頁排版美化：section-card 暗色底、section-title 像素字體、action-tab 像素按鈕、field 表單元素暗色主題',
      '[遊戲版] 內聯樣式強制覆蓋：LarkPage spec 卡片、來源選擇 pill、輸入框、文字顏色全部對應暗色系',
      '[遊戲版] summary-item / bitable-link-btn / tc-detail / version-table 全部套用像素風格',
    ],
  },
  {
    version: '3.9.28',
    date: '2026-04-27',
    changes: [
      '[遊戲版] 修正彈框 關閉 位置：modal-header 補上 flex 佈局，關閉按鈕正確推到右側',
      '[遊戲版] 全頁按鈕/UI 像素化：submit-btn（綠）/ btn-ghost（青框）/ source-btn / settings-btn / badge / alert-warn / alert-error / result-box / info-block 全部套用 pixel 風格',
      '[遊戲版] modal-tabs 修正間距與點擊區域，modal-tab 補上 cursor 與 pixel font',
    ],
  },
  {
    version: '3.9.27',
    date: '2026-04-27',
    changes: [
      '[遊戲版] Badge 全面重設計：依 badges_status.png 規格實作 GLOW（發光框線）/ SOLID（實心填色）/ OUTLINE（純框線）三種樣式，PASS/WARN/FAIL/SKIP/RUN/ONLINE/OFFLINE 各有對應色彩與 box-shadow 發光',
      '[遊戲版] Button 全面重設計：依 buttons_states.png 規格實作 SECONDARY（青）/ PRIMARY（綠）/ DANGER（紅）三種樣式，每種均有 Default / Hover（發光）/ Pressed（實心填色）/ Disabled（灰暗）四個狀態',
    ],
  },
  {
    version: '3.9.26',
    date: '2026-04-26',
    changes: [
      '[遊戲版] JiraAccountModal 像素風格套用：帳號卡片、角色徽章、動作按鈕（PIN/角色/刪除）、RoleToggle、管理員區塊全部改為暗色像素美術風格，submit 按鈕改為像素框線樣式',
    ],
  },
  {
    version: '3.9.25',
    date: '2026-04-24',
    changes: [
      '機台測試需要帳號登入：未選擇帳號時顯示警告橫幅且開始按鈕禁用，確保測試結果與帳號綁定',
      '新增「我的測試紀錄」面板：可查看目前帳號的歷史測試 session，展開後顯示每台機器各步驟結果，並內嵌 CCTV 截圖縮圖（點擊放大）與音頻播放按鈕',
      '測試結果自動儲存至 DB（machine_test_sessions 表），保留 30 天，每次測試後自動新增',
    ],
  },
  {
    version: '3.9.24',
    date: '2026-04-26',
    changes: [
      'CCTV 截圖與音頻錄音改存伺服器端：測試截圖存至 server/machine-test/cctv-saves/{機台代碼}.png，錄音存至 server/machine-test/audio-saves/{機台代碼}.wav，透過 API 提供給所有使用者',
      '測試結果表格新增預覽：CCTV 欄直接顯示縮圖，點擊放大；音頻欄顯示 聲 按鈕，點擊直接在瀏覽器播放錄音',
    ],
  },
  {
    version: '3.9.23',
    date: '2026-04-26',
    changes: [
      '音頻錄音本地存檔：每台機器音頻步驟完成後，將分析用的 WAV 錄音存一份到 C:\\Users\\user\\Desktop\\Audio-Recordings\\{機台代碼}.wav，方便事後人工聆聽確認判斷依據',
    ],
  },
  {
    version: '3.9.22',
    date: '2026-04-24',
    changes: [
      'Agent 強制 headless：agent 機器執行測試時忽略主機 UI 的 headedMode 設定，始終以無頭模式跑 Playwright，避免 agent 機器跳出可見瀏覽器視窗',
    ],
  },
  {
    version: '3.9.21',
    date: '2026-04-24',
    changes: [
      'Agent 安裝包修正：v3.9.18 新增 callGeminiVisionMulti 後，runner.ts 的 import 從單個變成兩個，但安裝包重寫 gemini import 的 regex 仍用舊格式，導致 agent 啟動時報 Cannot find module routes/gemini.js。修正 regex 改為匹配任意 import 內容，並在 gemini-agent.ts 中補上 callGeminiVisionMulti 實作',
    ],
  },
  {
    version: '3.9.20',
    date: '2026-04-24',
    changes: [
      '機台測試：大廳 URL 每個 Worker 列新增 冊 按鈕，點擊開啟帳號池選取 Modal，直接從帳號池選取帳號填入 URL，不需切換頁面（避免測試設定資料被清空）',
    ],
  },
  {
    version: '3.9.19',
    date: '2026-04-24',
    changes: [
      'CCTV OCR + 基準圖比對合併為單次 Gemini 呼叫：有基準圖時改用 callGeminiVisionMulti 一次送兩張圖（基準圖 + 當前截圖），同時取得 OCR 識別碼與鏡頭位置比對結果，避免兩次 Gemini 呼叫導致 API Key 配額耗盡',
      'CCTV 鏡頭比對 Prompt 強化：改為逐項比較左右位置、上下位置、傾斜角度、大小比例，任一項偏差超過 10% 即判為跑位（修正先前 Gemini 誤判「位置正常」的問題）',
      '退出步驟修正：點擊 btn_cashout 後第一個 leaveGMNtc 監聽器 10 秒逾時後進入 Exit/Confirm 流程，此時舊監聽器已清除；改為在 Exit/Confirm 點擊前重新建立監聽器（15 秒），確保確認對話框後觸發的 leaveGMNtc errcode 能被正確捕捉與判斷',
    ],
  },
  {
    version: '3.9.18',
    date: '2026-04-24',
    changes: [
      'CCTV 基準圖庫：新增按機種管理基準圖功能。機台設定頁新增「影 CCTV 基準圖庫」區塊，可上傳/更換/刪除各機種基準圖（存於 server/machine-test/cctv-refs/{機種}.png）',
      'CCTV 測試新增鏡頭位置比對：測試時自動查找對應機種的基準圖，找到後將基準圖 + 當前截圖一起送 Gemini 比對，判斷鏡頭是否跑位；不一致時步驟判為 WARN 並記錄偏差說明',
      '新增 callGeminiVisionMulti：Gemini Vision 多圖版本，支援一次送多張圖片',
    ],
  },
  {
    version: '3.9.17',
    date: '2026-04-24',
    changes: [
      'CCTV 截圖自動複製：每次 CCTV 步驟截圖時，同步存一份到 C:\\Users\\user\\Desktop\\CCTV-Screenshots\\{機台代碼}.png，資料夾不存在時自動建立',
    ],
  },
  {
    version: '3.9.16',
    date: '2026-04-24',
    changes: [
      '音頻 AI 分析優先：啟用 AI 音頻分析時，以 AI 判斷為主。AI 判定正常 → 清除 RMS 閾值觸發的問題，結果為 PASS；AI 判定有問題 → 僅保留 AI 判斷結果（清除 RMS 問題），結果為 WARN。AI 分析失敗時回退 RMS 判斷（不變）',
    ],
  },
  {
    version: '3.9.15',
    date: '2026-04-24',
    changes: [
      '音頻 Lark 回寫修正：靜音判斷從 msg.includes("靜音") 改為 msg.includes("靜音（")，避免 AI 回傳「音頻非靜音」中的「靜音」被誤判為靜音問題，導致同時出現 audio silent + audio loud',
    ],
  },
  {
    version: '3.9.14',
    date: '2026-04-24',
    changes: [
      '機台測試：修正「進入機台」步驟一直被判定為 WARN（未收到 enterGMNtc）的問題。根本原因：pinus 使用 route dictionary 壓縮時，WS 幀中不含 "enterGMNtc" 字串；新增 GM_EVENT_MONITOR_SCRIPT，在瀏覽器層 hook WebSocket 構造函式與 console.log，直接截取 enterGMNtc / leaveGMNtc 事件並以 console "__gm_event:" 前綴回報給 Playwright，console listener 同步更新以處理此前綴',
    ],
  },
  {
    version: '3.9.13',
    date: '2026-04-23',
    changes: [
      'UAT 測試工具：完成時自動停止並更新狀態為「完成」（從 log 偵測「完成！」字樣）',
      'UAT 測試工具：Lark TC 路徑新增「察 掃描」按鈕，顯示各大項 TC 名稱與子項目數量',
      'UAT 測試工具：結果狀態列改為長駐（永遠顯示 通過/需人工/跳過/失敗，預設為 0）',
    ],
  },
  {
    version: '3.9.12',
    date: '2026-04-23',
    changes: [
      'Jackpot API 根本修正：timestamp 改為 Date.now() - 1000（減 1 秒）。server 端會驗證 timestamp 不能太「新」，使用當下時間會被 reject（error 101）；減 1 秒後全程穩定，5 次 15s 輪詢全數成功',
    ],
  },
  {
    version: '3.9.11',
    date: '2026-04-23',
    changes: [
      'Jackpot 輪詢改回 15 秒；前端說明文字同步更新',
    ],
  },
  {
    version: '3.9.10',
    date: '2026-04-23',
    changes: [
      'Jackpot 輪詢修正：移除 OSM 登入 token 機制，改用 Cloudflare __cf_bm cookie jar。每次回應自動擷取 Set-Cookie 中的 __cf_bm，下次請求帶回；首次 error 101 後立即以新 cookie 重試一次，解決 Cloudflare bot 驗證問題',
    ],
  },
  {
    version: '3.9.9',
    date: '2026-04-23',
    changes: [
      'Jackpot 輪詢修正：API 需要帶 OSM token header，不能帶 Origin header（帶了反而 error 101）；現在輪詢前自動以 OSM_CHANNEL_CP_USERNAME/PASSWORD 登入取 token，token 過期後自動重新登入',
    ],
  },
  {
    version: '3.9.8',
    date: '2026-04-23',
    changes: [
      'Jackpot 後端輪詢由 15s 改為 60s：center-image-recon.osmplay.com 有 Cloudflare 保護，每 15s 連打會觸發 IP rate limit（error 101 参数错误），改為 60s 避免封鎖',
      'Jackpot 狀態列新增「最後嘗試」時間，與「上次成功」分開顯示，方便診斷 API 返回空資料的情況',
    ],
  },
  {
    version: '3.9.7',
    date: '2026-04-23',
    changes: [
      'Jackpot 輪詢修正：fetch 無 timeout 導致 server 掛住時 setInterval 持續疊加 hung call，lastUpdated 永遠不更新。改為 10 秒 AbortController timeout + jpPolling flag 防止重疊呼叫；Lark webhook 也加 8 秒 timeout',
    ],
  },
  {
    version: '3.9.6',
    date: '2026-04-19',
    changes: [
      'Jackpot 監控改為純後端驅動：Server 啟動後立即執行 15 秒輪詢，不再依賴前端頁面是否開啟',
      '異常偵測（位數異常/超出閾值/暴增50%）與 Lark 告警邏輯全部移至後端，前端僅做狀態顯示',
      '前端每 5 秒輪詢 /api/osm/jackpot/state 取得最新獎池資料與異常日誌',
      'Channel ID 變更後 800ms debounce → POST /api/osm/jackpot/channel，後端立即重置並以新 Channel 拉取',
    ],
  },
  {
    version: '3.9.5',
    date: '2026-04-20',
    changes: [
      'Lark 回寫音頻問題描述修正：修正 msg.includes("靜音") 誤匹配 "不靜音" 的 bug（會錯誤寫入 audio silent）；改為獨立條件判斷（不再 else-if），音量過大 + AI 爆音可同時出現在 Lark 欄位',
    ],
  },
  {
    version: '3.9.4',
    date: '2026-04-20',
    changes: [
      '退出重試邏輯修正：舊版只在 leaveGMNtc errcode=10002 時才觸發 checkOsm 重試；Jackpot 觸發時遊戲可能沉默拒絕退出（無 leaveGMNtc 回應），導致直接 FAIL 不重試。現改為只要退出失敗就檢查 OSMWatcher，有特殊遊戲狀態則等待結束後重試，最多 3 次',
    ],
  },
  {
    version: '3.9.3',
    date: '2026-04-20',
    changes: [
      'enterGMNtc / leaveGMNtc 偵測修正：同時支援兩種 pinus push 格式 — {"event":"enterGMNtc",...} 及 {"route":"enterGMNtc","body":{...}}，舊解析器只認第一種，使用新格式的機台會誤判「未收到」',
    ],
  },
  {
    version: '3.9.2',
    date: '2026-04-19',
    changes: [
      '音頻錄製時機修正：改為在 Spin 點擊後 300ms 同步啟動 5 秒錄音（捕捉轉軸動畫中的真實遊戲音效），不再等 Spin 結束後才錄製閒置狀態',
      '音頻步驟直接使用 Spin 期間錄製的資料；若 Spin 步驟未啟用才補錄一次閒置音頻',
      'AI 音頻分析的 WAV 現在也是 Spin 期間捕捉的錄音，分析結果更準確',
    ],
  },
  {
    version: '3.9.1',
    date: '2026-04-19',
    changes: [
      'Jackpot 監控改為自動常駐：頁面開啟即自動輪詢，移除手動開始/停止按鈕',
      'Channel ID 可邊跑邊改：修改後自動重置前次記錄並立即以新 Channel 重新拉取',
      '告警設定儲存後立即套用新閾值：清除已通知記錄，下一輪（15s）用新參數重新偵測',
    ],
  },
  {
    version: '3.9.0',
    date: '2026-04-19',
    changes: [
      '分散式 Work-Stealing 架構：分散式 Agent 改為動態搶工模式，Agent 每次完成一台機器後主動向 Server 領取下一台，先跑完的電腦自動接手更多任務，充分利用多機器並行效能',
      '新增 claim_job / job_done / session_join / job_assigned / no_more_jobs WebSocket 訊息協議',
      '新增 /api/machine-test/queue-status API：查詢目前工作佇列的機台分配狀態',
      'MachineTestPage 新增「分散式佇列狀態」面板：即時顯示每台機器的狀態（等待/執行中/完成/失敗）、執行 Agent 及耗時',
      '移除舊式 chunk-split 分發邏輯，Server 不再預先平均分配機台給 Agent',
    ],
  },
  {
    version: '3.8.1',
    date: '2026-04-19',
    changes: [
      'Gemini 改為 per-key Bottleneck 限速器：相同 API Key 的請求串行排隊，不同 Key 可平行執行，避免效能衝突',
      'LarkPage 狀態恢復：AI 生成 TestCase 任務的 requestId 儲存至 localStorage，切換頁面或重整後自動重連 SSE 恢復進度',
      'JiraPage 狀態恢復：批次評論任務 requestId 儲存至 localStorage，重整後自動輪詢結果並回復到 Step 5 顯示',
      'MachineTestPage 狀態恢復：頁面載入時自動查詢 /api/machine-test/status，若有進行中的測試則自動重連 WebSocket',
      '機台測試狀態 API 新增 sessionId 欄位，供前端恢復後可正常執行停止操作',
    ],
  },
  {
    version: '3.8.0',
    date: '2026-04-19',
    changes: [
      'OSMWatcher 連續監控：進入機台後每個步驟（推流/Spin/音頻/iDeck/觸屏/CCTV/退出）前均檢查狀態，偵測到特殊遊戲時先執行指定動作一次（spin/takewin/touchscreen），再持續 Spin 直到 status=0',
      'Spin 測試改為 3 次點擊：每次等待動畫完成後再點下一次，最後比對前後餘額差異',
      '退出重試：leaveGMNtc errcode=10002 時自動檢查 OSMWatcher，若仍在特殊遊戲中等待恢復後重試，最多 3 次',
      'AI 音頻分析（可選）：VB-Cable 錄音上傳至 Gemini，判斷靜音/音量/爆音/雜訊',
      '機台測試新增日誌 API 環境選擇（QAT / PROD）',
      '機台設定檔新增 iDeck XPath 列表、兩段式進入觸屏（entryTouchPoints2）',
      '新增 Headed 模式（瀏覽器視窗顯示在螢幕上）',
      '新增操作流程面板（展示步驟順序與設定檔資訊）',
      '修正 CCTV 步驟名稱不一致導致結果表格顯示「—」',
      '修正 enterGMNtc 在觸屏進入階段偶發漏接',
      'Lark 回寫補上 CCTV/Spin/觸屏各類異常狀況描述',
    ],
  },
  {
    version: '3.7.31',
    date: '2026-04-17',
    changes: [
      'TestCase 生成支援多份規格書：可新增多筆來源（Lark Wiki / PDF / Google 文檔，可混合），後端逐份讀取後合併內容送 Gemini 整合生成，避免重複案例',
    ],
  },
  {
    version: '3.7.30',
    date: '2026-04-16',
    changes: [
      'Jackpot 告警設定：合併閾值範圍（min/max）與 Lark 告警開關到同一介面，每個等級一行，包含最小值、最大值輸入框 + 發 Lark 勾選框',
    ],
  },
  {
    version: '3.7.29',
    date: '2026-04-16',
    changes: [
      'Jackpot 告警設定重設計：改用 gameid 欄位做 key，設定介面改為每遊戲×每等級的勾選開關，未勾選的等級異常仍在頁面標紅但不推 Lark；表格欄位顯示 靜 提示告警已關閉',
    ],
  },
  {
    version: '3.7.28',
    date: '2026-04-16',
    changes: [
      'Jackpot 監控：新增管理員閾值設定（陣 閾值設定按鈕），各遊戲可獨立設定每個獎池等級的 min/max 合理範圍，儲存至後端 DB，設定後立即生效',
    ],
  },
  {
    version: '3.7.27',
    date: '2026-04-16',
    changes: [
      'Jackpot 監控獨立為 OSM Tools 子頁面：從 OSM 版號同步頁抽出，異常時自動偵測（位數異常 ±2 位、數值超出合理範圍、單次暴增 >50%）並推送 Lark 告警',
    ],
  },
  {
    version: '3.7.26',
    date: '2026-04-16',
    changes: [
      'OSM Tools 新增「Jackpot 獎池監控」：背景每 15 秒自動拉取 center-image-recon API，顯示所有遊戲的 Grand/Major/Minor/Mini/Fortunate 獎池金額，支援自訂 Channel ID',
    ],
  },
  {
    version: '3.7.25',
    date: '2026-04-15',
    changes: [
      '修正服務重啟時 Port 3000 被佔用的問題：加入 SIGTERM/SIGINT graceful shutdown，確保 port 快速釋放',
      'tsx --watch 加入 --ignore 排除 DB 檔案，避免 SQLite 寫入觸發不必要的服務重啟',
    ],
  },
  {
    version: '3.7.24',
    date: '2026-04-15',
    changes: [
      '修正 TestCase 生成：Gemini 有時在 JSON 字串值內輸出真實換行字元導致解析失敗，加入自動修復後重試',
    ],
  },
  {
    version: '3.7.23',
    date: '2026-04-15',
    changes: [
      'QA 開單 Step 5：新增即時進度條，顯示「處理中 X/Y 筆」及當前 Issue Key，讓使用者感知後台執行狀態',
    ],
  },
  {
    version: '3.7.22',
    date: '2026-04-15',
    changes: [
      'QA 開單 Step 5 添加評論：改為 SSE 背景作業，解決批次執行中途斷線問題',
    ],
  },
  {
    version: '3.7.21',
    date: '2026-04-15',
    changes: [
      'AI 模型設定：Gemini Key 表格移除「今日用量」和「總呼叫」欄，只保留狀態和上次使用',
      '修正刪除按鈕文字斷行問題',
    ],
  },
  {
    version: '3.7.20',
    date: '2026-04-15',
    changes: [
      'OSM 版本追蹤：統一所有區塊為 card 樣式（白底 + 邊框 + 圓角），間距一致',
      '設定視窗 / 更新日誌：修正標題縮排，增加 header padding 不再靠邊',
    ],
  },
  {
    version: '3.7.19',
    date: '2026-04-15',
    changes: [
      '修正 Gemini Key 刪除後重啟服務會重新出現的問題（gemini-keys.json 遷移後改名，不再重複 import）',
      '上方按鈕改名為「AI 模型和 Prompt 設定」',
    ],
  },
  {
    version: '3.7.18',
    date: '2026-04-15',
    changes: [
      '新增 OpenAI API 整合，可在 AI 模型設定 → OpenAI Key 頁填入 Key，無需修改 .env，儲存後 Model Selector 自動出現 Codex Mini / GPT-5.3 / GPT-4o',
    ],
  },
  {
    version: '3.7.17',
    date: '2026-04-15',
    changes: [
      'LarkPage：改用 SSE 架構，後端背景執行完成後主動推送結果，前端只需等待，不做任何輪詢',
      'Ollama：修正 gemma4 等大模型因 headers timeout 導致請求失敗，改用 undici Agent 設定 10 分鐘 timeout',
    ],
  },
  {
    version: '3.7.8',
    date: '2026-04-11',
    changes: [
      '新增 Agent 安裝包下載：/api/machine-test/agent/install.bat 自動下載原始碼、npm install、playwright install',
      '新增 gemini-agent.ts：Agent 端獨立 Gemini Vision 輔助，不依賴 Express/DB',
      '機台測試頁新增「分散式 Agent 安裝指南」區塊（含步驟說明、下載按鈕、VB-Cable 注意事項）',
      'package.json 明確加入 ws 和 @types/ws 依賴',
    ],
  },
  {
    version: '3.7.7',
    date: '2026-04-10',
    changes: [
      '分散式測試架構：新增 Agent 機制，多台電腦各跑一批機台，任務自動分配、進度廣播給所有觀看者',
      '新增 agent-runner.ts：Worker 電腦執行 CENTRAL_URL=ws://... node dist/server/agent-runner.js 即可加入 Agent 池',
      '測試頁新增 Agent 狀態列（已連線/執行中/待機）與「視 觀看」按鈕（不發起測試，僅接收廣播進度）',
      'WebSocket 廣播頻道 /ws/machine-test/events：所有觀看者共用，新加入自動補播歷史進度',
    ],
  },
  {
    version: '3.7.6',
    date: '2026-04-10',
    changes: [
      '機台測試連線改用 WebSocket（取代 SSE）：雙向保持連線、原生協議層 ping/pong，多裝置監控不再斷線',
    ],
  },
  {
    version: '3.7.5',
    date: '2026-04-10',
    changes: [
      '機台設定檔：觸屏設定整合成一個區塊（touchPoints / 進入前第一/二階段），不再依賴 Bonus 啟動方式條件顯示',
      '音頻靜音判斷改用 Crest Factor 輔助：RMS < -60 但有動態（Crest ≥ 6）→ 改判為「音量偏小」而非靜音',
      '修復 Zod v4 z.record 單參數問題（bet-random、actions、manualTestCases）',
      'SSE 斷線自動重連（最多 8 次）：從其他裝置監控時不再因網路波動誤判測試結束',
    ],
  },
  {
    version: '3.7.4',
    date: '2026-04-10',
    changes: [
      '新增 Test 調適模式：開啟後可填入固定渠道號，iDeck/觸屏測試的盒子日誌 API gmid 將使用此值，方便跨機台調試',
    ],
  },
  {
    version: '3.7.3',
    date: '2026-04-10',
    changes: [
      'CCTV OCR 新增時間戳記擷取（time 欄位）及異常文字偵測（unexpected），出現異常文字時判定 warn',
    ],
  },
  {
    version: '3.7.2',
    date: '2026-04-10',
    changes: [
      'CCTV 測試新增畫面模糊偵測：Gemini Vision 同時回傳識別碼與 blur 狀態（clear/blurry），模糊時判定 warn',
      'Playwright viewport 改為 428×739，正確呈現手機版遊戲版面（修復 CCTV 截圖抓到遊戲 UI 的問題）',
    ],
  },
  {
    version: '3.7.1',
    date: '2026-04-10',
    changes: [
      '新增 CCTV 測試步驟（stepCctv）：點擊 .header_btn_item 切換 CCTV，驗證 video 播放狀態，截圖後用 Gemini Vision OCR 讀取機台號碼',
      'gemini.ts 新增 callGeminiVision 函數，支援圖片+文字多模態請求',
    ],
  },
  {
    version: '3.7.0',
    date: '2026-04-10',
    changes: [
      '新增觸屏測試步驟（stepTouchscreen）：點擊 profile 的 touchPoints 點位，API 確認 success_json is_touch=true，同樣使用基準線比對法',
      'UI：Phase 2 卡片更名為「iDeck / 觸屏測試」，顯示兩個步驟的說明',
    ],
  },
  {
    version: '3.6.9',
    date: '2026-04-10',
    changes: [
      'iDeck 步驟：改用基準線比對法（點擊前先記錄現有 entry，點完所有按鈕等 API 同步後計算新增筆數），解決本機時鐘與 API 時間差約 30 秒的問題',
      'iDeck 步驟：按鈕點擊間隔改為 5 秒',
    ],
  },
  {
    version: '3.6.8',
    date: '2026-04-09',
    changes: [
      'iDeck 步驟：優先使用「隨機下注」XPath 列表（bet_random.json），逐一點擊所有按鈕（非隨機），不再需要 ideckRowClass',
    ],
  },
  {
    version: '3.6.7',
    date: '2026-04-09',
    changes: [
      'iDeck 步驟：每次按鈕點擊後同時等待 pinus WS 回應（cmd + error）並驗證，結果顯示 通過/失敗WS(cmd)',
    ],
  },
  {
    version: '3.6.6',
    date: '2026-04-09',
    changes: [
      '機台測試：攔截 pinus WS 幀偵測 enterGMNtc / leaveGMNtc 錯誤，將 errcodedes 寫入步驟結果（進而回寫 Lark）',
      '音頻測試：修正 sampleSpinAudio catch block 未還原 media.muted，避免誤判 PASS',
      '機台測試 log 時間戳改為 UTC+8（Asia/Taipei）',
      '音頻測試：nircmd 路徑改為穩定位置 AppData/Local/nircmd/',
    ],
  },
  {
    version: '3.6.5',
    date: '2026-04-09',
    changes: [
      '機台類型卡片：有差異時可展開查看缺少的 gmid 清單（以後台 online 機台為基準）',
      '後端 frontend-machines-auto：回傳完整 gmids[] 陣列供前端比對',
    ],
  },
  {
    version: '3.6.4',
    date: '2026-04-08',
    changes: [
      'OSM 機台類型統計：改為只計算 online 機台數量（排除 offline）',
      '移除前端擷取腳本功能（複製腳本、push polling）',
      '版面整理：移除腳本提示區塊，簡化前端機台數輸入區',
    ],
  },
  {
    version: '3.6.3',
    date: '2026-04-08',
    changes: [
      '前端機台抓取：改用 Playwright WebSocket 幀攔截（hall.hallHandler.getAllGMListReq），移除 gameid 觸發 server push，latin1 解碼大型幀',
      '修正推送腳本與瀏覽器端 pinus 請求路由：lobby.lobbyHandler → hall.hallHandler',
    ],
  },
  {
    version: '3.6.2',
    date: '2026-04-08',
    changes: [
      'OSM 版本同步頁：新增機台類型數量統計卡片，對比 OSM 後台數量與前端實際在線機台數',
      '新增 pinus WebSocket 客戶端（server/lib/pinus-client.ts），透過 getAllGMListReq 取得前端機台清單',
      '新增 POST /api/osm/frontend-machines 端點，解析遊戲 URL 取得 gate 位址並連線查詢',
      'Gemini：修正 503 過載時未自動切換下一個 key 的問題',
      'Gemini：修正 probe 呼叫污染 calls_today 計數器的問題',
      'Gemini：調整 rate limiter 為 maxConcurrent:1 避免多 key 同時觸發 RPM 上限',
      'Gemini 設定：新增 last_used_at 顯示欄位，禁 配額耗盡標記移至上次使用欄位下方',
      'OSM serverCfg.js：改為解析 HTML 頁面尋找正確路徑（修正 PC 版 /config/serverCfg.js 無法找到的問題）',
    ],
  },
  {
    version: '3.6.1',
    date: '2026-04-07',
    changes: [
      '新增「察 後台對帳」分頁：設定後台 API token/channelId，選時間範圍執行對帳',
      'Agent 每 20 次 Spin 自動從 window.pinus 取得前端戰績上傳至 server',
      '對帳比對：前端紀錄 vs 後台 gameRecordList，標記 MATCH/MISSING，偵測大獎/連發異常',
      '支援自動重登（token 失效時自動以帳密換新 token），歷史對帳報告可回顧',
    ],
  },
  {
    version: '3.6.0',
    date: '2026-04-06',
    changes: [
      'AutoSpin 新增「圖 歷史戰績」分頁：每 20 次 Spin 記錄餘額快照，追蹤 Bonus/低餘額/錯誤事件',
      '異常偵測：餘額相比本次開局下降超過 30% 時自動標記黃色警告',
      '戰績紀錄可依機台類型篩選，支援清除',
    ],
  },
  {
    version: '3.5.9',
    date: '2026-04-06',
    changes: [
      'AutoSpin Agent 新增 Playwright 自動錄影（勾選「啟用錄影」即生效，存到 recordings/ 目錄）',
      'AutoSpin Agent 新增 OpenCV 模板比對（需 pip install opencv-python），偵測 Bonus/Error 狀態',
      'AutoSpin Agent 新增 Lark 推播通知（機台設定填 Webhook URL，低餘額/頁面錯誤/模板匹配時自動推播）',
    ],
  },
  {
    version: '3.5.8',
    date: '2026-04-06',
    changes: [
      'AutoSpin Agent 新增暫停/繼續功能（⏸ 按鈕，3 秒內生效）',
      'AutoSpin Agent 新增 404/錯誤頁面偵測，自動 reload 重進遊戲',
      'AutoSpin Agent 新增低餘額自動退出重進（機台設定可設閾值）',
    ],
  },
  {
    version: '3.5.7',
    date: '2026-04-06',
    changes: [
      'AutoSpin 新增「隨機下注」設定頁：管理各機台的 bet_random.json XPath 列表，支援新增/編輯/刪除',
    ],
  },
  {
    version: '3.5.6',
    date: '2026-04-06',
    changes: [
      'AutoSpin 執行監控新增即時 Spin 間隔調整（滑桿 0.1~10s + 套用按鈕），覆蓋所有機台，3 秒內生效',
    ],
  },
  {
    version: '3.5.5',
    date: '2026-04-06',
    changes: [
      'AutoSpin：新增頻率功能（Spin 間隔設定，每台機台可獨立設定秒數）',
      'AutoSpin：新增隨機下注（BetRandom，讀取 bet_random.json，Spin 後 30% 機率點擊）',
      'AutoSpin：新增隨機離開（RandomExit，設定機率與最少 Spin 次數，觸發後重新進入遊戲）',
      'AutoSpin Agent：popup 廣告自動關閉、scroll into view 再點擊遊戲卡片',
    ],
  },
  {
    version: '3.5.4',
    date: '2026-04-06',
    changes: [
      'AutoSpin 機台設定改為個人化儲存：設定綁定登入帳號，各人設定互不干擾',
      'AutoSpin 本機端啟動時自動帶入帳號資訊，Agent 只載入當前使用者的設定',
      'AutoSpin 頁面頂部顯示目前帳號，未選擇帳號時提示警告',
    ],
  },
  {
    version: '3.5.3',
    date: '2026-04-06',
    changes: [
      'URL 帳號池：改為「複製使用 URL」機制，產生中轉連結（/api/url-pool/go/:account），貼到 AutoSpin / 機台測試 Game URL 即可',
      'URL 帳號池：中轉連結開啟時自動認領帳號，無需手動點使用',
      'URL 帳號池：認領自動過期 8 小時，每 30 分鐘清一次過期資料',
    ],
  },
  {
    version: '3.5.2',
    date: '2026-04-05',
    changes: [
      'OSM Tools 新增「URL 帳號池」功能：190+ 組 Token URL 集中管理，即時查看使用狀態（SSE）',
      '帳號池支援使用 / 釋放按鈕，即時通知其他使用者（不可搶佔），支援搜尋與篩選',
      '帳號池 URL 支援本地編輯（無需上傳）',
      'App 頂部新增全域帳號選擇器，各功能頁面共用同一 Jira 帳號狀態',
    ],
  },
  {
    version: '3.5.1',
    date: '2026-04-04',
    changes: [
      'AutoSpin 執行監控新增「伺服器端 / 本機端（Agent）」模式切換',
      '本機端模式：提供「下載安裝包」與「啟動（本機）」按鈕，透過 toppath-agent:// URI 啟動本地 Playwright Agent',
      'Agent Log 與伺服器 Log 分開顯示，截圖欄位依模式切換對應來源',
    ],
  },
  {
    version: '3.5.0',
    date: '2026-04-04',
    changes: [
      'OSM Tools 新增「AutoSpin」功能：整合 project/AutoSpin.py，透過 Web UI 管理機台設定並監控執行',
      'AutoSpin 機台設定：新增 / 編輯 / 刪除各機台的 GameURL、RTMP、模板類型等設定，存入 DB（autospin_configs）',
      'AutoSpin 模板管理：直接上傳 / 刪除 project/templates/ 中的 OpenCV 比對模板圖片',
      'AutoSpin 執行監控：啟動 / 停止 Python 程序，即時 Log 串流（SSE），截圖自動更新顯示',
      '啟動時自動從 DB 生成 game_config.json 寫入 project 目錄，確保設定同步',
    ],
  },
  {
    version: '3.4.0',
    date: '2026-04-04',
    changes: [
      'OSM Tools 新增「Config 比對」功能：貼上線上 URL，自動 fetch serverCfg.js 並與儲存的模板深層比對',
      'Config 比對：支援多模板管理（存入 DB），可依名稱 / 版本識別',
      'Config 比對：深層遞迴比對，顯示值不一致、線上缺少、線上多出三種差異類型，支援篩選',
      'Config 比對：可選 Gemini AI 分析差異是否影響功能並給出建議',
      'Gemini 設定：每次開啟自動 probe 所有 Key，即時顯示可用狀態',
      'Gemini 設定：新增每日用量進度條（綠 / 橘 / 紅）與 Round-robin 下一個 Key 標示',
    ],
  },
  {
    version: '3.3.0',
    date: '2026-04-02',
    changes: [
      'Game Show 整合：新增四個子工具頁面（PDF TestCase 生成、圖片比對、500x 機率統計、Log 攔截工具）',
      'PDF TestCase：支援上傳 PDF / DOCX 規格書，Gemini AI 自動生成測試案例，支援差異比對模式與 CSV 匯出',
      '圖片比對：以 Playwright 攔截兩個遊戲 URL 的所有載入圖片，自動配對並顯示相似度與大小差異',
      '500x 機率統計：Playwright 攔截 Bonus V2 遊戲 WebSocket，即時統計各骰型分布',
      'Log 攔截工具：提供可注入瀏覽器 Console 的 XHR 攔截腳本，解析雙層 JSON 並顯示浮動面板',
      '導覽重構：改為兩層式分組導覽（群組列 + 子分頁列），新增 Game Show 群組',
      'Jira 批量開單：受託人成員欄位新增搜尋篩選',
      'Jira 批次評論：支援 Google Drive 連結附件（圖片自動上傳，影片寫入評論內文）',
    ],
  },
  {
    version: '3.2.0',
    date: '2026-04-01',
    changes: [
      'QA 批次評論支援附件上傳：Step 5 新增「附件欄位」選擇器，從 Lark Drive 下載檔案並自動上傳至 Jira Issue 附件',
      'PM 批次開單：修正 parentKeyMap 以純標題（title）為 key，解決「選擇主單並關聯」欄位無法正確關聯父單的問題',
      'PM 批次開單：單號連結改寫為 URL 格式（顯示文字為 Issue Key，超連結指向完整 Jira URL）',
      'PM 批次開單：新增難易度（customfield_10433）寫入，支援 簡單/低/中/高/困難',
      'PM 模式：Step 2 確認表新增「難易度」欄位顯示',
      'PM 模式：移除 Step 1 帳號選擇（改由頂部帳號列統一管理），流程縮短為 3 步',
      '帳號權限管理：新增 QA/PM 角色控制，管理員可編輯角色（支援雙角色並存），一般新增帳號僅可選單一角色',
      '帳號彈窗版面優化：操作按鈕整合至帳號卡片右側，修正溢出問題',
      '角色同步修正：管理員修改當前帳號角色後，JiraPage 立即同步 currentAccount.role',
    ],
  },
  {
    version: '3.1.0',
    date: '2026-04-01',
    changes: [
      '後端重構：server/index.ts 拆分為獨立路由模組（routes/jira.ts、gemini.ts、osm.ts、integrations.ts、machine-test.ts）',
      '新增 server/shared.ts 統一管理 DB、認證、工具函式、Zod Schema、Google 服務帳號認證',
      '錯誤處理改善：Error handler 新增 console.error 輸出堆疊資訊',
    ],
  },
  {
    version: '3.0.0',
    date: '2026-03-31',
    changes: [
      'OSM 頁面新增 Toppath 元件版本區塊（GM / API / GW / TG-API）',
      '後端新增 GET /api/toppath/version-history，從靜態 JSON 接口取得版本',
      '告警系統新增 Toppath 元件版本未達標偵測',
      '環境變數 TOPPATH_VERSION_BASE_URL 可切換 QAT / PROD 接口',
    ],
  },
  {
    version: '2.9.9',
    date: '2026-03-31',
    changes: [
      'PM 模式：修正多選欄位（遊戲/組件）讀取失敗的問題（Lark API 回傳純字串陣列）',
      'PM 模式：自動偵測「端點 = 主單」的列，優先建立主單並將其餘列自動連結為子單',
      '主單列在 Step 3 預覽表格中以紫色背景 + 主單徽章標示',
    ],
  },
  {
    version: '2.9.8',
    date: '2026-03-31',
    changes: [
      'PM 模式：新增 Lark Bitable 批次開單功能，貼上表格 URL 自動讀取待開單列',
      '標題自動組合 [端點][平台][遊戲][組件] 格式',
      '受託人/RD負責人從 Lark User 欄位自動對應 Jira accountId（email 比對）',
      'JIRA專案欄位直接決定每列開到哪個專案，每列可不同',
      '主單連結：填入主單號後，勾選「選擇主單並關聯」的列自動設為子單（支援 Epic + Sub-task / Parent-child）',
      '開單完成後自動將 Jira Key 回填至 Bitable JIRA索引鍵欄位',
    ],
  },
  {
    version: '2.9.7',
    date: '2026-03-31',
    changes: [
      'Jira 帳號新增 PIN 鎖定：每個帳號可設定 PIN，使用時需輸入才能切換，防止他人誤用',
      '已有 PIN 的帳號可輸入舊 PIN 修改或留空新 PIN 移除鎖定',
      '已存在帳號預設無 PIN（向下相容），帳號列表顯示 鎖 圖示區分',
    ],
  },
  {
    version: '2.9.6',
    date: '2026-03-31',
    changes: [
      'Jira 開單新增動態專案與 Issue 類型選擇：Step 1 從 Jira API 動態拉取帳號有權限的專案清單，選定專案後自動載入對應 Issue 類型，不再寫死 .env',
    ],
  },
  {
    version: '2.9.5',
    date: '2026-03-30',
    changes: [
      'Lark Bitable 欄位結構說明頁更新：新增 Jira 整合格式範例，與標準格式並排顯示',
    ],
  },
  {
    version: '2.9.4',
    date: '2026-03-30',
    changes: [
      'Lark TestCase 生成新增「整合 Jira 單號」功能：可選填 Jira 單號，AI 同時參考 Jira Issues 與規格書生成 TestCase',
      '新增「TestCase 生成（Jira 整合版）」Prompt 模板，輸出含 test_type / category_type / function_module / jira_reference 等欄位',
      'Jira 整合格式自動建立新 Bitable，欄位結構：測試標題 / 功能模組 / 測試類型 / 類型 / 預期結果 / 來源依據 / JIRA單號 / 類型判定依據',
      '同時支援 Spec Only / Jira Only / Spec + Jira 三種情境，AI 自動判定',
    ],
  },
  {
    version: '2.9.3',
    date: '2026-03-30',
    changes: [
      'Jira 頁新增 QA / PM 模式切換（頁面頂部），帳號選擇共用',
      '帳號新增 role 欄位（QA / PM），帳號清單顯示角色徽章，新增帳號時可選角色',
    ],
  },
  {
    version: '2.9.1',
    date: '2026-03-30',
    changes: [
      'Gemini 設定移至 Header 全域按鈕（陣 Gemini），任何頁面皆可開啟，不再分散在 Jira / Lark 頁面內',
    ],
  },
  {
    version: '2.9.0',
    date: '2026-03-30',
    changes: [
      '修正 Gemini API Key 輪替邏輯：stored keys 與 env key 現在同時加入輪替清單，不再互斥；stored keys 用盡後自動 fallback 到 env key',
    ],
  },
  {
    version: '2.8.9',
    date: '2026-03-30',
    changes: [
      '圖片刪除驗證：改為虛擬瀏覽器模式 — Playwright headless 在 server 運行，每 1.5s 截圖顯示在 Toppath UI，使用者可直接點擊畫面操作遊戲（滑鼠點擊/滾輪轉發給 Playwright），任何裝置皆可使用，完成後取得比對結果',
    ],
  },
  {
    version: '2.8.4',
    date: '2026-03-29',
    changes: [
      '圖片刪除驗證：headless 背景 session 模式（已更新為可視模式）',
    ],
  },
  {
    version: '2.8.3',
    date: '2026-03-29',
    changes: [
      '圖片刪除驗證：改為非無頭啟動器模式（已廢棄，遠端無法使用）',
    ],
  },
  {
    version: '2.8.2',
    date: '2026-03-29',
    changes: [
      '圖片刪除驗證：新增截圖 AI 識別功能 — 貼上或上傳 git diff 截圖，Gemini Vision 自動識別所有 deleted 路徑並填入清單，支援 Ctrl+V 直接貼上截圖',
    ],
  },
  {
    version: '2.8.1',
    date: '2026-03-29',
    changes: [
      '圖片刪除驗證：新增「貼上 git diff 自動解析」功能，支援 git diff --name-status / git status / GUI 客戶端格式，自動抽取圖片路徑填入清單，不需手動輸入',
    ],
  },
  {
    version: '2.8.0',
    date: '2026-03-29',
    changes: [
      '新增「圖片刪除驗證」功能（I 頁）：貼上已刪除圖片路徑清單 + 前端 URL，Playwright 自動開啟頁面攔截請求，回報哪些圖片仍在載入（失敗）/ 已確認刪除（通過）',
    ],
  },
  {
    version: '2.7.9',
    date: '2026-03-28',
    changes: [
      '修正 ImageRecon 歷史紀錄：status 根據 currentVersion vs Lark 目標版本重新比對（Match/Mismatch），符合/不符台數也一併重新計算',
    ],
  },
  {
    version: '2.7.8',
    date: '2026-03-28',
    changes: [
      '移除 ImageRecon 歷史紀錄中的 reportTargetVersion 欄位，只保留 Lark Sheet 設定的目標版本',
    ],
  },
  {
    version: '2.7.7',
    date: '2026-03-28',
    changes: [
      '修正 ImageRecon 歷史紀錄：records[] 每一筆的 targetVersion 也一併替換為 Lark Sheet 設定的目標版本',
    ],
  },
  {
    version: '2.7.6',
    date: '2026-03-28',
    changes: [
      'ImageRecon 週報歷史紀錄的目標版本改為優先使用 Lark Sheet 設定的目標版本，與頁面比對邏輯一致，週報本身的版本保留為 reportTargetVersion',
    ],
  },
  {
    version: '2.7.5',
    date: '2026-03-28',
    changes: [
      '歷史紀錄頁新增分頁功能：每頁顯示 10 筆，超過時顯示頁碼列，切換篩選條件時自動回到第 1 頁',
    ],
  },
  {
    version: '2.7.4',
    date: '2026-03-28',
    changes: [
      'Bonus 啟動方式選「點擊觸屏座標」時，未填任何座標點位即顯示紅色警示並擋下儲存',
    ],
  },
  {
    version: '2.7.3',
    date: '2026-03-28',
    changes: [
      '觸屏座標輸入格式驗證：輸入非「數字,數字」格式時即時顯示紅框提示，儲存時也會擋下並提示錯誤座標',
      '適用於 Bonus 觸屏、進入觸屏 S1/S2 三個輸入區',
    ],
  },
  {
    version: '2.7.2',
    date: '2026-03-28',
    changes: [
      '機台設定檔：新增機型時若代碼已存在，跳出提示窗告知並擋下儲存，防止誤覆蓋現有設定',
    ],
  },
  {
    version: '2.7.1',
    date: '2026-03-28',
    changes: [
      '機台設定檔儲存後自動記錄到歷史紀錄（機台測試類別），包含機型、Bonus 啟動方式、進入觸屏設定',
    ],
  },
  {
    version: '2.7.0',
    date: '2026-03-28',
    changes: [
      '機台設定檔新增兩階段進入觸屏設定：第一階段選擇 DENOM、第二階段 YES/NO 確認',
      '設定列表新增「進入觸屏」欄位，直接顯示已設定的 S1/S2 點位，方便後續編輯',
      'runner.ts 執行順序：進入機台 → Stage1 觸屏 → Stage2 觸屏 → 偵測遊戲內',
    ],
  },
  {
    version: '2.6.9',
    date: '2026-03-28',
    changes: [
      '機台測試改為每台完成時立即回寫 Lark Sheet，不再等全部跑完再批次寫入，避免漏寫或錯亂',
      '狀態列即時顯示目前回寫進度（回寫 N135...→ 通過 已回寫 N 筆）',
    ],
  },
  {
    version: '2.6.8',
    date: '2026-03-28',
    changes: [
      '修正 Lark Sheet header 合併邏輯：改用 Math.max(row1.length, row2.length) 遍歷，修正 QA確認狀態（Row2 欄位超出 Row1 長度）找不到欄位、無法回寫的問題',
    ],
  },
  {
    version: '2.6.7',
    date: '2026-03-28',
    changes: [
      '修正機台測試 Lark 回寫：改回使用 /api/machine-test/lark-writeback 端點（舊端點已擴充支援同時寫 QA確認狀態）',
      '回寫格式統一為 { rowIndex, message, qaStatus }，不再依賴不穩定的 writeback-multi 路由',
    ],
  },
  {
    version: '2.6.6',
    date: '2026-03-28',
    changes: [
      '機台測試退出失敗時自動分析原因：若偵測到特殊遊戲（Bonus/Jackpot）狀態，退出步驟從 FAIL 降級為 WARN，並加注說明',
      '偵測條件：1) 有「特殊遊戲等待」步驟 2) OSM 狀態碼在 bonus 範圍 3) 日誌含 game/bonus/jackpot 等關鍵字',
    ],
  },
  {
    version: '2.6.5',
    date: '2026-03-28',
    changes: [
      '修正機台測試歷史紀錄無法儲存的問題（Zod v4 z.record() 語法錯誤 + overall 大小寫不符）',
      '機台測試 Lark 回寫加上結果提示（成功/失敗/錯誤原因顯示在 URL 旁）',
    ],
  },
  {
    version: '2.6.4',
    date: '2026-03-28',
    changes: [
      '機台測試回寫 Lark Sheet 改為同時寫入兩欄：QA問題回報（PASS→OK / 否則填問題描述）、QA確認狀態（PASS→驗證通過 / 否則→驗證未過）',
      '修正多欄回寫找不到「QA確認狀態」的問題（該欄在 Row2，現已改讀 A1:Z2 並合併 header）',
    ],
  },
  {
    version: '2.6.3',
    date: '2026-03-28',
    changes: [
      '新增 ImageRecon 週報解析歷史紀錄（每次解析 Gmail 週報後自動記錄目標版本、伺服器數量與版本比對結果）',
      '歷史頁功能篩選新增「ImageRecon 週報」分類',
    ],
  },
  {
    version: '2.6.2',
    date: '2026-03-28',
    changes: [
      '新增 OSM 元件版本同步歷史紀錄（每次查詢自動記錄各元件版本快照）',
      '新增 LuckyLink 元件版本同步歷史紀錄',
      '新增版本告警歷史紀錄（手動觸發與排程定時告警均記錄，含達標狀態與告警內容）',
      '歷史頁功能篩選新增：OSM 元件版本、LuckyLink 元件、版本告警三個類別',
    ],
  },
  {
    version: '2.6.1',
    date: '2026-03-28',
    changes: [
      '歷史紀錄頁：TestCase 紀錄新增 載 下載按鈕，可將生成的案例匯出為 JSON 檔案',
      '歷史紀錄頁：展開 TestCase 紀錄時顯示 鏈 前往 Lark Bitable 連結',
    ],
  },
  {
    version: '2.6.0',
    date: '2026-03-28',
    changes: [
      '新增獨立「操作歷史紀錄」頁面（H），集中顯示所有功能操作紀錄',
      '歷史頁支援今日 / 3 天 / 7 天時間篩選，以及全部 / TestCase / 機台測試 / Jira 評論 / OSM 同步功能篩選',
      'Gemini API Keys 清單新增顯示 .env 預設 Key（附藍色徽章區分，不可刪除，可測試可用性）',
      '修正上傳 PDF/Word 時中文檔名亂碼問題（multer latin-1 → UTF-8 解碼）',
      '機台測試、Lark 頁面移除內嵌歷史面板，統一由歷史頁管理',
    ],
  },
  {
    version: '2.5.0',
    date: '2026-03-28',
    changes: [
      '新增全功能歷史紀錄：TestCase 生成、機台測試、Jira 批次評論、OSM 同步，每次操作自動保存，最多保留 7 天',
      '歷史紀錄以可折疊面板顯示於各頁面，點選任一筆可展開查看詳細 JSON',
      'TestCase 生成新增三種規格書來源：Lark Wiki（原有）、PDF/Word 檔案上傳（最大 20MB）、Google 文檔 URL',
      '修正切換 PDF 模式時頁面偏移問題（body overflow-y: scroll 防止 scrollbar 跳位）',
      '機台測試加入管理員 PIN 鎖定與單一執行階段限制（防止多人同步執行）',
      '新增 Gemini API Key 用量統計與可用性探測（陣 Gemini 設定 → 察 測試所有 Key 可用性）',
    ],
  },
  {
    version: '2.4.0',
    date: '2026-03-28',
    changes: [
      '機台測試：Lark Sheet 整合 — 讀取機台清單（QA確認狀態=驗證通過自動跳過）、測試完畢自動回寫 QA問題回報',
      '機台測試：修正音頻誤判 — 測試前錄製基準值，若基準 RMS > -55 dB 且差值 < 10 dB 標記為音頻干擾',
      '機台測試：新增 iDeck 測試（stepIdeck） — 逐一點擊按鈕，透過 daily-analysis API 確認 usb_coordinate 事件',
      '機台測試：新增 entryTouchPoints — 進入後需點觸屏選擇 denom 時自動點擊',
      'dev server 改為 tsx --watch 自動重啟，修改後端檔案後不再需要手動重啟',
      'Lark Sheet 結構修正：正確合併 Row1/Row2 為 header（QA確認狀態 在 Row 2）',
    ],
  },
  {
    version: '2.3.6',
    date: '2026-03-26',
    changes: [
      '新增「訊 版本告警」功能：任何版本不達標時發送 Lark 告警',
      '告警範圍涵蓋：OSM 元件版本、LuckyLink 元件版本、OSM 機台 Online 未達標',
      '手動「發送告警」按鈕，立即觸發一次檢查並推送到 Lark 群組機器人',
      '排程設定面板：可啟用定時告警並設定 Cron 表達式（時區 Asia/Taipei）',
      '排程設定持久化至 SQLite，重啟 server 後自動恢復',
    ],
  },
  {
    version: '2.3.5',
    date: '2026-03-26',
    changes: [
      '修正 server 啟動失敗：OSM/LuckyLink 版本路由被錯誤放在 const app = express() 之前，導致整個 server 無法啟動',
      '重新整理路由順序，所有 app.get/post 均移至 app 初始化之後',
    ],
  },
  {
    version: '2.3.4',
    date: '2026-03-26',
    changes: [
      '新增「運 LuckyLink 元件版本」區塊：Luckylink Server / Bg Client / BG Server',
      'LuckyLink API 回應格式為 { data: { "1": ..., "4": ... } }，index 1=Luckylink Server、index 4=BG Server',
      'Bg Client 目前 API 尚未支援，顯示「待 API 支援」與「開發中」標籤',
      'API 憑證設定：LUCKYLINK_BASE_URL / USERNAME / PASSWORD / ORIGIN（無帳密則略過登入）',
      '修正 OSM 元件版本端點回傳欄位名稱（versions → components）',
    ],
  },
  {
    version: '2.3.3',
    date: '2026-03-26',
    changes: [
      'ImageRecon Server 版本區塊改以 Lark Sheet ImageRecon 分頁目標版本為優先比對依據',
      '統計列改顯示「X/Y 達標」，目標版本來源標示（Lark）或（週報）',
      '每列目標版本欄顯示有效目標版本（Lark 優先，次選 Gmail 週報解析值）',
    ],
  },
  {
    version: '2.3.2',
    date: '2026-03-26',
    changes: [
      '新增「OSM 元件版本」區塊：從 OSM 後台取得 6 個元件目前版本',
      '顯示順序：Game Client New → Game Client PC → Center Server → Middle Server → Bg Client → BG Server',
      '與 Lark Sheet OSM 分頁目標版本比對，顯示達標 / 未達標徽章',
      '卡片顏色依達標狀態區分：綠色（達標）/ 橘色（未達標）/ 灰色（未設定目標）',
    ],
  },
  {
    version: '2.3.1',
    date: '2026-03-26',
    changes: [
      '渠道卡片移除「主要版本」顯示，避免造成誤解',
      '新增 Online 未達標警示區塊：顯示 Online 但版本未達目標的機台數量',
      '警示區依 machineType 分組顯示：機型名稱、幾台、→ 目標版本',
      '卡片邊框顏色改以目標版本達標狀態為準（有目標才顯示綠/橘）',
    ],
  },
  {
    version: '2.3.0',
    date: '2026-03-26',
    changes: [
      '從 Lark Sheet 同步目標版本：支援 MachineType / OSM / LuckyLink / Toppath / ImageRecon 五個分頁',
      '貼上 Lark Sheet URL → 一鍵同步，自動讀取各分頁（A 欄 machineType、B 欄目標版本）',
      '機台展開列表依 machineType 分組，每組顯示所有 category 的目標版本',
      '達標比對以 MachineType 分頁版本為基準，顯示 X/Y 達標',
      '目標版本持久化至 SQLite，重啟 server 不遺失',
    ],
  },
  {
    version: '2.2.0',
    date: '2026-03-26',
    changes: [
      'OSM 機台資料新增 machineType 欄位（從 API 擷取）',
      '機台展開表格依 machineType 分組顯示，每組有獨立標題列',
      'machineType 分組顯示達標率（目標版本設定後即時計算）',
      '新增目標版本設定面板，可手動為每個 machineType 設定目標版本',
    ],
  },
  {
    version: '2.1.0',
    date: '2026-03-26',
    changes: [
      '資料存儲全面升級為 SQLite，取代 JSON 檔案，解決多人並發 Race Condition',
      '首次啟動自動遷移舊 accounts.json / gemini-keys.json / prompts.json 資料至 DB',
      '新增 Gemini Rate Limiter（最多 5 個並發，間隔 300ms），防止 API 配額耗盡',
      '新增 API Rate Limiting：重操作每分鐘 15 次，一般寫入每分鐘 60 次',
      'OSM 全渠道/單渠道同步加入防重複觸發機制（同步中回傳 429）',
      '新增 x-user-token header 支援，後端 Log 可辨識不同使用者',
    ],
  },
  {
    version: '2.0.2',
    date: '2026-03-26',
    changes: [
      'OSM egmList：帶出 onlineState（online / offline），後端小寫正規化',
      '渠道卡片顯示 Online / Offline 數量、連線率進度條',
      '機台明細表新增「連線」欄與「版本」欄分開；Offline 列淺灰底、Offline 優先排序',
      'Dashboard 頂部統計新增全渠道 Online / Offline（及連線未知）彙總',
      '修正 onlineState 判斷：前端比較前先 trim、後端把 1/0 轉成 online/offline',
    ],
  },
  {
    version: '2.0.0',
    date: '2026-03-25',
    changes: [
      '全新「OSM 版號同步」頁面取代 Gmail 週報頁',
      '機台版本 Dashboard：一鍵全渠道同步，或單一渠道手動同步',
      '渠道卡片顯示：主要版本、機台總數、版本分布進度條、版本一致狀態',
      '展開卡片可查看該渠道所有機台名稱、版本及一致性 Badge',
      '摘要統計列：渠道數、機台總數、版本一致渠道數',
      '保留 ImageRecon Server 版本解析區塊（Gmail 週報），整合於同頁下方',
      '渠道設定存於 .env（OSM_CHANNELS + 各渠道帳密），不從前端管理',
      '後端新增 POST /api/osm/sync（全渠道）與 POST /api/osm/sync/:name（單渠道）',
    ],
  },
  {
    version: '1.9.3',
    date: '2026-03-25',
    changes: [
      'Jira 批次評論：Gemini API 用量耗盡時立即中斷，剩餘筆數不貼任何內容',
      '中斷後回傳已成功筆數與中斷原因，前端顯示「警 已中斷」提示列',
      'Jira API 自身錯誤（非 AI 問題）仍只標記該筆失敗，不影響其他筆繼續執行',
    ],
  },
  {
    version: '1.9.2',
    date: '2026-03-25',
    changes: [
      '建立 Bitable 時自動刪除 Lark 預設欄位（Single option、Date、Attachment）',
    ],
  },
  {
    version: '1.9.1',
    date: '2026-03-25',
    changes: [
      '修正 Bitable 從第 11 行開始顯示：建立後先清除預設空記錄，再寫入資料',
      '調整欄位順序為：測試標題、測試模組、測試維度、操作步驟、優先級、前置條件、預期結果',
      '測試模組改為「單選類型」（選項由使用者自行新增）',
      '測試維度改為「單選類型」，預設 6 個維度選項：正向邏輯、邊界分析、異常阻斷、版本變更、使用者體驗、搶登與裝置衝突',
    ],
  },
  {
    version: '1.9.0',
    date: '2026-03-25',
    changes: [
      'TestCase 生成改為動態建立 Bitable：每次生成在指定資料夾自動建立獨立表格',
      '新建的 Bitable 命名格式為 TestCase_YYYY-MM-DD_HHMM_docId',
      '自動建立七個欄位：測試模組、測試維度、測試標題、前置條件、操作步驟、預期結果、優先級',
      '生成完成後顯示「前往 Lark Bitable」連結，直接跳轉至本次新建的表格',
      '新增 LARK_TESTCASE_FOLDER_TOKEN 設定，舊版固定表格模式仍可向下相容',
    ],
  },
  {
    version: '1.8.0',
    date: '2026-03-25',
    changes: [
      'Gmail 週報解析完整實作：撈取完整 email 內容並解碼（base64 + quoted-printable）',
      'Regex 自動抽取 Target Version、Generated、Summary 統計、各伺服器記錄',
      'Gmail 頁新增摘要卡片（符合目標、版本不同、錯誤、總計、成功率）',
      '版本比對標色：實際版本與目標版本不符時以橘色標示',
      'TestCase 預設 Prompt 更新為 QA 架構師邏輯窮舉版本（含搶登與裝置衝突維度）',
    ],
  },
  {
    version: '1.7.0',
    date: '2026-03-25',
    changes: [
      'TestCase 生成支援多組 Gemini API Key 自動輪替',
      'TestCase 生成支援 Prompt 模板選擇，新增「TestCase 生成（標準）」預設模板',
      'Lark 頁加入 陣 Gemini 管理入口（與 Jira 共用同一套 Keys / Prompt 管理）',
      '修正 Gemini 回傳 Markdown 包裹 JSON 導致解析失敗的問題（三層 fallback 抽取）',
      '後端加入 Activity Log：記錄 IP、使用者、操作類型與結果',
      '新增 restart.bat 與 npm run dev:stop 快速重啟指令',
    ],
  },
  {
    version: '1.6.0',
    date: '2026-03-25',
    changes: [
      '新增管理員 PIN 機制：只有輸入正確 PIN 才能刪除 Jira 帳號',
      '管理員 PIN 存於後端 .env（ADMIN_PIN），刪除請求由後端二次驗證',
      '管理員狀態存於 sessionStorage，關閉分頁後自動失效',
      '未設定 ADMIN_PIN 時刪除功能對所有人關閉',
      '修正 Step 4 結果頁「已評論」badge 顯示錯誤為「待評論」的問題',
    ],
  },
  {
    version: '1.5.1',
    date: '2026-03-25',
    changes: [
      '修正 Modal 層級問題：改用 React Portal 直接掛載至 document.body，徹底解決 z-index stacking context 衝突',
      '修正 modal-box 無背景色導致透明顯示的問題（補上 .modal-box CSS 樣式）',
    ],
  },
  {
    version: '1.5.0',
    date: '2026-03-25',
    changes: [
      '新增 Gemini 設定面板：可在前端管理多組 API Key，配額用完自動輪替下一組',
      '新增 Prompt 模板管理：可新增/編輯/刪除多組 Prompt，支援 {{變數}} 語法',
      'Step 5 新增 Prompt 模板選擇下拉，可即時切換不同 AI 格式',
      '版號與更新日誌整合至前端 UI（Header 版號徽章點擊開啟）',
    ],
  },
  {
    version: '1.4.0',
    date: '2026-03-24',
    changes: [
      'Step 5 新增 AI 優化功能（Gemini），將驗證結果自動整理成標準 QA 報告',
      '【前置條件】嚴格格式：環境/版本/平台直接複製原始值，不加解釋',
      'AI 評論格式改用 Jira ADF（Atlassian Document Format），正確保留多行結構',
      '支援從 sheet 抓取測試環境、版本號、測試平台、機台編號、遊戲模式作為 AI 上下文',
    ],
  },
  {
    version: '1.3.0',
    date: '2026-03-23',
    changes: [
      '新增「處理階段」追蹤：開單後自動回寫「已開單」、評論後回寫「添加評論」、切換狀態後回寫「已完成」',
      '新增「處理時間」回寫：每個階段完成時記錄時間戳',
      '工作流擴展為 6 步驟：建立 Issues → 添加評論 → 切換狀態',
      '新增 Jira 批次評論功能（POST /api/jira/batch-comment）',
      '新增 Jira 批次切換狀態功能（POST /api/jira/batch-transition）',
      '智慧路由：根據「處理階段」判斷每列需執行哪個步驟，支援斷點續跑',
      'Step 3 新增操作計畫預覽（建立/評論/切換 各幾筆）',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-03-22',
    changes: [
      '新增 Google Sheets 作為 Jira 資料來源（2 擇 1 切換）',
      'Google Sheets 回寫使用 Service Account JWT 驗證',
      '修正 Jira Issue Key 未回寫至 Google Sheets 的問題',
      '修正「Actual start / Actual end」日期欄位未填入 Jira 的問題',
      '多欄位回寫改用逐格 PUT 方式，解決 Lark batch API 回應不穩定的問題',
      '修正 Zod v4 z.record() API 相容性問題',
      'Step 3 預覽表格改為顯示所有欄位，Jira Account ID 轉換為顯示名稱',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-03-21',
    changes: [
      'Jira 帳號改為後端集中管理（server/accounts.json），不再存放於瀏覽器',
      '新增帳號選擇 Modal：支援新增/選擇/刪除帳號',
      '選擇帳號後使用 sessionStorage 暫存，重整後需重新選擇',
      '取消選擇時，清空下游所有步驟的狀態',
      '新增 Lark Sheets 作為資料來源，可自訂試算表 URL',
      '受託人清單直接從 Jira API 取得（不再手動設定）',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-03-20',
    changes: [
      '初始版本：整合 Jira、Lark、Gmail 三個工作流',
      '三個功能拆分為獨立分頁切換',
      '新增 toggle.bat 一鍵開關 dev server',
      'Jira：從 Lark 試算表讀取資料批次開單',
      'Lark：TestCase 生成（Gemini AI + 寫回 Bitable）',
      'Gmail：週報同步',
    ],
  },
]
