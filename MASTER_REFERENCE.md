# Maintenance | Log — Master reference (V2.0.295)

## Development contract
Use MasterIcons.render(type) or existing setIcon(button,type,label) for existing icons. Do not add new symbols without approval. Preserve specialized sizes and navigation colors. Reuse existing CSS variables and components before adding styles. Keep header actions right aligned, expanded header information stable, popup actions bottom right, checkbox adjustable accent, trash red, separators white. Preserve stored data and calculation semantics.

## Existing shared entry points
- Icons: MasterIcons, setIcon, actionIcon, iconAction.
- UI: element, makeDialog, action, searchField80, paintStar.
- Labor: settle, settleTimer290, workMutation290, toggleTimer290, deleteWork290, rollover, tick, totalFor, setTimerText161; adaptive visible-page timer refresh via scheduleTimerPulse290 and refreshLiveTotals290.
- Navigation: switchTab, visiblePages, applyLayout.
- Scheduling: repeatInterval287, nextOccurrence, scheduleOccurrences287, occurrenceInfo287, activeOccurrence287, occurrences, finishSchedule, forecast32. Maintenance alerts: maintenanceItems287 (shared Upcoming projection), maintenanceTriggerEntries287, maintenanceReminders67; optional push job projection: notificationJobs287. Maintenance completion/date correction: saveMaintenanceRecord286 (shared by directory editors and Upcoming); completeDfrt61 retains only rotation-specific history/advance logic. Equipment record rename: renameEquipmentRecords286. Read-only prior record review: recordAccuracyFindings286, recordAccuracyAudit286.
- Storage: MaintenanceStorage285 in storage-recovery.js (currentRaw288 / persist288 optimistic stale-record guard and verified write, preflight, shared validate95, IndexedDB access, recovery, immutable dated backup insertion, export and restore); save, saveChange288, snapshot38, export38, autoBackup38 and weeklyReset59 remain application entry points; DraftStore288, attachDraft288, formDraft288 and reviewDrafts288 are the separate unsaved-editor draft layer. Attachment and combustion implementations otherwise retain existing behavior.

These are source references, not a claim that all callers have been migrated. Do not rewrite functional logic merely to consolidate naming.

## CSS token inventory
- `--accent`
- `--action-gap`
- `--action-radius`
- `--action-size`
- `--bar-radius`
- `--button`
- `--checked-fill`
- `--compact-field-padding`
- `--content-buffer`
- `--danger-icon`
- `--directory-arrow-font`
- `--dropdown-1`
- `--dropdown-2`
- `--dropdown-3`
- `--dropdown-arrow-flex`
- `--dropdown-arrow-width`
- `--field-font-size`
- `--field-padding`
- `--field-radius`
- `--field-scroll-clearance`
- `--icon-detail55`
- `--icon-outline55`
- `--line`
- `--muted`
- `--nest-head`
- `--nest-head1`
- `--nest-head2`
- `--nest-head3`
- `--nest-head4`
- `--nest-head5`
- `--nest-head6`
- `--nest-shade`
- `--nest1`
- `--nest2`
- `--nest3`
- `--nest4`
- `--nest5`
- `--nest6`
- `--page-max-width`
- `--panel`
- `--part-outline`
- `--popup-action-margin`
- `--row-buffer`
- `--search-action-size`
- `--standard-row-height`
- `--status-active`
- `--status-completed`
- `--status-held`
- `--surface`
- `--trailing64`
- `--ui-button`
- `--ui-radius`
- `--value-text`

## Existing named functions (inventory, including local functions)
- `action`
- `actionIcon`
- `actionRow80`
- `add`
- `addController`
- `addFurnace`
- `addParam`
- `agendaReminderDate`
- `annualEvents61`
- `annualPolicy67`
- `annualRecord61`
- `annualRows61`
- `api`
- `appAlert89`
- `appDialog89`
- `apply`
- `applyAccent`
- `applyLayout`
- `attachmentButtons`
- `autoBackup38`
- `autoSummary71`
- `bars`
- `bdCell`
- `bdHeader`
- `bindDuration`
- `brandMigration`
- `breakdown`
- `btn`
- `calendarPdf81`
- `cancel97`
- `canonicalBrand`
- `catEditor`
- `change`
- `check`
- `choice`
- `clearRows`
- `clearWork`
- `close`
- `colors`
- `commit`
- `compact`
- `compactField96`
- `compactInterval68`
- `compare`
- `complete`
- `complete41`
- `completedJobs79`
- `compressPhoto`
- `confirmEntry`
- `consolidate43`
- `date90`
- `dateEditor54`
- `dateLabel`
- `dateRow`
- `dateText`
- `dbOp`
- `detail`
- `details`
- `diagram`
- `dialogButtons`
- `diff95`
- `directoryChangesView92`
- `directoryEligible`
- `directoryPdf81`
- `directorySnapshot92`
- `dot`
- `download`
- `draw`
- `draw98`
- `due67`
- `dueLabel77`
- `edit`
- `editHistoryDuration103`
- `editJobNotes`
- `editor`
- `element`
- `eligibleIn`
- `enhanceSelect`
- `entry`
- `equipmentDocuments41`
- `equipmentFor`
- `equipmentParts`
- `equipmentSuggestion`
- `eraseDialog81`
- `esc81`
- `export38`
- `exportActions85`
- `exportSummary81`
- `field`
- `finishSchedule`
- `fit`
- `fix`
- `forecast32`
- `forecastDot32`
- `groupActions90`
- `groupEditor42`
- `held149`
- `historyFiltered82`
- `historyGroup`
- `historyJobs82`
- `historyMatch`
- `historyPdf81`
- `historyTotal82`
- `historyView`
- `historyWeek60`
- `hold149`
- `iconAction`
- `initCategories`
- `initDirectories`
- `initExtra`
- `input`
- `interval86`
- `intervalGear68`
- `jobEditor`
- `jobFields`
- `jobLabel`
- `jobTime82`
- `jobs`
- `jump97`
- `layout`
- `layout98`
- `libraryLayout60`
- `line`
- `locate`
- `maintenanceCard80`
- `maintenanceHeader80`
- `maintenanceHistory80`
- `maintenanceReminders67`
- `maintenanceRow80`
- `makeDialog`
- `mark`
- `markRatio`
- `mediaDialog`
- `mediaPickButton`
- `migratePM65`
- `move`
- `moveAttachments`
- `namePhotos93`
- `native`
- `nextOccurrence`
- `normalizeColors`
- `noteInput`
- `occurrences`
- `openJobs`
- `openPartManuals50`
- `openParts`
- `openPhotos`
- `openSaved90`
- `originalOccurrence`
- `orphan41`
- `paint`
- `paintColors`
- `paintStar`
- `pair`
- `paired`
- `partDisplay43`
- `partGroup86`
- `partKey`
- `partLine43`
- `partQty`
- `partSubEditor86`
- `partSubs86`
- `pdfRow81`
- `pending`
- `periodicEvents63`
- `periodicTasks63`
- `persist`
- `pick`
- `pickAttachment`
- `pmColor65`
- `pmDue65`
- `pmEditor66`
- `pmKey65`
- `pmReminders66`
- `policy67`
- `positionMenu98`
- `print`
- `print81`
- `priorRepair79`
- `purgeDeleted`
- `queueSticky158`
- `quick97`
- `quickButton97`
- `ratioFmt`
- `recordDirectory92`
- `records`
- `recoveryDialog`
- `refresh`
- `refreshMedia`
- `refreshTarget`
- `refreshViews`
- `rememberDeletion`
- `rememberPart`
- `reminderButton`
- `reminderRow`
- `reminderTabs97`
- `remove`
- `renameMedia70`
- `render`
- `renderAnnual61`
- `renderCalendar`
- `renderDirectories`
- `renderDue`
- `renderFavorites`
- `renderLayout`
- `renderLibrary`
- `renderOpenWork`
- `renderPeriodic63`
- `renderReminderPanel`
- `renderStats`
- `renderTc55`
- `renderTodoReminders67`
- `renderTodos`
- `renderTus51`
- `reopen79`
- `reopenCutoff65`
- `repairRows79`
- `rescheduleReminder`
- `restore`
- `results`
- `resume149`
- `rollover`
- `rolloverTodos67`
- `roundAuto28`
- `row`
- `schedule`
- `scheduleDetails`
- `scheduleEditor`
- `scheduledLine62`
- `scrollNotes90`
- `searchField80`
- `searchPopup`
- `searchableChoice`
- `section`
- `separator88`
- `setIcon`
- `setTimerText161`
- `settings67`
- `settle`
- `setup81`
- `setupAccent`
- `setupAppearance`
- `setupCalendarTasks91`
- `setupDate72`
- `setupSectionOrder`
- `setupWarnings86`
- `shades`
- `shiftDate`
- `show`
- `size41`
- `snapshot`
- `snapshot38`
- `solutionDialog41`
- `sortedTypes`
- `starButton`
- `status81`
- `statusRank154`
- `step`
- `sticky55`
- `storage41`
- `storePending`
- `suggest`
- `summarySignature71`
- `surveyMap55`
- `switchTab`
- `sync`
- `table`
- `table81`
- `taskGroups42`
- `taskParts`
- `tcCert215`
- `tcCertSuggest23`
- `tcColor55`
- `tcDate55`
- `tcDue55`
- `tcEarliest55`
- `tcEquipment77`
- `tcEvents60`
- `tcManual210`
- `tcSort23`
- `tcUnits55`
- `theme`
- `tick`
- `todoEditor`
- `todoList`
- `toggleFavorite`
- `toggleWorkPanel`
- `totalFor`
- `troubleshooting41`
- `tusAgenda51`
- `tusDue51`
- `tusFurnaces51`
- `tusRecord51`
- `typeEditor`
- `typeOf`
- `upcoming97`
- `update`
- `updateDay`
- `updateRecovery`
- `validDays67`
- `validate95`
- `viewMedia`
- `visibility`
- `visibleDirectoryChanges68`
- `visiblePages`
- `visit`
- `warning86`
- `weekStart59`
- `weekday43`
- `weeklyReset59`
- `workHistory`
- `workOrderField126`
- `workPhotoButton30`
- `workPhotoKey30`
- `workPhotoRead30`

## Master UI component API (165)
Use `masterUI()` for the shared component object. Existing action, iconAction, makeDialog, maintenanceHeader80, searchField80 and actionRow80 remain compatibility entry points and delegate to it. Header(node,...classes) applies the existing section header style; actionGroup(extra) preserves the existing row class; separator(className) preserves specialized separator styling. Existing To-Do header and controller separators migrated. New components should use these entry points rather than duplicate markup. Specialized layouts and popup normalization remain unchanged. No new icons or CSS values.


## Master palette and typography (166)
Use the following root tokens for new CSS. Existing theme-dependent --accent, --panel, --surface, --muted and --line remain preferred for theme-aware components. Do not merge distinct colors or change specialized layouts without visual review. Existing inline JS/SVG styles remain unchanged.

- `--master-align-center`: `center`
- `--master-align-left`: `left`
- `--master-align-right`: `right`
- `--master-color-backdrop`: `#0009`
- `--master-color-black`: `#000`
- `--master-color-blue-muted`: `#267ca8`
- `--master-color-cyan`: `#38d5f5`
- `--master-color-danger`: `#ef4444`
- `--master-color-danger-bright`: `#ff4444`
- `--master-color-danger-light`: `#ff5555`
- `--master-color-delete`: `#ff4545`
- `--master-color-gold`: `#e8c547`
- `--master-color-gray`: `#666`
- `--master-color-gray-light`: `#aaa`
- `--master-color-gray-overlay`: `#7775`
- `--master-color-howmet-blue`: `#009cde`
- `--master-color-ink`: `#111`
- `--master-color-ink-dark`: `#161616`
- `--master-color-link-blue`: `#389bff`
- `--master-color-panel-dark`: `#222225`
- `--master-color-panel-slate`: `#292e33`
- `--master-color-surface-dark`: `#101012`
- `--master-color-white`: `#fff`
- `--master-color-yellow`: `#ffda32`
- `--master-color-yellow-bright`: `#ffdd00`
- `--master-font-10`: `10px`
- `--master-font-11`: `11px`
- `--master-font-12`: `12px`
- `--master-font-13`: `13px`
- `--master-font-14`: `14px`
- `--master-font-15`: `15px`
- `--master-font-16`: `16px`
- `--master-font-18`: `18px`
- `--master-font-19`: `19px`
- `--master-font-20`: `20px`
- `--master-font-22`: `22px`
- `--master-font-24`: `24px`
- `--master-font-25`: `25px`
- `--master-font-26`: `26px`
- `--master-font-28`: `28px`
- `--master-font-36`: `36px`
- `--master-weight-bold`: `700`
- `--master-weight-medium`: `500`
- `--master-weight-semibold`: `600`

## V167 semantic colors and layout
Use `--accent` for adjustable accent actions and checked controls; `--master-color-howmet-blue` is a palette reference only. `--master-color-completed` is fixed green, used by `--status-completed`. Keep held and danger colors independent. Shared grid templates: `--master-grid-directory-actions`, `--master-grid-directory-single`, `--master-grid-summary`. Preserve specialized table layouts.

## V168 forms and validation
Use `masterUI().field`, `choice`, `configureField` and `valid` for shared field construction and native form validation. Existing field/choice wrappers delegate to the master. Combustion input construction uses configureField with measurement=true, preserving text keyboard and existing numeric conversion. Keep custom date picker and domain-specific validation unchanged. Do not introduce new required fields or numeric limits without approval.

## V169 functional references
`MasterFunctions` centralizes existing roundLabor, taskRank, shiftDate and formatDate implementations. Legacy wrappers remain compatible. Date shifting continues to use local day formatting. Existing minimum 15-minute automatic rounding is preserved. Storage save, attachment transactions, task transitions and scheduling policies remain unchanged; use existing save(), mediaFor(), dbOp(), pickAttachment(), due67() and status81() rather than duplicating them.

## V170 final audit and future build rules
All 22 inline scripts and service worker pass Node syntax checks; 71 stylesheet blocks pass top-level parsing; all referenced master CSS tokens have definitions. Eight isolated functional assertions passed (labor, task ranking, leap-year month shift and date formatting). Browser launch timed out; live navigation, visual, storage and PWA regression tests remain required. No application logic changed from V169.
For future builds, reuse MasterIcons, masterUI(), MasterFunctions and semantic CSS tokens; use --accent for adjustable accent, not fixed Howmet blue. Preserve fixed status colors and specialized layouts. Document exceptions and test affected pages before deployment.

## Authoritative implementation and Work Log panel policy
Update existing master components or original implementations in place. Remove superseded code only after dependency checks; do not stack version-specific overrides. Keep this reference current. Work Log panel state (`workPanel`) initializes empty; To-Do List and Reminders open through their existing buttons. Rendering and rollover must not select a panel. Existing to-do persistence and reminder behavior are unchanged.

## Observer processing policy
Icon enhancement ignores text-only mutations outside buttons and removal-only changes outside buttons; newly inserted elements and button label changes retain existing enhancement behavior. Native keyboard normalization scans only inserted element subtrees, changed input attributes and the focused control, with a full initial scan. Preserve native keyboard semantics. Backup and rollover timers remain unchanged. Other layout observers remain pending measured browser profiling. No new observers or override layers.

## Media resource lifecycle
The existing viewMedia implementation owns one object URL at a time. Remove the old viewer and revoke its URL before creating the next; revoke the current URL on close. Keep stored blobs, image fallback, compression, attachment transactions and backup formats unchanged. Storage cache redesign requires live regression testing.

## Calendar and search processing
Calendar rendering builds a Set of occurrence dates per schedule for membership checks and reuses the furnace list within each render. Search suggestions deduplicate, filter, then sort matching values before the existing 30-result limit; exact-match creation checks still use the full unique list. Keep recurrence rules, ordering, persistence and navigation unchanged. No persistent cache or override layer.

## Legacy implementation cleanup
Keep the single current renderDirectories implementation. Removed its shadowed original and unreferenced editJobNotes, reminderButton, renderTodoReminders67 and pmReminders66 functions. Preserve stored reminder migration data and active task, directory and calendar logic. Check references and scope before deleting further legacy functions; identical names in separate scopes are not duplicates.

## Optimization release audit
V176 preserves V175 runtime logic except version identifiers. Compared with V171: identical stylesheet blocks and manifest/icon assets; 22 scripts, 13 observer registrations and 3 repeating timers retained. Main HTML reduced by 3,911 bytes. All inline scripts and service worker pass Node syntax checks. Removed legacy definitions remain absent; one renderDirectories definition remains. No live browser performance or storage regression measurements completed. Validate startup, manual panels, timer rollover, media navigation, search, calendar, directory, backup and update on device before adoption.

## V2.0.177 startup reliability
Existing popup layout recognizes action rows before wrapping actions. Structural layout observers ignore text-only changes. No new observers or navigation overrides. Runtime startup and phone regression testing remain required.

## V2.0.179 startup and diagnostics
MasterIcons must initialize before first setIcon call. MasterDiagnostics is the independent early error handler, bounded to 50 entries in a separate localStorage key. No polling or observers. Emergency controls intentionally independent of main UI. Settings exposes log. Error messages may contain contextual information; review before sharing.

## V2.0.180 checkbox reference
Standard checkboxes use the single global input[type=checkbox] rule with explicit WebKit appearance reset, border-box sizing and accent fill/border when checked. To-do and notification rows inherit this rule; larger Settings controls retain their intentional dimensions. Removed duplicate checkbox rules. No state or notification logic changes.

## Startup performance diagnostics (V181)
The existing MasterDiagnostics stage tracker records elapsed time between script stages and DOM readiness using performance.now(). Reports include session-only startup timings; no new polling, persistent timing storage or observers. Timings include intervening parsing and are not isolated function benchmarks. Keep MasterIcons before its first startup use.

## V2.0.182 - Lazy History rendering
The existing refreshViews history renderer creates date headers immediately and builds each date content on its first open (native details toggle). Content remains mounted until the next normal history refresh. No persistent cache, startup reorder, or storage changes. Verify nested History navigation, search, and PDF export on device.

## V2.0.183 — Storage efficiency
The existing save operation reads the persisted record once and passes that exact snapshot to recordDirectory92 for directory change tracking, then compares it against the serialized updated state. No persistent cache, schema changes, or deferred writes. Preserve synchronous save failure reporting and maintenance-saved notification. Live device testing remains required.

## Cache lifecycle (V2.0.184)
The existing service worker owns maintenance-v2.0.<number>-beta caches. Activation removes only obsolete caches matching that version series. Preserve unrelated caches, offline shell precaching, normal worker activation and record storage. Do not force activation or reload while work is active. Cache cleanup is origin-wide within this version namespace; separate deployments should use distinct namespaces if hosted on the same origin.

## V2.0.185 regression audit
Release candidate: V184 application logic unchanged; version and cache identifiers updated. All 23 inline scripts and service worker pass Node syntax checks. MasterIcons declaration precedes initial setIcon call; Work Log panel defaults closed. Browser regression attempt blocked by environment administrator (local HTTP navigation); live startup, navigation, storage, offline updates and performance remain unverified. Do not treat static checks as runtime validation. Preserve V179 initialization order and permanent diagnostics.

## V2.0.186 History layout
Existing history week flex and range rules apply regardless of mounted directory location. History duration is a flexible child of the existing history action row, alongside existing reopen and photo controls; wrap on narrow screens. No storage or calculation changes.

### V2.0.187 — Navigation profiling
Existing MasterDiagnostics records the latest 50 successful synchronous top-level navigation durations in session memory, including the existing Library wrapper. Reports include navigationTimings. No timers, observers or persistent performance storage added. Timings exclude deferred rendering, browser paint and asynchronous work; not end-to-end latency. Preserve initialization order.

## V2.0.188 media rendering lifecycle
Existing viewMedia fallback callbacks must only update connected viewer elements while their dialog is open. Detached photo elements must not receive late data URLs or error replacements. No change to attachment storage or image quality.

## V2.0.189 History filtering
Use the existing historyJobs82 reference. Reject nonmatching breakdown records first; skip jobFields when no text query exists or work order already matches. No persistent search index or storage changes.

## V2.0.190 storage capacity
Existing storage41 displays browser-origin quota usage and available capacity when valid, with advisory warnings at 80% and 95%. Missing or rejected estimates must not prevent storage detail rendering. No polling, automatic deletion, storage schema or save changes. Estimates are not device free space.


### V191 — Save lifecycle ownership
The primary initialization owns pagehide and hidden visibilitychange saves, including rollover before save. Removed the redundant standalone startup script 19 registrations. Keep distinct visible-state handlers for backup, day updates and notifications. Do not register duplicate lifecycle saves. Browser event ordering and device behavior require live regression testing.

## V2.0.192 — Optimization release audit
V191 application logic retained. All 22 inline scripts and service worker passed Node syntax checks; MasterIcons declaration precedes first setIcon occurrence. Manifest parsed and shell files present. Browser smoke test timed out; device startup, navigation, save lifecycle, offline behavior and performance remain unverified. No new runtime changes beyond version/cache identifiers.

## V2.0.193 — Backup retention
Automatic backup lifecycle uses configurable 7 daily, 4 weekly, 3 monthly copies by default; newest first, non-date keys protected. Cleanup only after committed snapshot readback and structural validation. Storage groups separate daily and recovery backups. No live record or media deletion. Retention uses distinct weekly/monthly buckets among older unselected copies.

## V2.0.196 — Storage calculation efficiency
V194 and V195 were investigations only; V193 is the runtime baseline. Existing storage41 computes each backup size once per refresh and reuses it for totals and rows. Refresh-local owner maps preserve first-match semantics for part and work attachments. No persistent cache, schema, retention or deletion changes.

### V197 — Backup export lifecycle
The authoritative export38 function reads one attachment at a time and builds JSON from Blob sections rather than concurrent Base64 conversion and a monolithic JSON string. Preserve attachments38 schema, order, metadata and full image bytes. Existing download helper and restore path remain unchanged. No internal backup format changes.

## V198 backup verification
Automatic backup success date is saved only after readback validates record structure, exact serialized records, attachment count, metadata and nonzero matching blob sizes. Failed verification or status save blocks retention cleanup and allows retry. Blob bytes are not hashed; full device restoration remains to be tested.

## V2.0.199 — Storage release audit
V198 runtime logic retained; version and service worker cache updated. Source review confirms readback precedes success marker and retention cleanup, non-date recovery keys excluded, and sequential JSON export retained. All 22 inline scripts and service worker syntax checked; manifest parsed. Retention buckets may overlap calendar periods across tiers; no change to existing policy. Full restoration, browser quota behavior and device performance remain unverified. No shared attachment migration or compression enabled. Export an external backup before deployment.

## V2.0.200 — Master architecture audit
V199 runtime logic retained; version and cache identifiers updated. Source inventory confirms one declaration each of MasterDiagnostics, MasterFunctions, MasterIcons and masterUI. All 22 inline scripts and service worker passed Node syntax checks; manifest parsed and icon files present. Repeated function names require scope-aware analysis before removal; no functions removed based on name matching alone. Preserve existing initialization order, backup lifecycle and combustion logic. Live browser and performance validation remain pending.

## V2.0.201 — Directory rendering
Group entries by assigned category in one pass per refresh; evaluate search text only for nonempty queries. Temporary maps only; preserve category order, Other fallback, sorting and controls.

## V2.0.202 — Calendar refresh
Calendar grid groups TUS, TC removal, annual and periodic event colors by date once per render, preserving category order and duplicate dots. Selected-day agenda retains existing event helpers. Today is captured once per refresh. Forecast and recurrence rules unchanged. No persistent cache.

### V2.0.203 — Timer refresh
The existing 500 ms timer refresh calculates only active-date totals and active-job duration; totals are reused per filtered/unfiltered type within each tick. Existing rollover, visibility, Work Log tick and save behavior remain unchanged. No persistent cache.

## V2.0.204 — Combustion rendering
Reuse calculated burner results within each render and comparison mode; no persistent cache, formula or profile changes. Burner diagram consumes existing results.


### V2.0.205 — Search efficiency
Part suggestions stop scanning after six matches in original directory order. Equipment suggestions select the highest ranked match in one pass, preserving exact/suffix priority, shortest length and first-entry tie order. No persistent search index.

## V2.0.206 — Dead code audit
Removed three unreferenced legacy function declarations: groupEditor42, typeEditor and troubleshooting41. Whole-source identifier scan found no callers. Retained CSS and shared helpers pending runtime coverage; no layout, storage or formula changes. All inline scripts and service worker passed syntax checks. Live regression testing pending.

## V2.0.207 — Responsiveness release audit
V206 runtime logic retained; version and service worker cache identifiers updated. All 22 inline scripts and service worker passed Node syntax checks; manifest parsed and icon files present. Single declarations of MasterIcons, MasterFunctions, MasterDiagnostics and masterUI confirmed. Removed legacy identifiers remain absent. Live browser regression, performance and restoration testing remain pending. Export an external backup before deployment.


## V2.0.208 — Navigation and popup header reset
- Existing master popup padding is shared with the sticky title background extension, covering the exposed top gap without moving the title.
- On a different bottom navigation tab, close open dialogs (confirm before closing dialogs with editable controls), dismiss native popovers, reset Work Log auxiliary panels, clear shared expansion sets and collapse native details before and after rendering. Existing Library path restoration remains in the navigation wrapper. Same-tab interaction is not reset. Task-card collapse preferences, timers and measurement data remain unchanged.
- Static syntax and archive checks only; device scrolling and navigation regression testing required.

## V2.0.209 — Background lifecycle
Existing automatic backup and weekly reset polling skip hidden documents; existing visibilitychange handlers immediately check on return. Startup checks, in-flight operations, save semantics and retention remain unchanged. Background execution is not guaranteed by mobile browsers.

## V2.0.210 — Photo memory lifecycle
Existing compressPhoto releases the temporary canvas backing buffer and decoded image source after encoding completes or fails. Original quality bypass, compression settings, validation decode and storage remain unchanged. Static checks only; device memory and photo save testing pending.

## V2.0.211 — Navigation scroll lifecycle
Removed the superseded per-tab scroll restoration wrapper and its map. Base navigation scrolls after rendering; the existing global reset also scrolls after collapsing details on changed tabs. Library internal path scroll restoration remains unchanged. No new timers or observers. Static validation only; device testing pending.

## V2.0.212 — Shared UI consolidation
Removed the duplicate Parts popup button factory; existing action delegates to Master UI button with identical type, click and icon behavior. Standard action rows in Parts, history tools and duration editing use Master UI actionGroup. Specialized dialog lifecycle and layout rows retained. No data schema or styling changes. Static validation only; live device testing pending.

## V2.0.213 — CSS redundancy audit
Removed seven earlier identical document-head CSS rules, retaining their final occurrences for disabled buttons, hidden elements, popup backdrop, breakdown status, icon sizing, keyboard spacing and history management padding. Retained equipment/task color cascade and separate print-report CSS. No JavaScript logic or data schema changes. Static checks only; live visual regression pending.

## V2.0.214 — Offline and update reliability
Existing service worker fetch handler now limits interception to its registration scope, rather than the entire origin. Offline navigation falls back to the cached root if index.html is unavailable. Existing atomic precache, waiting-worker activation, scoped cache cleanup and update UI retained. No storage schema changes. Static checks only; offline and update lifecycle device testing pending.


## V2.0.215 — Final optimization release audit
V214 runtime logic retained; updated application, diagnostics and service worker cache version identifiers. All 22 inline scripts and service worker passed Node syntax validation; manifest parsed and referenced icons present. Byte comparison confirms only version strings changed in runtime files, with unchanged icons and manifest. Attempted Chromium smoke test was blocked by environment policy (ERR_BLOCKED_BY_ADMINISTRATOR); live navigation, offline startup, update, photo, backup/restore and performance regression tests remain pending. Export an external backup before deployment.

## V216 — Library performance baseline
Master Diagnostics now retains the latest 50 synchronous Library timing samples in session memory: equipment directory, parts directory, scheduled task draw and internal navigation paint. Visible means Library tab active and document not hidden; it does not imply a particular section is expanded. Clear also resets these samples. Reopen diagnostics to refresh the snapshot. No polling, new observers, persistent timing writes or rendering behavior changes. These timings exclude asynchronous work and browser paint.


## V2.0.217 — Library rendering reuse
Existing switchTab and renderLibrary cooperate to reuse the scheduled-task DOM on navigation only when date, schedule/type contents, data owner and individual schedule identities match, the cached body remains connected, and search and past-month filter are inactive. Explicit edits still rebuild normally. Other Library sections retain conservative revision invalidation. No persistent cache or new timers. Diagnostics records reuse as a skipped render (0 ms, not measured page latency). Device regression pending.

## V2.0.218 — Scheduled month lazy rendering
Existing renderLibrary month dropdown toggle populates task cards only on first expansion, or immediately for initially open/search-result months. Cards remain mounted until normal redraw; existing V217 cache, edit/delete handlers and navigation collapse retained. Expansion timings use existing Master Diagnostics. No new timers, observers or persistent storage. Static validation only; device testing pending.


## V2.0.219 — Equipment directory lazy category rendering
The existing renderDirectories/show implementation creates equipment category headers immediately and populates rows and category actions once on expansion. Open categories and search results populate immediately; closed categories defer sorting and attachment button lookups. Subsequent expansions reuse rows until the normal directory rebuild. Parts behavior is unchanged. Expansion timing uses MasterDiagnostics.library; no new timers or storage. Directory PDF export remains data-backed. Static validation only; device timing and regression testing pending.

## V2.0.220 — Parts brand lazy rendering
Extend existing renderDirectories category population to Parts brands. Closed brands defer subcategory and part rows, linked equipment and attachment controls until first expansion. Initially open brands and search results populate immediately. Reuse mounted rows until normal redraw. Record Parts brand expansion using existing Master Diagnostics. No new timers, observers or storage. Static validation only; device testing pending.


## V2.0.221 — Library search efficiency
Existing scheduled-task draw normalizes the query and current month once, filters before stable date sorting, skips search-text construction for empty search, and resolves task type once per candidate. Existing scheduled-task and equipment/parts input handlers skip redraws when the normalized query is unchanged; explicit edits and clears still redraw. No debounce, new timers, persistent indexes or storage changes. Static checks only; device timing pending.

## V2.0.222 — TC certificate history loading
Existing renderTc55 defers TC/SAT history row construction until the history dropdown opens, retaining populated rows until normal redraw. Initially open histories populate immediately. TC sort keys are computed once per filtered equipment record rather than repeatedly in the comparator. Current serial/certificate fields and due dates remain eager; combustion calculations and storage are unchanged. No timers or persistent indexes added. Static validation only; device testing pending.

## V2.0.223 — Library memory lifecycle
Existing master navigation releases generated scheduled-month cards, equipment category rows, Parts brand contents and TC/SAT history rows when leaving Library after dialog protection and dropdown reset. Headers, source records and lazy population closures remain; subsequent expansion regenerates content. Within-page repeated expansions retain existing content. Existing Master Diagnostics records release duration. No new timers, observers or storage changes. Static validation only; device memory and runtime testing pending.


## V2.0.224 — Large database algorithm benchmark
No runtime changes beyond version/cache. Extracted existing directory grouping loop and partKey from V223; tested synthetic Parts records across 50 brands in Node, 12 iterations per query, first two excluded, upper median milliseconds. Counts checked against independent filter. Results (records, query, matches, ms):
```
1000 "" 1000 0.79
1000 "pn123" 1 0.68
1000 "no-match" 0 0.50
10000 "" 10000 1.94
10000 "pn123" 11 4.24
10000 "no-match" 0 4.27
50000 "" 50000 12.60
50000 "pn123" 111 27.54
50000 "no-match" 0 28.21
```
This is not DOM, device, storage or end-to-end timing. Chromium headless startup timed out; live testing remains pending. No production records modified.


## V2.0.225 — Final Library performance static audit
Retain V224 runtime behavior; update application and cache versions only. Inspected scheduled-task reuse, lazy equipment/Parts and certificate history rendering, and navigation release hooks. All 22 inline scripts and service worker passed Node syntax validation; manifest icons present. Runtime files match V224 except version identifiers; icons and manifest unchanged. Controller directory still eagerly constructs parameter rows, a candidate for future optimization. No end-to-end device timings or runtime regression results established; validate navigation, search, edit refresh, lazy expansion after exit, and backup/restore on device before further optimization.


## V2.0.226 — Controller parameter lazy rendering
Existing controller draw builds setup headers immediately and parameter rows on first expansion, including existing history highlighting. Reuses populated rows until redraw or Library exit through the existing releaseLibraryContent hook. Records expansion timing in Master Diagnostics. Edit dialogs, verification, TUS requirements, PDF export and saved data unchanged. Static validation only; device timing and runtime regression pending.


## V2.0.227 — Combustion initial interface lazy rendering
Existing Library navigation paint invokes the selected furnace calculator population hook before processing nested details. Eight calculator interfaces no longer draw at startup; first furnace entry draws and records timing in Master Diagnostics. Existing draft initialization, formulas, saved records and subsequent calculator navigation are unchanged. Mounted calculator content is retained to preserve unsaved inputs and selected views. No new timers or observers. Static validation only; device timing and runtime testing pending.


## V2.0.228 — Deferred warning-setting directory refresh
Warning settings save invalidates the existing Library stamp and clears generated TUS, TC, DFRT, CSI and periodic directory bodies instead of rendering them in Settings. Existing Library entry and directory toggle handlers rebuild on demand. Reminder refresh remains immediate. No data schema or timer changes.


## V2.0.229 — Library navigation efficiency
- Existing navigation eligibility resolves the direct Library section through parent traversal instead of repeatedly querying all sections. Mounted stage content remains handled by the existing eligibleIn routing policy.
- Restore clears Parts search only when nonempty, avoiding redundant input events. Existing navigation reset, drafts, and data schema retained.
- Static syntax and package validation only; device timings and regression testing pending.


## V2.0.230 — Final Library performance static audit
Preserve V229 runtime behavior; update application and service worker version identifiers only. All inline JavaScript blocks and service worker passed Node syntax validation; manifest icon files present. No new timers, observers, storage changes or rendering logic. Device validation remains pending: Library entry and exit, lazy expansion and regeneration, search and edits, controller and combustion drafts, offline startup and backup restoration. No measured device speed improvement claimed.


## V2.0.231 — Work Log timer rendering
Initialize task duration text during existing render, including when no timer runs. Existing tick updates only the active task on the selected date, retaining rollover and render on settlement. No changes to elapsed time, rounding, persistence, interval cadence or data schema. Static validation and isolated timer tests; device regression pending.


## V2.0.232 — Summary rendering efficiency
Reuse the filtered directory changes list in the existing shared details and directoryChangesView92 functions, avoiding a second filter pass. Resolve the Summary date once per refresh for consistent rendering and button state. Existing history callers retain default behavior. No changes to timers, storage, layout or calculations. Static validation only; device performance pending.


### V2.0.233 — Calendar rendering
Monthly reminder dots use a temporary date-to-color map in renderCalendar, preserving schedule order and duplicate colors. Agenda membership and recurrence generation are unchanged. PM agenda due date is calculated once per row. No persistent cache or new timers. Static syntax and isolated lookup equivalence validation only; device testing pending.


### V2.0.234 — History rendering
The existing shared details function filters History jobs once and reuses the same array for labor totals and task rows. historyTotal82 accepts an optional already-filtered array; other callers retain default filtering. No persistent cache, data schema, timer or layout changes. Static validation only; device testing pending.


### V2.0.235 — Automatic saving efficiency
Existing autoSummary71 only computes a summary signature when the stored suppression value is a string. JSON signatures are always strings; absent or non-string values cannot match. Existing snapshot generation, storage comparison, writes, failure handling and directory tracking remain unchanged. No new cache or timers. Static and isolated condition equivalence validation; device testing pending.


### V2.0.236 — Startup directory reconciliation
Existing initDirectories builds a temporary first-match part-key map after migrations and normalization, replacing repeated linear part lookups during historical equipment association reconciliation. Duplicate keys retain first-match behavior. Existing migrations, saving, association order and data schema unchanged. Static validation and isolated lookup equivalence tests; device timing pending.


### V2.0.237 — Attachment memory cleanup
Existing compressPhoto cleanup now covers decode, canvas setup, drawing and encoding failures; temporary canvas dimensions reset and image source removed before URL revocation. Existing storePending validation and namePhotos93 preview closure explicitly clear image sources. No changes to quality, attachment storage, data schema or timers. Static validation; device memory and photo workflow testing pending.


### V2.0.238 — Final performance static audit
Preserve V237 runtime logic; update application and service worker version identifiers only. All inline scripts and service worker pass Node syntax checks; manifest icon dimensions and archive integrity verified. No new runtime logic, storage changes, timers or observers. Device regression and performance measurements remain pending, including timer rollover, Summary and History totals, Calendar reminders, autosave, startup, Library navigation, photo workflows and offline updates.


### V2.0.239 — Master Diagnostics
Existing MasterDiagnostics now summarizes bounded navigation samples and visible Library samples by area, with count, average, slowest and latest synchronous milliseconds. Refresh before Copy/Export. Separate Clear errors and Clear timings controls; retain startup timings until reload. No new listeners, timers, observers, persistent fields or measurement hooks. Timings are not paint latency. Static validation and isolated aggregation test; device testing pending.

### V2.0.240 Beta — Navigation frame estimates
Master Diagnostics retains separate synchronous navigation and double requestAnimationFrame estimates, bounded to 50 samples each. Only changed-page navigation schedules frame measurement. Superseded navigation, hidden document and Clear timings invalidate pending samples. Frame estimates include browser scheduling delay and are not verified paint or touch latency. Copy/export include frame summary and raw samples. No recurring timer or persistent performance storage.


### V2.0.241 Beta — Touch responsiveness
Page Layout and section reorder pointer handlers update only the previous and new drag highlight when the target changes, instead of scanning all rows on every pointer move. Section drag resets its temporary highlight on pointer down. Existing reorder, cancellation, scrolling and persistence behavior retained. Static validation only; device touch testing pending.

### V2.0.242 Beta — Large database scalability
When reconstructing a missing Parts directory from historical jobs, use a temporary normalized part-key Map. Preserve first-record selection, insertion order, category assignment and equipment association logic. Normal part entry reuses the located record rather than scanning again. No persistent index or schema change. Static syntax and package checks only; live migration and performance not verified.

### V2.0.243 Beta — Storage efficiency
Storage Management computes totals as before, but constructs attachment and backup action rows only when their category is open. Previously open categories populate immediately on refresh. Rows are retained until the next storage refresh; no persistent cache, schema, deletion or backup format changes. Static syntax and package validation only; live device testing pending.

### V2.0.244 — Restore reliability
Before replacing records, read back the recovery snapshot and compare record JSON, attachment count, metadata and blob sizes. Abort the media transaction if the staged attachment count differs from the imported count, before writing localStorage. Single-record database reads use readonly transactions. Backup schema unchanged. Byte-level hashes and live cross-storage crash recovery are not verified.


## V2.0.245 — Attachment deduplication design checkpoint
Reviewed IndexedDB v1 media/backups stores, automatic backup readback, retention and JSON export. Backups embed complete media blobs. No runtime deduplication or schema migration in this release. Future design: content-addressed SHA-256 blob store, atomic snapshot/reference writes, hydration for legacy export/restore, retain recovery snapshots, garbage collect only unreferenced blobs after verified commit. Require migration, quota failure, interrupted transaction, retention and legacy restore tests before enabling. Browser physical blob sharing is unknown; logical duplicate bytes are not measured disk savings.


### V2.0.246 Beta — Error recovery
- Existing save failure handler reports operation and exception name through Master Diagnostics, retaining the backup warning and false return. No record contents included.
- Restore baseline initialization catches storage write failures, restores in-memory baseline and tracking flags, and reports failure without interrupting subsequent startup statements.
- No storage schema, backup format, timer or observer changes. Static syntax and package validation only; device and failure-injection tests pending.

### V2.0.247 Beta — Browser compatibility
All 14 UUID creation sites use the shared maintenanceUUID function. Prefer native crypto.randomUUID; fall back to cryptographically secure getRandomValues with RFC 4122 version 4 and variant bits. No insecure random fallback, storage migration, or UI changes. Static checks and isolated UUID tests only; live Android/iPhone validation pending.

### V2.0.248 Beta — Final static stability checkpoint
Version and cache identifiers updated only; runtime logic unchanged from V247. All inline scripts and service worker syntax checked, manifest icon dimensions and precache paths verified. Attachment deduplication remains design-only. Live device, backup restoration, failure injection and performance regression tests remain pending.


### V2.0.249 Beta — Regression audit checkpoint
Baseline: uploaded V248. Runtime unchanged except version/cache identifiers. All 22 inline scripts and service worker passed Node syntax checks. Initial HTML before first script: 125 IDs, no duplicates. 17 isolated assertions passed for shared labor rounding (5), task ranking (3), date shifting (4), and part quantity normalization (5). These are not end-to-end tests.
Pending release gates: Work Log start/pause/hold/resume/rollover; Summary save and History edit/reopen totals; Library navigation and search; recurring PM calendar and agenda; combustion calculation reference cases and controller records; photo/document add/view/delete; database integrity; backup export and restoration in disposable test storage, quota and interruption failure tests; Android/iPhone offline updates and performance diagnostics. Attachment deduplication remains design-only. No stable designation until critical gates pass. Next V250 Master Reference compliance audit.


### V2.0.250 Beta — Master Reference compliance checkpoint
Corrected outdated document title and checkbox contract to match the existing adjustable accent standard. Removed one redundant root --checked-fill declaration; the earlier identical root declaration remains authoritative. Source inventory: 71 style blocks, repeated named functions require scope-aware analysis before removal. No broad cascade consolidation or functional changes attempted. Static syntax and package validation only; full visual compliance and device regression remain pending. Next V251 database integrity checker (read-only first).


## V2.0.251 — Read-only database integrity inspection
Settings > Diagnostics > Check database integrity. Inspect in-memory day/task records and fresh read-only media records. Report missing/repeated IDs, invalid durations, unmatched active timer, missing association metadata and missing/empty blobs. No repair, writes or deletion. Findings are advisory; repeated task IDs may require review. Display first 100 findings. Does not validate attachment ownership, binary hashes, saved-day snapshots or backup contents. Device testing pending.

## V2.0.252 — Backup integrity inspection
Settings → Diagnostics → Check backup integrity reads the backups store and reuses validate95 for record structure, checking binary attachment presence, identifiers and metadata. No writes, restoration, hashing or migration. First 100 backup results displayed, first five findings per backup; all backups counted. Live restoration and device tests remain required.

## V2.0.253 — Restoration risk review and test gate
Runtime unchanged except version identifiers. Restore writes localStorage inside an IndexedDB media transaction; these stores are not atomic together. A crash between the localStorage write and transaction completion may leave inconsistent records and attachments. Recovery snapshot readback precedes mutation; catch attempts rollback of localStorage, but rollback itself can fail. Do not claim crash safety.
Required tests in disposable origin/storage only: valid legacy and current backup round trip; malformed records and duplicate attachment IDs rejected; empty attachment rejected; recovery snapshot write/readback failure leaves original data intact; quota failure during localStorage write aborts media transaction; media transaction abort after record write restores original records; simulated termination between stores and restart; compare original/restored records and attachment bytes; verify recovery snapshot remains accessible. Never run destructive tests on production records. All live and fault-injection tests pending. Shared attachment storage remains gated on recovery validation.

## V2.0.254 — Isolated attachment deduplication prototype
Node-only in-memory prototype tested with synthetic bytes: SHA-256 content keys, independent attachment IDs and backup references, changed content, duplicate backup rejection, reference-aware deletion, missing/corrupt content rejection and byte-for-byte restoration. Ten assertions passed. Prototype is not integrated into the application; no migration or runtime change except version identifiers. No IndexedDB atomicity, quota, crash, concurrency or device testing performed. Recovery validation remains a gate before shared storage integration.

## V2.0.255 — Isolated persistent attachment prototype
Standalone HTML test uses a uniquely named IndexedDB database, atomic pool/backup transactions, SHA-256 verification, reference-aware deletion, duplicate and explicit abort rollback tests, close/reopen test and cleanup. Chromium execution timed out; no browser assertions verified. Not integrated; production storage unchanged. Recovery gate remains open.

## V2.0.256 — Retention validation checkpoint
Six isolated assertions against production retentionPlan193: expected count, recovery/non-date exclusion, newest daily protection, short history, order independence and generous limits. Existing retention policy and runtime unchanged except version identifiers. Chromium retry of V255 timed out; persistent reference protection and rollback remain unverified. No shared storage integration or migration.

## V2.0.257 — Synthetic History search benchmark
Production runtime unchanged except version identifiers. Extracted jobFields and historyJobs82 directly from source; synthetic modern task records, 20 per day, 10% matching, 25 runs per size with count assertions. Node elapsed milliseconds (median, empirical 95th percentile):
1000 0.198 1.220
10000 0.692 1.284
50000 3.180 4.950
No DOM, browser, storage, legacy records, or long-duration memory tests. Live performance and restoration gates remain open.


## V2.0.258 — Release readiness audit
Runtime unchanged except version/cache identifiers. Release status: Beta, not Stable. Prior isolated tests and static checks do not establish end-to-end reliability. Blocking gates: disposable-storage backup round trip with byte comparison; failure injection and restart across localStorage/IndexedDB restore boundary; Android/iPhone task, timer, History, calendar, Library, attachment and offline update regression; combustion reference validation; live performance and visual Master Reference compliance. Shared attachment prototype browser execution remains unverified and production integration is disabled. Keep existing backup format and retention; no migration. Before stable designation, record actual test outcomes and resolve critical failures. Deduplication may remain deferred rather than block a stable release if existing backup reliability passes.


## V2.0.259 — Upcoming intervals
Settings > Upcoming Intervals provides independent 1–90 day due-date visibility ranges for TUS, SAT PROBS, TC, QUENCH, PM, DFRT and CSI. Save selects Custom intervals in Work Log Upcoming; existing global range choices remain available. Unconfigured categories default to 30 days. Overdue records remain eligible subject to category filter. Warning thresholds, recurrence, scheduled dates and calendar forecast unchanged. Uses existing save and master field/action components. Static syntax and isolated range tests only; device testing pending. Release validation environment deferred to next version.

## V260 — Individual PM Upcoming advance
Reuse PM category `lead` (no migration), relabel Upcoming Advance (Days). PM visibility is based on due date and its own lead regardless of global range; overdue remains visible. Zero means due day. Missing or invalid lead defaults to one day. Remove PM from general Upcoming settings; other categories retain existing range behavior. Recurrence, scheduled dates and calendar unchanged. Existing saved general PM interval is ignored.

## V2.0.261 — Summary and Calendar
Summary unfinished task display, total and Summary PDF use MasterFunctions.roundLabor on positive elapsed time; zero, completed and held durations remain unchanged. Live Summary timer refresh uses the same calculation. Raw records and History remain unchanged. Calendar entry resets calDate to local today (including month); browsing within Calendar remains unchanged. No migration.

## V2.0.262 — Completion controls
- Existing complete41 and Solution dialog serve all task types and prior unfinished/held rows. Confirm via blue accent check; cancel leaves task unchanged. Preserve original day and existing held rounded labor; no new task or timer. Solution shown in Summary/History irrespective of breakdown.
- Shared tusSelector262 used by Directory and quick completion. No type label in quick popup; P/I beside furnace name. Previous completion retains its previous mode in history; current record saves chosen mode and date. Cancel does not change mode.
- Live device verification pending.

## V2.0.263 Beta — Static pressure combustion 17/31
Shared static calculator in combustion startup script; independent combustion17 and combustion31 records in existing data/save lifecycle. Lazy directory entry; manual pressure pairs, Testo CSV with explicit selectable pressure channels (see V2.0.264), min/avg/max, index, history and comparison. Port C and flow/target calculations excluded. No verified reference seeded; reference selection and deviation highlighting deferred. Existing combustion models unchanged. Device and backup regression pending.

## V2.0.264 Beta — Testo channel assignment
Replaces fixed 293/936 parser in shared 17/31 calculator. Detects all inches-WC channels, requires distinct explicit air/gas selection, ignores unused channels, remembers named channel selections locally; generic channels never preselected. Saves channel labels and filename with existing stats. Burner selected by its import control. No history migration. Device testing pending.

## V2.0.265 — Testo import and static calculator layout
Uploaded baseline already identifies itself as V264; increment to V265. Shared Testo parser; 15/32 import with explicit channel assignments, optional DA/direct differential, synchronized manual sample or preliminary 95% of 90th percentile UA and gas differential filter. Review required. Calculated differential stored in existing ad field when direct measurement absent; provenance in burner.testo. Static 17/31 use existing condition grid and pressure panels; existing static index and CSV behavior retained. Browser/device validation outstanding.

## V2.0.266 — Combustion measurement layout and Testo import
- Shared Testo label formatter displays meter identifiers, ΔP for generic channels; duplicate identifiers retain a column disambiguator. Existing channel identity and explicit assignment validation remain intact.
- Compact meter rows; import buttons precede pressure panels for existing CSV-enabled calculators (15, 32, 17, 31). Other calculators retain existing import availability.
- Burner pressure inputs render two decimals; underlying imported averages and original CSV remain unchanged.
- Shared low-fire candidate detector uses separated gas percentiles and contiguous stable positive gas/air samples, excluding run edges. Candidate averages are shown before confirmation; missing candidates do not overwrite existing low readings. Requires field CSV validation; pressure alone does not establish actual firing state. Existing high-fire selection and static full-record averages are unchanged.
- Static calculators 17/31 use icon navigation, standardized conditions, optional low UA/UG fields, history and comparison support. Static index remains diagnostic only.
- Clear action at far right clears draft burner measurements and import metadata after confirmation, preserving saved checks, operating conditions and profile.
- New checks offer As found / As left only; historical TUS baseline records are preserved.

## V2.0.267 — Family 1 Tempest continuous firing
One shared implementation for 13/16/22/26/28, independent combustion<number> records/profile using existing save lifecycle. Three rear burners, 100% ratio UA, 0% UA/UG, 100% excess and ratio gas differential. Reference ratios 14:1 and 11:1 editable; no automatic gas flow, heat or adjustment targets. UA airflow is provisional piecewise interpolation of supplied 4442-6 stoichiometric table, no extrapolation. Pressure bars and reference airflow bars, history, table comparison, print and clear. CSV channels dynamically sourced from headers using existing parser/labels; single channel allowed only for new importer; explicit firing point and sample interval, preview min/max/mean, no pulse detection, remember named channels only, optional unassigned channels leave existing values untouched. Raw precision retained, pressure fields display two decimals. Existing firing calculator pressure display also formatted to two decimals. Historical records not seeded. Browser/device and real CSV validation pending; no graph-based sample selection in this beta.

## V2.0.268 — Calculator field isolation
Rename block-scoped static calculator field helper and all its calls to staticCombField to prevent sloppy-script Annex B leakage overwriting the global dialog field helper (different argument order). Tempest helper renamed tempestField for explicit isolation. Existing data, calculations and import behavior unchanged. Historical diagnostics retained. Syntax and scope regression checks performed; live device verification pending.

## V2.0.269 — Tempest theoretical target and shared graph renderer
Replace the Tempest-specific graph renderer with the shared combustionPressureBars renderer extracted from the existing firing calculator. Both use existing c111bar styling, accent fill and reference formatting; measured-only Tempest bars use a labeled display scale, not a target. Shared Tempest calculator adds a fifth target tab using existing c134 layout, independent unsaved UA inputs, import from draft and clear. Piecewise standard 4442-6 airflow interpolation, no extrapolation; theoretical gas differential = 4.8 × (airflow / ratio / 1500)^2, explicitly unvalidated and not adjustment guidance. Existing records, profile and CSV importer unchanged. Syntax checks only; live device and combustion validation pending.


## V2.0.270 Beta — Furnace 310 combustion calculator

Add the Furnace 310 directory entry to the existing shared firing calculator, reusing the six-burner form, graph renderer, history, comparison, print, profile and theoretical gas target calculator. No new duplicate calculator, CSS override or separate persistence layer. Independent `combustion310` state in the existing data/save/backup object; existing profiles and checks unchanged. Shared profile save now requires finite positive reference values (optional UG for six-burner references) and rolls back on save failure.

F310 defaults: North American Tempest 4441-4-ARRH/F (-4-A), six burners, 5250 SCFH nominal firing airflow at 27.7 in. WC UA, 16.4 in. WC air-orifice differential; 8697 plate 558, 558 SCFH natural gas at 3.5 in. WC external gas differential, nominal 0.60 specific gravity, 80°F and 14.397 psia inlet. Default ratio/excess benchmarks 11:1/14:1, editable under Profile; 1000 BTU/SCF heat estimate assumption. UG reference not established. References:
- Fives North American Bulletin 4441 (2006): https://www.thecombustiongroup.co.za/wp-content/uploads/2016/04/4441_bul1.pdf
- Fives North American catalog 4441 performance table (2023): https://www.techritecontrols.com.au/cms/uploads/Techrite-Controls-Product-Fives-North-American-444x-Series--Tempest-Gas-Burner-2589.pdf#page=4
- Fives North American ordering information: https://online.flippingbook.com/view/139515/273/
- Bulletin 8697 table B1: https://fliphtml5.com/sxya/heej/ORIFICE_METERING_SYSTEM_Bulletin_8697/
- 8697 catalog capacity graph: https://online.flippingbook.com/view/139515/1774/

Gas Target Calculator retains shared UA-only, direct ΔP, and UA−DA methods. It estimates airflow as Qref × sqrt(P/Pref), gas flow as estimated airflow / selected ratio, and external gas differential as 3.5 × (estimated gas flow / 558)^2 at the default gas profile. Profile reference values are applied rather than hardcoded in the shared calculation. Blank, zero or invalid target inputs do not produce estimates. For F310, show estimated airflow and gas flow for each mode and compare theoretical differential with current draft gas readings. Above-reference positive inputs are labeled; square-root extrapolation and UA-only airflow are unverified for installed conditions. DA optional; do not label UA−DA as a direct differential. Calculations do not include site-specific gas/air density, chamber pressure, fuel composition or independently measured airflow corrections. No settings are written to furnace controls; target tab inputs are unsaved and independent of recorded pressures. Treat results as theoretical only, not approved operating settings or a commissioning method; verify installed configuration and combustion using approved procedures.

F310 Testo CSV uses the shared firing importer with explicit channel selection, auto high-fire average or manually selected sample, and mode. DA and direct air ΔP optional; UA, UG and gas ΔP assigned to distinct channels. New F310 option keeps derived UA−DA separate from directly measured ΔP. Shared air pressure fields apply to both gas modes; use separate checks when mode conditions differ. Automatic high/low fire selection is preliminary and requires review.

Seed the two supplied historical spreadsheet records only when `combustion310` is absent: 2025-11-17 Default settings and 2026-07-08 As found. HFA/LFA mapped provisionally to high/low UA; HFG treated as gas differential. 2025 ratio HFG blank; temperature, output, DA, direct air ΔP and UG not recorded. Preserve historical LFG pressures in notes because the pressure port is not documented. No invented values. The source image is the user-provided dated spreadsheet photograph.

Validation: 22 inline scripts and service worker passed Node syntax checks; manifest parsed. Isolated shared-calculator execution with simulated DOM passed six-burner initialization, reference values, history seeds, all three target methods at reference pressure, invalid/blank input, import/clear, editable profile ratio, compare, save, F306 profile isolation, and simulated Testo auto-average/manual point with optional DA and independent direct ΔP. Full live browser validation could not run because the configured Chromium binary was unavailable. Mobile rendering, real CSV, end-to-end backup restore and field combustion validation remain pending. Release remains Beta.


## V2.0.271 Beta — DFRT early completion clears scheduled date

Both the DFRT directory's LAST COMPLETED date editor and the Work Log Upcoming completion shortcut use the existing annual-record schema and a single `completeDfrt61` function for a new completion. It records the date and completed furnace in the existing history, advances the family rotation once, saves the last completion and clears the scheduled date and corresponding DFRT reminder state irrespective of whether the test was completed before, on or after the appointment. The due date continues to derive from the last completion and the existing family-specific maintenance policy. Calendar agenda and reminder views read the same scheduled field, so no independent scheduled event is created or deleted. Manually created calendar events remain untouched. Other maintenance types and existing date-correction/validation rules remain unchanged.

No migration of existing records: previously retained scheduled dates cannot be reliably distinguished from intentional next-cycle schedules. To clear an already retained date, open the DFRT family's SCHEDULED DATE editor and select Clear date. Do not alter LAST COMPLETED or advance rotation again. A subsequent appointment can be set normally.

Validation: 22 inline scripts and service worker passed Node syntax checks; manifest parsed; 25 isolated production-function tests with simulated DOM covered both completion entry points, all five families, early/on-time/late/unscheduled completion, history, rotation wrap, annual due date, calendar event removal, related reminder cleanup, unrelated reminder retention, and rejection of duplicate completion via Upcoming. No full-device or live browser regression test performed. Existing storage keys, backup schema, calculators and UI assets unchanged. Release remains Beta.


## V2.0.272 Beta — Furnace 311/312 shared Hauck dual-IC40 calculator

Add only two furnace directory entries and one shared, lazy-rendered family implementation in the existing combustion startup script. Reuse shared combustionPressureBars, parseTesto, testoOptions, masterUI().configureField, makeDialog, iconAction, print81, and the existing save/backup object. Independent combustion311 and combustion312 profile/records; profile snapshots travel with each saved check. Existing furnace implementations, data keys, Work Log/DFRT fix and backup format unchanged. No control-system connectivity or writes. No duplicate or version-specific CSS overrides.

### Furnace and mode reference

3 × Hauck SVG 130 HS burners; B2 is middle, B1/B3 front/back not established. User states 311/312 share hardware. EA: combustion IC40 held open, impulse IC40 modulates gas. Ratio: impulse IC40 locked open, combustion IC40 controls air and regulator response. High-fire condition is physically shared across modes; preserve independently recorded observations, compare against one documented high-fire reference, and retain separate low-fire records for each mode. Zero command is minimum firing, not shutdown. Manual transition around 1400°F; reported operating range 800–2000°F. Impulse air required for each measured burner in both modes; ratio mode residual pressure is not automatically considered a fault. Blower nameplate 667 CFM at 49.4 in. WC/3500 RPM, design not actual. No blower port required.

Original F311 settings sheet: main gas at regulator 1 psig; combustion air at burner not firing 37 in. WC; high fire air DP 4.8–5.0, gas DP 2.8–3.0; ratio high-fire impulse 15; EA low-fire impulse 4; ratio low-fire impulse 0.4 in. WC. Graphs use the midpoint (4.9, 2.9) for the documented DP ranges, and 15 as shared high-fire impulse reference (document specifies ratio). No pressure reference implied for other firing points; show measured-only scale. F312 comparison uses F311 document as design reference, not confirmed F312 commissioning settings. Original reference is not an adjustment instruction or an approved limit. No imposed 14:1/11:1 mode targets because shared high-fire physical state. Theoretical tab requires an explicit hypothetical ratio, independent of saved measurements; no automatic proposed ratio.

### Math and verification limitations

Air: original Hauck e-Solutions standard orifice meter calculation printout 12/15/2010, 3.068 in. nominal design ID (Sch 40), 2.510 in. stamped bore, beta 0.8181225, 60°F, 1 psig inlet, sea level, air SG 1.0. All 100 tabulated SCFH values verified by direct transcription of user's photo. Piecewise linear interpolation 0.1–10 in. WC; zero differential returns zero modeled flow, never inferred shutdown. No extrapolation outside table domain. Reference volume estimate corrected by sqrt((atmos_psia + upstream_inWC/27.6799)/15.7 × 519.67/(air°F+459.67)). This is an approximate density correction to the supplied chart. Air beta is outside usual standard orifice range; chart is a manufacturer calculation, not independent flow calibration.

Gas: B2 measured 0.809 in. bore, 1.600 in. pipe ID, 1.910 in. pipe OD, plate thickness 0.060 in.; .503 stamp likely nominal beta ratio, not bore. Provisional editable Cd 0.61, SG 0.60, atmospheric pressure 14.7 psia, heat value 1000 BTU/SCF. Use SI orifice relation mass flow = Cd × (π/4)d² × sqrt(2 × Δp × ρ_in / (1−β⁴)); assumed expansibility factor 1 and ideal gas. d and pipe ID converted from in to m; Δp = gas DP inWC × 249.08891 Pa; rho_std = 1.225 × SG kg/m³ (approximation at 60°F and 14.7 psia); rho_in = rho_std × (atmos + UG_orifice/27.6799)/14.7 × 519.67/(gas°F+459.67). Convert kg/s to SCFH by dividing by rho_std, multiplying by 3600 and dividing by 0.028316846592 m³/ft³. A/G = air SCFH / gas SCFH if gas flow positive; BTU/hr = gas SCFH × heating value. Reverse mathematical scenario: Qgas = Qair / explicitly entered study ratio, gas DP = (Qgas/K)² where K is same gas equation at unit differential. Gas temp optional override; default to air temp. Optional actual orifice inlet pressures separately recorded; if absent, burner inlet UA/UG are used as density proxies and labeled. Manufacturer document ratio comparison uses common nominal reference conditions 60°F/1 psig, 14.7 psia, and the document DP midpoints rather than inventing a measured ratio. Gas Cd and expansion approximation not validated; low differentials particularly uncertain. Do not infer combustion safety from temperature uniformity or pressure matching. Model equation reference: https://empir.npl.co.uk/emue/wp-content/uploads/sites/49/2021/07/Compendium_M36.pdf#page=344 ; original air and document values from the user-provided photographs (air chart image-1797607120497, initial settings image-1797617256120).

### Measurements, CSV and history

Measure tab has per-burner UA, direct air DP, UG, direct gas DP, impulse and optional actual upstream orifice pressures. Require date, PV, OP (0–100), air temperature and all five primary pressures for every entered burner, allow partial furnace checks, no invented missing burners. Gas temp, door, blower and notes available. History, load copy, delete, print/PDF, comparison tables and shared A/B graph scale, separate editable profile, independent hypothetical scenario. No storage migration. Testo import defaults hint UA (generic first measurement header, must verify 936), 843 air DP, 293 UG, 653 gas DP, 993 impulse; explicit distinct column assignments, header-based selection regardless column order; timestamped sample filter excludes summary/footer lines from existing parser. All samples, automatic high/low based on gas DP + impulse plateaus, manual inclusive interval (1-based) or single sample. Auto selection is heuristic; always preview means/min/max/count/times/traces and confirm. Import retains full precision and stats. Inputs display three decimals to retain low-DP precision.

Seed F311 only if combustion311 absent: six Burner 2 checks, read four supplied Testo files and recompute source interval means. B1/B3 blank. EA normal all 301 samples (1000°F, ~47% OP, 72.7°F max air); EA high samples 31–121 (command described as 110% then discussed as 100%, exact OP unknown, left blank); EA low samples 141–210 (0%). Ratio normal all 301 samples (PV 1451°F, snapshot OP 43%, 77.7°F air); ratio high samples 71–150 (100%); ratio low samples 171–225 (0%, flame remains on). Transition recordings have unknown PV; air temp carried forward from same-mode snapshot and explicitly noted as assumed. Original timestamps and filenames recorded in notes. F312 empty, no measurement transfer from F311. Initial profile and record seeds only added to existing data on lazy opening; persisted through normal save lifecycle.

### Validation

22 original inline script blocks and service worker pass Node syntax checks; manifest parses. 22 isolated production-function checks with simulated DOM include all 100 chart nodes and interpolation, bounds, SI gas scaling/sensitivity, document midpoint, recomputed six source intervals from real CSVs including reordered headers/summary rows, auto high/low, manual selection, single point, invalid/duplicate channels, real CSV dialog preview and apply, lazy initialization, history copy/delete, profile isolation and rollback, impulse required on save, save rollback, theoretical scenario and separate furnace state. No actual mobile/live browser validation: Chromium executable unavailable in environment. Full backup round-trip, app navigation/rendering on device, and combustion validation pending. Release remains Beta.


## V2.0.273 Beta — Compact F311/F312 calculator and reminder editor

F311/F312 share the Hauck calculator implementation. Use the existing c113conditions two-column layout for hypothetical scenario conditions and profile inputs, and c113grid for the three-burner scenario rows (air differential, actual or proxy air and gas inlet pressure). Keep accessible full field names per burner and three-decimal display for pressure inputs. Retain copy from Measure, scenario clear, independent unsaved scenario inputs, measured-vs-hypothetical results, all limitations, and existing profile/history data. The existing mathematical functions, source records, profile assumptions, CSV mapping and pressure graph calculations are unchanged. MasterIcons now owns the calculator glyph formerly constructed inline; use the glyph for all calculator tabs that previously used a book placeholder, leaving Profile on the book icon. No new calculator, CSS override or duplicated SVG.

MasterUI dialog accepts an optional scroll-body layout for forms that explicitly supply popupScrollBody and popupScrollFooter. The existing schedule/reminder editor uses it: header/footer remain nonshrinking, body alone scrolls, maximum dialog height uses the existing native visual-viewport height variable and safe area. Remove superseded schedule-only height constraints and duplicate keyboard-era schedule body rules. Other specialized dialogs retain their established scroll behavior. Custom repeat and advance reminder intervals toggle at their containing row; do not require valid hidden fields to save. Preserve defaults, scheduling schema, repeat rules and reminder state. Invalid visible values report a message rather than silently failing.

Validation: 22 inline scripts and service worker syntax checked, manifest parsed; isolated production-code tests with simulated DOM cover reminder creation/save, Custom and advance visibility, both furnace nav calculator glyphs, nine independently editable scenario pressure inputs, scenario clear, and compact profile grids. Actual mobile viewport/keyboard and rendering validation pending: Chromium launcher failed in this environment. No claim of verified iPhone sizing. Export backup before updating.


## V2.0.274 Beta — Reminder editor cannot be stranded without actions

The latest supplied source was V272; retain all V273 furnace layout/icon and DFRT changes. The photographed reminder editor showed partially assembled controls and no actions. The exact device-side exception has not been captured; do not assume the issue was purely a viewport problem.

Replace the scheduleEditor sibling-reparenting form construction with explicit containers for scheduled date, custom repeat interval, optional advance reminder and notes, using the existing master field, choice and dialog functions. The master dialog supports deferred opening for the scroll-body variant. Construct the complete form and Save/Cancel before adding the modal to the document or opening it. Keep the actions in a non-scrolling header beside the title, rather than relying on a bottom footer. Scroll only the form body. If construction fails, remove the unopened modal, log through MasterDiagnostics.runtimeFailure and show an error. Retire the old footer styling and pair-reparenting implementation; no layered override. Keep the existing calendar/reminder record schema and semantics, including existing dates, preset choices, colors and notes. Validate only visible interval fields; unsuccessful local save restores the original in-memory record and leaves the editor open.

Validation: simulated DOM execution of the actual master dialog/field/choice and scheduleEditor code confirms header actions before opening, conditional interval visibility, validation, new reminder save, existing reminder edit, cancel, failed-save rollback, and injected construction failure without a stranded modal. All 22 inline scripts and service worker syntax checked; manifest and ZIP integrity verified. Live iOS rendering and keyboard checks remain pending; no actual device error log received.


## V2.0.275 Beta — Reminder action footer and checkbox

Retain V274's explicit form containers, deferred opening, error handling and save rollback. The scrollable master popup has a nonshrinking header, one independently scrolling body and a nonshrinking bottom action footer; Save and Cancel are constructed in the footer before the modal opens. This replaces the header action layout rather than adding duplicate buttons. Exclude checkboxes from the shared scheduleCompact percentage-width rule so that Advance Reminder uses the existing 22×22 px master checkbox rather than stretching to 46% of the row. No record format or scheduling behavior changes; prior calculator fixes retained. Live iPhone visual and keyboard validation pending.

Validation: 22 inline scripts and service worker syntax checked; simulated DOM confirms footer order and actions, repeat visibility, save and rollback, cancel; source CSS check confirms the checkbox is excluded from percentage sizing and the body alone scrolls. Archive and manifest verified.


## V2.0.276 Beta — Stable keyboard viewport for scrollable popups

Replace vertical auto-centering in the shared popupScroll dialog with a fixed top anchor relative to the existing visual viewport, accounting for offsetTop and safe-area margins. Keep the header and bottom Save/Cancel footer outside the scrollable body. The existing visualViewport handler now updates height and top offset together, coalesces resize/scroll in a single animation frame, and adjusts only the scroll body to reveal an obscured focused input. No global scrollIntoView for notes in these popups; other note editors retain their existing behavior. Block background document scrolling while the popup is open, and use the non-editable title for initial focus to avoid opening the native keyboard automatically. Preserve the existing native keyboard, deferred construction, actions, checkbox and scheduling data. Other modal types retain their layout. The popup stays top-anchored even when the keyboard is closed. No new parallel viewport handlers.

Validation: simulated visual viewport transitions, scroll event coalescing, focused input visibility, long notes, preservation of footer actions and no page scroll in tested cases passed. All 22 script blocks and service worker syntax checked; manifest and ZIP integrity verified. Actual native iOS keyboard animation, focus handling and Safari viewport geometry remain unverified.


## V2.0.277 Beta — Annual Full TUS and SAT Class 2/3

Library → TUS Directory → Heat Treat Furnaces → individual furnace: retain the original Periodic / Initial TUS record and offer separate Full TUS and SAT Class 2/3 records for furnaces 303, 305, 306, 310, 311, 312, 313 and 314. Each annual record has its own last completed date, due date, optional scheduled date and history. Use the existing maintenance card, date editor, directory navigation, due-date calculation, interval settings, reminder/upcoming and calendar routines. No duplicate top-level directory. The two annual policy defaults are 12 Months, as requested by the user; these are tracking settings, not a determination of applicable regulatory requirements.

Seed the following last-completed dates from the supplied whiteboard photograph. Seed only when the matching heat-treat furnace already exists in the Equipment Directory and the corresponding annual record is absent; never overwrite an existing annual record or invent equipment. Store under the existing per-equipment TUS record (annual277.full and annual277.sat23), preserving periodic/initial records and independent SAT probe replacement records. The existing backup data includes the nested records. Initial history includes the recorded seed date.

| Furnace | Full TUS | SAT Class 2/3 |
|---|---|---|
| 303 | 2026-07-15 | 2026-01-14 |
| 305 | 2026-12-03 | 2026-01-06 |
| 306 | 2026-02-09 | 2026-02-12 |
| 310 | 2026-09-15 | 2026-03-21 |
| 311 | 2026-08-24 | 2026-02-03 |
| 312 | 2026-04-13 | 2026-04-09 |
| 313 | 2026-12-20 | 2026-01-06 |
| 314 | 2026-05-18 | 2026-01-29 |

Calendar and upcoming colors: Full TUS pink (#ff69b4); SAT Class 2/3 lime green (#a3e635). Both scheduled and calculated due dates use the category color; a scheduled date equal to the due date appears once. Expose both independent categories in Upcoming filters, reminder intervals and directory/calendar exports. Completing a new cycle clears that record's scheduled date and reminder state even when completed early, recalculates its due date and retains history. Correcting an older date does not clear an outstanding schedule. Save failure rolls back the edited record/reminder state. Existing annual policies and other maintenance families remain unchanged.

Validation: 22 inline scripts and service worker pass Node syntax checks. Isolated execution of production annual functions confirms 16 seed dates, corresponding annual due dates, category colors, preservation of existing periodic TUS, independent records, early completion, invalid future dates, save rollback and no reseed of cleared date. Calendar marker and policy integration checked in source; manifest and archive verified. Actual iPhone UI/navigation, keyboard and backup restoration remain untested on device. Verify imported whiteboard dates and export a backup before updating.


## V2.0.278 Beta — Pressure controller role

The existing Controller Directory → individual furnace → Add Controller dialog offers Control, High Limit and Pressure. Pressure is available for all furnaces, including 32, 15, 311 and 312. Preserve one controller per role per furnace, the existing role-specific blank parameter template behavior, manual manufacturer/model/serial entry, parameter groups, verification, history, attachments and PDF export. Do not prepopulate pressure controller models, serials or settings; the user adds their actual hardware. No migration or change to existing controllers or the Initial TUS workflow. The existing generic controller card and persistence paths handle the new role without parallel code.

Validation: actual addController function exercised with a simulated dialog for all four requested furnaces, including preservation of existing roles, duplicate rejection, independent blank template copying and subsequent serialization. All inline scripts and service worker syntax checked; archive and manifest verified. Live mobile UI not tested.


## V2.0.279 Beta — Controller setup batch entry and deletion

Replace the single-parameter dialog in the existing Controller Directory with a scrollable master popup (non-scrolling header/footer) that selects an existing setup menu or creates a new one, and accepts multiple parameter/recorded-value pairs before one Save. The controller plus opens the editor; a plus on the individual setup menu opens the same editor preselected. The editor supports adding and removing unsaved rows. Empty rows are ignored; a value without a parameter name is invalid. A name with an empty recorded value is permitted for unrecorded settings. Compare names after trimming, collapsing whitespace and ignoring case to prevent duplicate entries; selecting an exact existing menu is required if more than one previously stored group has the same normalized name. Preserve existing duplicate groups rather than merging or deleting them automatically. Validate the entire batch before writing and roll back a failed save.

Use existing red trash glyphs next to each setup menu header and in controller metadata, rather than crowding the established toolbar. Confirm each deletion with the target and its consequences. Deleting a setup menu removes only that group and its recorded values; existing settings-change history stays. Deleting a controller removes only the selected controller record including its setup groups and settings history, and explicitly disclosed attached files. Check attachments before confirming; after successful local save delete only that controller's attachments in one IndexedDB transaction. Report cleanup failure rather than claiming success. Keep the furnace, other controller records, and any existing Initial TUS requirement. No actual furnace settings are changed. Editing the recorded menu structure invalidates that controller's verification (including individual PFU760 burner verification) without generating or clearing Initial TUS requirements. No new schema or automatic migration.

Validation: 22 inline scripts and worker syntax checked; simulated production-dialog and deletion functions tested batch inserts, duplicate normalization/selection, partial/duplicate validation, row removal, cancel, save rollback, per-menu deletion, history preservation, controller cancellation and deletion, attachment isolation and unavailable attachment database. Manifest and ZIP integrity verified. Actual mobile layout/navigation and IndexedDB operations on device are unverified; Chromium executable missing here. Export a backup before deletion or updating.


## V2.0.280 Beta — Controller setup menu footer actions

Replace the V279 setup menu header action placement. The collapsed setup menu summary contains only the existing menu name and dropdown arrow. In the existing lazy parameter-content renderer, append the Add Parameters and Delete Setup Menu actions after the final parameter row (also when the menu is empty), using the existing right-aligned controller action group and existing cyan plus/red trash icons. The footer is hidden by the native collapsed details element and is removed/recreated with its lazy content, avoiding duplicate buttons. Remove the obsolete header button placement and sizing selector. Keep controller-level toolbar and controller delete button unchanged. Existing batch editor, deletion confirmation, records, verification, and scheduling behavior remain unchanged.

Validation: isolated execution of production group renderer verifies clean collapsed headers, expanded footer placement after values, empty setup menu actions, correct callback targets, repeated expansion without duplicate buttons, lazy release/reopen. 22 inline scripts and service worker pass Node syntax checks; manifest and ZIP validated. Live iPhone visual verification remains pending.


## V2.0.281 Beta — Four Honeywell pressure controller workbook imports

Use the existing Controller Directory state initialization and one-time controllerPressureImport281 marker to add the requested Pressure role records. Source workbooks are the four user-supplied "<furnace> Honeywell Pressure controller Settings.xlsx" files, Sheet1; merged A:B setup menu headings and A=recorded value/B=parameter name. Preserve workbook menu ordering, spelling and abbreviations; trim surrounding whitespace only. Preserve text and displayed numeric precision (two decimals for numeric cells with 0.00 format, General as supplied); no formulas, unit conversions or invented values. All four titles say 3200 CONTROLLER, so new records identify Honeywell UDC 3200; no source serial number or field verification date was supplied, so leave those blank. These are recorded reference settings, not recommendations or control commands.

| Furnace | Setup menus | Recorded parameters |
|---|---:|---:|
| 15 | 10 | 69 |
| 32 | 10 | 69 |
| 311 | 10 | 55 |
| 312 | 10 | 55 |
| Total | 40 | 248 |

Find existing furnace and Pressure record by ID/normalized role; create missing records only, preserving other controller IDs, metadata, histories, attachments and furnace pending Initial TUS status. For existing Pressure records, fill blank manufacturer/model and uniquely matched blank parameter values, add missing groups and parameters, match case and whitespace variations using ctrlName279, and never overwrite nonblank values. Preserve existing duplicate groups if present, append absent parameters to first matching group, and list disagreements with workbook values under the controller metadata disclosure (pressureImport281.file/conflicts). No automatic alias mapping between different abbreviations or parameter names. Preserve the existing source note and serial. Mark existing verification stale only if imported data changes; do not generate or clear Initial TUS requirements. No actual equipment changes. Marker and imported data persist through existing save/backup lifecycle and do not re-add a subsequently deleted controller.

Validation: compared every embedded parameter/value in order with the four workbook sheets (248 rows); confirmed exact group counts. Executed production state initialization on fresh records and a simulated existing-record upgrade, including duplicate prevention, model/serial/history preservation, blank fill, conflicts, pending status, repeated state reads, deletion persistence, and no changes to other controllers. All 22 inline scripts and worker syntax checked, archive and manifest verified. Real iPhone rendering, device backup upgrade and field verification of controller values remain untested. Back up before installing.


## V2.0.282 Beta — Shared dropdown scope and individual parameter removal

Fix the source of the Add Parameters menu displaying [object Object]. The F17/F31 static-pressure calculator's unscoped loop contained a sloppy-mode block function named choice, replacing the shared global choice function at startup. Enclose the existing calculator loop in its own function scope, following the other shared calculator families. Preserve its existing functions, formulas, rendering and lazy registration. No new dropdown implementation or stacked override. The existing master choice handles object label/id pairs and string values; existing enhanceSelect renders the labels and dispatches change to the underlying select.

Extend the existing Controller Directory Edit Settings dialog. Use the master scrollable popup body/header/footer so Save/Cancel remain below the content and accessible. Within expanded setup menus each parameter has a red trash button beside the recorded-value field. Mark a parameter for removal without modifying saved records, disable the field and strike its name; the same action becomes Undo. Cancel discards all uncommitted changes. On Save confirm pending removals and retain prior value/name/menu in settings history as Removed from log. Removing a recorded parameter does not change equipment settings, trigger Initial TUS or clear any existing pending TUS requirement; verification is invalidated as for other record structure changes. Keep an empty setup menu until explicitly deleted. Existing changed nonblank values retain mandatory reason and Initial TUS confirmation; when combined with deletion both confirmations apply. Roll back edits, deletion, history and pending status on save failure using the existing controller verification helper when appropriate. Existing group/footer add and delete actions, 248 imported pressure values and other features remain unchanged.

Validation: reproduced global choice replacement by executing the previous static calculator block; scoped block now registers both furnace lazy render hooks without replacing shared choice/table/label/summary/draw. Executed the real master choice, enhanceSelect and production controller form with simulated DOM: names/IDs, preselected existing menu, selecting and saving to existing/new menus, staged removal and undo, cancel, confirmation refusal, failed-save rollback, removed value history, deletion-only TUS behavior and mixed edits. 22 inline scripts and worker syntax checked; ZIP and manifest validated. Actual iPhone visual and interaction testing remains pending.


## V2.0.283 Beta — One controller editor; read-only viewer

Consolidate all controller setup menu and parameter maintenance into the existing pencil-triggered, scrollable Edit Settings popup. The ordinary controller page's collapsed and expanded setup dropdowns are read-only: menu heading, arrow and recorded values only. Remove their old Add/Delete footer controls and the separate controller toolbar Add Parameter button. Keep controller deletion in the metadata card and other toolbar functions unchanged. Retire the separate Add Parameters dialog, standalone menu delete routine and superseded styles; no parallel editors.

Inside Edit Settings, existing setup groups can expand/collapse with editable menu names, parameter names and values. Add a setup menu using the single Add Setup Menu action; its draft opens in place. Each expanded group has a bottom-right cyan plus (append parameter) and red trash (stage menu removal). Each existing parameter has red trash/Undo, and new unsaved rows can be removed immediately. No separate add dialog or menu selector. Existing menu/parameter spelling is retained when untouched; normalize names for validation, allowing pre-existing duplicates without introducing new ones. Existing read-only open groups are pre-opened in the editor; on successful save the editor's open groups reopen in the rebuilt viewer. One Save/Cancel footer outside the scrollable body, all changes staged until save. Cancel discards the draft.

Confirm removal of stored groups/parameters, record old values and name changes in existing settings history, preserve other controllers/attachments. Renames, additions, and deletions are record structure changes and invalidate controller verification; they do not represent physical equipment changes and do not independently create or clear pending Initial TUS requirements. Changes to previously nonblank recorded values preserve the mandatory reason and Initial TUS confirmation path. Roll back groups, history, pending state and verification on failed save. Previously imported pressure settings and V282 dropdown scope fix remain unchanged.

Validation: actual editor functions executed with simulated DOM for adding/editing/renaming/removing parameters and menus in one session, pre-open behavior, duplicate blocking, undo, cancel, confirmation refusal, rollback, history, original TUS path and open group restoration on redraw request. Source verified no actions in read-only menu content and retired routines absent. 22 scripts and service worker syntax checked; ZIP and manifest verified. Live mobile viewport/navigation and keyboard behavior not verified.


## V2.0.284 Beta — Compact controller parameter rows

Within the unified controller Edit Settings popup, replace the stacked parameter-name and recorded-value fields with a three-column grid: slightly wider parameter name, recorded value, existing red delete/undo button. One visible Parameter / Value column header per nonempty setup menu and a thin separator between parameter rows make the name/value pairs explicit. Keep mobile text size, flexible minimum-width-zero inputs, consistent touch controls, existing group name editing and bottom-right setup menu actions. Delete the superseded stacked-fields wrapper and CSS. No changes to draft validation, setting-change/TUS policy, storage, read-only viewer, source values, or Save/Cancel behavior.

Validation: actual editor function simulated DOM confirms direct paired name/value/button per row with correct headers, new rows, delete/undo and saved pair data; syntax and ZIP/manifest checks passed. Real iPhone field truncation and layout remain unverified.


## V2.0.285 Beta — Data protection (Claude review F-01, F-02, F-08, F-15 subset)

Based on the supplied V2.0.284 repository export (SHA-256 dcbf494d7aeb4ce4d4d1f4e5acc5740a8b0ee79c2862bf3eabbf214af42e8a6b). Data-protection release only; no controller, maintenance-completion, reminder-policy or combustion-calculator changes. The owner must retain an off-device backup before testing. Test using a disposable origin first.

- Move the existing validate95 and IndexedDB connection/operation primitives into storage-recovery.js, the early shared startup and recovery boundary. Stage the existing 22 inline application scripts until the preflight confirms readable main records (or a genuinely empty main key with no existing attachments/backups). Preserve script order, IDs and global classic-script semantics. Block normal startup on unreadable, missing-with-existing-data, or structurally invalid main records, and stage normal startup saves until all scripts run successfully. Recovery offers original raw record export, saved backup export/restore, backup-file restore and retry. Do not automatically reset or overwrite the main key on error. The raw original remains under its original key until an explicitly confirmed restore.
- Extend the single validator to assess nested work records, timers, equipment/parts, calendar schedules, summaries, to-dos, survey records, annual maintenance, controller groups/rows/history and attachment identifiers. Validation is structural, not verification of equipment accuracy; legacy malformed records may require review. Do not silently normalize invalid data. Preserve unknown fields.
- Manual Backup can export current in-memory records even if localStorage save fails. Explicitly label emergency exports; if attachments cannot be read, offer a records-only export marked emergencyDataOnly285, and preserve existing attachments when restoring such a file. Complete exports retain the established JSON structure, including attachments38. Automated backups still require a successful save. Show visible save/automatic/weekly backup errors.
- Replace dated backup put with add-only insertion and verified readback. Existing automatic dated backups are retained; no retention pruning based on an already existing dated backup. Weekly rollover preserves a separate uniquely named recovery snapshot if a dated backup already exists with different records. Existing recovery copies remain protected from retention.
- Replace the earlier restore handler with the single shared restore flow. Validate incoming records and decode/validate attachments before confirmation. Verify a separately saved recovery snapshot (current in-memory records or null for unreadable input, originalRaw bytes, and attachment bytes) before committing. Restore localStorage and media using the established IndexedDB transaction/rollback pattern, blocking app saves during restore and reload. No claim of cross-store atomicity during abrupt process/power loss. Recovery restore of malformed raw records keeps original bytes in the recovery row.
- Keep existing main key, IndexedDB name/version and stores. No migration or changes to furnace data or operational settings. Optional recovery-snapshot metadata and records-only export marker are the only additions to backup representation. Supply storage-recovery.js with index.html on every deployment; worker precaches the new file and cache version 2.0.285-beta. Development-only tests are not precached.

Validation: all 22 existing inline scripts, storage-recovery.js and service worker syntax checked. Isolated production-function fault injection passed fresh/valid startup, corrupt JSON, missing main record with surviving backup or media, unavailable database, dated backup collision, weekly collision, recovery restore preserving original bytes, quota failure/restore rollback, records-only restore retaining attachments, eight malformed nested fixtures, emergency snapshot and attachment-unavailable fallback. Unit tests use simulated DOM/IndexedDB; full browser smoke suite supplied in tests/ but browser launch failed because Chromium executable is unavailable in this environment. Normal end-to-end UI startup, real-device Safari/keyboard, actual V284 offline upgrade, device quota behavior and process-crash restore are not verified. Do not deploy to the primary phone until the browser suite and a disposable-origin upgrade/recovery test pass. No actual user records changed.

Deferred: controller menu regex, TC replacement parity, CSI rename, repeat reminder behavior and remaining Claude report items remain in later planned releases.


## V2.0.286 Beta — Record accuracy (Claude F-03, F-04, F-07, F-12)

Baseline: V2.0.285 data-protection beta. Preserve existing master components, colors, icons, controller editing, storage-recovery module and schema; no physical equipment settings, combustion formulas, reminder recurrence logic, or notification policy changes. No automatic repairs to historical records.

- Fix the active controller editor's incorrect lowercase-s replacement in place. Preserve untouched menu names exactly using the initial field value (including prior spacing); normalize whitespace only on intentional name edits/new menus. Preserve duplicate protection, original history/verification/pending Initial TUS logic, and no-op save behavior. The obsolete bad regex is used only in a read-only history pattern detector, not a mutator.
- Replace duplicated maintenance date mutations in the TC, TUS, annual Full TUS/SAT Class 2/3, CSI/DFRT and PM directory handlers and Upcoming quick-complete with saveMaintenanceRecord286. The old saveHTAnnual277 routine is retired. A newer valid completion date (or first completion) starts a new cycle: clear the existing scheduled date even if completed before it, clear its cycle reminder state, and retain the category's historical format. Older dated corrections preserve the schedule and earlier cycle history; same-date writes do not create duplicate entries. TUS mode changes and explicit schedule edits retain their separate semantics. Future completion/installation/removal dates and invalid dates are rejected; scheduling future dates remains allowed. DFRT uses the existing completeDfrt61 rotation/history helper with schedule and reminder cleanup owned only by the shared routine. PM history correction replaces the matching current date rather than creating an extra completion. Existing date clear remains available without implicitly completing a cycle.
- TC replacement through either directory or Upcoming archives the previous installation/removal dates, exact old serial/certificate, and clears the new TC's serial/certificate for manual entry. First install preserves any already-entered serial/certificate; an older-date correction does not replace a TC or clear its recorded numbers. Reject a replacement date before recorded removal. Save failure restores the selected maintenance record and its reminder entry; Upcoming remains open on failure. The separate TC manual number editor is unchanged.
- Move CSI along with existing TUS (including annual nested records) and TC when renaming equipment in the existing editor. Preflight source/destination conflicts across maintenance maps, name-keyed reminders and per-equipment TC policies; refuse rather than overwrite an existing/orphaned destination record. Re-key reminder state and embedded ID without changing its cycle data. Keep existing directory rollback, part/favorite updates and attachment movement. Preserve historic job text and historical furnace labels; no automatic history aliases/merges or renaming independent Controller Directory records.
- Add Settings → Diagnostics → Review record accuracy as a read-only local review. List CSI records not linked to current equipment, TC history entries with missing serial/certificate, and controller history that matches the old lowercase-s corruption signature. These are possible historical concerns, not proof of incorrect field records. User must verify against source documentation; do not reconstruct values, change dates, merge records or fabricate traceability.

Validation: isolated production controller editor tests passed untouched names containing lowercase s/double spaces, intentional naming, duplicate rejection, history and rollback. Shared maintenance helper and actual Upcoming dialog handlers passed TC parity (previous serial/certificate preserved, blank new values, first entry, correction, removal validation, failed-save rollback); TUS, CSI, DFRT, PM, Full TUS and SAT early completion, older correction, no-op, invalid/future dates, schedule changes, directory-helper/Upcoming parity and storage failure; DFRT rotation, equipment re-key with historical names/target conflict protection, and read-only audit. Inherited V285 data-protection tests passed unchanged. Syntax and archive/manifest checks passed. Tests in tests/record-accuracy.cjs use simulated DOM and synthetic records, not a real browser; long directory screens and installed Safari/PWA update are still unverified because Chromium executable is unavailable here. Do not deploy to the primary phone until browser regression and disposable-origin real V285 upgrade tests pass. Export an off-device backup before testing. No actual user records modified.

Deferred: recurring reminder dismissal/advance policy, reconnecting maintenance cards, notification scheduling, multi-window handling, full editor-save audit, draft persistence, storage optimization, attachment-management cleanup and remaining Claude report work.


## V2.0.287 Beta — Reminder reliability

Baseline V2.0.286. Update the existing recurrence, reminder panel, completion, Upcoming projection and optional push scheduler in place; retain the previous storage protection, controller history, maintenance record helper and combustion calculations.

- Preserve existing reminder-enable flags. Recurrence shares a date-only iterator and uses the first stored anchor to prevent monthly/yearly drift (Jan 31 → Feb 28 → Mar 31; leap-day recovery). Legacy schedules without an anchor infer one from the current saved date, not an unverifiable historical date. New optional fields: repeatAnchor287, dismissedOccurrences287, snoozeOccurrence287. Read existing single-dismissal and snooze fields.
- Dismiss the selected occurrence only; do not remove the actual scheduled date or claim completion. A snooze belongs to its selected occurrence. The calendar retains actual dismissed dates, with an explicit restore action in event details. Complete or Add Task advances a recurring series exactly one interval after the selected occurrence; earlier still-active occurrences must be addressed first. Skipping earlier dismissed occurrences while completing a later one requires confirmation and does not record skipped work as completed. One-time completion removes its schedule. Guard double completion, and restore schedule/task/summary state on failed save.
- Single reschedule preserves the recurrence anchor, with occurrence-specific alert state cleared; series reschedule resets the anchor, preserves the earlier segment and respects endBefore. Preserve occurrence state for description-only edits; confirm before resetting occurrence state when changing cadence. No retroactive repair of legacy drift.
- Derive maintenance alerts and Upcoming from the same maintenance record projection; Upcoming remains due-based. Scheduled-only records may alert without creating a duplicate Upcoming record. Existing category policy, PM lead, Full TUS pink and SAT Class 2/3 lime colors remain unchanged. Dismissal affects currently active due/scheduled triggers independently, snooze is temporary, and successful completion uses the established V286 record helper. Reconnect pending Initial TUS cards with explicit actual-completion confirmation and failed-save rollback; pending requirements are not dismissed by a generic alert.
- Optional push uses existing settings and endpoint contract: future jobs only, 90-day recurring lookahead plus the first beyond it, due/scheduled/pending maintenance jobs and a 500-job cap; stable opaque maintenance IDs avoid transmitting raw equipment names in IDs. Overdue items are scheduled for the next configured notification time. Re-sync on saved data, app visibility/online/startup and day change. Existing backend and notification permission behavior not modified or remotely tested.
- Isolated production-function reminder tests cover recurrence/anchor, DST week, occurrence moves and segment boundary, dismiss/snooze, skipped confirmation, late and single completion, task rollback, shared maintenance projection and independent triggers, pending projection, push flags/future dates/moves/ordering/cap. Inherited record accuracy and storage tests pass. No actual equipment records changed. Browser and real iPhone PWA upgrade/keyboard behavior, remote push delivery and service-worker update remain unverified. Export off-device backup before testing; use a disposable origin before primary phone deployment.

Deferred: full application save-handler audit, multi-window conflicts, drafts, storage and attachment optimization and remaining Claude findings.


## V2.0.288 Beta — Save reliability and draft recovery

Baseline V2.0.287. No changes to calculator formulas, maintenance interval defaults or controller operational settings. Preserve canonical data, existing keys and IndexedDB schema. No new third-party dependencies.

- Keep the startup-loaded canonical bytes as the expected version. Shared storage currentRaw288/persist288 check before preparation and again immediately before a write; verify exact stored bytes before returning success. Validate the same record structure used at startup before committing. On failure retain the last persisted data, visibly report a reason and provide existing emergency-export path; restore derived directory/summary map changes and suppress repeated identical modal interruption until a successful save. This is optimistic conflict detection, not an atomic lock or cross-device sync; simultaneous writes between comparisons remain possible. Use one app window for editing. Refuse stale-window backup restore and guard restore before final write; if rollback would overwrite another window's newer bytes, keep recovery copy and block unsafe overwrite. Existing Erase Data now uses the verified restore/recovery path; old backups and drafts are retained, as the confirmation states.
- Update the existing Add Work quick form and editor, To-Do editor, Add Furnace / Add Controller, individual controller/burner verification, TC serial/cert entry, PM category editor, maintenance policy editor, calendar task type editor and scheduled-task delete to honor failed saves. Roll back their targeted record change, keep form open (or keep quick input text), and refresh success state only after commit. Maintain prior V286/V287 completion and controller edit rollback; combustion measurement save routines already have a save-result check and are unchanged. This is not a complete audit of every legacy immediate-input or attachment mutation; shared save reports failures, but those remaining callers may still retain unsaved in-memory changes. Do not claim all application writes transactional.
- Add a shared, separate local-storage draft layer for Set/Edit Reminder, Add/Edit Work, Add Furnace, Add Controller, and unified controller setup editor. Capture text, choices, dates, color, advance checkbox and repeat options; controller drafts retain existing row/menu identities, new rows/menus, pending removals, and reason. Exact baseline matching is required to restore a draft; if the underlying record changes, do not apply it. Persist drafts on edits, structural actions, closing/pagehide/visibility; Cancel and navigation retain unsaved drafts, successful save or deliberate discard removes the matching draft only. Form save is not silently triggered by draft restore. If a previous draft exists, explicitly restore or discard it before saving a new form. Local storage quota/conflict warnings are visible; closing with unprotected edits requires confirmation where supported. No automatic overwrite of another draft; no automatic expiration.
- Settings → Unsaved drafts lists separate local drafts with export/discard; reopen the corresponding editor to restore compatible forms. Raw JSON draft exports are review/recovery artifacts, not normal backup files. Orphaned/stale or previous-day drafts can be exported/discarded, not automatically applied to different records/dates. Draft storage shares browser origin/quota, is not included in normal app backup, and cannot survive browser storage clearing; export important drafts before resetting or changing devices. Other editors/calculator measurement drafts not covered. Existing dialog footer behavior and master UI retain their layout.
- Regression tests: all 22 staged scripts, service worker, storage module and manifest syntax; existing record accuracy and reminder reliability suites, storage fault-injection including stale-window guard/no-op/quota retry/stale restore, new save-reliability suite covering actual work and controller editor recovery, structural draft state (new menu/parameter and removal), stale draft export/discard, save failure rollback and retry. Isolated synthetic DOM/storage only. Chromium wrapper reports missing executable; real browser/iPhone PWA upgrade, native keyboard, multi-window race and power-loss behavior unverified. No push backend test or actual user data changed. Export an off-device backup and test on a disposable origin before primary installation.

Deferred: remaining legacy save-handler and attachment lifecycle audit, measurement draft recovery, storage/performance optimization, and live device validation.


## V2.0.289 Beta — Attachment management and storage performance

Baseline V2.0.288. Preserve main key, IndexedDB database/version/stores, attachment IDs and bytes, backup format/retention rules, controller/combustion settings and earlier reminder/save reliability features. No automatic deletion or migration of live attachment records. No external service or telemetry added.

- Use existing storage module for cursor-projected attachment/backup metadata (mediaMeta289, listMedia289, listBackups289, backupChecks289); UI cache keeps no Blob payloads, indexes by exact kind/key, and refresh only rebuilds directories when metadata changes. View or export a single file with a direct IDB get, verify displayed metadata, and release existing object URLs when viewer changes/closes. Backup list and retention planning use date/size projections, saved backup export loads one selected snapshot, and integrity list projects structural findings one at a time. Full snapshots/restore still necessarily load file contents; no compression or destructive rewriting of existing attachments. Controller history and existing calculation/formula code untouched.
- Shared mediaWrite289 applies add-only new batches, rename/replace/relink/delete using the actual current row in one read/write transaction, and atomic owner rename across matching files. New/changed rows receive additive revision289 (old rows remain readable without it). Check application readiness and main-record stale guard, compare displayed metadata/revision before destructive operations, surface transaction failures without claiming success. No cross-store atomicity claim: directory metadata is saved first, and if attachment move fails files remain at their old association for manual review. Destination names with already-associated files prompt before renaming. Exact kind/key association from existing schema is retained; legacy same-size/same-metadata concurrent edits from an older app cannot always be detected. Use one editing window.
- Prepare all selected photos/PDFs before inserting a batch; decode images to check readability, validate PDF header and normalize MIME without changing PDF bytes. Keep existing photo quality choice; new images may be compressed as before, but old images are not recompressed. Invalid input or failed write aborts the entire selected batch; retry dialog retains selected files in memory until user retries or dismisses. Browser/app termination can still lose unsaved file selections; no persisted binary drafts. Replace asks explicitly and leaves the original on validation/transaction failure. Export available for stored files; legacy non-PDF-header documents cannot be opened as PDFs but originals can be exported from attachment/review UI. Header checks are not full document security or content validation. Delete/replace remains individually confirmed; existing backups remain separate.
- Replace the old equipment/part-only orphan check and bulk cleanup with Storage → Review attachments, a searchable read-only-first inventory. Index current equipment/part/controller owners plus actual work-photo keys, including shared resumed-work keys; protect alternate legacy work IDs, stored summary history and recoverable deleted tasks. Distinguish linked, unlinked, protected history and needs-review (malformed/unknown/duplicate association). Unlinked valid files can be previewed, exported, explicitly relinked to a valid existing owner of the same kind, or individually deleted after confirmation and recheck. Protected/uncertain associations are not offered bulk or automatic deletion. Unknown/malformed files are review/export-only when content exists. Controller record deletion still removes the record and history with confirmation; associated photos/manuals remain as unlinked files instead of a separate destructive transaction. Pending Initial TUS remains unaffected. No invented owner reassignment or attachment removal on upgrade.
- Storage totals now include controller and other attachment types, recovery backups and unsaved drafts. Display tracked estimated bytes separately from browser quota estimate; groups use projected metadata and lazy pages of 50, and review search displays first 100 with refinement for more. Exact disk consumption is browser-dependent; projected sizes omit database overhead/other preferences. No quantified real-device speed claim.
- Isolated tests validate projected cursor metadata/no payload retention, atomic multi-file insert and owner move under injected failure, duplicate insert and stale edit refusal, relink kind isolation, invalid replacement/deletion rollback, backup metadata projection; actual owner classification and metadata index, history/recovery protection, controller deletion rollback/cancel/retention, PDF header and MIME byte preservation. Existing save, record accuracy, reminder and storage suites pass; syntax/manifest/service-worker checked. Native iPhone PWA photo picker, viewer, camera, PDF display, upgrade, quota/large-file performance and real IndexedDB concurrency still need real browser/device testing (Chromium executable unavailable). Export an off-device backup before installing; test upgrade on disposable origin. No user records or photos were touched during development.

Deferred: real-device performance measurement, full browser regression, persisted binary drafts, actual on-device quota testing and remaining legacy save paths.


## V2.0.290 Beta — Runtime performance and work-save reliability

Baseline V2.0.289. Existing UI, data keys, schema, calculation formulas, controller records, reminders and attachment formats remain unchanged. No new dependencies.

- Improve Library History grouping in the existing renderer with a local parent/group index per rebuild. Preserve grouping, sort order and expansion state. Update the shared select/icon/attachment-action observers to process changed subtrees and relevant ancestors instead of rescanning the entire document for each mutation; retain initialization scans and deduplicate changed nodes. Existing dialog styling and keyboard/viewport behavior are unchanged.
- Replace the 500 ms global timer scan with a single adaptive timeout. Visible timer-related pages update every 500 ms while work is active; idle/other pages check every 15 seconds; hidden tabs suspend that timeout and refresh on visibility return. Live summary/history totals update only in the visible page. Elapsed labor remains wall-clock derived, with rollover bounded by the original local calendar day. Date rollover may display up to 15 seconds later when idle. Independent backup, reminder and weekly-reset schedules remain as before.
- Reuse automatically generated unchanged historical summary copies within a session (source signature plus snapshot identity). Active-day copies refresh with elapsed time; suppressed/replaced/removed copies still follow the existing rules, cache resets on data object replacement and a failed save's restored copy invalidates any candidate cache. Persisted format unchanged; full serialization and validation still occur for a save. Cache trades a limited amount of session memory for less redundant deep copying.
- Use workMutation290 and saveChange288 to commit timer start/pause/transfer, job deletion, reactivation, manual duration edits, hold, completion, reopening, summary restoration, and weekly close flags with targeted rollback. Transfer/complete/hold/deletion settle elapsed labor in the same save instead of independently saving the timer then the record. Keep active timer, work record and affected lists/flags unchanged on refused saves. Do not close successful-action dialogs or rerender success on failure. This is not a complete legacy immediate-input/parts/settings save audit. No multi-window atomicity claim.
- Regression: existing storage, record accuracy, reminder, save/draft and attachment suites; new performance-reliability suite exercises actual production timer transfer/pause/delete rollback, unchanged/changed/active/suppressed/restore summary cases, scoped mutation processing and adaptive timer scheduling. All 22 inline scripts, service worker, storage module and manifest syntax checked. Native iPhone/browser behavior, actual performance measurements and installed-app upgrade remain unverified because Chromium executable is missing. No user records were changed. Export an off-device backup and validate the upgrade on a disposable origin before replacing the primary installation.

Deferred: real-device timing and regression measurements, remaining legacy immediate inputs/part mutations, binary and combustion drafts, multi-window/power-loss validation.


## V2.0.291 Beta — ALT SAT calculator

Baseline V2.0.290. Added only the new ALT SAT feature; existing combustion calculations, inspection schedule intervals, controller settings, storage key, IndexedDB schema and previous records are unchanged.

- Location: Library → Thermocouples → Heat Treat Furnaces → control thermocouple. Reuse existing heat-treat classifier (includes furnaces 303, 305, 306, 310, 311, 312, 313, 314), calculator icon, master popup header/body/footer and TC history. No calculator or automatic comparison for forge furnaces, quench tanks, SAT probes, monitoring or high-limit TCs.
- Authoritative calculation: AltSat291 in storage-recovery.js. For each independently entered set temperature, old TC correction factor, new TC correction factor, minimum TUS and maximum TUS, compute correction = new CF − old CF, actual min = min TUS + correction, actual max = max TUS + correction. Whole-degree set temperature 0–1400 inclusive → Class 2 ±10°F; 1401–2200 inclusive → Class 3 ±15°F. Other setpoints are invalid. Both corrected extrema must be inside the inclusive limits; evaluate fixed-point micro-degrees before rounding displays to one decimal. Inputs accept signed decimals up to six fractional places and reject blank, malformed, nonfinite or reversed extrema. Red individual out-of-range values and overall FAIL if any valid point fails; green overall PASS only if every entered point is valid and passes. These are the user's site-defined rules, not a standards-compliance determination.
- Compare old and new certificate numbers (trimmed, case-insensitive, using the existing N-prefix normalization). Same: not required; different: required; either missing: unable to determine. Use the archived prior TC cycle from existing installation-date workflow. Enter new installation date first, then serial/certificate; manual certificate edits do not themselves create a replacement. After successful new-cert save, automatically offer calculator when the comparison requires ALT SAT and no matching calculation is recorded. Manual calculator remains available, including before replacement, and allows certificate entry. No automatic update of TC installation, schedule, TUS record or annual SAT Class 2/3 completion. Recording a failed calculation is permitted and remains visibly failed; not a release-to-service authorization.
- Save multiple distinct temperature rows as one append-only ALT SAT history record within that control TC's existing record (altSat291). Store version, calculation date, current/previous install dates and serial numbers at entry, old/new certificates, optional probe calibration number and exact input strings. Read-only history computes v1 results deterministically from saved values, with certificate comparison, per-point and overall outcomes. A current replacement status references the latest saved record matching both installation cycles, serials and certs; pre-replacement or manually edited certificate calculations are retained for reference but do not automatically satisfy a different replacement. Both certificate numbers are required to save, not to perform a calculation. Unfinished calculator inputs are not persisted as drafts. Save rollback and context check retain the editor on failure. Extend existing canonical validation for new history; included in regular backups, with no migration of old records.
- Regression: new tests/alt-sat.cjs covers spreadsheet samples (892.8/902.2, 1393.7/1406.5, 1742.0/1760.3), inclusive class boundaries and one-millionth-degree violation, negative factors, invalid inputs, mixed results, certificate normalization, heat-treat/control gating, failed saves and stale context, actual dialog add/remove and save, automatic opening after committed replacement entry. Existing six isolated test suites pass. All 22 staged scripts, storage module, service worker and manifest syntax checked. Real device/browser validation remains pending (Chromium executable unavailable). Before installing, export an off-device backup and test replacement workflow, scroll/footer/keyboard and upgrade using a disposable copy.


## V2.0.292 Beta — ALT SAT failed replacement decision and staged TC acceptance

Baseline V2.0.291. Reuse the existing TC maintenance save entry point, AltSat291 evaluator, calculator, master icons and popup footer. No formula, tolerance, schedule interval, IndexedDB schema, or combustion changes.

- Heat-treat control TC replacements (new installation date later than previous) now stage an additive altSatPending292 candidate with unique ID and blank serial/cert instead of overwriting the active TC. The existing current install, serial, certificate, schedule, due-date projection and reminder remain unchanged until acceptance. The directory displays the candidate date and numbers, with explicit pending status and previous recorded install date. Both directory and Upcoming date-entry paths use the same staging function and offer candidate entry. Pending date/removal changes are refused until resolved. Initial/no-prior installs and other equipment types retain previous workflow. A same-day date cannot identify a separate replacement in the existing date-based model.
- Save both candidate identifiers; same original certificate accepts without ALT SAT per the user rule. Different certificate requires a passing calculation with both certificates, candidate serial and installation context matching the pending ID. Missing certificates cannot establish acceptance. Acceptance atomically archives the previous TC once, applies the candidate, clears prior schedule/reminder using the existing TC completion behavior, and records accepted replacement ID. Failed save restores candidate and prior data. A passed calculator is a user-defined evaluation, not authorization to release equipment to service.
- After a complete failed ALT SAT is saved, show failure per temperature and two master icon actions in the bottom-right footer: reset (retry with another TC) and red x (cancel). Keep the failed calculation in ALT SAT history; require a different candidate certificate and serial from any failed attempt in the same staged replacement. Retry carries original setpoints, TUS extrema, old correction factors and probe reference, clearing all new CFs. Do not duplicate completed installs. Candidate, failed history and retry seed persist through restart via existing data storage; individual unsaved inputs are not durable drafts. Leaving a decision popup keeps the replacement pending, accessible from the directory.
- Cancel requires explicit confirmation that the prior TC remains installed or has been reinstalled. For a V292 staged replacement, only discard the candidate; the previous record, due date and schedule never changed. Append a cancellation audit and preserve every failed calculation. For a V291 already-recorded failed replacement, explicit restoration uses the matching archived prior record and removes only that archive entry (it becomes current again); prior schedule cleared in V291 is unrecoverable and is not invented. Retry for an already-recorded V291 failed replacement uses its existing record without advancing the install date or duplicating the archive. Unlinked manual calculation failures offer a different certificate or close without changing the current TC; an already-accepted V292 installation cannot be canceled by a later independent failed calculation. New candidate staging is blocked when a known V291 failure remains unresolved.
- Regression: extend actual production ALT SAT suite for staged date/serial/cert, original schedule/reminder preservation, exact matching pending IDs, rejection of reused failed identifiers, copied retry inputs, atomic pass acceptance, same certificate acceptance, cancel with retention and save failure rollback, older V291 explicit recovery, actual failure dialog retry and cancel controls. All seven isolated suites and 22 staged scripts plus storage module/service worker/manifest checked. Real browser/iPhone keyboard, popup and upgrade test pending (Chromium unavailable). Export off-device backup before installing.

## V2.0.293 Beta — ALT SAT layout and certificate initialization

Baseline V2.0.292. Update the existing ALT SAT components in place; retain the storage keys, schema, historical records, class limits, exact arithmetic, staged replacement acceptance/cancellation, and all other directories and combustion calculators.

- Move the calculator symbol from the Control TC heading into the install-date row, to the right of the compact date control. The calculator is restricted to heat-treat control TCs as before.
- Manual calculator opened with no staged replacement now initializes Old TC cert from the currently recorded TC and leaves New TC cert empty; save creates a reference-only history record (no candidate install/serial or replacement ID) and cannot change or satisfy an installation. Explicitly linked legacy replacement entry and pending candidates still use their corresponding old/new certificate pairs; retry retains failed attempt reference values and clears the candidate correction factors. Existing historical records are not rewritten.
- Remove the inactive certificate-missing banner from the directory and empty calculator status, suppress incomplete-point guidance and overall empty-result messages, and remove the rounding/tolerance paragraph from the calculator body. Pending replacements still visibly remain pending; missing or invalid input blocks Save, malformed complete inputs show a concise error, results retain exact evaluation and one-decimal display with red/green status. Real failure decisions and save/exit symbols remain.
- Uniform two-column point grid: half-width Set temp input beside automatic site-defined Class 2/3 and tolerance display, TC corrections side-by-side, TUS extrema side-by-side. Use the same authoritative class classifier in storage-recovery.js for preview and evaluation. Do not add independent physical SAT tolerance calculations. The reference values must correspond to the same original TUS/TC correction baseline (or consistently updated extrema from prior evaluation); this release does not automatically identify, track or lock a particular TUS survey or carry its baseline through later replacements. Continue to enter that reference manually and verify the site-approved method.
- Tests: all seven isolated regression suites pass, including no-history current-certificate initialization, blank candidate, hidden empty notices, class preview boundaries, independent manual history, staged workflow, retry and rollback. All inline scripts, storage module, worker and manifest syntax checked. Chromium executable unavailable, so actual iPhone layout/keyboard, upgrade and device persistence are not verified. Export an off-device backup before installation.

## V2.0.294 Beta — unified heat-treat TC replacement and history

Baseline V2.0.293. Change the authoritative TC replacement editor and existing evaluator/history paths in place. Preserve all existing history, app keys, backup structure, combustion and other directory data, schedule intervals and exact site-defined Class 2/3 formulas.

- When a later installation date is selected for an already-recorded heat-treat control TC, stage the candidate first, then open the ALT SAT calculator directly, from both TC Directory and Upcoming. Old certificate is prefilled/read-only; enter new serial and new certificate in the same dialog. Existing pending candidates reopen here. A same-date selection still cannot distinguish a new replacement from a date correction; initial installs with no previous TC and earlier date corrections retain existing behavior.
- Matching certificates hide all temperature inputs and enable Save once the new serial is entered. Save a traceable not-required result (empty rows explicitly marked notRequired, both certificate identities match). Different certificates show multiple temperature points and require valid inputs. Atomic successful save archives the prior TC, updates install/serial/cert, recalculates removal date via existing interval, clears the completed schedule/reminder and stores the successful result. Cancel confirms the prior TC remains installed/reinstalled and leaves original install, due date, reminder and history unchanged. Independent manual calculator saves are references only, not new installations. No probe calibration entry for new calculations; existing probe reference fields retained and readable.
- Failed new calculations do not append history or mark a candidate installed. One current failed candidate/row set is kept only in pending replacement state so the retry decision survives an app restart; retry clears new candidate values and new correction factors, preserves baseline extrema/old factors, and rejects reuse of the current failed serial or cert. A later failed trial replaces that temporary state. Accept/cancel removes it without new failure/cancel history. Any failure/cancel records created by earlier builds remain intact, with unmatched/failed calculations under Earlier / reference calculations. Legacy already-recorded failed TC recovery remains explicitly confirmed and can restore the archived prior TC; schedules cleared by older releases cannot be recreated. Legacy recovery is not a substitute for the new staged workflow.
- Suppress main status for same certificate, matching PASS, or no comparison available without pending replacement. Required unresolved = yellow; failed current trial = red. Only an exact association clears the warning; a reference-only PASS is not automatically treated as the installed candidate. Offer a check icon to attach one unambiguous same-day passing reference matching prior install, prior serial and both certificates, only after explicit confirmation of the installed serial/cert; otherwise use the resolve calculator to verify the actual installed replacement. No inference from unrelated historical PASS.
- One TC HISTORY dropdown for heat-treat control TCs (current and archived installations, S/N, cert, linked ALT SAT calculations, and explicit not-required entries). Use the archived replacement identity where available alongside install/serial/cert matching. Earlier independent references and prior failed records stay readable in a separate nested group, not an installed TC. Other TC types retain their existing history display.
- Use the shared --danger-icon palette for trash and X icons throughout the app, retaining disabled dimming. Keep existing footer and compact temperature layout.
- Validation extends the existing record format additively to handle the explicit no-calculation marker and pending trial only; old records remain valid. All seven isolated regression suites pass including same-cert no-input save, failed retry/cancel, save rollback, exact tolerance boundaries, explicit reference association and unified history. All inline scripts, worker, storage module and manifest syntax checked. Chromium executable is unavailable, so live mobile layout/native keyboard, actual installed-app upgrade and physical SAT/quality procedure validation remain unverified. Back up off-device before updating.


## V2.0.295 Beta — TC history and directory audit presentation

Baseline V2.0.294. Update the existing TC history, ALT SAT status and directory audit entry points in place; no storage schema, calculation, tolerance, or scheduling changes.

- Only an explicitly staged, uncommitted heat-treat control TC replacement can display the ALT SAT requirement/failure banner. Existing finalized installations (including same-day legacy installations) are not retroactively flagged. Manual serial/cert corrections to finalized records do not launch a replacement. Retain the requirement, same-certificate skip, all-point pass gate, retry/cancel and atomic commit for newly staged replacements.
- One ALT SAT calculator icon alongside the install date. Pending replacement opens its existing workflow; otherwise opens reference calculation. An eligible saved reference can be explicitly attached from the calculator footer with identity checks and confirmation, never automatically. No extra calculator below the S/N & Cert card.
- The shared TC History renderer (altSatHistory291) applies to heat treat, forge control/monitoring, quench and SAT probes. Newest installation first, collapsed cyan date-range headers with separate aligned S/N and CERT lines on expansion; ALT SAT accepted results stay nested under their actual installation for eligible heat-treat control TCs only. No Earlier / Reference Calculations row. Unlinked legacy calculations and old failure data remain in storage/backups; do not infer a pass or fabricate a same-certificate result for undocumented installs.
- Directory Changes display/export routes use visibleDirectoryChanges68 and the TC-specific audit projection (tcAuditDiff295, tcAuditLegacyFields295, tcAuditResults295). New entries show changed date, serial, cert and accepted result count/status; existing raw ALT SAT arrays and whole-unit audit snapshots are projected to readable fields without rewriting historical data. Pending/failed/internal ID changes are not presented as completed TC replacements. Unattached passing records are explicitly reference-only. Other directory groups use original diff logic.
- Eight isolated test suites passed, including new tests/tc-audit.cjs and expanded ALT SAT history/legacy/pending behavior. All inline scripts and worker syntax checked. Browser smoke could not launch because installed Chromium executable is missing; real iPhone layout and service-worker upgrade remain unverified. Export a backup before upgrading and test with a disposable copy first.
