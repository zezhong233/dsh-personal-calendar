// Generated with node build.js. Edit ui/ and engine.js.
window.__ModuleLoader__.load({ id: "@local/quiet-calendar", factory(require) {
'use strict'
const React = require('react')
const { createElement: h, useState, useMemo, useEffect, useRef, useSyncExternalStore } = React
const styles = ".qc-theme {\n  --qc-bg:var(--dsw-alias-bg-base); --qc-fg:var(--dsw-alias-label-primary); --qc-sub:var(--dsw-alias-label-secondary);\n  --qc-edge:var(--dsw-alias-border-l1); --qc-blue:var(--dsw-alias-brand-primary); --qc-exam:var(--dsw-alias-state-error-primary);\n  --qc-deadline:var(--dsw-alias-state-warn-primary); --qc-meeting:var(--qc-blue); --qc-other:var(--dsw-alias-state-success-primary);\n  --qc-important:color-mix(in oklch,var(--qc-blue) 68%,var(--qc-exam)); --qc-birthday:color-mix(in oklch,var(--qc-exam) 62%,var(--qc-blue));\n  --qc-hover:color-mix(in srgb,var(--qc-fg) 5%,transparent); --qc-wash:color-mix(in srgb,var(--qc-blue) 7%,transparent);\n  color:var(--qc-fg); font-size:14px; line-height:1.55; font-variant-numeric:tabular-nums;\n}\n.qc-theme * {box-sizing:border-box}\n.qc-theme :is(h1,h2,h3,p) {margin:0;line-height:1.5}\n.qc-theme h1 {font-size:20px;font-weight:550;margin-right:12px}\n.qc-theme h2 {font-size:18px;font-weight:550}\n.qc-theme h3 {font-size:15px;font-weight:550;color:var(--qc-fg)}\n.qc-theme :is(strong,b) {font-weight:550}\n.qc-theme small,.qc-muted,.qc-legend {font-size:12px;color:var(--qc-sub)}\n.qc-page {container:calendar / inline-size;width:100%;height:100%;min-width:0;min-height:0;overflow:auto;background:var(--qc-bg);scrollbar-gutter:stable}\n.qc-sheet {padding:calc(28px + var(--dsh-frame-top-clearance,0px)) clamp(18px,4cqw,48px) 48px;max-width:1300px;margin:auto}\n.qc-line,.qc-actions,.qc-switch,.qc-offset,.qc-legend,.qc-detail,.qc-theme footer,.qc-notice,.qc-number,.qc-search {display:flex;align-items:center;gap:8px}\n.qc-line {justify-content:space-between;gap:12px}\n.qc-sheet header {margin-bottom:34px;flex-wrap:wrap}\n.qc-theme button {appearance:none;border:0;border-radius:8px;background:transparent;cursor:pointer;font:inherit;color:inherit;padding:0;transition:background-color .13s ease}\n.qc-theme button:disabled {opacity:.5;cursor:default}\n.qc-theme button:hover:not(:disabled) {background-color:var(--qc-hover)}\n.qc-theme :is(button,select,input,textarea):focus-visible {outline:2px solid var(--qc-blue);outline-offset:2px}\n.qc-theme .qc-btn {display:inline-flex;align-items:center;justify-content:center;gap:6px;height:32px;min-width:30px;padding:0 11px;font-size:13px;white-space:nowrap;font-weight:500}\n.qc-theme .qc-icon {width:30px;padding:0;color:var(--qc-sub)}\n.qc-theme .qc-primary,.qc-theme .qc-red {background:var(--qc-fg);color:var(--qc-bg);padding:0 14px}\n.qc-theme .qc-primary:hover:not(:disabled) {background:color-mix(in srgb,var(--qc-fg) 84%,var(--qc-bg))}\n.qc-theme .qc-red,.qc-theme .qc-red:hover:not(:disabled) {background:var(--qc-exam)}\n.qc-theme .qc-danger,.qc-theme .qc-error {color:var(--qc-exam)}\n.qc-theme .qc-danger,.qc-theme footer small {margin-right:auto}\n.qc-theme .qc-text {color:var(--qc-blue);font-size:12px}\n.qc-theme .qc-outline,.qc-search {border:1px solid var(--qc-edge)}\n.qc-theme .qc-switch {background:var(--qc-hover);padding:3px;border-radius:10px;gap:1px}\n.qc-switch .qc-btn {height:27px;color:var(--qc-sub);padding:0 13px;font-size:12px}\n.qc-switch button[aria-pressed=true],.qc-switch button[aria-pressed=true]:hover:not(:disabled) {background:var(--qc-bg);color:var(--qc-fg);box-shadow:0 1px 3px var(--qc-edge);border-radius:7px}\n.qc-search {color:var(--qc-sub);padding-inline:10px;border-radius:9px;min-width:0;height:32px}\n.qc-search input {background:transparent;color:var(--qc-fg);font:inherit;font-size:13px;border:0;min-width:0;width:clamp(90px,13cqw,170px)}\n.qc-search:focus-within {border-color:var(--qc-blue)}\n.qc-search input:focus-visible {outline:none}\n.qc-layout {display:grid;grid-template-columns:minmax(0,1fr) clamp(244px,26cqw,330px);gap:clamp(20px,3cqw,44px)}\n.qc-left,.qc-page aside {min-width:0}\n.qc-page aside {border-left:1px solid var(--qc-edge);padding-left:clamp(16px,2.4cqw,32px)}\n.qc-page aside section+section {margin-top:24px;border-top:1px solid var(--qc-edge);padding-top:18px}\n.qc-theme .qc-month-title {font-size:21px;font-weight:560;padding-inline:6px;margin-left:-6px;letter-spacing:-.02em}\n.qc-tools {margin-bottom:20px}\n.qc-tools input {color:inherit;background:transparent;font:inherit;border:1px solid var(--qc-edge);border-radius:6px;padding:4px}\n.qc-week,.qc-grid {display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}\n.qc-week {text-align:center;font-size:12px;color:var(--qc-sub);padding-block:2px 11px}\n.qc-week span:nth-child(n+6) {color:var(--qc-blue)}\n.qc-grid {border:1px solid var(--qc-edge);border-radius:16px;overflow:hidden;grid-auto-rows:clamp(104px,calc((100dvh - 324px) / var(--qc-weeks)),120px)}\n.qc-theme .qc-cell {display:flex;flex-direction:column;align-items:stretch;border-radius:0;border-right:1px solid var(--qc-edge);border-bottom:1px solid var(--qc-edge);min-width:0;padding:7px 6px;position:relative;gap:5px}\n.qc-cell:nth-child(7n) {border-right:none}\n.qc-cell:nth-last-child(-n+7) {border-bottom:none}\n.qc-cell:nth-child(7n),.qc-cell:nth-child(7n-1) {background-color:color-mix(in srgb,var(--qc-fg) 1.8%,transparent)}\n.qc-theme .qc-cell[aria-pressed=true] {background:var(--qc-wash)}\n.qc-cell[aria-pressed=true]::after {content:'';position:absolute;inset:2px;border-radius:11px;border:1px solid color-mix(in srgb,var(--qc-blue) 48%,transparent);pointer-events:none}\n.qc-theme .qc-cell:focus-visible {outline-offset:-3px}\n.qc-cell[data-fade=true]>* {opacity:.35}\n.qc-number {justify-content:space-between;gap:0;padding-right:3px}\n.qc-number b {flex:none;width:26px;height:26px;display:grid;place-items:center;font-size:14px;border-radius:50%}\n.qc-number small {font-size:12px;white-space:nowrap;color:color-mix(in srgb,var(--qc-fg) 24%,var(--qc-sub))}\n.qc-festival {display:flex;gap:5px;font-size:12px;line-height:15px;font-weight:550;text-align:left;padding-inline:4px;white-space:nowrap;flex:none}\n.qc-festival span {min-width:0;overflow:hidden;text-overflow:ellipsis}\n.qc-festival span,.qc-selected .qc-date-tag {color:color-mix(in srgb,var(--qc-other) 75%,var(--qc-fg))}\n.qc-festival [data-festive=true],.qc-selected .qc-date-tag[data-festive=true] {color:color-mix(in srgb,var(--qc-exam) 80%,var(--qc-fg))}\n.qc-cell:has(.qc-festival) {row-gap:3px}\n.qc-cell[aria-current=date] b {background:var(--qc-blue);color:var(--dsw-alias-label-primary-foreground,var(--qc-bg))}\n.qc-strips {display:grid;gap:3px;overflow:hidden;text-align:left}\n.qc-strips span {overflow:hidden;font-size:11px;line-height:18px;white-space:nowrap;text-overflow:ellipsis;padding:0 5px;border-radius:4px;color:color-mix(in srgb,var(--qc-color) 76%,var(--qc-fg));background:color-mix(in srgb,var(--qc-color) 11%,transparent)}\n.qc-strips small {padding-left:4px;font-size:11px;line-height:16px}\n.qc-dots {display:none;gap:3px;justify-content:center}\n.qc-dot {flex:none;display:inline-block;border-radius:50%;width:7px;height:7px;margin-right:7px;background:var(--qc-other);vertical-align:1px}\n.qc-dot[data-ink=exam] {background:var(--qc-exam)} .qc-dot[data-ink=deadline] {background:var(--qc-deadline)}\n.qc-dot[data-ink=meeting] {background:var(--qc-meeting)} .qc-dot[data-ink=important] {background:var(--qc-important)} .qc-dot[data-ink=birthday] {background:var(--qc-birthday)}\n.qc-legend {margin-top:18px;gap:8px 18px;flex-wrap:wrap;justify-content:center}\n.qc-section {min-height:32px;color:var(--qc-sub);font-size:12px}\n.qc-selected>small {display:block;margin:2px 0 14px}\n.qc-axis {position:relative;margin:32px 0 19px;isolation:isolate;font-size:11px}\n.qc-axis [data-band=\"0\"] {--qc-period:#199c88}\n.qc-axis [data-band=\"1\"] {--qc-period:#ac563d}\n.qc-axis [data-band=\"2\"] {--qc-period:color-mix(in srgb,#393c43 80%,var(--qc-fg))}\n.qc-tick {position:absolute;left:0;right:0;display:flex;align-items:center;gap:9px;transform:translateY(-50%);color:var(--qc-sub)}\n.qc-tick::after {content:'';flex:1;border-top:1px dashed var(--qc-edge);margin-left:10px}\n.qc-band {position:absolute;left:45px;right:0;background:color-mix(in srgb,var(--qc-period) 7%,transparent);border-radius:0 8px 8px 0}\n.qc-band::before {content:'';position:absolute;inset:1px auto 1px -2px;width:4px;border-radius:4px;background:var(--qc-period);outline:1px solid color-mix(in srgb,var(--qc-fg) 13%,transparent)}\n.qc-band span {position:absolute;right:calc(100% + 12px);top:50%;transform:translateY(-50%);color:color-mix(in srgb,var(--qc-period) 55%,var(--qc-fg));font-weight:550;font-size:11px}\n.qc-theme .qc-slot {position:absolute;left:62px;right:0;height:54px;display:grid;grid-template-rows:16px 19px 15px;align-content:center;text-align:left;padding:2px 7px;border-radius:7px;background:color-mix(in srgb,var(--qc-period) 13%,var(--qc-bg))}\n.qc-theme .qc-slot:hover:not(:disabled) {background:color-mix(in srgb,var(--qc-period) 23%,var(--qc-bg))}\n.qc-slot>*:not(svg) {min-width:0;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;line-height:16px}\n.qc-axis[data-compact=true] .qc-slot {height:30px;grid-template-rows:19px;grid-template-columns:auto minmax(0,1fr);gap:6px;align-items:center}\n.qc-axis[data-compact=true] .qc-slot small {display:none}\n.qc-slot[data-band=\"2\"] {box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--qc-period) 38%,transparent)}\n.qc-slot b {font-size:11px;color:color-mix(in srgb,var(--qc-period) 38%,var(--qc-fg))}\n.qc-axis .qc-slot strong {font-size:13px;line-height:19px}.qc-axis .qc-slot small {font-size:11px;line-height:15px}\n.qc-slot[data-done=true] strong {text-decoration:line-through;color:var(--qc-sub)}\n.qc-leader {position:absolute;right:100%;top:0;overflow:visible;pointer-events:none;color:color-mix(in srgb,var(--qc-period) 66%,var(--qc-fg))}\n.qc-muted {padding:10px 0}\n.qc-row {display:flex;align-items:center;min-width:0}\n.qc-theme .qc-row-main {display:flex;flex:1;align-items:center;min-width:0;gap:11px;padding:11px 7px;text-align:left;overflow-wrap:anywhere}\n.qc-row-body {flex:1;min-width:0;display:grid;gap:3px}\n.qc-row-body small {font-size:12px;white-space:pre-wrap}\n.qc-stem {background:var(--qc-color);width:3px;flex:none;align-self:stretch;border-radius:2px;opacity:.78}\n.qc-count {color:var(--qc-color);font-size:12px;display:flex;align-items:center;font-weight:550}\n.qc-row[data-done=true] .qc-row-body,.qc-strips [data-done=true] {text-decoration:line-through;opacity:.6}\n.qc-alarms {background:var(--qc-wash);border-radius:12px;padding:10px}\n.qc-alarms .qc-btn {padding-inline:5px}\n.qc-exams {margin-top:28px}\n.qc-exams .qc-row,.qc-special .qc-row {border-bottom:1px solid var(--qc-edge);padding:6px 0}\n.qc-exams .qc-count,.qc-special .qc-count {font-size:15px;font-weight:550}\n.qc-empty {padding:36px 14px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}\n.qc-empty>svg {color:var(--qc-blue);margin-bottom:4px}\n.qc-empty p {color:var(--qc-sub);max-width:265px;font-size:13px;line-height:1.8;text-wrap:pretty}\n.qc-special {max-width:840px;margin:4cqh auto}\n.qc-special .qc-empty {padding-top:12vh}\n.qc-theme progress {width:100%;height:3px;accent-color:var(--qc-blue)}\n.qc-notice,.qc-tip,.qc-modal {border:1px solid var(--qc-edge);color:var(--qc-fg);background:var(--dsw-alias-bg-overlay);box-shadow:0 16px 56px color-mix(in srgb,var(--qc-fg) 12%,transparent),0 3px 8px var(--qc-edge)}\n.qc-notice {position:fixed;bottom:30px;left:50%;transform:translateX(-50%);padding:9px 16px;border-radius:30px;pointer-events:none;z-index:4}\n.qc-tip {position:fixed;pointer-events:none;z-index:2000;overflow:hidden;border-radius:14px;padding:14px 16px;width:270px;overflow-wrap:anywhere}\n.qc-tip-label {color:var(--qc-sub);font-size:12px}\n.qc-tip>div+div {margin-top:10px}\n.qc-tip small {display:block;margin-left:14px}\n.qc-modal {width:min(475px,94vw);max-height:90dvh;border-radius:18px;overflow:auto;overscroll-behavior:contain;margin:auto;padding:0}\n.qc-modal::backdrop {background:color-mix(in srgb,var(--qc-fg) 16%,transparent);backdrop-filter:blur(2px)}\n.qc-modal-content {padding:21px 24px 22px;overflow-wrap:anywhere}\n.qc-modal .qc-subject {font-size:21px;margin:15px 0 18px}\n.qc-modal .qc-notes {white-space:pre-wrap;background:var(--qc-hover);border-radius:10px;padding:13px;margin-top:14px}\n.qc-detail {align-items:flex-start;margin:10px 0;gap:11px;font-size:13px}\n.qc-detail svg {flex:none;color:var(--qc-sub);margin-top:2px}\n.qc-fields {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 16px;margin:17px 0 12px}\n.qc-fields label {display:grid;gap:5px;min-width:0}\n.qc-fields :is(label>span,.qc-line>span) {color:var(--qc-sub);font-size:12px}\n.qc-fields :is(input,select,textarea) {min-width:0;width:100%;min-height:35px;font:inherit;color:inherit;border:1px solid var(--qc-edge);background:var(--qc-bg);border-radius:8px;padding:6px 9px;resize:vertical}\n.qc-fields input:disabled {opacity:.45}\n.qc-fields .qc-line select,.qc-offset select {width:auto}\n.qc-fields .qc-full {grid-column:1/-1}\n.qc-offset {margin-bottom:7px;font-size:13px}\n.qc-offset input {max-width:108px}\n.qc-theme footer {justify-content:flex-end;margin-top:20px;flex-wrap:wrap}\n.qc-modal [role=alert] {margin-top:15px}\n@container calendar (max-width:990px) {\n  .qc-number {justify-content:center;padding:0;flex-direction:column}.qc-number small {line-height:15px;font-size:11px}\n  .qc-festival {padding:0;font-size:11px;text-align:center;justify-content:center;gap:2px}.qc-grid {grid-auto-rows:120px}\n  .qc-legend {gap:8px 12px}.qc-theme .qc-cell {padding:6px 4px}\n}\n@container calendar (max-width:760px) {\n  .qc-layout {grid-template-columns:minmax(0,1fr)}.qc-page aside,.qc-left {display:contents}\n  .qc-alarms {order:-1}.qc-exams {order:2;margin-top:0}.qc-page aside section+section {margin-top:0;padding-top:12px}\n  .qc-sheet header {margin-bottom:22px}.qc-grid {grid-auto-rows:106px}\n  .qc-theme .qc-cell {padding:4px;gap:1px}.qc-strips {gap:1px}.qc-strips span {line-height:16px}\n  .qc-theme .qc-month-title {font-size:18px}\n}\n@container calendar (max-width:540px) {\n  .qc-sheet header>.qc-actions {width:100%;justify-content:space-between}.qc-search,.qc-search input {flex:1}\n  .qc-strips {display:none}.qc-dots {display:flex}.qc-dots .qc-dot {width:4px;height:4px;margin:0}\n  .qc-festival {font-size:10px}.qc-festival span+span {font-size:0;flex:none}.qc-festival span+span::before {content:'+';font-size:11px}\n  .qc-grid {grid-auto-rows:78px}.qc-theme .qc-cell {padding:5px 1px;gap:3px}.qc-legend {font-size:11px}\n  .qc-tools .qc-actions {gap:1px}.qc-theme .qc-tools {gap:1px}.qc-theme .qc-month-title {font-size:16px}\n}\n"
// Business dates are always Shanghai time (UTC+08:00), independent of the device timezone.
const MINUTE_MS		= 60_000
const DAY_MS		= 1_440 * MINUTE_MS
const SHANGHAI_MS	= 480 * MINUTE_MS
const LAST_DATE		= '9999-12-31'
const PRIORITY		= ['exam', 'important', 'deadline', 'birthday', 'meeting', 'other']

const DEFAULTS = Object.freeze({
    exam:      Object.freeze([10080, 4320, 1440, 120]),
    deadline:  Object.freeze([4320, 1440, 180]),
    meeting:   Object.freeze([30]),
    important: Object.freeze([1440, 120, 30]),
    birthday:  Object.freeze([10080, 1440, 0]),
    other:     Object.freeze([0]),
})

// Generated offline from Intl.DateTimeFormat('en-u-ca-chinese') in UTC+08 (ICU 78.2).
// Shift the calculated month starts 1954-02-04, 1955-02-23, 1999-01-18, 2012-08-18,
// 2027-02-07, 2057-09-29 and 2070-03-13 back one day, 2018-11-07 and 2030-02-02
// forward one day. Leap months in 1917, 1922 and 1987 follow months 2, 5 and 6.
// Calendar checks against Hong Kong Observatory https://www.hko.gov.hk/en/gts/time/conversion.htm
// and TigreGotico/chronologia https://github.com/TigreGotico/chronologia/blob/0141f01c1e4793ea36b672346dea9f7c5078a50b/chronologia/calendar_data/chinese.tab
// Low 4 bits give the leap month (0 for none). Each higher bit in order gives 29 or 30 days.
const LUNAR_YEARS = [
    /* 1901 */ 0x07520, 0x0ea50, 0x164a5, 0x064b0, 0x0a9b0, 0x15564, 0x056a0, 0x0b590, 0x17522, 0x07520,
    /* 1911 */ 0x1b256, 0x0b250, 0x0a4b0, 0x14ab5, 0x02ad0, 0x056b0, 0x0b692, 0x0da90, 0x1d927, 0x0e920,
    /* 1921 */ 0x0d250, 0x1a4d5, 0x0a560, 0x02b60, 0x15b54, 0x06d40, 0x0ea90, 0x1e922, 0x0e920, 0x0d266,
    /* 1931 */ 0x052b0, 0x0a570, 0x12b65, 0x0b5a0, 0x06d40, 0x0ec93, 0x07490, 0x16937, 0x0a930, 0x052b0,
    /* 1941 */ 0x0a5b6, 0x0aad0, 0x056a0, 0x1b554, 0x0ba40, 0x0b490, 0x1a932, 0x0a950, 0x152d7, 0x05360,
    /* 1951 */ 0x0aad0, 0x15aa5, 0x05b20, 0x0da50, 0x1d4a3, 0x0d4a0, 0x0a958, 0x0a970, 0x05560, 0x0ab56,
    /* 1961 */ 0x0ad50, 0x06d20, 0x0ea54, 0x0ea50, 0x064a0, 0x0c973, 0x0a9b0, 0x155a7, 0x056a0, 0x0b690,
    /* 1971 */ 0x17525, 0x0b520, 0x0b250, 0x164b4, 0x0a4b0, 0x14ab8, 0x02ad0, 0x056d0, 0x0b696, 0x0da90,
    /* 1981 */ 0x0d920, 0x1d254, 0x0d250, 0x1a4da, 0x0a560, 0x02b60, 0x05b56, 0x06d50, 0x0ea90, 0x1e925,
    /* 1991 */ 0x0e920, 0x0d260, 0x0a563, 0x0a570, 0x14d68, 0x035a0, 0x06d50, 0x16c95, 0x07490, 0x06930,
    /* 2001 */ 0x152b4, 0x052b0, 0x0a5b0, 0x155a2, 0x056a0, 0x1b557, 0x0ba40, 0x0b490, 0x1a935, 0x0a950,
    /* 2011 */ 0x052d0, 0x0aad4, 0x0ab50, 0x15aa9, 0x05d20, 0x0da50, 0x1d4a6, 0x0d4a0, 0x0c950, 0x152e4,
    /* 2021 */ 0x05560, 0x0ab50, 0x15b22, 0x06d20, 0x0ea56, 0x07250, 0x064b0, 0x0c975, 0x0cab0, 0x055a0,
    /* 2031 */ 0x0ad63, 0x0b690, 0x1752b, 0x0b520, 0x0b250, 0x1a4b6, 0x0a4b0, 0x04ab0, 0x055b5, 0x05ad0,
    /* 2041 */ 0x0b6a0, 0x1b522, 0x0d920, 0x1d257, 0x0d250, 0x0a550, 0x14ad5, 0x04b60, 0x05b50, 0x0daa3,
    /* 2051 */ 0x0ec90, 0x1e928, 0x0e920, 0x0d260, 0x0a566, 0x0a570, 0x05560, 0x06d54, 0x07550, 0x07490,
    /* 2061 */ 0x0e933, 0x06930, 0x152b7, 0x052b0, 0x0a5b0, 0x155a5, 0x056a0, 0x0b650, 0x174a4, 0x0b4a0,
    /* 2071 */ 0x1a958, 0x0a950, 0x052d0, 0x0aad6, 0x0ab50, 0x05aa0, 0x0ba54, 0x0da50, 0x0d4a0, 0x1c953,
    /* 2081 */ 0x0c960, 0x194e7, 0x05560, 0x0ab50, 0x15b25, 0x06d20, 0x0ea50, 0x0e4a4, 0x068b0, 0x0c978,
    /* 2091 */ 0x04ab0, 0x055b0, 0x0ad66, 0x0b6a0, 0x07520, 0x17254, 0x0b450, 0x0a8b0, 0x149b2,
]
const LUNAR_MONTHS = buildLunarMonths()

function buildLunarMonths() {
    let start = Date.parse('1901-02-19')
    return LUNAR_YEARS.map(pattern => {
        const months	= []
        const leap		= pattern & 15
        for (let i = 0; i < (leap ? 13 : 12); i++) {
            const days = 29 + ((pattern >> (i + 4)) & 1)
            if (leap && i === leap) months[i - 1].leapDays = days
            else months.push({ start, days, leapDays: 0 })
            start += days * DAY_MS
        }
        return months
    })
}

function isoDay(ms) {
    const date = new Date(ms)
    if (!(date.getUTCFullYear() >= 1 && date.getUTCFullYear() <= 9999)) throw new Error('日期超出公历 0001 至 9999 年的范围')
    return date.toISOString().slice(0, 10)
}

function validDay(date) {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith('0000')) return false
    const ms = Date.parse(date)
    return Number.isFinite(ms) && isoDay(ms) === date
}

function dayMs(date, label = '日期') {
    if (!validDay(date)) throw new Error(`${label}无效，请填写真实的公历日期，格式为 YYYY-MM-DD`)
    return Date.parse(date)
}

function today(now = Date.now()) {
    return isoDay(Number(now) + SHANGHAI_MS)
}

function addDays(date, n) {
    if (!Number.isInteger(n)) throw new Error('相隔天数必须是整数')
    return isoDay(dayMs(date) + n * DAY_MS)
}

function daysBetween(a, b) {
    return (dayMs(b) - dayMs(a)) / DAY_MS
}

function lunarOf(date) {
    const ms	= dayMs(date)
    const year	= Number(date.slice(0, 4))
    for (const index of [year - 1901, year - 1902]) {
        const months = LUNAR_MONTHS[index]
        if (!months || ms < months[0].start) continue
        for (const [i, { start, days, leapDays }] of months.entries()) {
            const offset = (ms - start) / DAY_MS
            if (offset < 0 || offset >= days + leapDays) continue
            const leap = offset >= days
            return { month: i + 1, day: offset + 1 - (leap ? days : 0), leap }
        }
    }
    return null
}

function* lunarDates({ month, day }, from, to) {
    // January/February can still belong to the previous lunar year.
    const first	= Math.max(1901, Number(from.slice(0, 4)) - 1)
    const last	= Math.min(2099, Number(to.slice(0, 4)))
    for (let year = first; year <= last; year++) {
        const { start, days } = LUNAR_MONTHS[year - 1901][month - 1]
        if (day > days) continue
        const date = isoDay(start + (day - 1) * DAY_MS)
        if (from <= date && date <= to) yield date
    }
}

function calendarText(value, label) {
    if (typeof value !== 'string') throw new Error(`${label}必须是文本`)
    return value.trim()
}

function calendarTime(value, label) {
    if (value === '') return ''
    if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) throw new Error(`${label}请用 24 小时制 HH:mm，例如 09:00`)
    return value
}

function normalizeLunar(value) {
    if (value === null) return null
    if (value?.leap) throw new Error('暂不支持指定闰月，请核对常月纪念日期')
    const { month, day } = value
    if (!Number.isInteger(month) || month < 1 || month > 12) throw new Error('农历月份应为 1 至 12 的整数，仅支持常月')
    if (!Number.isInteger(day) || day < 1 || day > 30) throw new Error('农历日应为 1 至 30 的整数')
    return { month, day }
}

function normalizeMinutes(value) {
    if (value === null) return null
    if (!Array.isArray(value)) throw new Error('请用分钟数组指定提醒，空数组表示静默，null 表示默认提醒')
    for (const n of value) {
        if (!Number.isInteger(n) || n < 0 || n > 527040) throw new Error('提前提醒的分钟数必须为 0 至 527040 的整数，最多提前 366 天')
    }
    return [...new Set(value)].sort((a, b) => b - a)
}

function reminderMinutes(event) {
    return event.reminders ?? DEFAULTS[event.kind]
}

// Only the persisted event may supply completion and acknowledgement records.
function normalizeEvent(input, previous = null, now = Date.now()) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('请提供一条日程对象')
    const data		= { ...previous, ...input }
    const id		= previous?.id ?? input.id
    const title		= calendarText(data.title ?? '', '标题')
    const { kind = 'other', until = '' } = data
    if (typeof id !== 'string' || !id.trim()) throw new Error('日程 ID 必须是非空字符串')
    if (!title) throw new Error('请填写日程标题')
    if (!PRIORITY.includes(kind)) throw new Error('日程类别应为 exam、deadline、meeting、important、birthday 或 other')

    const { time: start = '', endTime: end = '', location = '', notes = '', lunar: calendar = null, reminders: offsets = null } = data
    const time		= calendarTime(start, '开始时间')
    const endTime	= calendarTime(end, '结束时间')
    if (kind === 'exam' && !time) throw new Error('考试必须填写开始时间，请核对考试安排')
    if (endTime && (!time || endTime <= time)) throw new Error('结束时间必须晚于同一天的开始时间')

    const lunar		= normalizeLunar(calendar)
    const newLunar	= lunar?.month !== previous?.lunar?.month || lunar?.day !== previous?.lunar?.day
    const annual	= lunar || (kind === 'birthday' && previous?.kind !== 'birthday')
    const { repeat = annual ? 'yearly' : previous?.repeat ?? 'none' } = input
    if (!['none', 'weekly', 'monthly', 'yearly'].includes(repeat)) throw new Error('重复规则应为 none、weekly、monthly 或 yearly')
    if (lunar && repeat !== 'yearly') throw new Error('农历日程请使用每年重复（yearly）')

    let date = data.date
    if (lunar && (input.date === undefined || input.date === '')) {
        date = newLunar ? lunarDates(lunar, today(now), LAST_DATE).next().value : previous.date
        if (!date) throw new Error('没有找到下一次农历日期，支持的农历年份为 1901 至 2099 年')
    }
    dayMs(date, '首次日期')
    if (lunar && !lunarDates(lunar, date, date).next().value) throw new Error('首次公历日期与农历常月不符，请核对或省略公历日期。支持农历 1901 至 2099 年')
    if (until !== '' && dayMs(until, '重复截止日期') < dayMs(date)) throw new Error('重复截止日期不能早于首次日期')

    const event = {
        id, title, kind, date, time, endTime,
        location: calendarText(location, '地点'), notes: calendarText(notes, '备注'),
        repeat, until, lunar, reminders: normalizeMinutes(offsets), completed: {}, acknowledged: {},
    }
    const rescheduled = !previous || newLunar || ['date', 'time', 'endTime', 'repeat'].some(key => event[key] !== previous[key])
    if (!rescheduled) {
        const retained = entries => Object.fromEntries(Object.entries(entries ?? {}).filter(([day]) => !until || day <= until))
        event.completed = retained(previous.completed)
        if (reminderMinutes(event).join() === reminderMinutes(previous).join()) event.acknowledged = retained(previous.acknowledged)
    }
    return event
}

function monthIndex(date) {
    return Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1
}

function* eventDates(event, from, to) {
    const start	= event.date > from ? event.date : from
    const end	= event.until && event.until < to ? event.until : to
    if (start > end) return
    if (event.lunar) {
        yield* lunarDates(event.lunar, start, end)
    } else if (event.repeat === 'none') {
        if (event.date === start) yield start
    } else if (event.repeat === 'weekly') {
        const shift	= (7 - daysBetween(event.date, start) % 7) % 7
        const last	= Date.parse(end)
        for (let ms = Date.parse(start) + shift * DAY_MS; ms <= last; ms += 7 * DAY_MS) yield isoDay(ms)
    } else {
        // Anchor to the original day. Nonexistent dates such as 02-31 never roll forward.
        const step	= event.repeat === 'yearly' ? 12 : 1
        const first	= monthIndex(start)
        const last	= monthIndex(end)
        const skip	= (step - (first - monthIndex(event.date)) % step) % step
        for (let index = first + skip; index <= last; index += step) {
            const year	= String(Math.floor(index / 12)).padStart(4, '0')
            const month	= String(index % 12 + 1).padStart(2, '0')
            const date	= `${year}-${month}-${event.date.slice(8)}`
            if (start <= date && date <= end && validDay(date)) yield date
        }
    }
}

function eventTime(date, time) {
    return Date.parse(`${date}T${time || '09:00'}:00+08:00`)
}

function occurrences(events, from, to) {
    if (daysBetween(from, to) < 0) throw new Error('查询结束日期不能早于开始日期')
    const result = []
    for (const event of events) {
        for (const date of eventDates(event, from, to)) {
            result.push({ event, date, done: !!event.completed?.[date], at: eventTime(date, event.time) })
        }
    }
    return result.sort((a, b) => a.at - b.at)
}

function expiresAt({ event, date, at }) {
    const midnight = eventTime(date, '00:00') + DAY_MS
    if (event.kind === 'deadline') return (event.time ? at : midnight) + DAY_MS
    if (!event.time) return midnight
    if (event.endTime) return eventTime(date, event.endTime)
    // Keep an untimed-end event visible briefly after it begins, including across midnight.
    return at + (event.kind === 'exam' ? 120 : 60) * MINUTE_MS
}

function dueAt(item, now) {
    if (item.done || now >= expiresAt(item)) return null
    const offsets = reminderMinutes(item.event)
    for (let i = offsets.length - 1; i >= 0; i--) {
        const due = item.at - offsets[i] * MINUTE_MS
        if (due <= now) return due
    }
    return null
}

function reminders(events, now = Date.now()) {
    const date	= today(now)
    const from	= date === '0001-01-01' ? date : addDays(date, -1)
    const result = []
    for (const event of events) {
        const offsets = reminderMinutes(event)
        if (!offsets.length) continue
        const to = isoDay(Math.min(Date.parse(LAST_DATE), Date.parse(date) + Math.ceil(offsets[0] / 1440) * DAY_MS))
        for (const item of occurrences([event], from, to)) {
            const due = dueAt(item, now)
            if (due !== null && due > (event.acknowledged?.[item.date] ?? -Infinity)) result.push({ ...item, due })
        }
    }
    return result.sort((a, b) => PRIORITY.indexOf(a.event.kind) - PRIORITY.indexOf(b.event.kind) || a.at - b.at)
}

function setStatus(event, date, action, now = Date.now()) {
    const [item] = occurrences([event], date, date)
    if (!item) throw new Error(`这条日程在 ${date} 没有安排，请核对日期`)
    const completed		= { ...event.completed }
    const acknowledged	= { ...event.acknowledged }
    if (action === 'complete') completed[date] = true
    else if (action === 'reopen') {
        delete completed[date]
        delete acknowledged[date]
    } else if (action === 'ack') {
        const due = dueAt(item, now)
        if (due !== null && due > (acknowledged[date] ?? -Infinity)) acknowledged[date] = due
    } else throw new Error('日程操作应为 ack、complete 或 reopen')
    return { ...event, completed, acknowledged }
}

// Hong Kong Observatory, Gregorian-Lunar Calendar Conversion Tables (UTC+8).
// https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt (replace 2027 with the year).
// Two digits per month: first day, then second day minus 16.
const termDates = [
    /* 1901 */ '654365556666878888988786',
    /* 1902 */ '655365656676888888988787',
    /* 1903 */ '655476657676889898988787',
    /* 1904 */ '755465546566778787988776',
    /* 1905 */ '654365556666878888988786',
    /* 1906 */ '655365656666888888988787',
    /* 1907 */ '655476657676889898988787',
    /* 1908 */ '755465546566778787988776',
    /* 1909 */ '654365556666878888988786',
    /* 1910 */ '655365656666888888988787',
    /* 1911 */ '655476657676889898988787',
    /* 1912 */ '755465546566778787988776',
    /* 1913 */ '644365556666878888988786',
    /* 1914 */ '654365556666888888988787',
    /* 1915 */ '655466656676888898988787',
    /* 1916 */ '655465546566778787888676',
    /* 1917 */ '644365556566878887988776',
    /* 1918 */ '654365556666888888988786',
    /* 1919 */ '655466656676888898988787',
    /* 1920 */ '655465546566778787888676',
    /* 1921 */ '644365546566878887988776',
    /* 1922 */ '654365556666888888988786',
    /* 1923 */ '655365656676888898988787',
    /* 1924 */ '655465546566778787888676',
    /* 1925 */ '644365546566878887988776',
    /* 1926 */ '654365556666878888988786',
    /* 1927 */ '655365656676888888988787',
    /* 1928 */ '655465546565778787877676',
    /* 1929 */ '644365546566778787988776',
    /* 1930 */ '654365556666878888988786',
    /* 1931 */ '655365656676888888988787',
    /* 1932 */ '655465546565778787877676',
    /* 1933 */ '644365546566778787988776',
    /* 1934 */ '654365556666878888988786',
    /* 1935 */ '655365656666888888988787',
    /* 1936 */ '655465546565778787877676',
    /* 1937 */ '644365546566778787988776',
    /* 1938 */ '654365556666878888988786',
    /* 1939 */ '655365656666888888988787',
    /* 1940 */ '655465546565778787877676',
    /* 1941 */ '644365546566778787988776',
    /* 1942 */ '654365556666878888988786',
    /* 1943 */ '655365656666888888988787',
    /* 1944 */ '655465545565778787877676',
    /* 1945 */ '644365546566778787888676',
    /* 1946 */ '644365556666878887988786',
    /* 1947 */ '654365556666888888988787',
    /* 1948 */ '655455545565777787877676',
    /* 1949 */ '544365546566778787888676',
    /* 1950 */ '644365546566878887988786',
    /* 1951 */ '654365556666888888988787',
    /* 1952 */ '655455545565777787877676',
    /* 1953 */ '544365546566778787888676',
    /* 1954 */ '644365546566878887988776',
    /* 1955 */ '654365556666878888988786',
    /* 1956 */ '655454545565777787877676',
    /* 1957 */ '544365546566778787888676',
    /* 1958 */ '644365546566778787988776',
    /* 1959 */ '654365556666878888988786',
    /* 1960 */ '655354545565777777877676',
    /* 1961 */ '544365546565778787877676',
    /* 1962 */ '644365546566778787988776',
    /* 1963 */ '654365556666878888988786',
    /* 1964 */ '655354545565777777877676',
    /* 1965 */ '544365546565778787877676',
    /* 1966 */ '644365546566778787988776',
    /* 1967 */ '654365556666878888988786',
    /* 1968 */ '655354545555777777877676',
    /* 1969 */ '544365546565778787877676',
    /* 1970 */ '644365546566778787988776',
    /* 1971 */ '654365556666878888988786',
    /* 1972 */ '655354545555777777877676',
    /* 1973 */ '544365545565778787877676',
    /* 1974 */ '644365546566778787988776',
    /* 1975 */ '654365556666878887988786',
    /* 1976 */ '655354445555777777877676',
    /* 1977 */ '544365545565777787877676',
    /* 1978 */ '644365546566778787888776',
    /* 1979 */ '654365556566878887988786',
    /* 1980 */ '655354445555777777877676',
    /* 1981 */ '544365545565777787877676',
    /* 1982 */ '644365546566778787888676',
    /* 1983 */ '644365546566878887988786',
    /* 1984 */ '654354445555767777877676',
    /* 1985 */ '544355545565777787877676',
    /* 1986 */ '544365546566778787888676',
    /* 1987 */ '644365546566778887988776',
    /* 1988 */ '654354445555767777877675',
    /* 1989 */ '544354545565777777877676',
    /* 1990 */ '544365546565778787888676',
    /* 1991 */ '644365546566778787988776',
    /* 1992 */ '654354445555767777877675',
    /* 1993 */ '544254545565777777877676',
    /* 1994 */ '544365546565778787877676',
    /* 1995 */ '644365546566778787988776',
    /* 1996 */ '654354445555767777877675',
    /* 1997 */ '544254545555777777877676',
    /* 1998 */ '544365546565778787877676',
    /* 1999 */ '644365546566778787988776',
    /* 2000 */ '654354445555767777877675',
    /* 2001 */ '544254545555777777877676',
    /* 2002 */ '544365546565778787877676',
    /* 2003 */ '644365546566778787988776',
    /* 2004 */ '654354445555767777877675',
    /* 2005 */ '544254545555777777877676',
    /* 2006 */ '544365545565777787877676',
    /* 2007 */ '644365546566778787988776',
    /* 2008 */ '654354445555767776877675',
    /* 2009 */ '544254445555777777877676',
    /* 2010 */ '544365545565777787877676',
    /* 2011 */ '644365546566778787888776',
    /* 2012 */ '654354445455767776877675',
    /* 2013 */ '544254445555767777877676',
    /* 2014 */ '544365545565777787877676',
    /* 2015 */ '644365546566778787888676',
    /* 2016 */ '644354435455767776877675',
    /* 2017 */ '543254445555767777877676',
    /* 2018 */ '544355545565777787877676',
    /* 2019 */ '544365546565778787888676',
    /* 2020 */ '644354435455667676877675',
    /* 2021 */ '543254445555767777877675',
    /* 2022 */ '544354545565777777877676',
    /* 2023 */ '544365546565778787888676',
    /* 2024 */ '644354435455667676877665',
    /* 2025 */ '543254445555767777877675',
    /* 2026 */ '544254545555777777877676',
    /* 2027 */ '544365546565778787877676',
    /* 2028 */ '644354435455667676877665',
    /* 2029 */ '543254445555767777877675',
    /* 2030 */ '544254545555777777877676',
    /* 2031 */ '544365546565778787877676',
    /* 2032 */ '644354435455667676877665',
    /* 2033 */ '543254445555767777877675',
    /* 2034 */ '544254545555777777877676',
    /* 2035 */ '544365545565777787877676',
    /* 2036 */ '644354435455667676877665',
    /* 2037 */ '543254445555767777877675',
    /* 2038 */ '544254545555777777877676',
    /* 2039 */ '544365545565777787877676',
    /* 2040 */ '644354435455667676877665',
    /* 2041 */ '543254445455767776877675',
    /* 2042 */ '544254445555777777877676',
    /* 2043 */ '544365545565777787877676',
    /* 2044 */ '644354435455667676777665',
    /* 2045 */ '543254435455767776877675',
    /* 2046 */ '544254445555767777877676',
    /* 2047 */ '544365545565777787877676',
    /* 2048 */ '644354435454667676777565',
    /* 2049 */ '533254435455667676877675',
    /* 2050 */ '543254445555767777877676',
    /* 2051 */ '544354545565777777877676',
    /* 2052 */ '544354435454667676777565',
    /* 2053 */ '533254435455667676877675',
    /* 2054 */ '543254445555767777877676',
    /* 2055 */ '544354545555777777877676',
    /* 2056 */ '544354435454667676777565',
    /* 2057 */ '533254435455667676877665',
    /* 2058 */ '543254445555767777877675',
    /* 2059 */ '544354545555777777877676',
    /* 2060 */ '544354435454667676766565',
    /* 2061 */ '533254435455667676877665',
    /* 2062 */ '543254445555767777877675',
    /* 2063 */ '544254545555777777877676',
    /* 2064 */ '544354435454667676766565',
    /* 2065 */ '533254435455667676877665',
    /* 2066 */ '543254445555767777877675',
    /* 2067 */ '544254545555777777877676',
    /* 2068 */ '544354434454666676766565',
    /* 2069 */ '533254435455667676877665',
    /* 2070 */ '543254445455767776877675',
    /* 2071 */ '544254545555777777877676',
    /* 2072 */ '544354434454666676766565',
    /* 2073 */ '533254435455667676777665',
    /* 2074 */ '543254445455767776877675',
    /* 2075 */ '544254445555767777877676',
    /* 2076 */ '544354434454666676766565',
    /* 2077 */ '533254435455667676777665',
    /* 2078 */ '543254435455667776877675',
    /* 2079 */ '544254445555767777877676',
    /* 2080 */ '544354434454666676766565',
    /* 2081 */ '533254435454667676777565',
    /* 2082 */ '543254435455667676877675',
    /* 2083 */ '543254445555767777877676',
    /* 2084 */ '544343434454666666766565',
    /* 2085 */ '433254435454667676777565',
    /* 2086 */ '533254435455667676877675',
    /* 2087 */ '543254445555767777877676',
    /* 2088 */ '544343434444666666766565',
    /* 2089 */ '433254435454667676777565',
    /* 2090 */ '533254435455667676877665',
    /* 2091 */ '543254445555767777877675',
    /* 2092 */ '544343434444666666766565',
    /* 2093 */ '433254435454667676766565',
    /* 2094 */ '533254435455667676877665',
    /* 2095 */ '543254445555767777877675',
    /* 2096 */ '544243434444666666766565',
    /* 2097 */ '433254435454666676766565',
    /* 2098 */ '533254435455667676877665',
    /* 2099 */ '543254445555767777877675',
    /* 2100 */ '544254545555777777877676',
]




const solarTerms = '小寒 大寒 立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至'.split(' ')
const solarFestivals = {
    '01-01': '元旦', '03-08': '妇女节', '03-12': '植树节', '05-01': '劳动节', '05-04': '青年节',
    '06-01': '儿童节', '07-01': '建党节', '08-01': '建军节', '09-10': '教师节', '10-01': '国庆节',
}
const lunarFestivals = {
    '1-1': '春节', '1-15': '元宵节', '2-2': '龙抬头', '3-3': '上巳节', '5-5': '端午节',
    '7-7': '七夕', '7-15': '中元节', '8-15': '中秋节', '9-9': '重阳节', '12-8': '腊八节',
    '12-23': '北方小年', '12-24': '南方小年',
}

function almanac(date) {
    const [year, month, day] = date.split('-').map(Number)
    const code = termDates[year - 1901]
    const index = (month - 1) * 2 + Number(day > 15)
    const term = code && day === Number(code[index]) + (index % 2) * 16 ? solarTerms[index] : ''
    const lunar = lunarOf(date)
    const festivals = []
    if (lunar && !lunar.leap) {
        const name = lunarFestivals[`${lunar.month}-${lunar.day}`]
        if (name) festivals.push(name)
    }
    if (lunar?.month === 12 && lunar.day >= 29) {
        const next = lunarOf(addDays(date, 1))
        if (next?.month === 1 && next.day === 1) festivals.push('除夕')
    }
    const fixed = solarFestivals[date.slice(5)]
    if (fixed) festivals.push(fixed)
    if (term === '清明') festivals.push('清明节')
    return { lunar, festivals, term }
}

// Keep reminder time independent of whether the calendar panel is mounted.
function createStore(ctx) {
    const subscribers = new Set()
    const getSnapshot = () => state
    const subscribe = fn => { subscribers.add(fn); return () => subscribers.delete(fn) }
    let state = { events: [], alerts: [], now: Date.now(), ready: false, issue: '' }
    let current, clock, retry, stopped = false, revision = '', failures = 0

    function publish(patch) {
        if (stopped) return
        const now = Date.now()
        state = { ...state, ...patch, now, alerts: reminders(patch.events ?? state.events, now) }
        for (const fn of subscribers) fn()
    }
    function tick() {
        clearTimeout(clock)
        if (stopped) return
        publish({})
        clock = setTimeout(tick, 60020 - Date.now() % 60000)
    }
    async function call(endpoint, payload, signal) {
        const result = await ctx.connection.rpc.call('/quiet-calendar', endpoint, payload, signal)
        if (!result.ok) throw new Error(result.error.message)
        return result.value
    }
    function applySnapshot(result) {
        if (result.events) {
            revision = result.revision
            publish({ events: result.events, issue: '', ready: true })
        } else if (state.issue) publish({ issue: '' })
    }
    async function watch() {
        if (stopped) return
        clearTimeout(retry)
        current?.abort()
        const controller = current = new AbortController()
        while (!controller.signal.aborted) {
            try {
                const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(35000)])
                const result = await call('watch', { revision }, signal)
                if (controller.signal.aborted) return
                applySnapshot(result)
                failures = 0
            } catch (error) {
                if (controller.signal.aborted) return
                publish({ issue: error.message })
                retry = setTimeout(watch, Math.min(30000, 1000 * 2 ** failures++))
                return
            }
        }
    }
    async function change(request) {
        const result = await call('change', request, AbortSignal.timeout(15000))
        current?.abort()
        applySnapshot(result)
        watch()
        return result.event
    }
    function resume() {
        if (document.visibilityState === 'hidden') return
        tick()
        watch()
    }
    ctx.effect(() => {
        tick()
        watch()
        window.addEventListener('focus', resume)
        document.addEventListener('visibilitychange', resume)
        return () => {
            stopped = true
            current?.abort()
            clearTimeout(clock)
            clearTimeout(retry)
            window.removeEventListener('focus', resume)
            document.removeEventListener('visibilitychange', resume)
        }
    })
    return { useCalendar: () => useSyncExternalStore(subscribe, getSnapshot), change, refresh: resume }
}

const copy = {
    morningBand: ['早上', 'Morning'], afternoonBand: ['下午', 'Afternoon'], eveningBand: ['晚上', 'Evening'],
    early: ['07:00 之前', 'Before 07:00'], timeline: ['当日时间轴', 'Day timeline'],
    calendar: ['日历', 'Calendar'], month: ['月历', 'Month'], days: ['重要日子', 'Dates to remember'],
    add: ['新建日程', 'New event'], edit: ['编辑日程', 'Edit event'], save: ['保存', 'Save'], cancel: ['取消', 'Cancel'],
    today: ['今天', 'Today'], tomorrow: ['明天', 'Tomorrow'], yesterday: ['昨天', 'Yesterday'],
    prev: ['上个月', 'Previous month'], next: ['下个月', 'Next month'], upcoming: ['近期日程', 'Coming up'],
    more: ['全部', 'All'], close: ['关闭', 'Close'], dayOnly: ['当日日程', 'Day schedule'],
    empty: ['今天没有安排', 'No plans for today'], clear: ['这天没有安排', 'Nothing scheduled'],
    noLater: ['近期没有其他日程', 'Nothing else coming up'],
    emptyHelp: ['把考试表截图发到对话里，我来填好时间、考场和座位。', 'Send your exam timetable in chat to add times, rooms and seat numbers.'],
    emptyDays: ['还没有重要日子', 'No special dates yet'],
    daysHelp: ['在对话里告诉我家人的生日或纪念日，公历和农历都可以。', 'Tell me a birthday or anniversary in chat, using the solar or Chinese lunar calendar.'],
    daysHint: ['生日和每年重复的日程', 'Birthdays and yearly events'], addBirthday: ['添加生日', 'Add birthday'],
    exams: ['考试安排', 'Upcoming exams'], overdue: ['已逾期', 'Overdue'], started: ['已开始', 'Started'],
    exam: ['考试', 'Exam'], deadline: ['截止', 'Due'], meeting: ['会议', 'Meeting'], important: ['重要会议', 'Key meeting'],
    birthday: ['生日', 'Birthday'], other: ['其他', 'Other'],
    none: ['不重复', 'Once'], weekly: ['每周', 'Weekly'], monthly: ['每月', 'Monthly'], yearly: ['每年', 'Yearly'],
    ack: ['知道了', 'Got it'], complete: ['标记完成', 'Mark done'], reopen: ['撤销完成', 'Reopen'], done: ['已完成', 'Done'],
    reminders: ['提醒', 'Reminders'], readHint: ['仅关闭这次提醒，后续提醒保留', 'Dismiss this reminder only'],
    title: ['标题', 'Title'], titleHint: ['日程名称', 'Event title'], kind: ['类别', 'Category'], date: ['日期', 'Date'],
    time: ['开始', 'Start'], end: ['结束', 'End'], allDay: ['全天', 'All day'], due: ['截止时间', 'Due time'],
    location: ['地点', 'Location'], room: ['考场', 'Exam room'], notes: ['备注', 'Notes'], seat: ['座位号、证件或其他备注', 'Seat number, ID or other notes'],
    repeat: ['重复', 'Repeat'], until: ['重复至', 'Repeat until'],
    defaults: ['按类别提醒', 'Category defaults'], quiet: ['不提醒', 'Off'], custom: ['自定义', 'Custom'],
    onTime: ['准时', 'On time'], before: ['提前', 'Before'], minute: ['分钟', 'min'], hour: ['小时', 'h'], day: ['天', 'd'],
    morning: ['全天日程按上午 9 点提醒', 'All-day events use 09:00'], timezone: ['北京时间', 'China Standard Time'],
    lunar: ['农历', 'Lunar'], solar: ['公历', 'Gregorian'], lunarMonth: ['农历月份', 'Lunar month'], lunarDay: ['农历日期', 'Lunar day'],
    lunarHint: ['按农历常月计算，遇到小月跳过三十。', 'Uses regular lunar months. Day 30 skips short months.'],
    series: ['修改会应用到整个重复日程。', 'Changes apply to the whole series.'],
    remove: ['删除', 'Delete'], deleteSeries: ['删除整个系列', 'Delete series'],
    confirm: ['确定删除这项日程？', 'Delete this event?'], confirmSeries: ['确定删除整组重复日程？', 'Delete every occurrence in the series?'],
    details: ['日程详情', 'Event details'], retry: ['重试', 'Retry'], syncing: ['正在同步日程', 'Loading calendar'],
    offline: ['暂时无法同步日历', 'Calendar sync paused'], acked: ['本次提醒已读', 'Reminder dismissed'],
    saved: ['已保存日程', 'Event saved'], deleted: ['已删除日程', 'Event deleted'], restored: ['已恢复日程', 'Event reopened'],
    addAlert: ['增加提醒', 'Add reminder'], removeAlert: ['移除提醒', 'Remove reminder'],
    search: ['搜索日程', 'Search events'], noResults: ['没有匹配的日程', 'No matching events'],
    noRange: ['暂无即将到来的日期', 'No upcoming date'], conflict: ['与其他日程时间重叠', 'Overlaps another event'],
    back: ['返回日历', 'Back to calendar'], inChat: ['回到对话', 'Back to chat'],
}

function language(ctx) {
    const id = 'quietCalendar'
    for (const [index, lang] of ['zh', 'en'].entries()) {
        const dict = Object.fromEntries(Object.entries(copy).map(([key, pair]) => [key, pair[index]]))
        ctx.effect(() => ctx.locale.register(id, lang, dict))
    }
    const t = ctx.locale.bind(id)
    const zh = () => ctx.locale.getLocale().active.startsWith('zh')
    const pretty = (day, options = { month: 'short', day: 'numeric' }) => new Date(day).toLocaleDateString(zh() ? 'zh-CN' : 'en-US', { ...options, timeZone: 'UTC' })
    const relative = n => n === 0 ? t('today') : n === 1 ? t('tomorrow') : n === -1 ? t('yesterday') : new Intl.RelativeTimeFormat(zh() ? 'zh-CN' : 'en-US').format(n, 'day')
    const lunarMonth = n => zh() ? '正二三四五六七八九十冬腊'[n-1] + '月' : `M${n}`
    const lunarDay = n => zh() ? n === 10 ? '初十' : n === 20 ? '二十' : n === 30 ? '三十' : '初十廿'[Math.floor(n/10)] + '十一二三四五六七八九'[n%10] : `D${n}`
    const lunarText = l => (l.leap ? (zh() ? '闰' : 'Leap ') : '') + lunarMonth(l.month) + (zh() ? '' : ' ') + lunarDay(l.day)
    const unit = value => value && !(value % 1440) ? 1440 : value && !(value % 60) ? 60 : 1
    const units = { 1: 'minute', 60: 'hour', 1440: 'day' }
    const duration = n => n ? `${n/unit(n)} ${t(units[unit(n)])}` : t('onTime')
    const schedule = e => {
        const mins = e.reminders ?? DEFAULTS[e.kind]
        if (!mins.length) return t('quiet')
        const offsets = mins.filter(Boolean).map(duration).join(' · ')
        const text = !offsets ? '' : zh() ? t('before') + ' ' + offsets : offsets + ' before'
        return [text, mins.includes(0) ? t('onTime') : ''].filter(Boolean).join(' · ')
    }
    return { t, zh, pretty, relative, lunarMonth, lunarDay, lunarText, unit, units, duration, schedule }
}

const glyphs = {
    calendar: 'M8 3v4m8-4v4M3 10h18M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 14h2m3 0h2m-7 3h2',
    days: 'M12 3c1.1 5.7 3.3 7.9 9 9-5.7 1.1-7.9 3.3-9 9-1.1-5.7-3.3-7.9-9-9 5.7-1.1 7.9-3.3 9-9Z',
    prev: 'm14.5 6-6 6 6 6', next: 'm9.5 6 6 6-6 6', add: 'M5 12h14M12 5v14', close: 'M6 6l12 12M6 18 18 6',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3.5 2',
    location: 'M19.5 10c0 5-7.5 11-7.5 11S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
    check: 'm5 12 4.5 4.5L19 7', search: 'm16.5 16.5 4.5 4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z',
    bell: 'M18 9a6 6 0 1 0-12 0c0 6-2 6-2 8h16c0-2-2-2-2-8ZM10 20q2 2 4 0',
    repeat: 'M4 10V9q0-3 3-3h12m-3-3 3 3-3 3m4 5v1q0 3-3 3H5m3-3-3 3 3 3',
    heart: 'M20.5 6.5C18 3 14 4.5 12 7 10 4.5 6 3 3.5 6.5-1 13 12 21 12 21s13-8 8.5-14.5Z',
    back: 'M20 12H4m7-7-7 7 7 7',
    chat: 'M8 18l-4 3v-5a7 7 0 0 1-1-4V9q0-6 6-6h6q6 0 6 6v3q0 6-6 6H8Zm0-10h8m-8 5h5',
}
function icon(name, size = 16, props = {}) {
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, ...props }, h('path', { d: glyphs[name] }))
}
const btn = (label, click, cls = '', child = label, props = {}) => h('button', {
    type: 'button', className: `qc-btn ${cls}`, onClick: click, 'aria-label': label, ...props,
}, child)
const actionIcon = (glyph, label, click, props) => btn(label, click, 'qc-icon', icon(glyph), { title: label, ...props })
const dot = kind => h('i', { className: 'qc-dot', 'data-ink': kind, 'aria-hidden': true })
const keyFor = item => item.event.id + '@' + item.date
const timeFor = (event, t) => event.time ? event.time + (event.endTime ? `–${event.endTime}` : '') : t('allDay')
const listOf = (length, fn) => Array.from({ length }, (_, index) => fn(index))
const startOfMonth = date => date.slice(0, 8) + '01'
const shiftMonth = (month, step) => startOfMonth(addDays(startOfMonth(month), step > 0 ? 32 : -1))
const color = kind => ({ '--qc-color': `var(--qc-${kind})` })

function calendarDays(month) {
    const lead = (new Date(month).getUTCDay() + 6) % 7
    const length = Math.ceil((daysBetween(month, shiftMonth(month, 1)) + lead) / 7) * 7
    return listOf(length, index => addDays(month, index - lead))
}
function upcomingDates(events, first) {
    return events.map(event => {
        const from = event.date > first ? event.date : first
        // Leap days and some lunar dates can have multi-year gaps.
        const next = eventDates(event, from, LAST_DATE)
        for (const date of next) {
            if (!event.completed[date]) return occurrences([event], date, date)[0]
        }
        return occurrences([event], event.date, event.date)[0]
    }).filter(Boolean).sort((a, b) => a.at - b.at)
}
function conflictFor(item, entries) {
    const { event, date } = item
    return event.time && !item.done && entries.some(row => {
        const other = row.event
        if (row.done || row.date !== date || !other.time || event.id === other.id) return false
        return event.time === other.time || (other.time < (event.endTime || event.time) && event.time < (other.endTime || other.time))
    })
}

function Modal({ label, close, children }) {
    const ref = useRef(null)
    useEffect(() => {
        const dialog = ref.current
        dialog.showModal()
        dialog.querySelector('[data-start]')?.focus()
        return () => dialog.close()
    }, [])
    return h('dialog', { ref, className: 'qc-modal', 'aria-label': label,
        onCancel: e => { e.preventDefault(); close() }, onKeyDown: e => e.stopPropagation(),
        onClick: e => { if (e.target === ref.current) close() },
    }, h('div', { className: 'qc-modal-content' }, children))
}

function createNavigation(store, lang) {
    const { t, zh, relative, pretty } = lang
    function CalendarIcon({ size, useDocumentPortal }) {
        const { alerts, now, events } = store.useCalendar()
        const notices = badgeList(events, alerts, now)
        const [pos, setPos] = useState(null)
        const Portal = useDocumentPortal()
        const enter = e => {
            if (!notices.length || size !== 16) return
            const rect = e.currentTarget.getBoundingClientRect()
            setPos({ left: Math.max(8, Math.min(rect.right + 12, innerWidth - 286)), top: Math.min(innerHeight - 112, rect.bottom + 10) })
        }
        return h(React.Fragment, null, icon('calendar', size, {
            onPointerEnter: enter, onPointerLeave: () => setPos(null), onClick: () => setPos(null),
        }), pos && notices.length > 0 && h(Portal, null,
            h('div', { role: 'tooltip', className: 'qc-tip qc-theme', style: { ...pos, maxHeight: innerHeight - pos.top - 10 } },
                h('style', null, styles), h('div', { className: 'qc-tip-label' }, t('reminders'), ' · ', notices.length),
                notices.map(({ event, date }) => h('div', { key: event.id + date, style: color(event.kind) },
                    h('strong', null, dot(event.kind), event.title),
                    h('small', null, [relative(daysBetween(today(now), date)), pretty(date), event.time, event.location].filter(Boolean).join(' · '))
                )))))
    }
    function Badge({ wide }) {
        const { alerts, now, issue, events } = store.useCalendar()
        const notices = badgeList(events, alerts, now)
        const first = notices[0]
        if (!first && !issue) return null
        const kind = first?.event.kind ?? 'deadline'
        const n = first && daysBetween(today(now), first.date)
        const time = first?.event.time
        const when = !n && time ? time : relative(n ?? 0)
        let text = issue ? '!' : ''
        if (kind === 'exam') {
            text = n < 0 ? t('overdue') : examBadgeLabel(first, now, zh(), relative)
        } else if (first && kind === 'deadline') {
            text = n < 0 || (time && first.at < now) ? t('overdue') : zh() ? `${when}${time && !n ? ' ' : ''}${t(kind)}` : `${t(kind)} ${when.toLowerCase()}`
        } else if (kind === 'birthday' && n === 0) text = first.event.title
        const extra = text && notices.length > 1 ? ` +${notices.length - 1}` : ''
        const desc = first ? notices.map(x => `${x.event.title} ${x.date} ${x.event.time}`).join(' · ') : t('offline')
        const ink = kind === 'exam' ? '--dsw-alias-state-error-primary' : kind === 'deadline' ? '--dsw-alias-state-warn-primary' : '--dsw-alias-brand-primary'
        return h('span', { title: desc, 'aria-label': desc, role: 'img', style: {
            display: 'block', fontSize: 11, fontWeight: 550, lineHeight: '18px', borderRadius: 10, fontVariantNumeric: 'tabular-nums',
            ...(wide ? { color: `var(${ink})`, maxWidth: 154, minWidth: 18, paddingInline: 6, textAlign: 'center', boxSizing: 'border-box', overflow: 'hidden',
                textOverflow: 'ellipsis', whiteSpace: 'nowrap', background: `color-mix(in srgb, var(${ink}) 11%, transparent)` }
                : { width: 6, height: 6, background: `var(${ink})` }),
        } }, wide && (text ? text + extra : notices.length))
    }
    return { CalendarIcon, Badge }
}

function examBadgeLabel(first, now, Chinese, relative) {
    const days = daysBetween(today(now), first.date)
    const when = !days && first.event.time ? first.event.time : relative(days)
    const shortTitle = first.event.title.replace(/(?:期末考试|考试)$/, '') || first.event.title
    return Chinese ? `${when} · ${shortTitle}` : `${shortTitle} · ${when.toLowerCase()}`
}

function nearestExamFocus(events, now) {
    const day = today(now)
    let nearest = null
    for (const item of occurrences(events, day, addDays(day, 366))) {
        if (item.event.kind !== 'exam' || item.done || now >= expiresAt(item)) continue
        const offsets = item.event.reminders ?? DEFAULTS.exam
        if (!offsets.length || now < item.at - Math.max(...offsets) * MINUTE_MS) continue
        if (!nearest || item.at < nearest.at) nearest = item
    }
    return nearest
}

// Keep the closest active exam in front of the other due reminders.
function badgeList(events, alerts, now) {
    const focus = nearestExamFocus(events, now)
    return focus ? [focus, ...alerts.filter(item => item.event.id !== focus.event.id || item.date !== focus.date)] : alerts
}

function createEditor(lang) {
    const { t, pretty, lunarMonth, lunarDay, lunarText, units, unit, schedule } = lang
    const field = (name, control, wide = false) => h('label', { className: wide ? 'qc-full' : '' }, h('span', null, t(name)), control)
    const select = (value, values, change, fmt = t, props = {}) => h('select', {
        value, onChange: e => change(e.target.value), ...props,
    }, values.map(v => h('option', { key: v, value: v }, fmt(v))))
    function Editor({ draft, close, save, busy, error }) {
        const [event, setEvent] = useState(() => ({ title: '', time: '', endTime: '', location: '', notes: '', repeat: 'none',
            until: '', lunar: null, reminders: null, kind: 'other', ...draft }))
        const [offsets, setOffsets] = useState(() => (event.reminders?.length ? event.reminders : DEFAULTS[event.kind]).map(n => [n / unit(n), unit(n)]))
        const { kind, repeat, lunar, reminders: alerts } = event
        const mode = alerts === null ? 'defaults' : alerts.length ? 'custom' : 'quiet'
        const patch = values => setEvent(old => ({ ...old, ...values }))
        const input = (key, type = 'text', props = {}) => h('input', { type, value: event[key],
            onChange: e => patch({ [key]: e.target.value }), ...props })
        const updateOffsets = rows => {
            setOffsets(rows)
            patch({ reminders: rows.map(([n, scale]) => n * scale) })
        }
        function chooseKind(next) {
            const values = { kind: next }
            if (next === 'birthday') Object.assign(values, { repeat: 'yearly', time: '', endTime: '' })
            if (kind === 'birthday' && next !== 'birthday' && !lunar) values.repeat = 'none'
            if (mode === 'defaults') setOffsets(DEFAULTS[next].map(n => [n / unit(n), unit(n)]))
            patch(values)
        }
        const switchCalendar = value => {
            if (!!lunar === (value === 'lunar')) return
            const { month, day } = lunarOf(event.date || today()) ?? { month: 1, day: 1 }
            patch(value === 'lunar' ? { lunar: { month, day }, repeat: 'yearly' } : { lunar: null })
        }
        function submit(e) {
            e.preventDefault()
            const { id, completed, acknowledged, ...data } = event
            if (lunar) data.date = ''
            if (repeat === 'none') data.until = ''
            if (!event.time) data.endTime = ''
            if (data.lunar) data.lunar = { month: data.lunar.month, day: data.lunar.day }
            save({ action: id ? 'update' : 'add', id, event: data })
        }
        const title = t(event.id ? 'edit' : 'add')
        return h(Modal, { label: title, close }, h('form', { onSubmit: submit },
            h('div', { className: 'qc-line' }, h('h2', null, title), actionIcon('close', t('close'), close)),
            draft.id && draft.repeat !== 'none' && h('p', { className: 'qc-muted' }, t('series')),
            h('div', { className: 'qc-fields' },
                field('title', input('title', 'text', { required: true, 'data-start': true, placeholder: t('titleHint'), maxLength: 250 }), true),
                field('kind', select(kind, Object.keys(DEFAULTS), chooseKind)),
                field('repeat', select(repeat, ['none', 'weekly', 'monthly', 'yearly'], value => patch({ repeat: value }), t, { disabled: !!lunar })),
                h('div', { className: 'qc-full qc-line' }, h('span', null, t('date')),
                    h('div', { className: 'qc-switch' }, ['solar', 'lunar'].map(v => btn(t(v), () => switchCalendar(v), '', t(v), { key: v, 'aria-pressed': !!lunar === (v === 'lunar') })))),
                lunar ? h(React.Fragment, null,
                    field('lunarMonth', select(lunar.month, listOf(12, i => i+1), n => patch({ lunar: { month: +n, day: lunar.day } }), lunarMonth)),
                    field('lunarDay', select(lunar.day, listOf(30, i => i+1), n => patch({ lunar: { month: lunar.month, day: +n } }), lunarDay)),
                    h('small', { className: 'qc-full' }, t('lunarHint')))
                    : input('date', 'date', { required: true, className: 'qc-full', 'aria-label': t('date'), min: '1901-01-01', max: '2099-12-31' }),
                field(kind === 'deadline' ? 'due' : 'time', input('time', 'time', { required: kind === 'exam' })),
                field('end', input('endTime', 'time', { disabled: !event.time })),
                repeat !== 'none' && field('until', input('until', 'date', { min: lunar ? undefined : event.date })),
                field(kind === 'exam' ? 'room' : 'location', input('location'), repeat === 'none'),
                field('notes', h('textarea', { rows: 2, placeholder: kind === 'exam' ? t('seat') : '', value: event.notes, onChange: e => patch({ notes: e.target.value }) }), true),
                h('div', { className: 'qc-line qc-full' }, h('span', null, t('reminders')), select(mode, ['defaults', 'custom', 'quiet'], v => {
                    if (v === 'custom') updateOffsets(offsets.length ? offsets : [[30, 1]])
                    else patch({ reminders: v === 'quiet' ? [] : null })
                }, t, { 'aria-label': t('reminders') })),
                mode === 'custom' && h('div', { className: 'qc-full' }, offsets.map(([value, scale], i) => {
                    const replace = pair => updateOffsets(offsets.map((r, j) => i === j ? pair : r))
                    return h('div', { key: i, className: 'qc-offset' }, t('before'),
                        h('input', { type: 'number', min: 0, max: 527040/scale, required: true, 'aria-label': t('before'), value, onChange: e => replace([e.target.value, scale]) }),
                        select(scale, [1, 60, 1440], n => replace([value, +n]), n => t(units[n]), { 'aria-label': t('reminders') }),
                        actionIcon('close', t('removeAlert'), () => updateOffsets(offsets.filter((_, j) => i !== j))))
                }), btn(t('addAlert'), () => updateOffsets([...offsets, [1, 60]]), 'qc-text')),
                mode !== 'quiet' && h('small', { className: 'qc-full' }, [schedule(event), !event.time && t('morning')].filter(Boolean).join(' · '))),
            error && h('p', { className: 'qc-error', role: 'alert' }, error),
            h('footer', null, h('small', null, t('timezone')), btn(t('cancel'), close), h('button', { disabled: busy, className: 'qc-btn qc-primary', type: 'submit' }, t('save')))))
    }
    function Detail({ item, alert, close, edit, save, busy, error }) {
        const { event: e, date, done } = item
        const [confirm, setConfirm] = useState(false)
        const series = e.repeat !== 'none'
        const act = action => save({ action, id: e.id, date: action === 'delete' ? undefined : date })
        const line = (glyph, text) => text && h('div', { className: 'qc-detail' }, icon(glyph), h('span', null, text))
        return h(Modal, { label: t('details'), close },
            h('div', { className: 'qc-line' }, h('b', { style: color(e.kind) }, dot(e.kind), t(e.kind)), actionIcon('close', t('close'), close)),
            h('h2', { className: 'qc-subject' }, e.title),
            line('calendar', [pretty(date, { dateStyle: 'full' }), timeFor(e, t)].join(' · ')), line('location', e.location),
            series && line('repeat', [t(e.repeat), e.lunar && t('lunar') + ' ' + lunarText(e.lunar), e.until && `${t('until')} ${e.until}`].filter(Boolean).join(' · ')),
            line('bell', done ? t('done') : schedule(e)), e.notes && h('div', { className: 'qc-notes' }, e.notes),
            error && h('p', { role: 'alert', className: 'qc-error' }, error),
            confirm && h('p', { role: 'alert' }, t(series ? 'confirmSeries' : 'confirm')),
            confirm ? h('footer', null, btn(t('cancel'), () => setConfirm(false)), btn(t(series ? 'deleteSeries' : 'remove'), () => act('delete'), 'qc-red', undefined, { disabled: busy })) :
                h('footer', null, btn(t('remove'), () => setConfirm(true), 'qc-danger'), btn(t('edit'), () => edit(e)),
                    btn(t(done ? 'reopen' : 'complete'), () => act(done ? 'reopen' : 'complete'), alert ? 'qc-outline' : 'qc-primary', undefined, { disabled: busy }),
                    alert && btn(t('ack'), () => act('ack'), 'qc-primary', undefined, { title: t('readHint'), disabled: busy })))
    }
    return { Editor, Detail }
}

const boundaries = [420, 720, 1110, 1440]
const bandNames = ['morningBand', 'afternoonBand', 'eveningBand']
const minutesOf = text => Number(text.slice(0, 2)) * 60 + Number(text.slice(3))
const axisPosition = minute => Math.max(0, (minute - boundaries[0]) / (1440 - boundaries[0]))
const percent = fraction => `${fraction * 100}%`

// Keep the time markers exact. Only move the captions when they would overlap.
function layoutDay(items, gridHeight = 0) {
    const outside = [], timed = []
    for (const item of items) {
        const { time, endTime } = item.event
        if (!time || (minutesOf(time) < 420 && (!endTime || minutesOf(endTime) <= 420))) {
            outside.push(item)
            continue
        }
        const start = minutesOf(time)
        const end = endTime ? minutesOf(endTime) : start
        const band = start < 720 ? 0 : start < 1110 ? 1 : 2
        timed.push({ item, start, end, band })
    }
    timed.sort((a, b) => a.start - b.start)
    const groups = bandNames.map((_, i) => timed.filter(entry => entry.band === i))
    const compact = groups.some(group => group.length > 3)
    const step = compact ? 34 : 58
    const fraction = i => axisPosition(boundaries[i+1]) - axisPosition(boundaries[i])
    const height = Math.max(340, gridHeight, ...groups.map((group, i) => Math.ceil((group.length * step + 6) / fraction(i))))
    groups.forEach((group, i) => {
        let bottom = height * axisPosition(boundaries[i]) + 3
        const end = height * axisPosition(boundaries[i+1]) - 3
        group.forEach((entry, index) => {
            entry.y = height * axisPosition(entry.start)
            entry.span = height * axisPosition(entry.end) - entry.y
            const latest = end - (group.length - index) * step
            entry.top = Math.min(latest, Math.max(bottom, entry.y - 12))
            bottom = entry.top + step
        })
    })
    return { height, timed, outside, compact }
}

function DayTimeline({ items, show, lang, row, gridRef }) {
    const { t } = lang
    const [gridHeight, setGridHeight] = useState(0)
    React.useLayoutEffect(() => {
        const grid = gridRef.current
        const measure = () => setGridHeight(grid.offsetHeight)
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(grid)
        return () => observer.disconnect()
    }, [gridRef])
    const { height, timed, outside, compact } = layoutDay(items, gridHeight)
    return h(React.Fragment, null,
        outside.map(item => row(item, 'day')),
        h('div', { className: 'qc-axis', 'data-compact': compact, style: { height }, role: 'group', 'aria-label': t('timeline') },
            boundaries.map((minute, i) => {
                const y = axisPosition(minute)
                const label = ['07:00', '12:00', '18:30', '24:00'][i]
                return h('div', { key: minute, className: 'qc-tick', style: { top: percent(y) } }, label)
            }),
            bandNames.map((key, band) => {
                const start = axisPosition(boundaries[band])
                const length = axisPosition(boundaries[band + 1]) - start
                return h('div', { key, className: 'qc-band', 'data-band': band, style: { top: percent(start), height: percent(length) } },
                    h('span', null, t(key)))
            }),
            timed.map(({ item, y, top, span, band }) => {
                const e = item.event
                const when = timeFor(e, t)
                const conflict = conflictFor(item, items)
                const description = [when, e.title, e.location, e.notes, conflict && t('conflict'), item.done && t('done')].filter(Boolean).join(' · ')
                return h('button', { key: keyFor(item), type: 'button', className: 'qc-slot', 'data-band': band, 'data-done': item.done,
                    style: { top }, onClick: () => show(item), title: description, 'aria-label': description },
                    h('svg', { className: 'qc-leader', width: 17, height: 54, 'aria-hidden': true },
                        h('path', { d: `M0 ${y-top} C9 ${y-top} 8 12 17 12`, stroke: 'currentColor', fill: 'none', strokeOpacity: .65 }),
                        span > 0 && h('path', { d: `M0 ${y-top}v${span}`, stroke: 'currentColor', strokeWidth: 6, strokeLinecap: 'round' }),
                        h('circle', { cx: 0, cy: y-top, r: 4, fill: 'currentColor', stroke: 'var(--qc-bg)', strokeWidth: 1.5 })),
                    h('span', null, h('b', null, compact ? e.time : when), conflict && h('b', { className: 'qc-error' }, ' !'), item.done && ' ✓'),
                    h('strong', null, e.title),
                    h('small', null, [e.location, e.notes].filter(Boolean).join(' · ')))
            })))
}

function createPage(ctx, store, lang) {
    const { t, zh, pretty, relative, lunarText, lunarDay, lunarMonth } = lang
    const { Editor, Detail } = createEditor(lang)
    const toChat = () => ctx.layout.selectPanel(null)
    const header = (title, action) => h('div', { className: 'qc-line qc-section' }, h('h3', null, title), action)

    function dateLabels(date) {
        const { lunar, festivals, term } = almanac(date)
        const lunarLabel = lunar ? `${t('lunar')}${zh() ? '' : ' '}${lunarText(lunar)}` : ''
        const names = [...festivals]
        if (term && term !== '清明') names.push(term)
        return { lunar, lunarLabel, names, festivalCount: festivals.length }
    }
    function Month({ selected, pick, first, day, entries, create, gridRef }) {
        const cells = calendarDays(first)
        const groups = Object.groupBy(entries, item => item.date)
        const move = step => pick(shiftMonth(first, step))
        const [choosing, choose] = useState(false)
        return h('div', { className: 'qc-month' },
            h('div', { className: 'qc-line qc-tools' },
                choosing ? h('input', { type: 'month', value: first.slice(0, 7), min: '1901-01', max: '2099-12', 'aria-label': t('month'), autoFocus: true,
                    onBlur: () => choose(false), onChange: e => { const value = e.target.value; if (value && e.target.validity.valid) pick(value + '-01') } })
                    : btn(t('month'), () => choose(true), 'qc-month-title', pretty(first, { month: 'long', year: 'numeric' })),
                h('div', { className: 'qc-actions' }, actionIcon('prev', t('prev'), () => move(-1), { disabled: first <= '1901-01-01' }),
                    btn(t('today'), () => pick(day), 'qc-outline'), actionIcon('next', t('next'), () => move(1), { disabled: first >= '2099-12-01' }))),
            h('div', { className: 'qc-week' }, listOf(7, i => h('span', { key: i }, pretty(cells[i], { weekday: zh() ? 'narrow' : 'short' })))),
            h('div', { ref: gridRef, className: 'qc-grid', style: { '--qc-weeks': cells.length / 7 } }, cells.map(date => {
                const items = (groups[date] ?? []).toSorted((a, b) => Number(a.done) - Number(b.done)
                    || Number(b.event.kind === 'exam') - Number(a.event.kind === 'exam'))
                const { lunar, lunarLabel, names, festivalCount } = dateLabels(date)
                const other = startOfMonth(date) !== first
                const isToday = day === date
                const hint = [pretty(date, { dateStyle: 'full' }), lunarLabel, ...names, ...items.map(({ event: e }) => [e.time, e.title, e.location].filter(Boolean).join(' '))].filter(Boolean).join('\n')
                return h('button', { type: 'button', key: date, className: 'qc-cell', 'aria-current': isToday ? 'date' : undefined,
                    'aria-pressed': date === selected, 'data-fade': other, title: hint, 'aria-label': hint,
                    onClick: () => pick(date), onDoubleClick: () => create({ date }),
                    onKeyDown: e => {
                        const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
                        if (!step) return
                        e.preventDefault()
                        const next = addDays(date, step)
                        const grid = e.currentTarget.parentElement
                        pick(next)
                        requestAnimationFrame(() => grid.querySelector('[aria-pressed=true]')?.focus())
                    }, tabIndex: date === selected ? 0 : -1 },
                    h('span', { className: 'qc-number' }, h('b', null, Number(date.slice(-2))),
                        lunar && h('small', null, lunar.day === 1 ? (lunar.leap ? (zh() ? '闰' : 'L') : '') + lunarMonth(lunar.month) : lunarDay(lunar.day))),
                    names.length > 0 && h('span', { className: 'qc-festival' }, names.map((name, i) =>
                        h('span', { key: name, 'data-festive': i < festivalCount }, name))),
                    h('span', { className: 'qc-strips' }, items.slice(0, items.length > 2 ? 1 : 2).map(({ event, done }) =>
                        h('span', { key: event.id, style: color(event.kind), 'data-done': done }, event.title)), items.length > 2 && h('small', null, '+', items.length - 1)),
                    h('span', { className: 'qc-dots' }, ...items.filter(x => !x.done).slice(0, 4).map(x => dot(x.event.kind))))
            })),
            h('div', { className: 'qc-legend' }, Object.keys(DEFAULTS).map(k => h('span', { key: k }, dot(k), t(k)))))
    }

    function CalendarPage() {
        const { events, alerts, now, ready, issue } = store.useCalendar()
        const gridRef = useRef(null)
        const day = today(now)
        const [chosen, choose] = useState(null)
        const selected = chosen ?? day
        const first = startOfMonth(selected)
        const [view, setView] = useState('month')
        const [query, search] = useState('')
        const [modal, setModal] = useState(null)
        const [busy, setBusy] = useState(false)
        const [error, setError] = useState('')
        const [notice, setNotice] = useState('')
        const [limit, setLimit] = useState(8)
        const needle = query.trim().toLowerCase()
        const pick = date => { choose(date === day ? null : date); setLimit(8) }
        const open = next => { if (!busy) { setError(''); setModal(next) } }
        const edit = draft => open({ draft })
        const close = () => open(null)
        const add = () => edit(view === 'days' ? { date: day, kind: 'birthday', repeat: 'yearly' } : { date: selected })
        const show = item => open({ item })
        const entries = useMemo(() => {
            const cells = calendarDays(first)
            return occurrences(events, cells[0], cells.at(-1))
        }, [events, first])
        const coming = useMemo(() => occurrences(events, day, addDays(day, 366)).filter(x => !x.done), [events, day])
        const examList = coming.filter(x => x.event.kind === 'exam' && expiresAt(x) > now)
        const todayList = entries.filter(x => x.date === selected)
        const matches = useMemo(() => upcomingDates(events.filter(e => needle ? [e.title, e.notes, e.location, e.date].some(v => v.toLowerCase().includes(needle)) : e.kind === 'birthday' || e.repeat === 'yearly'), day), [needle, events, day])
        const alertKeys = new Set(alerts.map(keyFor))
        const nextList = coming.filter(x => x.date !== selected && expiresAt(x) > now && !alertKeys.has(keyFor(x)))
        const selectedEvent = modal?.item && events.find(e => e.id === modal.item.event.id)
        const current = selectedEvent && occurrences([selectedEvent], modal.item.date, modal.item.date)[0]
        useEffect(() => { if (modal?.item && !current) setModal(null) }, [current, modal])
        useEffect(() => {
            if (!notice) return
            const timer = setTimeout(() => setNotice(''), 2400)
            return () => clearTimeout(timer)
        }, [notice])
        async function save(request) {
            if (busy) return
            setBusy(true)
            setError('')
            try {
                const event = await store.change(request)
                if (request.event && view === 'month') {
                    if (!request.id || !occurrences([event], selected, selected).length) pick(upcomingDates([event], day)[0]?.date ?? event.date)
                    search('')
                }
                setModal(null)
                setNotice(t(({ delete: 'deleted', complete: 'done', reopen: 'restored', ack: 'acked' })[request.action] ?? 'saved'))
            } catch (err) { setError(err.message) } finally { setBusy(false) }
        }
        function row(item, mode = '') {
            const { event: e, date, done } = item
            const delta = daysBetween(day, date)
            const active = alertKeys.has(keyFor(item))
            const when = mode === 'day' ? '' : Math.abs(delta) < 2 ? relative(delta) : pretty(date, date.slice(0, 4) !== day.slice(0, 4) ? { dateStyle: 'medium' } : undefined)
            const subtitle = [when, timeFor(e, t), e.location, e.lunar && t('lunar') + ' ' + lunarText(e.lunar)].filter(Boolean)
            const detail = mode === 'special' && delta >= 0 ? relative(delta) : active && icon('bell', 14)
            const conflict = conflictFor(item, mode === 'day' ? entries : coming)
            return h('div', { className: 'qc-row', key: keyFor(item), style: color(e.kind), 'data-done': done },
                h('button', { type: 'button', onClick: () => show(item), className: 'qc-row-main' },
                    h('span', { className: 'qc-stem' }), h('span', { className: 'qc-row-body' },
                        h('strong', null, e.title), h('small', null, subtitle.join(' · ')),
                        e.kind === 'exam' && e.notes && h('small', null, e.notes),
                        conflict && h('small', { className: 'qc-error' }, t('conflict'))),
                    mode !== 'alarm' && h('span', { className: 'qc-count' }, done ? icon('check') : detail)),
                mode === 'alarm' && btn(t('ack'), () => save({ action: 'ack', id: e.id, date }), 'qc-text', undefined, { disabled: busy, title: t('readHint') }))
        }
        const empty = (title, hint, action) => h('div', { className: 'qc-empty' }, icon(view === 'days' ? 'heart' : 'calendar', 28),
            h('strong', null, title), hint && h('p', null, hint), action)
        const chat = btn(t('inChat'), toChat, 'qc-text', h(React.Fragment, null, icon('chat'), t('inChat')))
        const selectedInfo = dateLabels(selected)
        const chosenTitle = [selected === day && t('today'), pretty(selected, { month: 'short', day: 'numeric', weekday: 'short' })].filter(Boolean).join(' · ')
        const listView = needle || view === 'days'
        return h('div', { className: 'qc-page qc-theme' }, h('style', null, styles),
            h('div', { className: 'qc-sheet' },
                h('header', { className: 'qc-line' },
                    h('div', { className: 'qc-actions' }, h('h1', null, t('calendar')), h('div', { className: 'qc-switch' }, ['month', 'days'].map(v =>
                        btn(t(v), () => { setView(v); search('') }, '', t(v), { key: v, 'aria-pressed': v === view && !needle })))),
                    h('div', { className: 'qc-actions' }, h('div', { className: 'qc-search' }, icon('search'), h('input', { type: 'search', 'aria-label': t('search'), placeholder: t('search'), value: query, onChange: e => search(e.target.value) })),
                        btn(t(view === 'days' ? 'addBirthday' : 'add'), add, 'qc-primary', h(React.Fragment, null, icon('add'), t(view === 'days' ? 'addBirthday' : 'add')), { disabled: !ready }))),
                issue && h('div', { className: 'qc-error qc-line', role: 'alert' }, t('offline'), ' · ', issue, btn(t('retry'), store.refresh, 'qc-outline')),
                error && !modal && h('div', { className: 'qc-error', role: 'alert' }, error),
                !ready && !issue && h('progress', { 'aria-label': t('syncing') }),
                ready && (listView ? h('section', { className: 'qc-special' },
                    header(needle ? t('search') : t('daysHint'), needle && btn(t('back'), () => search(''), 'qc-text')),
                    matches.length ? matches.map(x => row(x, 'special')) : needle ? empty(t('noResults')) : empty(t('emptyDays'), t('daysHelp'), chat)) :
                    h('div', { className: 'qc-layout' }, h('div', { className: 'qc-left' },
                        h(Month, { selected, pick, first, day, entries, create: edit, gridRef }),
                        examList.length > 0 && h('section', { className: 'qc-exams' }, header(t('exams'), examList.length),
                            examList.map(item => row(item, 'special')))),
                    h('aside', null,
                        !!alerts.length && h('section', { className: 'qc-alarms' }, header(t('reminders'), alerts.length), alerts.map(item => row(item, 'alarm'))),
                        h('section', { className: 'qc-selected' }, header(chosenTitle, actionIcon('add', t('add'), add)),
                            h('small', null, selectedInfo.lunarLabel, selectedInfo.names.map((name, i) =>
                                h('span', { key: name, className: 'qc-date-tag', 'data-festive': i < selectedInfo.festivalCount }, ' · ', name)), ' · ', t('timezone')),
                            h(DayTimeline, { items: todayList, show, lang, row, gridRef }),
                            !todayList.length && (events.length ? h('p', { className: 'qc-muted' }, t('clear')) : empty(t(selected === day ? 'empty' : 'clear'), t('emptyHelp'), chat))),
                        !!nextList.length && h('section', { className: 'qc-soon' }, header(t('upcoming')),
                            nextList.slice(0, limit).map(x => row(x)),
                            nextList.length > limit && btn(t('more'), () => setLimit(nextList.length), 'qc-text', `${t('more')} (${nextList.length})`))))),
                notice && h('div', { className: 'qc-notice', role: 'status' }, icon('check'), notice),
                modal?.draft && h(Editor, { draft: modal.draft, close, save, busy, error }),
                current && h(Detail, { item: current, alert: alertKeys.has(keyFor(current)), close, edit, save, busy, error })))
    }
    return CalendarPage
}

return {
    inject: ['slots', 'locale', 'layout', 'connection'],
    apply(ctx) {
        const id = 'quiet-calendar'
        const store = createStore(ctx)
        const lang = language(ctx)
        const { CalendarIcon, Badge } = createNavigation(store, lang)
        const mount = (spec, component) => ctx.slots.inject(spec.name, () => ctx.slots.register({ ...spec, locale: 'quietCalendar' }, component))
        mount({ name: 'main', key: id }, createPage(ctx, store, lang))
        mount({ name: 'sidebar.panellist', id, order: 31, label: () => lang.t('calendar') }, CalendarIcon)
        mount({ name: 'sidebar.panellist.trailing', id }, Badge)
    },
}

}})
