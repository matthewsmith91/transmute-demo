import{i as e,m as t,t as n}from"./transport-BN0-v9rS.js";var r=`avery`,i=`sam`,a=`jordan`,o=`us.anthropic.claude-opus-5-5`,s=`us.anthropic.claude-haiku-5-5`,c={[o]:{input:4,output:20},[s]:{input:.1,output:.5}},l=e=>{let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},u=(e,t)=>Array.from({length:t},()=>Math.floor(e()*16).toString(16)).join(``),d=e=>{let t=u(l(e*7919+17),32);return`${t.slice(0,8)}-${t.slice(8,12)}-4${t.slice(13,16)}-a${t.slice(17,20)}-${t.slice(20)}`},f=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0},p=(e,t=72)=>{let n=e.replace(/\s+/g,` `).trim();return n.length>t?`${n.slice(0,t-1)}…`:n},m=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`),h=e=>`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360" font-family="system-ui, sans-serif" font-size="14" fill="#27313b"><rect width="640" height="360" fill="#f5f7f9"/><rect width="640" height="48" fill="#24476b"/><text x="32" y="30" fill="#fff" font-weight="700">Acme</text><text x="608" y="30" fill="#c9d8e6" text-anchor="end">Appointments   Invoices   Wallet</text><text x="32" y="98" font-size="22" font-weight="600">${m(e.heading)}</text>${e.lines.map((e,t)=>`<rect x="32" y="${132+t*52}" width="576" height="40" rx="6" fill="#fff" stroke="#dfe3e8"/><text x="48" y="${157+t*52}" xml:space="preserve">${m(e)}</text>`).join(``)}${e.note?`<text x="320" y="214" text-anchor="middle" fill="#64717e" font-size="16">${m(e.note)}</text>`:``}${e.button?`<rect x="478" y="74" width="130" height="34" rx="6" fill="#24476b"/><text x="543" y="96" fill="#fff" text-anchor="middle">${m(e.button)}</text>`:``}</svg>`,ee=e=>e.split(`
`).filter(e=>/^[+-]/.test(e)&&!/^(\+\+\+|---) /.test(e)).length,te=e=>[...e.matchAll(/^diff --git a\/(\S+)/gm)].map(e=>e[1]),ne={intake:`intake`,context:`context`,planning:`planning`,awaiting_approval:`planning`,executing:`execution`,verifying:`verify`,reviewing:`review`,awaiting_merge:`delivery`},g=e=>({kind:`system`,id:e}),_=e=>({kind:`agent`,id:e}),v=e=>({kind:`human`,id:e}),y=(e,t,n)=>{let d=l(t.n*104729+3),m=()=>u(d,40),y=(e,t)=>e+d()*(t-e),b=e.product===`acme`?`acme-platform`:`globex-api`,x=`transmute/${t.ticketKey}-${e.slug}`,S=`https://example.com/example-org/${b}/pull/${t.prNumber}`,C=m(),w=[],T=`intake`,E=e.diff,D=(e,t=`text/plain;charset=utf-8`)=>{let r=`sha256:${u(l(f(e)),64)}`;return n.set(r,{type:t,body:e}),r},O=(e,t,n,r,i,a={})=>{let o=w.length+1;return w.push({gap:e,row:{seq:o,station:ne[T],actor:t,type:n,summary:i,blobs:[],data:r,...a}}),o},k=(e=T,t=y(1,4),n=1)=>{T=e,O(t,g(`worker`),`station.started`,{status:T,attempt:n},`${T} · attempt ${n}`)},A=(e,t={},n=``)=>O(1,g(`worker`),`station.completed`,{status:T,next:e,...t},`${T} → ${e}${n}`),j=(e,t,n)=>O(1,g(`worker`),`run.waiting`,{reason:e,conditions:t,sinceSeq:w.length,on:n},`on ${e}`),M=(e,t,n,r,i,a,o=`end_turn`)=>{let s=a?{sessionId:a}:{},l=O(y(1,3),_(e),`model.request`,{modelId:t,messageCount:1+Math.floor(d()*6),tools:[`recall`,`search_code`]},`${t} · tools: recall, search_code`,{blobs:[D(n)],...s}),u=Math.round(i.in*y(.8,1.2)),f=Math.round(i.out*y(.8,1.2)),m=c[t],h={modelId:t,inputTokens:u,outputTokens:f,usd:(u*m.input+f*m.output)/1e6};O(y(8,40),_(e),`model.response`,{stopReason:o,content:[{text:r}]},`${o} · in ${u} out ${f} · $${h.usd.toFixed(4)} · "${p(r,40)}"`,{usage:h,parentSeq:l,...s})},N=(e,t,n,r,i,a=!1)=>{let o=i?{sessionId:i}:{},s=O(y(1,4),_(e),`tool.call`,{name:t,input:n},`${t}(${p(JSON.stringify(n),50)})`,o);O(y(1,6),_(e),`tool.result`,{output:r,isError:a},`${a?`error`:`success`}: ${p(r,60)}`,{parentSeq:s,...o})},P=(e,t,n={})=>O(1,g(`worker`),`message.posted`,{kind:e,text:t},`out ${e} · jira: "${p(t,50)}"`,{refs:{channel:`jira`,direction:`out`,...n}}),F=e=>{let t=String(1e4+Math.floor(d()*8e4));O(y(12,30),g(`jira-channel`),`message.delivered`,{},`as comment ${t}`,{refs:{messageId:String(e),commentId:t},parentSeq:e})},I=(e,t,n)=>O(n,v(e),`message.posted`,{kind:`reply`,text:t},`in reply · jira: "${p(t,50)}"`,{refs:{channel:`jira`,direction:`in`,from:`member`}}),L=(n,i)=>{M(`planner`,o,`Ticket ${t.ticketKey}: ${e.title}\n\n${e.body}\n\nWrite plan v${n} for this ticket.`,`I'll check how ${e.files[0]} is used before I write the plan.`,{in:14e3,out:300},void 0,`tool_use`),N(`planner`,`search_code`,{query:e.search},`${e.files.length} files: ${e.files.join(`, `)}`),N(`planner`,`recall`,{query:e.title},`No earlier run changed these files.`),M(`planner`,o,`Ticket ${t.ticketKey}: ${e.title}\n\n${e.body}\n\nFiles:\n${e.files.join(`
`)}`,i,{in:22e3,out:1400});let a={planVersion:String(n)};O(2,_(`planner`),`plan.posted`,{version:n,text:i},`v${n}`,{refs:a,blobs:[D(i,`text/markdown;charset=utf-8`)]});let s=P(`plan`,`Plan v${n}\n\n${i}\n\nReply "approve" or say what to change.`,a);A(`awaiting_approval`),k(`awaiting_approval`),j(`approval of plan v${n}`,[`approval.granted`,`approval.denied`].map(e=>({type:e,match:a})),{kind:`person`,who:[r]}),F(s)},R=(t,n)=>{let r=[`clarity`,`acceptance`,`ambiguity`].map(e=>({dimension:e,status:`scored`,score:n.some(t=>t.dimension===e)?2:4+Math.round(d())}));M(`readiness`,o,`Is this ticket ready to plan?\n\n# ${e.title}\n\n${e.body}`,n.length?`One dimension needs an answer from the requester.`:`The ticket is clear enough to plan.`,{in:6e3,out:500}),O(1,_(`readiness`),`readiness.scored`,{scores:r,decision:{ready:!n.length,below:n},minScore:3},n.length?`not ready: ${n[0].dimension}`:`ready to plan`,{refs:{planVersion:`1`,round:String(t)}})},z=(t,n,r)=>{let i=`s${t}`,a=te(E);if(M(`claude-code`,o,n,t===1?`I'll read the files the plan names, then make the change and its tests.`:`I'll reproduce the problem first.`,{in:38e3,out:400},i,`tool_use`),t===1){N(`claude-code`,`Grep`,{pattern:e.search},`Found ${e.files.length} files`,i);for(let t of e.files.slice(0,2))N(`claude-code`,`Read`,{file_path:t},`Read ${20+Math.floor(d()*90)} lines`,i);for(let e of a)N(`claude-code`,`Edit`,{file_path:e},`The file has been updated.`,i);N(`claude-code`,`Bash`,{command:`pnpm test`},`1 failed, 41 passed. The new test expects the old text.`,i,!0),M(`claude-code`,o,`Tool results`,`One test still describes the old behaviour, so I will update it to match the plan.`,{in:52e3,out:700},i,`tool_use`)}N(`claude-code`,`Edit`,{file_path:a.at(-1)},`The file has been updated.`,i),N(`claude-code`,`Bash`,{command:`pnpm test`},`43 passed`,i),M(`claude-code`,o,`Tool results`,r,{in:61e3,out:500},i);let s=m();O(y(40,70),g(`worker`),`execution.session`,{status:`completed`,summary:r,checks:[{name:`build`,exitCode:0,durationMs:21400},{name:`test`,exitCode:0,durationMs:34900}]},`${i} completed · build ok, test ok · ${s.slice(0,7)}`,{refs:{session:i,branch:x,baseSha:C,headSha:s},blobs:[D(`build: no errors
`),D(`Test Files  9 passed (9)
     Tests  43 passed (43)
`)],sessionId:i});let c=ee(E);return O(1,g(`worker`),`artifact.created`,{kind:`diff`,repo:b,branch:x,changedLines:c,limit:400,paths:a},`diff · ${b} · ${x}`,{refs:{baseSha:C,headSha:s},blobs:[D(E)]}),s},B=t=>{let n=e.journeys;if(!n)O(1,g(`worker`),`verify.skipped`,{reason:`${b} has no Verify journeys`},`${b} has no Verify journeys`);else for(let r of[`before`,`after`]){let i=n.titles.map((e,t)=>{let i=r===`before`&&t===0;return{title:e,status:i?`failed`:`passed`,durationMs:Math.round(y(900,4200)),...i&&{error:n.failsBefore}}}),a=i.filter(e=>e.status===`passed`).length,o=a===i.length?`passed`:`failed`,s=r===`before`?`${a} of ${i.length} journeys pass, as expected before the change`:`${a} of ${i.length} journeys pass`,c=[{kind:`screenshot`,name:`${r}-${e.slug}.svg`}];O(y(35,80),g(`worker`),`artifact.created`,{kind:`verify`,side:r,status:o,summary:s,cached:!1,journeys:i,files:c},`verify · ${r} · ${o}: ${p(s,40)} · 1 files`,{refs:{sha:r===`before`?C:t},blobs:[D(h(n[r]),`image/svg+xml`)]})}},V=(e,n)=>{j(`CI on ${e.slice(0,7)} (3 pending)`,[{type:`ci.check`,match:{headSha:e}}],{kind:`system`,who:[]});for(let r of[`lint`,`typecheck`,`test`]){let i=n?.check===r?`failure`:`success`;O(y(30,80),{kind:`ci`,id:`github`},`ci.check`,{name:r,detail:i===`failure`?n.detail:`${r} passed`},`${r}: ${i}`,{refs:{prNumber:String(t.prNumber),headSha:e,check:r,state:i}})}k()},H=`https://example.com/browse/${t.ticketKey}`;if(O(0,g(`intake`),`run.created`,{ticketKey:t.ticketKey,title:e.title,profile:`standard`,url:H},`${t.ticketKey} "${p(e.title,50)}" (standard)`),O(1,g(`intake`),`thread.bound`,{},`jira ${t.ticketKey}`,{refs:{channel:`jira`,issueKey:t.ticketKey}}),k(),O(y(2,5),g(`worker`),`intake.accepted`,{ticketKey:t.ticketKey,title:e.title,requester:a},`${t.ticketKey} "${p(e.title,50)}"`),A(`context`),k(`context`),O(y(6,15),g(`worker`),`workspace.pinned`,{files:214},`${b} at ${C.slice(0,7)}`,{refs:{repo:b,base:`main`,baseSha:C}}),M(`context`,s,`Which files matter for "${e.title}"?`,`The change is likely in ${e.files.join(`, `)}.`,{in:18e3,out:350}),O(2,g(`worker`),`artifact.created`,{kind:`context-pack`,repo:b,files:e.files},`context-pack · ${b}`,{blobs:[D(`# Context pack for ${e.title}\n\n${e.files.map(e=>`- ${e}`).join(`
`)}\n\nRules: AGENTS.md\n`)]}),A(`planning`),k(`planning`),e.question){R(0,[{dimension:e.question.dimension,reason:e.question.reason}]);let t=P(`question`,e.question.text,{planVersion:`1`,round:`1`});j(`answers to planning questions (round 1)`,[{type:`message.posted`,match:{direction:`in`}}],{kind:`person`,who:[a]}),F(t),I(a,e.question.answer,y(900,5400)),k(),R(1,[])}else R(0,[]);let U=1;e.denied&&(L(1,e.denied.plan),O(y(900,5400),v(r),`approval.denied`,{via:`jira`,reason:e.denied.reason},`plan v1 via jira: ${p(e.denied.reason,50)}`,{refs:{planVersion:`1`}}),k(),A(`planning`,{planVersion:1,deniedBy:r},` (v1 denied by ${r})`),k(`planning`),U=2),L(U,e.plan),O(y(900,7200),v(r),`approval.granted`,{via:`jira`},`plan v${U} via jira`,{refs:{planVersion:String(U)}}),k(),A(`executing`,{planVersion:U,approvedBy:r},` (v${U} approved by ${r})`),k(`executing`);let W=1,G=z(1,`Implement the approved plan.\n\n${e.plan}`,e.outcome);A(`verifying`),k(`verifying`),e.verifyError&&(O(121,g(`worker`),`station.failed`,{status:T,error:e.verifyError},`error: ${p(e.verifyError)}`),O(4,v(r),`run.retried`,{to:`verifying`},`back to verifying`),w.at(-1).hold=`retry`,k(`verifying`,2,2)),B(G),A(`reviewing`),k(`reviewing`),O(3,g(`worker`),`branch.pushed`,{},`${x} at ${G.slice(0,7)}`,{refs:{repo:b,branch:x,headSha:G}});let re=`## What changed\n\n${e.outcome}\n\n## Plan\n\nv${U}, approved by ${r}\n\n## Rollback\n\nRevert this PR.\n`;O(4,g(`worker`),`artifact.created`,{kind:`pull-request`,repo:b,branch:x,title:`${t.ticketKey} ${e.title}`,labels:[`ai-assisted`]},`pull-request · ${b} · ${x}`,{refs:{url:S,prNumber:String(t.prNumber),headSha:G},blobs:[D(re,`text/markdown;charset=utf-8`)]});let K=()=>{let t=e.finding&&W===1?[{severity:`advisory`,...e.finding}]:[];M(`reviewer`,o,`Review this diff against the approved plan.\n\n${E}`,t.length?`No blocking problems. One suggestion on ${e.finding.path}.`:`The diff follows the plan and the tests cover it. No findings.`,{in:19e3,out:600},`r${W}`),O(1,_(`reviewer`),`review.completed`,{findings:t,summary:t.length?`one advisory finding`:`no findings`},`${t.length} findings`,{refs:{headSha:G}})};K(),e.ciFailure&&(V(G,e.ciFailure),A(`executing`,{reason:`ci`,failing:[e.ciFailure.check],blocking:0,fixLoop:1}),k(`executing`),E=E.replace(...e.ciFailure.edit),G=z(++W,`CI failed on the pull request.\n\n${e.ciFailure.detail}`,e.ciFailure.fix),A(`verifying`),k(`verifying`),B(G),A(`reviewing`),k(`reviewing`),O(3,g(`worker`),`branch.pushed`,{},`${x} at ${G.slice(0,7)}`,{refs:{repo:b,branch:x,headSha:G}}),K());let ie=()=>{V(G),O(1,g(`worker`),`gate.evaluated`,{paths:[],approvers:[]},`protected-files: pass`,{refs:{gate:`protected-files`,headSha:G,result:`pass`}}),O(2,g(`worker`),`pr.ready`,{},`PR #${t.prNumber}`,{refs:{prNumber:String(t.prNumber),headSha:G}});let e=P(`notice`,`PR #${t.prNumber} is ready for review: ${S}`);A(`awaiting_merge`),k(`awaiting_merge`),j(`PR #${t.prNumber} merged, closed or commented on`,[`delivery.merged`,`delivery.closed`,`rework.requested`].map(e=>({type:e,match:{prNumber:String(t.prNumber)}})),{kind:`person`,who:[]}),F(e)};ie();let q=(e,n,r)=>O(r,v(i),`pr.review`,{text:n},`${e}: "${p(n,50)}"`,{refs:{prNumber:String(t.prNumber),reviewId:String(Math.floor(d()*1e6)),login:i,state:e,commitSha:G}});if(e.rework){let n=q(`commented`,e.rework.comment,y(1800,9e3));O(300,g(`github`),`rework.requested`,{},`feedback on PR #${t.prNumber}`,{refs:{prNumber:String(t.prNumber),headSha:G,throughSeq:String(n),reason:`feedback`}}),k(),A(`executing`,{reason:`rework`,round:1,cause:`feedback`}),k(`executing`),E=E.replace(...e.rework.edit),G=z(++W,`Address this feedback on the pull request.\n\n${e.rework.comment}`,e.rework.reply),A(`verifying`),k(`verifying`),B(G),A(`reviewing`),k(`reviewing`),O(3,g(`worker`),`branch.pushed`,{},`${x} at ${G.slice(0,7)}`,{refs:{repo:b,branch:x,headSha:G}}),K(),O(2,g(`worker`),`pr.replied`,{replies:[e.rework.reply]},`round 1 on PR #${t.prNumber}`,{refs:{prNumber:String(t.prNumber),round:`1`,headSha:G}}),ie()}q(`approved`,`Looks good, thanks.`,y(1800,14e3));let ae=O(y(60,600),v(i),`delivery.merged`,{},`PR #${t.prNumber} into main`,{refs:{prNumber:String(t.prNumber),base:`main`,mergeSha:m()}});k(),A(`delivered`);let J=e=>w.findLast(t=>t.row.type===e)?.row.seq??1,[Y,X]=[J(`plan.posted`),w.findLast(e=>e.row.summary.startsWith(`diff ·`)).row.seq],Z=(e,t,n,r,i)=>({rubric:e,title:t,status:`scored`,score:n,rationale:r,evidence:i}),oe=[e.denied?Z(`plan_fit`,`Plan fit to the ticket`,4,`The approved plan covers the ticket. v1 misread how expired cards should appear and needed a second version.`,[Y]):Z(`plan_fit`,`Plan fit to the ticket`,5,`The plan covers every stated requirement, names its files and tests, and adds nothing else.`,[Y]),Z(`rule_adherence`,`Adherence to repo rules`,5,`The diff follows AGENTS.md, stays under the line limit and touches no protected path.`,[X]),e.ciFailure?Z(`test_discipline`,`Test discipline`,2,`Tests cover the export, but the first push did not compile, so nothing had run them against the final code.`,[J(`execution.session`),X]):Z(`test_discipline`,`Test discipline`,4,`The changed behaviour has tests. One was written after the change rather than before it.`,[J(`execution.session`)]),Z(`scope_creep`,`Scope`,5,`Every change serves the ticket.`,[X]),Z(`pr_description`,`PR description completeness`,4,`The body says what changed and how to roll back. It could link the captures.`,[J(`pr.ready`)]),e.question?Z(`question_quality`,`Quality of the questions asked`,5,`The question was needed: neither the ticket nor the code says which time zone applies.`,[w.find(e=>e.row.data.kind===`question`).row.seq]):{rubric:`question_quality`,title:`Quality of the questions asked`,status:`n/a`,reason:`no questions were asked`}];return O(20,_(`judge`),`judge.recorded`,{scores:oe,truncated:!1},`${oe.filter(e=>e.status===`scored`).length} rubrics scored`,{station:`observability`,refs:{rubrics:u(l(42),64)},parentSeq:ae}),w},b=[{title:`Show a loading spinner on the invoice list`,product:`acme`,slug:`invoice-list-spinner`,body:`When a customer opens Invoices, the list is blank for a few seconds while invoices load, and some customers think they have none.

Acceptance:
- A spinner shows while invoices are loading.
- The empty state shows only after loading finishes with zero invoices.`,files:[`src/features/invoices/useInvoices.ts`,`src/features/invoices/InvoiceList.tsx`,`src/components/EmptyState.tsx`],search:`useInvoices`,plan:`## Goal

Customers see that invoices are loading, and see "No invoices yet" only when that is true.

## Changes

1. \`src/features/invoices/useInvoices.ts\`: return a \`loading\` flag that is true until the first fetch settles.
2. \`src/features/invoices/InvoiceList.tsx\`: render a spinner with \`role="status"\` while \`loading\`.
3. \`src/features/invoices/InvoiceList.test.tsx\`: cover loading, empty and loaded.

## Out of scope

Error handling for a failed fetch. The list has none today; I'd suggest a separate ticket.

## Risk

Low. One component and its hook, no API change.`,diff:`diff --git a/src/features/invoices/useInvoices.ts b/src/features/invoices/useInvoices.ts
--- a/src/features/invoices/useInvoices.ts
+++ b/src/features/invoices/useInvoices.ts
@@ -4,8 +4,12 @@ export type Invoice = { id: string; number: string; dueDate: string; totalCents:
 export function useInvoices(fetchInvoices: () => Promise<Invoice[]>) {
   const [invoices, setInvoices] = useState<Invoice[]>([]);
+  const [loading, setLoading] = useState(true);
   useEffect(() => {
-    void fetchInvoices().then(setInvoices);
+    setLoading(true);
+    void fetchInvoices()
+      .then(setInvoices)
+      .finally(() => setLoading(false));
   }, [fetchInvoices]);
-  return { invoices };
+  return { invoices, loading };
 }
diff --git a/src/features/invoices/InvoiceList.tsx b/src/features/invoices/InvoiceList.tsx
--- a/src/features/invoices/InvoiceList.tsx
+++ b/src/features/invoices/InvoiceList.tsx
@@ -3,7 +3,8 @@ import { formatDate, formatMoney } from '../../lib/format';
 export function InvoiceList({ fetchInvoices }: { fetchInvoices: () => Promise<Invoice[]> }) {
-  const { invoices } = useInvoices(fetchInvoices);
+  const { invoices, loading } = useInvoices(fetchInvoices);
+  if (loading) return <Spinner role="status" label="Loading invoices" />;
   if (invoices.length === 0) return <EmptyState title="No invoices yet" />;`,outcome:`The list shows a spinner until the first fetch settles, then the invoices or the empty state. All three states have a test.`,journeys:{titles:[`Invoices shows a spinner while loading`,`Invoices lists what the customer owes`,`An account with no invoices sees the empty state`],failsBefore:`expected a status named "Loading invoices", found none`,before:{heading:`Invoices`,lines:[],note:`No invoices yet`},after:{heading:`Invoices`,lines:[],note:`◌  Loading invoices…`}}},{title:`Show the time on appointment cards`,product:`acme`,slug:`appointment-card-time`,body:`Appointment cards show only the date, so customers call to ask what time the technician is coming. Show the time too.`,files:[`src/features/appointments/AppointmentCard.tsx`,`src/lib/format.ts`],search:`formatDate`,question:{dimension:`ambiguity`,reason:`the ticket does not say whose time zone to show`,text:`Before I plan this, one question:

1. Which time zone should the card use: the **customer's browser**, or the **service address**? They differ for customers who book for a second home.`,answer:`The service address. The technician works in local time, so that is what customers need to see.`},plan:`## Goal

Each appointment card shows its date and start time, in the time zone of the service address.

## Changes

1. \`src/lib/format.ts\`: add \`formatDateTime(iso, timeZone)\`, which includes the zone's short name.
2. \`src/features/appointments/AppointmentCard.tsx\`: use it with \`appointment.timeZone\`.
3. Tests for a card in Denver viewed from New York, and across a daylight saving change.

## Decisions

- Time zone: the service address, as Jordan answered on the ticket.

## Risk

Low. \`formatDate\` is unchanged, so invoices are not affected.`,diff:`diff --git a/src/lib/format.ts b/src/lib/format.ts
--- a/src/lib/format.ts
+++ b/src/lib/format.ts
@@ -3,3 +3,11 @@ export const formatMoney = (cents: number, currency = 'USD'): string =>

 export const formatDate = (iso: string): string =>
   new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(iso));
+
+/** Date and start time in the given zone, such as "Mar 4, 2027, 9:30 AM MST". */
+export const formatDateTime = (iso: string, timeZone: string): string =>
+  new Intl.DateTimeFormat('en-US', {
+    month: 'short', day: 'numeric', year: 'numeric',
+    hour: 'numeric', minute: '2-digit', timeZone, timeZoneName: 'short',
+  }).format(new Date(iso));
diff --git a/src/features/appointments/AppointmentCard.tsx b/src/features/appointments/AppointmentCard.tsx
--- a/src/features/appointments/AppointmentCard.tsx
+++ b/src/features/appointments/AppointmentCard.tsx
@@ -1,12 +1,12 @@
-import { formatDate } from '../../lib/format';
+import { formatDateTime } from '../../lib/format';

-export type Appointment = { id: string; service: string; startsAt: string; technician?: string };
+export type Appointment = { id: string; service: string; startsAt: string; timeZone: string; technician?: string };

 export function AppointmentCard({ appointment }: { appointment: Appointment }) {
   return (
     <article>
       <h3>{appointment.service}</h3>
-      <p>{formatDate(appointment.startsAt)}</p>
+      <p>{formatDateTime(appointment.startsAt, appointment.timeZone)}</p>`,outcome:`Cards show the date and start time in the service address's zone. The daylight saving case is covered.`,journeys:{titles:[`A card shows the start time`,`A card uses the service address time zone`],failsBefore:`expected text matching /9:30 AM MST/, found "Mar 4, 2027"`,before:{heading:`Appointments`,lines:[`Furnace tune-up      Mar 4, 2027`,`Filter change            Mar 19, 2027`]},after:{heading:`Appointments`,lines:[`Furnace tune-up      Mar 4, 2027, 9:30 AM MST`,`Filter change            Mar 19, 2027, 1:00 PM MDT`]}}},{title:`Mark expired saved cards`,product:`acme`,slug:`expired-saved-cards`,body:`Customers pick an expired card at checkout and the payment fails. Make expired cards obvious in Saved cards.

Acceptance:
- A card past its expiry month is marked as expired.
- A card that expires this month is still valid.`,files:[`src/features/wallet/SavedCards.tsx`,`src/lib/format.ts`],search:`expYear`,denied:{plan:`## Goal

Customers can no longer pick an expired card.

## Changes

1. \`src/lib/cards.ts\`: add \`isExpired(card, now)\`.
2. \`src/features/wallet/SavedCards.tsx\`: filter expired cards out of the list.
3. Tests for last month, this month and next month.

## Risk

Low. Display only.`,reason:`Please keep expired cards in the list and label them. If they vanish, customers will think we lost their card.`},plan:`## Goal

Customers can see which saved cards have expired, and can still remove them.

## Changes

1. \`src/lib/cards.ts\`: add \`isExpired(card, now)\`.
2. \`src/features/wallet/SavedCards.tsx\`: keep every card in the list and label the expired ones "Expired".
3. Tests for last month, this month and next month.

## Changed since v1

Expired cards stay visible, as Avery asked.

## Risk

Low. Display only.`,diff:`diff --git a/src/lib/cards.ts b/src/lib/cards.ts
new file mode 100644
--- /dev/null
+++ b/src/lib/cards.ts
@@ -0,0 +1,5 @@
+import type { SavedCard } from '../features/wallet/SavedCards';
+
+/** A card is good through the last day of its expiry month. */
+export const isExpired = (card: Pick<SavedCard, 'expMonth' | 'expYear'>, now: Date): boolean =>
+  now >= new Date(card.expYear, card.expMonth, 1);
diff --git a/src/features/wallet/SavedCards.tsx b/src/features/wallet/SavedCards.tsx
--- a/src/features/wallet/SavedCards.tsx
+++ b/src/features/wallet/SavedCards.tsx
@@ -6,6 +6,7 @@ export function SavedCards({ cards, onRemove }: { cards: SavedCard[]; onRemove:
         <li key={c.id}>
           {c.brand} ending {c.last4}, expires {c.expMonth}/{c.expYear}
+          {isExpired(c, new Date()) && <strong className="tag">Expired</strong>}
           <button onClick={() => onRemove(c.id)}>Remove</button>
         </li>`,outcome:`Expired cards are labelled and can still be removed. A card stays valid through the end of its expiry month.`,journeys:{titles:[`An expired card is labelled`,`A card expiring this month is not labelled`,`An expired card can be removed`],failsBefore:`expected text "Expired", found none`,before:{heading:`Saved cards`,lines:[`Visa ending 0002, expires 3/2026`,`Mastercard ending 0044, expires 8/2029`],button:`Add card`},after:{heading:`Saved cards`,lines:[`Visa ending 0002, expires 3/2026   ● EXPIRED`,`Mastercard ending 0044, expires 8/2029`],button:`Add card`}}},{title:`Export invoices as CSV`,product:`acme`,slug:`invoice-csv-export`,body:`Property managers copy invoices into a spreadsheet by hand every month. Give them a CSV download on the Invoices page.

Acceptance:
- A "Download CSV" button exports the invoices on screen.
- Amounts are plain numbers, so a spreadsheet can add them up.`,files:[`src/features/invoices/InvoiceList.tsx`,`src/features/invoices/useInvoices.ts`,`src/lib/format.ts`],search:`InvoiceList`,plan:`## Goal

Customers can download the invoices on screen as a CSV file.

## Changes

1. \`src/lib/csv.ts\`: add \`toCsv(rows)\`, quoting commas, quotes and line breaks, and escaping cells a spreadsheet would run as a formula.
2. \`src/features/invoices/InvoiceList.tsx\`: add a "Download CSV" button, disabled when the list is empty.
3. Tests for quoting, formula cells and the exported amounts.

## Risk

Low to medium. Runs in the browser with no new endpoint. Formula escaping matters because invoice text comes from staff.`,diff:`diff --git a/src/lib/csv.ts b/src/lib/csv.ts
new file mode 100644
--- /dev/null
+++ b/src/lib/csv.ts
@@ -0,0 +1,10 @@
+const FORMULA = /^[=+\\-@\\t\\r]/;
+
+const cell = (value: string | number): string => {
+  if (typeof value === 'number') return String(value);
+  const safe = FORMULA.test(value) ? "'" + value : value;
+  return /[",\\n\\r]/.test(safe) ? '"' + safe.replaceAll('"', '""') + '"' : safe;
+};
+
+export const toCsv = (rows: readonly (readonly (string | number)[])[]): string =>
+  rows.map((row) => row.map(cell).join(',')).join('\\r\\n');
diff --git a/src/features/invoices/InvoiceList.tsx b/src/features/invoices/InvoiceList.tsx
--- a/src/features/invoices/InvoiceList.tsx
+++ b/src/features/invoices/InvoiceList.tsx
@@ -4,7 +4,11 @@ import { type Invoice, useInvoices } from './useInvoices';
 export function InvoiceList({ fetchInvoices }: { fetchInvoices: () => Promise<Invoice[]> }) {
   const { invoices } = useInvoices(fetchInvoices);
   return (
+    <>
+    <button onClick={() => download('invoices.csv', toCsv(invoiceRows(invoices)))}>
+      Download CSV
+    </button>
     <ul>
       {invoices.map((inv) => (`,outcome:`The Invoices page has a Download CSV button. Amounts export as plain numbers, and formula-like cells are escaped.`,ciFailure:{check:`typecheck`,detail:`src/features/invoices/InvoiceList.tsx(9,21): error TS2304: Cannot find name 'download'.`,fix:`The download helper was never imported. I added the import and ran the typecheck again: it passes.`,edit:[` export function InvoiceList`,`+import { download } from '../../lib/download';
+
 export function InvoiceList`]},finding:{path:`src/lib/csv.ts`,text:`A byte order mark at the start of the file would help Excel read accented names correctly.`},journeys:{titles:[`Download CSV exports the invoices on screen`,`Download CSV is disabled with no invoices`],failsBefore:`expected a button named "Download CSV", found none`,before:{heading:`Invoices`,lines:[`INV-1041   due Mar 1, 2027   $184.00`,`INV-1042   due Mar 9, 2027   $62.50`]},after:{heading:`Invoices`,lines:[`INV-1041   due Mar 1, 2027   $184.00`,`INV-1042   due Mar 9, 2027   $62.50`],button:`Download CSV`}}},{title:`List overdue invoices first`,product:`acme`,slug:`overdue-invoices-first`,body:`Customers miss overdue invoices because the list is sorted by invoice number. Put unpaid, overdue invoices at the top.`,files:[`src/features/invoices/InvoiceList.tsx`,`src/features/invoices/useInvoices.ts`],search:`dueDate`,plan:`## Goal

Unpaid invoices past their due date come first, the oldest at the top.

## Changes

1. \`src/features/invoices/sort.ts\`: add \`byUrgency(now)\`: overdue first by due date, then everything else in today's order.
2. \`src/features/invoices/InvoiceList.tsx\`: sort before rendering and label overdue rows.
3. Tests for overdue, due today and paid late.

## Risk

Low. Sorting happens in the browser, on data already loaded.`,diff:`diff --git a/src/features/invoices/sort.ts b/src/features/invoices/sort.ts
new file mode 100644
--- /dev/null
+++ b/src/features/invoices/sort.ts
@@ -0,0 +1,11 @@
+import type { Invoice } from './useInvoices';
+
+/** Unpaid and past its due date; an invoice due today is not overdue. */
+export const isOverdue = (inv: Invoice, today: string): boolean => !inv.paid && inv.dueDate < today;
+
+export const byUrgency = (today: string) => (a: Invoice, b: Invoice): number => {
+  const [x, y] = [isOverdue(a, today), isOverdue(b, today)];
+  if (x !== y) return x ? -1 : 1;
+  // Array sort is stable, so invoices that aren't overdue keep their order.
+  return x ? a.dueDate.localeCompare(b.dueDate) : 0;
+};
diff --git a/src/features/invoices/InvoiceList.tsx b/src/features/invoices/InvoiceList.tsx
--- a/src/features/invoices/InvoiceList.tsx
+++ b/src/features/invoices/InvoiceList.tsx
@@ -8,3 +8,3 @@ export function InvoiceList({ fetchInvoices }: { fetchInvoices: () => Promise<In
     <ul>
-      {invoices.map((inv) => (
+      {invoices.toSorted(byUrgency(today)).map((inv) => (
         <li key={inv.id}>`,outcome:`Overdue invoices come first, oldest at the top, and carry a label. Paid invoices never count as overdue.`,rework:{comment:`Works well. Could the label also say how many days overdue it is? Support gets asked that a lot.`,reply:`Done: the label now reads "12 days overdue", or "1 day overdue" for a single day. I added a test for both.`,edit:[`         <li key={inv.id}>`,`         <li key={inv.id}>
+          {isOverdue(inv, today) && <strong>{plural(daysBetween(inv.dueDate, today), 'day')} overdue</strong>}`]},journeys:{titles:[`Overdue invoices come first`,`A paid invoice is never marked overdue`],failsBefore:`expected INV-1038 first, found INV-1041`,before:{heading:`Invoices`,lines:[`INV-1041   due Mar 1, 2027   $184.00`,`INV-1038   due Jan 12, 2027   $95.00`]},after:{heading:`Invoices`,lines:[`INV-1038   due Jan 12, 2027   $95.00   ● OVERDUE`,`INV-1041   due Mar 1, 2027   $184.00`]}}},{title:`Say when a technician is not assigned yet`,product:`acme`,slug:`technician-unassigned`,body:`When no technician is assigned, the appointment card shows nothing, and customers wonder whether the booking went through. Say that we will assign one.`,files:[`src/features/appointments/AppointmentCard.tsx`],search:`technician`,plan:`## Goal

A card without a technician tells the customer that one will be assigned.

## Changes

1. \`src/features/appointments/AppointmentCard.tsx\`: show "Technician: to be assigned" when there is none.
2. \`src/features/appointments/AppointmentCard.test.tsx\`: cover both cases.

## Risk

Low. One line of text.`,diff:`diff --git a/src/features/appointments/AppointmentCard.tsx b/src/features/appointments/AppointmentCard.tsx
--- a/src/features/appointments/AppointmentCard.tsx
+++ b/src/features/appointments/AppointmentCard.tsx
@@ -7,7 +7,7 @@ export function AppointmentCard({ appointment }: { appointment: Appointment }) {
     <article>
       <h3>{appointment.service}</h3>
       <p>{formatDate(appointment.startsAt)}</p>
-      {appointment.technician ? <p>Technician: {appointment.technician}</p> : null}
+      <p>Technician: {appointment.technician ?? 'to be assigned'}</p>
     </article>
   );
 }`,outcome:`Cards without a technician now say "to be assigned". Both cases have a test.`,journeys:{titles:[`A card without a technician says one will be assigned`,`A card with a technician names them`],failsBefore:`expected text "Technician: to be assigned", found none`,before:{heading:`Appointments`,lines:[`Furnace tune-up      Mar 4, 2027`]},after:{heading:`Appointments`,lines:[`Furnace tune-up      Mar 4, 2027`,`Technician: to be assigned`]}}},{title:`Retry failed webhook deliveries`,product:`globex`,slug:`webhook-retries`,body:`When a partner's server is briefly down, we lose the webhook and they miss an order. Try again before giving up.

Acceptance:
- A failed delivery is tried up to three times.
- A 4xx response is not retried: the partner rejected it.`,files:[`src/webhooks/deliver.ts`,`src/webhooks/deliver.test.ts`],search:`deliver(`,plan:`## Goal

A partner whose server is briefly down still gets its webhooks.

## Changes

1. \`src/webhooks/deliver.ts\`: try up to three times, waiting 1 and then 5 seconds, on a 5xx response.
2. Tests for success on the second try, three failures, and a 4xx that is not retried.

## Risk

Medium. A partner may receive the same webhook twice if its server fails after handling one. Each already carries an event id to check.`,diff:`diff --git a/src/webhooks/deliver.ts b/src/webhooks/deliver.ts
--- a/src/webhooks/deliver.ts
+++ b/src/webhooks/deliver.ts
@@ -5,6 +5,14 @@ import type { Webhook } from './types';
-export const deliver = async (hook: Webhook): Promise<boolean> => (await post(hook)).ok;
+const DELAYS_MS = [1000, 5000];
+
+/** A 4xx means the partner rejected the webhook, so only a 5xx is tried again. */
+export const deliver = async (hook: Webhook): Promise<boolean> => {
+  for (const delay of [...DELAYS_MS, undefined]) {
+    const res = await post(hook);
+    if (res.status < 500 || delay === undefined) return res.ok;
+    await sleep(delay);
+  }
+  return false;
+};`,outcome:`A delivery that gets a 5xx is tried up to three times. A 4xx is still final.`,finding:{path:`src/webhooks/deliver.ts`,text:`Many partners failing at once would all be retried at the same moment. A little random delay would spread that out.`}},{title:`Add a print view for invoices`,product:`acme`,slug:`invoice-print-view`,body:`Printed invoices include the site's navigation and buttons. Add a print view with only the invoice.`,files:[`src/features/invoices/InvoiceDetailV2.tsx`,`src/lib/format.ts`],search:`InvoiceDetailV2`,plan:`## Goal

A printed invoice contains the invoice and nothing else.

## Changes

1. \`src/features/invoices/print.css\`: hide navigation and buttons when printing.
2. \`src/features/invoices/InvoiceDetailV2.tsx\`: import it and add a "Print" button.
3. A journey that emulates print media.

## Risk

Low. The styles apply only when printing.`,diff:`diff --git a/src/features/invoices/print.css b/src/features/invoices/print.css
new file mode 100644
--- /dev/null
+++ b/src/features/invoices/print.css
@@ -0,0 +1,6 @@
+@media print {
+  nav,
+  button {
+    display: none;
+  }
+}
diff --git a/src/features/invoices/InvoiceDetailV2.tsx b/src/features/invoices/InvoiceDetailV2.tsx
--- a/src/features/invoices/InvoiceDetailV2.tsx
+++ b/src/features/invoices/InvoiceDetailV2.tsx
@@ -1,4 +1,5 @@
 import { formatDate, formatMoney } from '../../lib/format';
+import './print.css';
 import type { Invoice } from './useInvoices';

@@ -8,3 +9,4 @@ export function InvoiceDetailV2({ invoice }: { invoice: Invoice }) {
       <p>Total {formatMoney(invoice.totalCents)}</p>
+      <button onClick={() => window.print()}>Print</button>
     </section>`,outcome:`Printing an invoice leaves out the navigation and buttons, and the page has a Print button.`,verifyError:`the app was not ready at http://localhost:5173 within 120s; the last response was 502`,journeys:{titles:[`Print hides navigation and buttons`,`The invoice has a Print button`],failsBefore:`expected a button named "Print", found none`,before:{heading:`Invoice INV-1041`,lines:[`Due Mar 1, 2027`,`Total $184.00`]},after:{heading:`Invoice INV-1041`,lines:[`Due Mar 1, 2027`,`Total $184.00`],button:`Print`}}}],x=12,S=900,C=9e3,w=14e3,T=9,E=12e3,D=30,O=6e4,k=60*O,A=e=>e.data&&typeof e.data==`object`?e.data:{},j=t=>e.includes(t.status),M=[{ticket:7,at:[`station.failed`,1],quietMs:22*O},{ticket:2,at:[`message.delivered`,1],quietMs:47*O,startsIn:75e3},{ticket:1,at:[`message.delivered`,1],quietMs:95*O,startsIn:4e4},{ticket:4,at:[`message.delivered`,2],quietMs:3*k,startsIn:55e3},{ticket:6,at:[`ci.check`,1],quietMs:2e4},{ticket:0,at:[`artifact.created`,3],quietMs:8e3},{ticket:3,at:[`tool.result`,5],quietMs:5e3},{ticket:5,at:[`workspace.pinned`,1],quietMs:3e3}],N=18,P=6,F=class{blobs=new Map;runs=new Map;listeners=new Set;startedWith;next=0;arrivalIn=E/2;clock;constructor(e=Date.now){this.clock=e;let t=e(),n=l(7);for(let e=0;e<N;e++){let i=this.create(e%b.length);if(e===P){let e=i.steps.findIndex(e=>e.row.type===`approval.granted`);i.steps.splice(e,1/0,{gap:1800,row:{seq:e+1,station:`planning`,actor:{kind:`human`,id:r},type:`run.cancelled`,summary:`from awaiting_approval: no longer needed`,blobs:[],data:{from:`awaiting_approval`,reason:`no longer needed`}}})}this.backfill(i,i.steps.length,t-(N-e)*7*k-n()*4*k)}for(let e of M){let n=this.create(e.ticket),r=0,i=n.steps.findIndex(t=>t.row.type===e.at[0]&&++r===e.at[1]);if(i<0)throw Error(`ticket ${e.ticket} has no ${e.at.join(` #`)}`);this.backfill(n,i+1,t-e.quietMs),e.startsIn!==void 0&&(n.dueIn=e.startsIn)}this.startedWith=new Set(this.runs.keys())}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}advance(e){for(let t of this.runs.values())if(this.canPlay(t))for(t.dueIn-=e;t.dueIn<=0&&this.canPlay(t);)this.append(t,this.clock()),t.dueIn+=this.gapOf(t);this.arrivalIn-=e,this.arrivalIn>0||(this.arrivalIn=E,[...this.runs.values()].filter(e=>!j(e)).length<T&&(this.append(this.create(this.next%b.length),this.clock()),this.prune()))}retry(e){return e.status!==`failed`||e.steps[e.rows.length]?.hold!==`retry`?!1:(e.released=!0,this.append(e,this.clock()),e.dueIn=this.gapOf(e),!0)}canPlay(e){let t=e.steps[e.rows.length];return!!t&&(!t.hold||e.released)}create(e){let t=this.next++,n=b[e],r={id:d(t),n:t,ticketKey:`TRN-${201+t}`,prNumber:460+t*3},i=y(n,r,this.blobs),a={...r,product:n.product,steps:i,rows:[],status:`intake`,dueIn:S,released:!1};return this.runs.set(a.id,a),a}backfill(e,t,n){let r=e.steps.slice(0,t),i=n-r.slice(1).reduce((e,t)=>e+t.gap*1e3,0);r.forEach((t,n)=>{n>0&&(i+=t.gap*1e3),this.append(e,i)}),e.dueIn=this.gapOf(e)}gapOf(e){let t=(e.steps[e.rows.length]?.gap??1)*1e3;return t>=15*O?w:Math.min(C,Math.max(S,t/x))}append(e,t){let n=e.steps[e.rows.length];if(!n)return;let r={...n.row,ts:new Date(t).toISOString()};e.rows=[...e.rows,r];let i=A(r);switch(r.type){case`station.started`:e.status=String(i.status),e.owner=`worker-${1+Number.parseInt(e.id.slice(0,4),16)%3}`,e.wait=void 0;break;case`station.completed`:e.status=String(i.next),e.owner=void 0;break;case`station.failed`:e.status=`failed`,e.owner=void 0;break;case`run.retried`:e.status=String(i.to);break;case`run.cancelled`:e.status=`cancelled`,e.wait=void 0;break;case`run.waiting`:e.owner=void 0,e.wait={reason:String(i.reason),on:i.on,since:r.ts}}for(let t of this.listeners)t(e)}prune(){let e=[...this.runs.values()].filter(e=>!this.startedWith.has(e.id)&&j(e));for(let t of e.slice(0,Math.max(0,e.length-D)))this.runs.delete(t.id)}},I=(e,t)=>({id:e.id,ticketKey:e.ticketKey,product:e.product,status:e.status,doing:j(e)?``:e.wait?`waiting on ${e.wait.reason}`:e.owner?`leased by ${e.owner}`:`claimable`,...e.wait&&{waitingOn:e.wait.reason},...e.owner&&{lease:{owner:e.owner,expiresAt:new Date(t+5e4).toISOString()}},createdAt:e.rows[0].ts,updatedAt:e.rows.at(-1).ts}),L=e=>e.rows.flatMap(e=>e.usage?[e.usage]:[]),R=(e,t)=>{let n=L(e),r=e=>n.reduce((t,n)=>t+n[e],0);return{run:I(e,t),rows:e.rows,totals:{modelCalls:n.length,inputTokens:r(`inputTokens`),outputTokens:r(`outputTokens`),usd:r(`usd`)},canRetry:e.status===`failed`}},z=e=>{let t=new Set(e.rows.filter(e=>e.type===`message.delivered`).map(e=>e.refs?.messageId));return e.rows.filter(e=>e.type===`message.posted`&&e.refs?.direction===`out`&&!t.has(String(e.seq)))},B=e=>{let t=new Set(z(e).map(e=>e.seq)),n=e.rows.flatMap(e=>{let n=A(e);if(e.type===`message.posted`){let r=e.refs?.direction===`out`,i=r?`transmute`:e.actor.id,a=r?t.has(e.seq)?` · in outbox`:` · delivered`:``;return[{seq:e.seq,head:`${i} · ${String(n.kind)}${a}`,author:i,kind:String(n.kind),direction:r?`out`:`in`,text:String(n.text)}]}if(e.type===`approval.granted`||e.type===`approval.denied`){let t=e.type===`approval.granted`?`approved`:`denied`;return[{seq:e.seq,head:`${e.actor.id} · ${t} plan v${e.refs?.planVersion}`,author:e.actor.id,kind:t,direction:`decision`,text:String(n.reason??``)}]}return[]});return{where:`jira ${e.ticketKey}`,items:n}},V=e=>e.rows.filter(e=>e.type===`artifact.created`).map(e=>{let t=A(e);return{seq:e.seq,kind:t.kind,repo:t.repo,branch:t.branch,url:e.refs?.url,stub:!1,blobs:e.blobs,...t.kind===`verify`&&{capture:{side:t.side,sha:e.refs?.sha,status:t.status,summary:t.summary,cached:t.cached,journeys:t.journeys,files:t.files.map((t,n)=>({...t,ref:e.blobs[n]}))}}}}),H=e=>{let t=e.rows.findLast(e=>e.type===`judge.recorded`);return t&&{version:t.refs.rubrics,seq:t.seq,scores:A(t).scores}},U=(e,t)=>e.rows.some(e=>e.type===t),W=(e,t)=>e.rows.filter(e=>e.type===`station.completed`&&A(e).status===t&&A(e).next===`executing`).length,G=(e,t)=>{let{totals:n}=R(e,t),r=e.rows.findLast(e=>e.type!==`judge.recorded`),i=e.rows.findLast(e=>A(e).kind===`diff`),a=i?Number(A(i).changedLines):0,o=e.rows.find(e=>e.type===`branch.pushed`)?.refs?.headSha,s=e.rows.filter(e=>e.type===`ci.check`&&e.refs?.headSha===o),c=s.every(e=>e.refs?.state===`success`),l=(e,t,n,r,i={})=>({scorer:e,description:t,status:`scored`,value:n,unit:r,...i}),u=(e,t,...n)=>({scorer:e,description:t,status:`n/a`,missing:n}),d=e.rows.find(e=>A(e).kind===`pull-request`),f=H(e);return{outcome:{outcome:e.status===`delivered`?`merged`:j(e)?e.status:`open`,final:e.status!==`delivered`&&j(e),...d&&{prNumber:e.prNumber}},scores:[l(`cost_usd`,`model spend`,Number(n.usd.toFixed(4)),`usd`,{detail:`${n.modelCalls} model calls`}),l(`wall_time`,`ticket in to terminal status`,Date.parse(r.ts)-Date.parse(e.rows[0].ts),`ms`,j(e)?{}:{detail:`run still in progress`}),l(`human_messages`,`human messages and decisions needed`,e.rows.filter(e=>e.actor.kind===`human`).length,`events`),l(`fix_loops`,`review sent the work back to execution`,W(e,`reviewing`),`loops`),U(e,`pr.ready`)?l(`rework_rounds`,`rework rounds from PR feedback after the PR was ready`,W(e,`awaiting_merge`),`rounds`):u(`rework_rounds`,`rework rounds from PR feedback after the PR was ready`,`pr.ready`),i?l(`diff_size`,`changed lines against the repo limit`,a,`lines`,{target:400,pass:a<=400}):u(`diff_size`,`changed lines against the repo limit`,`artifact.created`),U(e,`gate.evaluated`)?l(`protected_paths`,`protected paths the diff touched`,0,`paths`,{pass:!0}):u(`protected_paths`,`protected paths the diff touched`,`gate.evaluated`),s.length===3?l(`ci_green_first_push`,`every CI check passed on the first pushed head of code`,+!!c,`bool`,{pass:c,detail:`3 checks on ${o.slice(0,7)}`}):u(`ci_green_first_push`,`every CI check passed on the first pushed head of code`,`ci.check`),u(`reverted_within_7d`,`merged change reverted within 7 days`,`delivery.window_closed`)],...f&&{judgement:f}}},re=e=>e.filter(e=>!j(e)).flatMap(e=>z(e).map(t=>({runId:e.id,seq:t.seq,issue:e.ticketKey,kind:String(A(t).kind),jiraMode:`live`,text:String(A(t).text)}))),K=(e,t)=>{let n=e.flatMap(e=>{if(!e.wait||j(e))return[];let n=e.rows.findLast(e=>A(e).kind===`pull-request`),i=B(e).items.at(-1);return[{run:I(e,t),wait:{reason:e.wait.reason,on:e.wait.on.kind,who:e.wait.on.who,forYou:e.wait.on.who.includes(r),since:e.wait.since},links:{issue:String(A(e.rows[0]).url),...n&&{pr:n.refs.url,prNumber:e.prNumber}},...i&&{lastMessage:i}}]});return{working:e.filter(e=>e.owner).map(e=>I(e,t)),waiting:n.sort((e,t)=>e.wait.since.localeCompare(t.wait.since)),viewer:r}},ie=(e,t)=>{let n=new Date(t).toISOString().slice(0,10),r={};for(let t of e)r[t.status]=(r[t.status]??0)+1;return{now:new Date(t).toISOString(),spentTodayUsd:e.flatMap(e=>e.rows).reduce((e,t)=>e+(t.usage&&t.ts.startsWith(n)?t.usage.usd:0),0),budgets:{dayUsd:25,runUsd:5,killSwitch:!1},budget:{ok:!0},byStatus:r,working:e.filter(e=>e.owner).length,waiting:e.filter(e=>e.wait&&!j(e)).length,outbox:re(e).length}},q=(e,t)=>e.flatMap(e=>{let n={runId:e.id,product:e.product},r=H(e),i=[];for(let a of r?G(e,t).scores:[])a.status===`scored`&&a.pass===!1&&i.push({...n,key:`scorer:${a.scorer}`,source:`scorer`,label:`${a.value} ${a.unit}`,evidence:e.rows.filter(e=>e.type===`ci.check`&&e.refs?.state===`failure`).map(e=>e.seq)});for(let e of r?.scores??[])e.status===`scored`&&e.score<=2&&i.push({...n,key:`judge:${e.rubric}`,source:`judge`,label:`${e.score}/5`,evidence:[r.seq,...e.evidence]});for(let t of e.rows)t.type===`station.failed`&&i.push({...n,key:`failure:verifying`,source:`failure`,label:`failed in verifying`,evidence:[t.seq]});return i}),ae=[{clusters:[`scorer:ci_green_first_push`,`judge:test_discipline`],title:`Run the typecheck before handing commits back`,kind:`station`,target:`execution`,problem:`CI failed its typecheck on the first push in several runs. The sandbox ran the tests, which do not check types, so nobody saw the error until CI did.`,change:`Run the repo's build check before its tests in Execution, and give a failure back to the harness to fix.`,effect:`Fewer fix loops after the first push, and about ten minutes less per affected run.`,issueKey:`TRN-198`,daysAgo:2},{clusters:[`failure:verifying`],title:`Include the app's own log when it never becomes ready`,kind:`station`,target:`verify`,problem:`Verify failed because the app was not ready in time. The error gives the last HTTP status but not why the app did not start, so a person has to reproduce it.`,change:`Attach the last 50 lines of the app's output to the failure.`,effect:`A person can tell a slow start from a crash without rerunning anything.`,daysAgo:1}],J=(e,t)=>{let n=q(e,t);return ae.map(({issueKey:e,daysAgo:r,...i},a)=>({...i,id:d(9e3+a),ts:new Date(t-r*864e5).toISOString(),...e&&{filed:{issueKey:e}},evidence:i.clusters.map(e=>{let t=n.filter(t=>t.key===e);return{key:e,source:t[0]?.source??`scorer`,runCount:new Set(t.map(e=>e.runId)).size,runs:[...new Map(t.map(e=>[e.runId,e])).values()]}})}))},Y=[{cell:`current`,label:`as configured`,score:.86,tokens:412e3,wallMs:146e4,stations:{context:.002,planning:.21,execution:1.18,review:.16}},{cell:`fast-plan`,label:`planning: fast`,score:.74,tokens:371e3,wallMs:131e4,stations:{context:.002,planning:.01,execution:1.24,review:.17}},{cell:`fast-review`,label:`review: fast`,score:.83,tokens:398e3,wallMs:139e4,stations:{context:.002,planning:.21,execution:1.02,review:.01}}],X=[`invoice-spinner`,`card-time-zone`,`expired-cards`,`csv-export`,`overdue-first`],Z=e=>e.map(t=>({...t,frontier:!e.some(e=>e!==t&&e.usd<=t.usd&&e.score>=t.score&&(e.usd<t.usd||e.score>t.score))})),oe=e=>{let t=e.filter(e=>e.status===`delivered`),n=l(99),r=Y.flatMap((e,r)=>X.flatMap((i,a)=>{let o=t[r*X.length+a];if(!o)return[];let s=e.cell!==`fast-plan`||a!==3,c=Object.values(e.stations).reduce((e,t)=>e+t,0)*(.8+n()*.4);return[{runId:o.id,caseId:i,cell:e.cell,sample:1,outcome:`merged`,checksPassed:s,referenceF1:.7+n()*.25,judge:3.6+n()*1.2,score:s?Math.min(.98,e.score+(n()-.4)*.12):.31,usd:c}]})),i=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:0,a=Y.map(e=>{let t=r.filter(t=>t.cell===e.cell);return{cell:e.cell,label:e.label,runs:t.length,cases:t.length,passRate:i(t.map(e=>+!!e.checksPassed)),meanScore:i(t.map(e=>e.score)),meanUsd:i(t.map(e=>e.usd)),meanTokens:e.tokens,medianWallMs:e.wallMs,usdByStation:e.stations}}),o=[`planning`,`execution`,`review`],s={suite:`acme-baseline`,product:`acme`,runs:r.length};return{suites:[{...s,updatedAt:t.at(-1)?.rows.at(-1)?.ts??``}],current:{...s,unscored:0,cells:a,frontiers:{total:Z(a.map(e=>({cell:e.cell,usd:e.meanUsd,score:e.meanScore}))),...Object.fromEntries(o.map(e=>[e,Z(a.map(t=>({cell:t.cell,usd:t.usdByStation[e],score:t.meanScore})))]))},scores:r}}},se=250,ce=40,Q=e=>({status:200,body:e}),$=(e=`not found`)=>({status:404,body:{error:e}}),le=(e,t,n,r=Date.now())=>{let i=new URL(n,`http://demo.invalid`),[,a,o,s,c]=i.pathname.split(`/`).filter(Boolean).map(decodeURIComponent),l=[...e.runs.values()];if(a===`runs`&&!o){let e=Number(i.searchParams.get(`limit`)??100);return Q((i.searchParams.get(`all`)===`1`?l:l.filter(e=>![`delivered`,`failed`,`cancelled`].includes(e.status))).map(e=>I(e,r)).sort((e,t)=>t.updatedAt.localeCompare(e.updatedAt)).slice(0,e))}if(a===`runs`){let n=e.runs.get(o);if(!n)return $(`no such run`);if(t===`POST`)return s===`retry`&&e.retry(n)?Q(I(n,r)):{status:409,body:{error:`only a failed run can be retried`}};switch(s??``){case``:return Q(R(n,r));case`thread`:return Q(B(n));case`artifacts`:return Q(V(n));case`scores`:return Q(G(n,r));case`blobs`:{let t=e.blobs.get(c??``);return t?Q(t.body):$(`no such blob`)}}return $()}switch(a){case`outbox`:return Q(re(l));case`sessions`:return Q(K(l,r));case`health`:return Q(ie(l,r));case`findings`:return Q(q(l,r));case`proposals`:return Q(J(l,r));case`bench`:return Q(oe(l))}return $()},ue=e=>{let t=new Map;return{fetch:(t,n)=>new Promise((r,i)=>{let a=n?.signal,o=()=>{window.clearTimeout(s),i(new DOMException(`aborted`,`AbortError`))},s=window.setTimeout(()=>{a?.removeEventListener(`abort`,o);let{status:i,body:s}=le(e,n?.method??`GET`,t);r(new Response(typeof s==`string`?s:JSON.stringify(s),{status:i}))},ce);a?.addEventListener(`abort`,o,{once:!0})}),stream:t=>{let n=window.setTimeout(()=>t.hello(),ce),r=e.onChange(e=>t.run({runId:e.id,lastSeq:e.rows.length}));return()=>{window.clearTimeout(n),r()}},blobUrl:(n,r)=>{let i=e.blobs.get(r);if(!i)return`#/`;let a=t.get(r)??URL.createObjectURL(new Blob([i.body],{type:i.type}));return t.set(r,a),a}}},de=()=>{let e=new F;n(ue(e));let r=t(window.location.hash);r.page===`run`&&!e.runs.has(r.runId)&&window.history.replaceState(null,``,`#/`);let i=performance.now();window.setInterval(()=>{let t=performance.now();document.hidden||e.advance(Math.min(t-i,1e3)),i=t},se)};export{de as startDemo};