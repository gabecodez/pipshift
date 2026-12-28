(()=>{var _o={Orca:["#333751","#83eaff","fin",[]],OpenCode:["#eee7dc","#c5b5ff","square",["opencode"]],Pi:["#f09aca","#fff0bc","pi",["pi"]],"Claude Code":["#ff8554","#ffdb90","sun",["claude"]],Codex:["#469cfa","#bbf6ff","terminal",["codex"]],"GitHub Copilot":["#7062bf","#9afbea","goggles",["copilot"]],"Gemini CLI":["#6e97fa","#fed7ff","star",["gemini"]],Cursor:["#c6c7d4","#ffffff","square",["cursor-agent"]],OpenClaw:["#ef5659","#ffd0bd","ears",["openclaw"]],Aider:["#5fc786","#dbff99","terminal",["aider"]],Goose:["#fff3cc","#ffba50","fin",["goose"]],"Qwen Code":["#8672ec","#e1daff","star",["qwen"]],"Kimi Code":["#618efe","#e7f3ff","ears",["kimi","kimi-code"]],"Hermes Agent":["#eaaf57","#fff8ad","goggles",["hermes","hermes-acp"]],Amp:["#ff7139","#fff099","terminal",["amp"]],Crush:["#ff5dcc","#ffe877","star",["crush"]],Cline:["#91a2bc","#efffff","goggles",["cline"]],"Roo Code":["#b5b1c6","#deffff","ears",["roo"]],"Kilo Code":["#ffcf34","#fff9dc","square",["kilo","kilocode"]],OpenHands:["#629beb","#f4ed9f","sun",["openhands"]],Continue:["#b7d166","#e5ffaf","terminal",["cn"]],Droid:["#fa8142","#ffc89b","square",["droid"]],Windsurf:["#69d6ca","#e7fffa","fin",[]],"Mistral Vibe":["#ec8a30","#ffe94e","ears",["vibe","vibe-acp"]],Grok:["#9994ab","#ffffff","star",["grok"]],"Amazon Q":["#ae7af8","#ffdfcd","square",["qchat"]],Kiro:["#a777ff","#e4dbff","ears",["kiro-cli","kiro-cli-chat"]],Antigravity:["#7ebffa","#ffe49a","star",["agy"]],Junie:["#aafa69","#faffbc","sun",["junie"]],Auggie:["#ffcf34","#fff9dc","square",["auggie"]],Autohand:["#629beb","#f4ed9f","sun",["autohand"]],"IBM Bob":["#b7d166","#e5ffaf","terminal",["bob"]],CodeBuddy:["#fa8142","#ffc89b","square",["codebuddy"]],"Cortex Code":["#69d6ca","#e7fffa","fin",["cortex"]],"Deep Agents":["#ec8a30","#ffe94e","ears",["deepagents-acp"]],Devin:["#9994ab","#ffffff","star",["devin"]],DimCode:["#ae7af8","#ffdfcd","square",["dimcode"]],FastAgent:["#a777ff","#e4dbff","ears",["fast-agent-acp"]],"GitLab Duo":["#7ebffa","#ffe49a","star",["duo"]],GLM:["#aafa69","#faffbc","sun",["glm-acp-agent"]],Harn:["#333751","#83eaff","fin",["harn"]],Kimchi:["#eee7dc","#c5b5ff","square",["kimchi"]],"Minion Code":["#f09aca","#fff0bc","pi",["minion-code"]],"Muse Code":["#ff8554","#ffdb90","sun",["muse"]],Qoder:["#469cfa","#bbf6ff","terminal",["qodercli"]],Stakpak:["#7062bf","#9afbea","goggles",["stakpak"]],"VT Code":["#6e97fa","#fed7ff","star",["vtcode"]]};function xu(n){return Array.isArray(n)?n.slice(0,30).filter(t=>typeof t?.id=="string"&&t.id&&t.id.length<=128&&typeof t.author=="string"&&t.author.trim()&&t.author.length<=256&&typeof t.text=="string"&&t.text.trim()&&Array.from(t.text).length<=600&&Number.isSafeInteger(t.created)&&t.created>0&&t.created<=864e13):[]}var Ep=0;function vr(n,t,e=0){return{id:"demo-"+ ++Ep,author:n.name,agentId:n.id,text:t,created:Date.now()-e}}var Ap=new Set(["active","working","thinking","help","done","idle"]),Xi=n=>typeof n=="string"&&n.length>0,Mr=n=>n==null||typeof n=="string";function _u(n){return typeof n?.prompt=="string"&&Mr(n.answer)}function Cp(n){return typeof n=="object"&&!Array.isArray(n)&&Mr(n.input)&&Mr(n.output)&&(n.exitCode==null||Number.isInteger(n.exitCode))}function Rp(n){return!(!n||!Xi(n.id)||!Xi(n.name)||!Xi(n.task)||!Ap.has(n.state)||n.state==="help"&&(!Xi(n.question)||!Xi(n.requestId))||n.progress!==null&&(!Number.isFinite(n.progress)||n.progress<0||n.progress>100)||![n.output,n.summary,n.question].every(Mr)||n.outing!=null&&(!["water","snack"].includes(n.outing.kind)||!Xi(n.outing.id))||n.desk!=null&&![n.desk.color,n.desk.item,n.desk.mug].every(Mr)||n.terminal!=null&&!Cp(n.terminal)||n.conversation!=null&&(!Array.isArray(n.conversation)||!n.conversation.every(t=>_u(t)&&Xi(t.messageId)))||n.managed&&(!Array.isArray(n.history)||!n.history.every(_u)))}function Ip(n){let t=()=>new Error("Unexpected bridge response.");if(!Array.isArray(n?.agents))throw t();let e=new Set,i=[],s=[];for(let o of n.agents){if(!Rp(o)||e.has(o.id))throw t();e.add(o.id),o.parentId==null?i.push(o):s.push(o)}let r=new Set(i.map(o=>o.id));if(s.some(o=>!r.has(o.parentId)))throw t();return{roster:i.concat(s),notes:xu(n.notes)}}function yu(n){let t=new URL(n),e=["127.0.0.1","localhost","[::1]"].includes(t.hostname);if(t.search||t.hash||t.username||t.password||!(t.protocol==="https:"||t.protocol==="http:"&&e))throw Error("Use HTTPS or a loopback URL.");return t.href.replace(/\/+$/,"")}async function Ve(n,t,e){let i=await fetch(n.url+"/"+t,{method:e?"POST":"GET",cache:"no-store",credentials:"omit",redirect:"error",headers:{...n.local?{"X-Pipshift":"local"}:{Authorization:"Bearer "+n.token},"Content-Type":"application/json"},body:e?JSON.stringify(e):void 0,signal:AbortSignal.timeout(t==="handoff"?4e4:7e3)});if(!i.ok&&n.local&&e&&t!=="reply"){let r=await i.json().catch(()=>({}));throw Error(r.error||"Local bridge unavailable.")}if(!i.ok)throw Error(i.status===401?"Check your token.":i.status===409?"This request has changed.":"Bridge error "+i.status);let s=await i.json();return e?s:Ip(s)}var br=n=>n==="Grok"?"Grok Build":n;function Ja(n){return n==="chat"?"Chat only. Pipshift requests that the CLI disable tools.":n==="acp"?"ACP chat. Permission requests are declined. Tools already allowed by the harness can still run.":"CLI chat. Follow-ups include recent messages. This tool can use its configured permissions."}function vu({select:n,form:t,input:e,submit:i,note:s,error:r,link:o,append:a,setReady:c}){let l=a("label","Orca provider",t),h=a("select","",l);h.name="provider",l.hidden=!0,n.parentElement.after(l);let f,u=0,m=Object.keys(_o);function g({tools:x,modes:p={},warning:d}){if(!t.isConnected)return;let v=m.filter(_=>!x.includes(_)),S=o?[["Chat in Pipshift",x.filter(_=>p[_]!=="app")],["Open in another app",x.filter(_=>p[_]==="app")],["Not found on this computer",v]]:[["Demo agents",x]];for(let[_,E]of S){if(!E.length)continue;let A=a("optgroup","",n);A.label=_,A.disabled=E===v;for(let b of E)A.append(new Option(br(b),b))}if(o){let _=a("details","",t);a("summary",v.length?"Missing a harness?":"Connect another harness",_),a("p","Install and sign in to the CLI, then reopen Create. For another ACP agent or a custom path, add a local profile.",_);let E=a("a","Launch commands and setup \u2197",_);E.href="https://gabecodez.github.io/pipshift/guide.html#launch-profiles",E.target="_blank",E.rel="noopener",d&&a("p",d,_)}if(!x.length){r.textContent="No installed harnesses found. Check the setup instructions below.";return}n.disabled=!1,n.value=x[0],n.onchange=async()=>{let _=++u,E=n.value;f=p[E];let A=f==="app",b=A&&E==="Orca";l.hidden=!b,h.replaceChildren();for(let R of t.querySelectorAll(".context-choice"))R.hidden=A;if(r.textContent="",c(!b),!!o){if(i.textContent=b?"Start in Orca \u2197":A?"Open in Windsurf \u2197":"Start harness",e.placeholder=A?"Optional \xB7 Describe your task":"Optional \xB7 Leave blank for a short hello",!A){s.textContent=Ja(f||"chat")+" A blank prompt requests a greeting. Usage may cost money.";return}if(!b){s.textContent="Opens a temporary Task.txt in Windsurf. Send it to Cascade there. No prompt is submitted automatically.";return}s.textContent="Starts an agent in Orca\u2019s active workspace with that workspace\u2019s permissions. The prompt is passed as a CLI argument. Continue in Orca. Usage may cost money.",h.disabled=!0;try{let{providers:R}=await Ve(o,"providers",{harness:E});if(_!==u||!t.isConnected)return;for(let[y,M]of Object.entries(R))h.add(new Option(M,y));if(!h.options.length)throw Error("No installed providers reported by Orca.");h.disabled=!1,c(!0)}catch(R){_===u&&(r.textContent=R.message)}}},n.onchange()}return o?Ve(o,"tools",{}).then(g).catch(()=>{r.textContent="Open the local office with python3 bridge.py serve --launch to enable creation."}):g({tools:m}),{get app(){return f==="app"},open:()=>Ve(o,"handoff",{harness:n.value,prompt:e.value.trim(),...l.hidden?{}:{provider:h.value}})}}var Mu="pipshift.onboarding.v1";function bu(){try{return localStorage.getItem(Mu)!=="done"}catch{return!0}}function Ka(){try{localStorage.setItem(Mu,"done")}catch{}}function Su({panel:n,append:t,action:e,section:i,link:s,roomChoices:r}){let o=s?.local,a=!1,c=i.closest("dialog");function l(f){Ka(),f?document.getElementById(f).click():c.close()}function h(f){n(["Welcome to Pipshift","Choose your office","Meet your agents"][f]),c.classList.add("setup-tour");let u=t("div","");u.className="tour-header";let m=t("img","",u);m.src="logo.svg",m.alt="";let g=t("div","",u);t("strong","Step "+(f+1)+" of 3",g);let x=t("div","",g);x.className="tour-track";for(let v=0;v<3;v++)t("span","",x).classList.toggle("filled",v<=f);if(f)if(f===1){t("p","Pick a room to preview it. You can switch again with Office design."),r(S=>{v.textContent=S?"Saved on this device.":"Applied for this visit."});let v=t("small","")}else t("p","Select a robot or open Agents. Use Chat for messages, Terminal for console commands and Details for progress, outfits and finished work."),t("p","Open Inbox to answer questions. A waving agent has a result for you.").className="tour-note",s||e(i,"Connect my office",()=>l("connect"),"row"),!a&&(!s||o)&&e(i,o?"Start a harness":"Create a sample agent",()=>l("create"),"row"),t("small","Replay this guide anytime in Settings.");else if(t("p",o?"Your local office finds supported sessions on this computer. Open a harness and start a task to see its agent walk in.":s?"Your office is connected. Each desk shows the activity reported by your bridge.":a?"Explore the sample team or connect to your own office with a trusted HTTPS bridge and a Pipshift token.":"Start with the sample team. Their replies are scripted, so you can explore without an account."),o){let v=t("p","Checking for installed chat tools\u2026");v.className="tour-note",v.role="status",Ve(s,"tools",{}).then(({tools:S})=>{v.textContent=S.length?"Found on this computer \xB7 "+S.map(br).join(", ")+". Sign in through the CLI before sending a prompt.":"Install and sign in to a supported harness, then open Create to check again."}).catch(S=>{v.textContent=S.message})}else if(!s){t("p",a?"Start real agents on your computer. This app can read updates and message connected inboxes.":"To see local agents, open the desktop app or run the bridge on your computer. You can also connect with a bridge URL and token.").className="tour-note";let v=t("a","Setup instructions \u2197");v.href="https://gabecodez.github.io/pipshift/manual.html",v.target="_blank",v.rel="noopener"}let p=t("div","");p.className="tour-actions",e(p,f?"Back":"Skip",()=>f?h(f-1):l()),e(p,f===2?"Enter office":"Next",()=>f===2?l():h(f+1),"primary").focus({preventScroll:!0})}h(0)}function qi(n){if(!n||typeof n!="object")return"";let t=[];return typeof n.input=="string"&&n.input&&t.push("$ "+n.input.slice(0,64)),typeof n.output=="string"&&n.output&&t.push(...n.output.split(`
`).slice(-3).map(e=>e.slice(0,64))),Number.isInteger(n.exitCode)&&t.push("exit "+n.exitCode),t.join(`
`)}function wu(n){let t=[],i=a=>a.length>16?a.slice(0,15)+"\u2026":a;if(n.input){let a="$ "+n.input;t.push([a.slice(0,16),"#fff4a2"]),a.length>16&&t.push([i(a.slice(16)),"#fff4a2"])}let s=Number.isInteger(n.exitCode),r=5-t.length-Number(s),o=(n.output||"").split(`
`).filter(Boolean).slice(-r);for(let a of o)o.length===1&&r>1&&a.length>16?t.push([a.slice(0,16),"#ffffff"],[i(a.slice(16)),"#ffffff"]):t.push([i(a),"#ffffff"]);return s&&t.push(["exit "+n.exitCode,n.exitCode===0?"#86ffe2":"#ff998f"]),t}function Tu(n,t,e,i){let s=new Map;function r(o,a){a.terminal&&(s.has(o)||s.set(o,[]),s.get(o).push(a.terminal))}t.forEach((o,a)=>r(a,o));for(let o of n)e.has(o.id)&&r(e.get(o.id).bay,o);for(let[o,a]of s)s.set(o,a[Math.floor(i/4)%a.length]);return s}function Eu({section:n,append:t,action:e,current:i,conversation:s,writable:r,busy:o,deliver:a,link:c}){let l=i(),h=t("pre","");h.className="agent-console",h.role="log",h.tabIndex=0,h.setAttribute("aria-label","Agent console");let f=b=>{let R=h.scrollHeight-h.scrollTop<=h.clientHeight+16;for(t("span",String(b).slice(-16e3)+`
`,h);h.childElementCount>80;)h.firstChild.remove();R&&(h.scrollTop=h.scrollHeight)},u=t("form","");u.className="chat-form";let m=t("input","",u);m.setAttribute("aria-label","Console command"),m.maxLength=4004,m.placeholder="help",m.spellcheck=!1,m.autocomplete="off";let g=t("button","Run",u);g.className="primary";let x=t("small",""),p=[],d=0,v="",S,_,E=b=>[b.state,b.task,b.question].filter(Boolean).join(" \xB7 ");function A(){let b=i();if(!b||!h.isConnected)return;let R=qi(b.terminal);R&&R!==S&&f(R),S=R;let y=s(b).at(-1),M=b.failure||y?.answer||b.output,I=JSON.stringify([y?.messageId,y?.prompt,M]);M&&I!==_&&f(b.name+"> "+M),_=I,x.textContent=r(b)?c?"Use ask to send a prompt. Provider charges may apply.":"Demo console \xB7 ask sends a simulated message.":"Read-only session. Try status, output or history."}if(f(l.name+` \xB7 Agent console
`+E(l)),f("help  status  output  history  clear"+(r(l)?`
ask <message>`:"")),A(),m.onkeydown=b=>{b.isComposing||!["ArrowUp","ArrowDown"].includes(b.key)||(b.preventDefault(),d===p.length&&(v=m.value),d=Math.max(0,Math.min(p.length,d+(b.key==="ArrowUp"?-1:1))),m.value=p[d]??v)},u.onsubmit=async b=>{b.preventDefault();let R=i(),y=m.value.trim();if(!(!y||!R||g.disabled))if(m.value=v="",p.push(y),p.length>50&&p.shift(),d=p.length,f("> "+y),y==="clear")h.replaceChildren();else if(y==="help")f(`status \xB7 current task
output \xB7 latest result and terminal excerpt
history \xB7 recent chat
clear \xB7 clear this view
ask <message> \xB7 message a writable agent
\u2191 \u2193 \xB7 previous commands`);else if(y==="status")f(E(R));else if(y==="output")f([qi(R.terminal),R.failure||R.output||s(R).at(-1)?.answer].filter(Boolean).join(`
`)||"No output yet.");else if(y==="history")f(s(R).map(M=>"You> "+M.prompt+`
`+R.name+"> "+(M.answer||"\u2026")).join(`
`)||"No messages yet.");else if(/^ask\s+/.test(y)){if(!r(R))return f("Read-only session.");if(o(R))return f("Wait for the current reply.");g.disabled=!0;try{await a(R,c,y.slice(4).trim()),A()}catch(M){f(M.message)}finally{g.disabled=!1}}else f("Unknown console command. Type help for commands.")},c?.local&&l.managed&&!l.closed){let b=e(n,"Open system terminal \u2197",async()=>{if(!(!i()||i().closed)){b.disabled=!0;try{await Ve(c,"terminal",{id:l.id})}catch(R){f(R.message)}finally{b.disabled=!1}}},"row");t("small","Opens a separate shell with your user permissions. This desk\u2019s temporary folder is deleted when the desk closes.")}return m.focus({preventScroll:!0}),A}function Un(n){return["active","thinking","working"].includes(n?.state)}function ja(n,t=!1){return t||n.question||n.meeting||n.outing||n.talkingTo!=null?"neutral":n.state==="working"?"typing":n.state==="thinking"?"thinking":"neutral"}var Sr={Berry:15292805,Sky:4621788,Honey:16759607,Mint:4180382,Grape:9655753,Ink:4011872},yo={outfit:["Original","Hoodie","Overalls","Sailor","Cardigan"],color:Object.keys(Sr),hat:["None","Beanie","Kitty ears","Crown","Headphones","Ribbon"],accessory:["None","Glasses","Bow tie","Scarf"]};function wr(n){return Object.fromEntries(Object.entries(yo).map(([t,e])=>[t,e.includes(n?.[t])?n[t]:e[0]]))}var Qa="",tc=new Map;function Au(n){Qa!==n&&(Qa=n,tc.clear())}function ec(n){return"pipshift.look."+JSON.stringify([Qa,n.id,n.harness||n.name])}function nc(n){let t=tc.get(n.id),e=n.harness||n.name;if(!t||t.identity!==e){let i;try{i=JSON.parse(localStorage.getItem(ec(n)))}catch{}t={identity:e,manual:i?wr(i):null},tc.set(n.id,t)}return t}function vo(n){return!nc(n).manual}function Tr(n){let t=nc(n);return t.manual?t.manual:((!t.auto||t.source!==n.look)&&(t.source=n.look,t.auto=wr(n.look)),t.auto)}function ic(n,t){let e=t===null?null:wr(t);nc(n).manual=e;try{return e?localStorage.setItem(ec(n),JSON.stringify(e)):localStorage.removeItem(ec(n)),!0}catch{return!1}}var xi={studio:{name:"Studio",wall:16770743,panel:15701383,seam:13990773,post:14254456,trim:13069675,cap:16756376,sill:16764561,blind:16755585,frame:16774873,wood:12679256,top:16764561,counter:16760455,base:8866669,edge:14645649,lip:16758187,tile:16772558,check:10872021,cabinet:6802356,accent:16754087},tea:{name:"Tea room",wall:15198907,panel:10005883,seam:8165221,post:9198406,trim:7488313,cap:7509107,sill:10709830,blind:8540218,frame:10052678,wood:7947571,top:14852453,counter:12946258,base:5258561,edge:9462856,lip:8891522,tile:16047267,check:11849353,cabinet:9745776,accent:16760458},arcade:{name:"Arcade",wall:4669568,panel:3683171,seam:5391507,post:2630742,trim:2367560,cap:11171839,sill:3332076,blind:16212919,frame:6706619,wood:4601973,top:9865444,counter:6574516,base:2302027,edge:6574516,lip:5762298,tile:7758525,check:5458076,cabinet:5621210,accent:16152534},seaside:{name:"Seaside",wall:12315382,panel:4959955,seam:3837383,post:16317172,trim:3630235,cap:6409442,sill:16774873,blind:16776436,frame:16776436,wood:5670318,top:16770230,counter:8441056,base:3098489,edge:5215684,lip:16318456,tile:16776436,check:9552623,cabinet:8636411,accent:16747376}},Cu="pipshift.design";function Ru(){try{let n=localStorage.getItem(Cu);if(Object.hasOwn(xi,n))return n}catch{}return"studio"}function Iu(n){try{return localStorage.setItem(Cu,n),!0}catch{return!1}}function Pu({mat:n,group:t,box:e,cyl:i,batch:s}){let r="studio",o={};for(let[m,g]of Object.entries(xi[r]))m!=="name"&&(o[m]=n(g).clone());let a=[];function c(m,g){let x=new Map;function p(d){if(d!=="studio"&&!x.has(d)){let v=t(m);g(v,d),s(v),x.set(d,v)}for(let[v,S]of x)S.visible=d===v}a.push(p),p(r)}function l(m){if(!(!Object.hasOwn(xi,m)||m===r)){r=m;for(let[g,x]of Object.entries(o))x.color.set(xi[m][g]);for(let g of a)g(m)}}function h(m,g,x,p){c(m,(d,v)=>{let S=(_,E,A,b,R)=>e(d,_,E,.003,g+A,b,.005,R);if(v==="tea"){S(6456938,0,0,15.3,x);for(let _=0;_<p*3;_++)for(let E=0;E<4;E++)S((E+_)%2?13752213:14606242,(E-1.5)*3.825,(_+.5)*x/(p*3)-x/2,3.71,x/(p*3)-.045).position.y+=.002}else if(v==="arcade"){for(let _=0;_<p*6;_++)for(let E=0;E<16;E++)S((E+_)%2?4208500:5326724,(E-7.5)*15.3/16,(_+.5)*x/(p*6)-x/2,15.3/16,x/(p*6));for(let _ of[-1,1])S(16738506,_*.94,0,.075,x).position.y+=.002}else{for(let _=0;_<p*9;_++)S(_%2?14873326:13295075,0,(_+.5)*x/(p*9)-x/2,15.3,x/(p*9)-.018);for(let[_,E]of[[2.14,5218e3],[1.86,16776159],[1.69,6735840]])S(E,0,0,_,x).position.y+=(2.3-_)*.006}})}function f(m,g){c(m,(x,p)=>{if(p==="tea"){for(let v of[-1,1])e(x,o.frame,v*g/4,0,.2,.07,2.55,.1),e(x,o.frame,0,v*.67,.2,g,.07,.1);let d=t(x,-g*.37,.66,.62);i(d,5518138,0,.39,0,.024,.84),i(d,16541525,0,0,0,.285,.64);for(let v of[-1,1])i(d,5781048,0,v*.36,0,.21,.095),i(d,16755558,0,v*.21,0,.29,.044);i(d,14763832,0,-.49,0,.06,.23)}else if(p==="arcade"){for(let d of[-1,1])e(x,5501951,d*g/2,0,.29,.07,2.53,.07),e(x,16740566,0,d*1.25,.43,g+.15,.085,.07);for(let d=-2;d<=2;d++){let v=d*g/5,S=d%2?.41:.78;e(x,4274536,v,(1+S)/2,.4,.033,1-S,.03);let _=d%2?3269631:16738503;e(x,_,v,S,.42,.12,.42,.09),e(x,_,v,S,.42,.35,.15,.1)}}else for(let d=0;d<9;d++){let v=(d-4)*(g+.26)/9,S=d%2?3771598:16775657;e(x,S,v,1.13,.56,(g+.26)/9,.13,.93).rotation.x=.48,e(x,S,v,.82,.94,(g+.26)/9,.29,.12),e(x,S,v,.64,.94,(g+.26)/9-.12,.09,.12)}})}function u(m){c(m,(g,x)=>{let p=(d,v,S,_,E,A=.24)=>e(g,d,v,S,A,_,E,.025);if(x==="tea"){p(16768944,0,0,2.78,1.69),i(g,16081486,.58,.32,.28,.36,.04).rotation.x=Math.PI/2;for(let d=0;d<8;d++)p(d<2?16775920:6718358,-.22,.34-d*.15,.31+d*.28,.16,.32);p(4686707,0,-.73,2.77,.22,.36)}else if(x==="arcade"){p(2168643,0,0,2.78,1.69);for(let d of[-.86,0,.86]){let v=d===0?5371647:16736692;for(let[S,_]of[.76,.76,.57,.38,.19].entries())p(v,d,.22-S*.16,_,.17,.28);for(let S of[-1,1])p(v,d+S*.19,.38,.24,.16,.28)}}else{p(16775390,0,0,2.78,1.69);for(let d of[-1,1])p(3702192,d*.97,0,.15,1.67,.28);for(let d=0;d<16;d++){let v=d*Math.PI/8;p(d%4<2?16736327:16777215,.54*Math.sin(v),.54*Math.cos(v),.28,.34,.32).rotation.z=-v}}})}return{finishes:o,floor:h,windowTrim:f,artwork:u,select:l,get current(){return r}}}function Pp(n,t,e,i){if(t.x>=n.left&&t.x<=n.right&&t.y>=n.top&&t.y<=n.bottom)return null;let s=(E,A,b)=>Math.max(A,Math.min(b,E)),r=t.y>n.bottom||t.y<n.top,o=Math.min(e?28:14,(r?n.right-n.left:n.bottom-n.top)/3),a=r?s(t.x,n.left+o,n.right-o):t.x<n.left?n.left:n.right,c=r?t.y<n.top?n.top:n.bottom:s(t.y,n.top+o,n.bottom-o),l=t.x-a,h=t.y-c,f=Math.hypot(l,h);if(f<5)return null;let u=Math.min(f*.72,e?i?26:42:i?17:25),m=E=>[Math.round(a+l*u*E/f),Math.round(c+h*u*E/f)],[g,x]=m(1),p=i?6:9,d=r?p:0,v=r?0:p;function S(E,A){let[b,R]=m(E),y=Math.max(1,Math.round(A*.55));return`M${b-y} ${R-A}H${b+y}V${R-y}H${b+A}V${R+y}H${b+y}V${R+A}H${b-y}V${R+y}H${b-A}V${R-y}H${b-y}Z`}let _=e?S(.17,i?4:6)+S(.63,i?3:4)+S(1,2):`M${a-d} ${c-v} L${g} ${x} L${a+d} ${c+v} Z`;return{x:a,y:c,tx:g,ty:x,path:_}}function Lu(n){let t=s=>document.createElementNS("http://www.w3.org/2000/svg",s),e=t("svg");e.setAttribute("aria-hidden","true"),e.classList.add("bubble-tails"),n.before(e);let i=0;return{add(s,r,o,a,c){let l=Pp(s,r,o,a);if(!l)return;let h=e.children[i++]||e.appendChild(t("path"));h.setAttribute("d",l.path),h.setAttribute("fill",o?"#f1e7ff":c),h.setAttribute("stroke-width",o||a?"2":"3")},finish(){for(;e.childElementCount>i;)e.lastChild.remove();i=0}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lp=0,Du=1,Dp=2;var ba=1,Up=2,jn=3,Ai=0,$e=1,ti=2,Bn=0,Ws=1,Uu=2,Nu=3,Ou=4,Np=5,ts=100,Op=101,Fp=102,kp=103,Bp=104,zp=200,Vp=201,Hp=202,Gp=203,Uc=204,Nc=205,Wp=206,Xp=207,qp=208,Yp=209,Zp=210,$p=211,Jp=212,Kp=213,jp=214,Oc=0,Fc=1,kc=2,Zs=3,Bc=4,zc=5,Vc=6,Hc=7,Hf=0,Qp=1,tm=2,Ei=0,em=1,nm=2,im=3,sm=4,rm=5,om=6,am=7;var Gf=300,$s=301,Js=302,Gc=303,Wc=304,Sa=306,Xc=1e3,ns=1001,qc=1002,qe=1003,cm=1004;var Mo=1005;var On=1006,sc=1007;var is=1008;var si=1009,Wf=1010,Xf=1011,zr=1012,Kl=1013,ss=1014,Fn=1015,$r=1016,jl=1017,Ql=1018,Ks=1020,qf=35902,Yf=1021,Zf=1022,Sn=1023,$f=1024,Jf=1025,Xs=1026,js=1027,th=1028,eh=1029,Kf=1030,nh=1031;var ih=1033,Yo=33776,Zo=33777,$o=33778,Jo=33779,Yc=35840,Zc=35841,$c=35842,Jc=35843,Kc=36196,jc=37492,Qc=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,cl=37816,ll=37817,hl=37818,ul=37819,fl=37820,dl=37821,Ko=36492,pl=36494,ml=36495,jf=36283,gl=36284,xl=36285,_l=36286;var jo=2300,yl=2301,rc=2302,Fu=2400,ku=2401,Bu=2402;var lm=3200,hm=3201;var Qf=0,um=1,wi="",Le="srgb",ir="srgb-linear",wa="linear",ce="srgb";var ws=7680;var zu=519,fm=512,dm=513,pm=514,td=515,mm=516,gm=517,xm=518,_m=519,vl=35044;var Vu="300 es",ei=2e3,Qo=2001,Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=1234567,Fr=Math.PI/180,Vr=180/Math.PI;function ni(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function We(n,t,e){return Math.max(t,Math.min(e,n))}function sh(n,t){return(n%t+t)%t}function ym(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vm(n,t,e){return n!==t?(e-n)/(t-n):0}function kr(n,t,e){return(1-e)*n+e*t}function Mm(n,t,e,i){return kr(n,t,1-Math.exp(-e*i))}function bm(n,t=1){return t-Math.abs(sh(n,t*2)-t)}function Sm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function wm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Tm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Em(n,t){return n+Math.random()*(t-n)}function Am(n){return n*(.5-Math.random())}function Cm(n){n!==void 0&&(Hu=n);let t=Hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rm(n){return n*Fr}function Im(n){return n*Vr}function Pm(n){return(n&n-1)===0&&n!==0}function Lm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Um(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jr={DEG2RAD:Fr,RAD2DEG:Vr,generateUUID:ni,clamp:We,euclideanModulo:sh,mapLinear:ym,inverseLerp:vm,lerp:kr,damp:Mm,pingpong:bm,smoothstep:Sm,smootherstep:wm,randInt:Tm,randFloat:Em,randFloatSpread:Am,seededRandom:Cm,degToRad:Rm,radToDeg:Im,isPowerOfTwo:Pm,ceilPowerOfTwo:Lm,floorPowerOfTwo:Dm,setQuaternionFromProperEuler:Um,normalize:ae,denormalize:bn},qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(We(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],m=i[5],g=i[8],x=s[0],p=s[3],d=s[6],v=s[1],S=s[4],_=s[7],E=s[2],A=s[5],b=s[8];return r[0]=o*x+a*v+c*E,r[3]=o*p+a*S+c*A,r[6]=o*d+a*_+c*b,r[1]=l*x+h*v+f*E,r[4]=l*p+h*S+f*A,r[7]=l*d+h*_+f*b,r[2]=u*x+m*v+g*E,r[5]=u*p+m*S+g*A,r[8]=u*d+m*_+g*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,g=e*f+i*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Vt;function ed(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nm(){let n=ta("canvas");return n.style.display="block",n}var Gu={};function Nr(n){n in Gu||(Gu[n]=!0,console.warn(n))}function Om(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Fm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function km(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(n.r=ii(n.r),n.g=ii(n.g),n.b=ii(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(n.r=qs(n.r),n.g=qs(n.g),n.b=qs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===wi?wa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wu=[.64,.33,.3,.6,.15,.06],Xu=[.2126,.7152,.0722],qu=[.3127,.329],Yu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[ir]:{primaries:Wu,whitePoint:qu,transfer:wa,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:Xu,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:Wu,whitePoint:qu,transfer:ce,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:Xu,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});var Ts,Ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=ta("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bm=0,ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ac(s[o].image)):r.push(ac(s[o]))}else r=ac(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zm=0,Ke=class n extends Ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ns,s=ns,r=On,o=is,a=Sn,c=si,l=n.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ni(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xc:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xc:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Gf;Ke.DEFAULT_ANISOTROPY=1;var we=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],g=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,_=(m+1)/2,E=(d+1)/2,A=(h+u)/4,b=(f+x)/4,R=(g+p)/4;return S>_&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=b/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=R/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=b/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Ci{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ke(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends bl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},na=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==u||l!==m||h!==g){let p=1-a,d=c*u+l*m+h*g+f*x,v=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let E=Math.sqrt(S),A=Math.atan2(E,d*v);p=Math.sin(p*A)/E,a=Math.sin(a*A)/E}let _=a*v;if(c=c*p+u*_,l=l*p+m*_,h=h*p+g*_,f=f*p+x*_,p===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*m-l*u,t[e+1]=c*g+h*u+l*f-a*m,t[e+2]=l*g+h*m+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"YZX":this._x=u*h*f+l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f-u*m*g;break;case"XZY":this._x=u*h*f-l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(We(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new O,$u=new Ri,wn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),So.subVectors(this.max,Er),Es.subVectors(t.a,Er),As.subVectors(t.b,Er),Cs.subVectors(t.c,Er),_i.subVectors(As,Es),yi.subVectors(Cs,As),Yi.subVectors(Es,Cs);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Yi.z,Yi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Yi.z,0,-Yi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Yi.y,Yi.x,0];return!lc(e,Es,As,Cs,So)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,Es,As,Cs,So))?!1:(wo.crossVectors(_i,yi),e=[wo.x,wo.y,wo.z],lc(e,Es,As,Cs,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yn=[new O,new O,new O,new O,new O,new O,new O,new O],yn=new O,bo=new wn,Es=new O,As=new O,Cs=new O,_i=new O,yi=new O,Yi=new O,Er=new O,So=new O,wo=new O,Zi=new O;function lc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Vm=new wn,Ar=new O,hc=new O,rs=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(hc)),this.expandByPoint(Ar.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new O,uc=new O,To=new O,vi=new O,fc=new O,Eo=new O,dc=new O,ia=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uc.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=vi.dot(this.direction),c=-vi.dot(To),l=vi.lengthSq(),h=Math.abs(1-o*o),f,u,m,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uc).addScaledVector(To,u),m}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,i,s,r){fc.subVectors(e,t),Eo.subVectors(i,t),dc.crossVectors(fc,Eo);let o=this.direction.dot(dc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let c=a*this.direction.dot(Eo.crossVectors(vi,Eo));if(c<0)return null;let l=a*this.direction.dot(fc.cross(vi));if(l<0||c+l>o)return null;let h=-a*vi.dot(dc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,u,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,m,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,u,m,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,g=l*h,x=l*f;e[0]=u+x*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,g=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,m=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-m,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hm,t,Gm)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Mi.crossVectors(i,sn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Mi.crossVectors(i,sn)),Mi.normalize(),Ao.crossVectors(sn,Mi),s[0]=Mi.x,s[4]=Ao.x,s[8]=sn.x,s[1]=Mi.y,s[5]=Ao.y,s[9]=sn.y,s[2]=Mi.z,s[6]=Ao.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],v=i[3],S=i[7],_=i[11],E=i[15],A=s[0],b=s[4],R=s[8],y=s[12],M=s[1],I=s[5],B=s[9],k=s[13],P=s[2],X=s[6],W=s[10],j=s[14],G=s[3],st=s[7],ot=s[11],yt=s[15];return r[0]=o*A+a*M+c*P+l*G,r[4]=o*b+a*I+c*X+l*st,r[8]=o*R+a*B+c*W+l*ot,r[12]=o*y+a*k+c*j+l*yt,r[1]=h*A+f*M+u*P+m*G,r[5]=h*b+f*I+u*X+m*st,r[9]=h*R+f*B+u*W+m*ot,r[13]=h*y+f*k+u*j+m*yt,r[2]=g*A+x*M+p*P+d*G,r[6]=g*b+x*I+p*X+d*st,r[10]=g*R+x*B+p*W+d*ot,r[14]=g*y+x*k+p*j+d*yt,r[3]=v*A+S*M+_*P+E*G,r[7]=v*b+S*I+_*X+E*st,r[11]=v*R+S*B+_*W+E*ot,r[15]=v*y+S*k+_*j+E*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],x=t[7],p=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*m-i*c*m)+x*(+e*c*m-e*l*u+r*o*u-s*o*m+s*l*h-r*c*h)+p*(+e*l*f-e*a*m-r*o*f+i*o*m+r*a*h-i*l*h)+d*(-s*a*h-e*c*f+e*a*u+s*o*f-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],x=t[13],p=t[14],d=t[15],v=f*p*l-x*u*l+x*c*m-a*p*m-f*c*d+a*u*d,S=g*u*l-h*p*l-g*c*m+o*p*m+h*c*d-o*u*d,_=h*x*l-g*f*l+g*a*m-o*x*m-h*a*d+o*f*d,E=g*f*c-h*x*c-g*a*u+o*x*u+h*a*p-o*f*p,A=e*v+i*S+s*_+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return t[0]=v*b,t[1]=(x*u*r-f*p*r-x*s*m+i*p*m+f*s*d-i*u*d)*b,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*d+i*c*d)*b,t[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*m-i*c*m)*b,t[4]=S*b,t[5]=(h*p*r-g*u*r+g*s*m-e*p*m-h*s*d+e*u*d)*b,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*d-e*c*d)*b,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*m+e*c*m)*b,t[8]=_*b,t[9]=(g*f*r-h*x*r-g*i*m+e*x*m+h*i*d-e*f*d)*b,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*d+e*a*d)*b,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*m-e*a*m)*b,t[12]=E*b,t[13]=(h*x*s-g*f*s+g*i*u-e*x*u-h*i*p+e*f*p)*b,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*b,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*u+e*a*u)*b,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,g=r*f,x=o*h,p=o*f,d=a*f,v=c*l,S=c*h,_=c*f,E=i.x,A=i.y,b=i.z;return s[0]=(1-(x+d))*E,s[1]=(m+_)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(m-_)*A,s[5]=(1-(u+d))*A,s[6]=(p+v)*A,s[7]=0,s[8]=(g+S)*b,s[9]=(p-v)*b,s[10]=(1-(u+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);let l=1/r,h=1/o,f=1/a;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ei){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),m,g;if(a===ei)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ei){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*l,m=(i+s)*h,g,x;if(a===ei)g=(o+r)*f,x=-2*f;else if(a===Qo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rs=new O,vn=new pe,Hm=new O(0,0,0),Gm=new O(1,1,1),Mi=new O,Ao=new O,sn=new O,Ju=new pe,Ku=new Ri,zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wm=0,ju=new O,Is=new Ri,$n=new pe,Co=new O,Cr=new O,Xm=new O,qm=new Ri,Qu=new O(1,0,0),tf=new O(0,1,0),ef=new O(0,0,1),nf={type:"added"},Ym={type:"removed"},Ps={type:"childadded",child:null},pc={type:"childremoved",child:null},ke=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new zn,i=new Ri,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Vt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Co.copy(t):Co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Cr,Co,this.up):$n.lookAt(Co,Cr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Is.setFromRotationMatrix($n),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ke.DEFAULT_UP=new O(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new O,Jn=new O,mc=new O,Kn=new O,Ls=new O,Ds=new O,sf=new O,gc=new O,xc=new O,_c=new O,yc=new we,vc=new we,Mc=new we,Ti=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mn.subVectors(s,e),Jn.subVectors(i,e),mc.subVectors(t,e);let o=Mn.dot(Mn),a=Mn.dot(Jn),c=Mn.dot(mc),l=Jn.dot(Jn),h=Jn.dot(mc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,i),Mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(t,e,i,s){return Mn.subVectors(i,e),Jn.subVectors(t,e),Mn.cross(Jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Mn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,i),Ds.subVectors(r,i),gc.subVectors(t,i);let c=Ls.dot(gc),l=Ds.dot(gc);if(c<=0&&l<=0)return e.copy(i);xc.subVectors(t,s);let h=Ls.dot(xc),f=Ds.dot(xc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Ls,o);_c.subVectors(t,r);let m=Ls.dot(_c),g=Ds.dot(_c);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Ds,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return sf.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(sf,a);let d=1/(p+x+u);return o=x*d,a=u*d,e.copy(i).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function bc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=te.workingColorSpace){if(t=sh(t,1),e=We(e,0,1),i=We(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=bc(o,r,t+1/3),this.g=bc(o,r,t),this.b=bc(o,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return te.fromWorkingColorSpace(Fe.copy(this),t),Math.round(We(Fe.r*255,0,255))*65536+Math.round(We(Fe.g*255,0,255))*256+Math.round(We(Fe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Fe.copy(this),e);let i=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Le){te.fromWorkingColorSpace(Fe.copy(this),t);let e=Fe.r,i=Fe.g,s=Fe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Ro);let i=kr(bi.h,Ro.h,e),s=kr(bi.s,Ro.s,e),r=kr(bi.l,Ro.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Jt;Jt.NAMES=nd;var Zm=0,Ii=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ni(),this.name="",this.blending=Ws,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Nc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==Ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uc&&(i.blendSrc=this.blendSrc),this.blendDst!==Nc&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},un=class extends Ii{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new O,Io=new qt,Je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}};var sa=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ra=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ie=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},$m=0,hn=new pe,Sc=new ke,Us=new O,rn=new wn,Rr=new wn,Re=new O,Tn=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,i){return hn.makeTranslation(t,e,i),this.applyMatrix4(hn),this}scale(t,e,i){return hn.makeScale(t,e,i),this.applyMatrix4(hn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(rn.min,Rr.min),rn.expandByPoint(Re),Re.addVectors(rn.max,Rr.max),rn.expandByPoint(Re)):(rn.expandByPoint(Rr.min),rn.expandByPoint(Rr.max))}rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Re.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(t,l),Re.add(Us)),s=Math.max(s,i.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new O,c[R]=new O;let l=new O,h=new O,f=new O,u=new qt,m=new qt,g=new qt,x=new O,p=new O;function d(R,y,M){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,R),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),m.sub(u),g.sub(u);let I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(I),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(x),a[y].add(x),a[M].add(x),c[R].add(p),c[y].add(p),c[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,y=v.length;R<y;++R){let M=v[R],I=M.start,B=M.count;for(let k=I,P=I+B;k<P;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new O,_=new O,E=new O,A=new O;function b(R){E.fromBufferAttribute(s,R),A.copy(E);let y=a[R];S.copy(y),S.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(A,y);let I=_.dot(c[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,I)}for(let R=0,y=v.length;R<y;++R){let M=v[R],I=M.start,B=M.count;for(let k=I,P=I+B;k<P;k+=3)b(t.getX(k+0)),b(t.getX(k+1)),b(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let d=0;d<h;d++)u[g++]=l[m++]}return new Je(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rf=new pe,$i=new ia,Po=new rs,of=new O,Lo=new O,Do=new O,Uo=new O,wc=new O,No=new O,af=new O,Oo=new O,Xe=class extends ke{constructor(t=new Tn,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(wc.fromBufferAttribute(f,t),o?No.addScaledVector(wc,h):No.addScaledVector(wc.sub(e),h))}e.add(No)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Po.containsPoint($i.origin)===!1&&($i.intersectSphere(Po,of)===null||$i.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(rf.copy(r).invert(),$i.copy(t.ray).applyMatrix4(rf),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,E=S;_<E;_+=3){let A=a.getX(_),b=a.getX(_+1),R=a.getX(_+2);s=Fo(this,d,t,i,l,h,f,A,b,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);s=Fo(this,o,t,i,l,h,f,v,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,E=S;_<E;_+=3){let A=_,b=_+1,R=_+2;s=Fo(this,d,t,i,l,h,f,A,b,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=p,S=p+1,_=p+2;s=Fo(this,o,t,i,l,h,f,v,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Jm(n,t,e,i,s,r,o,a){let c;if(t.side===$e?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ai,a),c===null)return null;Oo.copy(a),Oo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Oo);return l<e.near||l>e.far?null:{distance:l,point:Oo.clone(),object:n}}function Fo(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Lo),n.getVertexPosition(c,Do),n.getVertexPosition(l,Uo);let h=Jm(n,t,e,i,Lo,Do,Uo,af);if(h){let f=new O;Ti.getBarycoord(af,Lo,Do,Uo,f),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,c,l,f,new qt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,c,l,f,new qt)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,c,l,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};Ti.getNormal(Lo,Do,Uo,u.normal),h.face=u,h.barycoord=f}return h}var oi=class n extends Tn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function g(x,p,d,v,S,_,E,A,b,R,y){let M=_/b,I=E/R,B=_/2,k=E/2,P=A/2,X=b+1,W=R+1,j=0,G=0,st=new O;for(let ot=0;ot<W;ot++){let yt=ot*I-k;for(let kt=0;kt<X;kt++){let jt=kt*M-B;st[x]=jt*v,st[p]=yt*S,st[d]=P,l.push(st.x,st.y,st.z),st[x]=0,st[p]=0,st[d]=A>0?1:-1,h.push(st.x,st.y,st.z),f.push(kt/b),f.push(1-ot/R),j+=1}}for(let ot=0;ot<R;ot++)for(let yt=0;yt<b;yt++){let kt=u+yt+X*ot,jt=u+yt+X*(ot+1),Y=u+(yt+1)+X*(ot+1),Q=u+(yt+1)+X*ot;c.push(kt,jt,Q),c.push(jt,Y,Q),G+=6}a.addGroup(m,G,y),m+=G,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ge(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function Km(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function id(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var jm={clone:Qs,merge:Ge},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Ii{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},oa=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new O,cf=new qt,lf=new qt,on=class extends oa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,cf,lf),e.subVectors(lf,cf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Os=1,wl=class extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Ns,Os,t,e);s.layers=this.layers,this.add(s);let r=new on(Ns,Os,t,e);r.layers=this.layers,this.add(r);let o=new on(Ns,Os,t,e);o.layers=this.layers,this.add(o);let a=new on(Ns,Os,t,e);a.layers=this.layers,this.add(a);let c=new on(Ns,Os,t,e);c.layers=this.layers,this.add(c);let l=new on(Ns,Os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},aa=class extends Ke{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tl=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new aa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new oi(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Bn});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=On),new wl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Tc=new O,e0=new O,n0=new Vt,Qn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tc.subVectors(i,e).cross(e0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Tc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||n0.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new rs,ko=new O,Gr=class{constructor(t=new Qn,e=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],m=s[8],g=s[9],x=s[10],p=s[11],d=s[12],v=s[13],S=s[14],_=s[15];if(i[0].setComponents(c-r,u-l,p-m,_-d).normalize(),i[1].setComponents(c+r,u+l,p+m,_+d).normalize(),i[2].setComponents(c+o,u+h,p+g,_+v).normalize(),i[3].setComponents(c-o,u-h,p-g,_-v).normalize(),i[4].setComponents(c-a,u-f,p-x,_-S).normalize(),e===ei)i[5].setComponents(c+a,u+f,p+x,_+S).normalize();else if(e===Qo)i[5].setComponents(a,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function i0(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let x=f[m];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var tr=class n extends Tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let v=d*u-o;for(let S=0;S<l;S++){let _=S*f-r;g.push(_,-v,0),x.push(0,0,1),p.push(S/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let S=v+l*d,_=v+l*(d+1),E=v+1+l*(d+1),A=v+1+l*d;m.push(S,_,A),m.push(_,E,A)}this.setIndex(m),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,x0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,A0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,C0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,R0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,J0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ng=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ig=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,dg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,hx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ux=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ex=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ax=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Cx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Px=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ux=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Nx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ox=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:o0,alphamap_pars_fragment:a0,alphatest_fragment:c0,alphatest_pars_fragment:l0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:f0,batching_vertex:d0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:x0,bumpmap_pars_fragment:_0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:b0,color_fragment:S0,color_pars_fragment:w0,color_pars_vertex:T0,color_vertex:E0,common:A0,cube_uv_reflection_fragment:C0,defaultnormal_vertex:R0,displacementmap_pars_vertex:I0,displacementmap_vertex:P0,emissivemap_fragment:L0,emissivemap_pars_fragment:D0,colorspace_fragment:U0,colorspace_pars_fragment:N0,envmap_fragment:O0,envmap_common_pars_fragment:F0,envmap_pars_fragment:k0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:J0,envmap_vertex:z0,fog_vertex:V0,fog_pars_vertex:H0,fog_fragment:G0,fog_pars_fragment:W0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:Z0,lights_pars_begin:$0,lights_toon_fragment:K0,lights_toon_pars_fragment:j0,lights_phong_fragment:Q0,lights_phong_pars_fragment:tg,lights_physical_fragment:eg,lights_physical_pars_fragment:ng,lights_fragment_begin:ig,lights_fragment_maps:sg,lights_fragment_end:rg,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:lg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:fg,map_particle_pars_fragment:dg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:xg,morphnormal_vertex:_g,morphtarget_pars_vertex:yg,morphtarget_vertex:vg,normal_fragment_begin:Mg,normal_fragment_maps:bg,normal_pars_fragment:Sg,normal_pars_vertex:wg,normal_vertex:Tg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Ig,opaque_fragment:Pg,packing:Lg,premultiplied_alpha_fragment:Dg,project_vertex:Ug,dithering_fragment:Ng,dithering_pars_fragment:Og,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:zg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Hg,skinbase_vertex:Gg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:qg,specularmap_fragment:Yg,specularmap_pars_fragment:Zg,tonemapping_fragment:$g,tonemapping_pars_fragment:Jg,transmission_fragment:Kg,transmission_pars_fragment:jg,uv_pars_fragment:Qg,uv_pars_vertex:tx,uv_vertex:ex,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ox,cube_vert:ax,cube_frag:cx,depth_vert:lx,depth_frag:hx,distanceRGBA_vert:ux,distanceRGBA_frag:fx,equirect_vert:dx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:_x,meshlambert_vert:yx,meshlambert_frag:vx,meshmatcap_vert:Mx,meshmatcap_frag:bx,meshnormal_vert:Sx,meshnormal_frag:wx,meshphong_vert:Tx,meshphong_frag:Ex,meshphysical_vert:Ax,meshphysical_frag:Cx,meshtoon_vert:Rx,meshtoon_frag:Ix,points_vert:Px,points_frag:Lx,shadow_vert:Dx,shadow_frag:Ux,sprite_vert:Nx,sprite_frag:Ox},rt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Nn={basic:{uniforms:Ge([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ge([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ge([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ge([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ge([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ge([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ge([rt.points,rt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ge([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ge([rt.common,rt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ge([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ge([rt.sprite,rt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ge([rt.common,rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ge([rt.lights,rt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Nn.physical={uniforms:Ge([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Bo={r:0,b:0,g:0},Ki=new zn,Fx=new pe;function kx(n,t,e,i,s,r,o){let a=new Jt(0),c=r===!0?0:1,l,h,f=null,u=0,m=null;function g(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?e:t).get(S)),S}function x(v){let S=!1,_=g(v);_===null?d(a,c):_&&_.isColor&&(d(_,1),S=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,S){let _=g(S);_&&(_.isCubeTexture||_.mapping===Sa)?(h===void 0&&(h=new Xe(new oi(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Qs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(S.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(Ki)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==ce,(f!==_||u!==_.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,m=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xe(new tr(2,2),new Vn({name:"BackgroundMaterial",uniforms:Qs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=te.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,S){v.getRGB(Bo,id(n)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:x,addToRenderList:p}}function Bx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,I,B,k,P){let X=!1,W=f(k,B,I);r!==W&&(r=W,l(r.object)),X=m(M,k,B,P),X&&g(M,k,B,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(M,I,B,k),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,I,B){let k=B.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let X=P[I.id];X===void 0&&(X={},P[I.id]=X);let W=X[k];return W===void 0&&(W=u(c()),X[k]=W),W}function u(M){let I=[],B=[],k=[];for(let P=0;P<e;P++)I[P]=0,B[P]=0,k[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:k,object:M,attributes:{},index:null}}function m(M,I,B,k){let P=r.attributes,X=I.attributes,W=0,j=B.getAttributes();for(let G in j)if(j[G].location>=0){let ot=P[G],yt=X[G];if(yt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),ot===void 0||ot.attribute!==yt||yt&&ot.data!==yt.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function g(M,I,B,k){let P={},X=I.attributes,W=0,j=B.getAttributes();for(let G in j)if(j[G].location>=0){let ot=X[G];ot===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));let yt={};yt.attribute=ot,ot&&ot.data&&(yt.data=ot.data),P[G]=yt,W++}r.attributes=P,r.attributesNum=W,r.index=k}function x(){let M=r.newAttributes;for(let I=0,B=M.length;I<B;I++)M[I]=0}function p(M){d(M,0)}function d(M,I){let B=r.newAttributes,k=r.enabledAttributes,P=r.attributeDivisors;B[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),P[M]!==I&&(n.vertexAttribDivisor(M,I),P[M]=I)}function v(){let M=r.newAttributes,I=r.enabledAttributes;for(let B=0,k=I.length;B<k;B++)I[B]!==M[B]&&(n.disableVertexAttribArray(B),I[B]=0)}function S(M,I,B,k,P,X,W){W===!0?n.vertexAttribIPointer(M,I,B,P,X):n.vertexAttribPointer(M,I,B,k,P,X)}function _(M,I,B,k){x();let P=k.attributes,X=B.getAttributes(),W=I.defaultAttributeValues;for(let j in X){let G=X[j];if(G.location>=0){let st=P[j];if(st===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let ot=st.normalized,yt=st.itemSize,kt=t.get(st);if(kt===void 0)continue;let jt=kt.buffer,Y=kt.type,Q=kt.bytesPerElement,xt=Y===n.INT||Y===n.UNSIGNED_INT||st.gpuType===Kl;if(st.isInterleavedBufferAttribute){let it=st.data,Ct=it.stride,Pt=st.offset;if(it.isInstancedInterleavedBuffer){for(let Ot=0;Ot<G.locationSize;Ot++)d(G.location+Ot,it.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ot=0;Ot<G.locationSize;Ot++)p(G.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let Ot=0;Ot<G.locationSize;Ot++)S(G.location+Ot,yt/G.locationSize,Y,ot,Ct*Q,(Pt+yt/G.locationSize*Ot)*Q,xt)}else{if(st.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)d(G.location+it,st.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let it=0;it<G.locationSize;it++)p(G.location+it);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let it=0;it<G.locationSize;it++)S(G.location+it,yt/G.locationSize,Y,ot,yt*Q,yt/G.locationSize*it*Q,xt)}}else if(W!==void 0){let ot=W[j];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(G.location,ot);break;case 3:n.vertexAttrib3fv(G.location,ot);break;case 4:n.vertexAttrib4fv(G.location,ot);break;default:n.vertexAttrib1fv(G.location,ot)}}}}v()}function E(){R();for(let M in i){let I=i[M];for(let B in I){let k=I[B];for(let P in k)h(k[P].object),delete k[P];delete I[B]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let B in I){let k=I[B];for(let P in k)h(k[P].object),delete k[P];delete I[B]}delete i[M.id]}function b(M){for(let I in i){let B=i[I];if(B[M.id]===void 0)continue;let k=B[M.id];for(let P in k)h(k[P].object),delete k[P];delete B[M.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function zx(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];e.update(m,i,1)}function c(l,h,f,u){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Sn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let R=b===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==si&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Fn&&!R)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function Hx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Qn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:i,S=v*4,_=d.clippingState||null;c.value=_,_=h(g,u,S,m);for(let E=0;E!==S;++E)_[E]=e[E];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,_=m;S!==x;++S,_+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Gx(n){let t=new WeakMap;function e(o,a){return a===Gc?o.mapping=$s:a===Wc&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gc||a===Wc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Tl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var os=class extends oa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,hf=[.125,.215,.35,.446,.526,.582],es=20,Ec=new os,uf=new Jt,Ac=null,Cc=0,Rc=0,Ic=!1,Qi=(1+Math.sqrt(5))/2,Fs=1/Qi,ff=[new O(-Qi,Fs,0),new O(Qi,Fs,0),new O(-Fs,0,Qi),new O(Fs,0,Qi),new O(0,Qi,-Fs),new O(0,Qi,Fs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ca=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ac=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Cc,Rc),this._renderer.xr.enabled=Ic,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:$r,format:Sn,colorSpace:ir,depthBuffer:!1},s=df(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wx(r)),this._blurMaterial=Xx(r,t,e)}return s}_compileMaterial(t){let e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,Ec)}_sceneToCubeUV(t,e,i,s){let a=new on(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(uf),h.toneMapping=Ei,h.autoClear=!1;let m=new un({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new Xe(new oi,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(uf),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):v===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let S=this._cubeSize;zo(s,v*S,d>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===$s||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;zo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ec)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ff[(s-r-1)%ff.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xe(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*es-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):es;p>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${es}`);let d=[],v=0;for(let b=0;b<es;++b){let R=b/x,y=Math.exp(-R*R/2);d.push(y),b===0?v+=y:b<p&&(v+=2*y)}for(let b=0;b<d.length;b++)d[b]=d[b]/v;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-i;let _=this._sizeLods[s],E=3*_*(s>S-Gs?s-S+Gs:0),A=4*(this._cubeSize-_);zo(e,E,A,3*_,2*_),c.setRenderTarget(e),c.render(f,Ec)}};function Wx(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Gs?c=hf[o-n+Gs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,x=3,p=2,d=1,v=new Float32Array(x*g*m),S=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let A=0;A<m;A++){let b=A%3*2/3-1,R=A>2?0:-1,y=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];v.set(y,x*g*A),S.set(u,p*g*A);let M=[A,A,A,A,A,A];_.set(M,d*g*A)}let E=new Tn;E.setAttribute("position",new Je(v,x)),E.setAttribute("uv",new Je(S,p)),E.setAttribute("faceIndex",new Je(_,d)),t.push(E),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function df(n,t,e){let i=new ri(n,t,e);return i.texture.mapping=Sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Xx(n,t,e){let i=new Float32Array(es),s=new O(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function pf(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function mf(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function rh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gc||c===Wc,h=c===$s||c===Js;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ca(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new ca(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Yx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zx(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let p=0,d=x.length;p<d;p++)t.remove(x[p])}u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let m=f.morphAttributes;for(let g in m){let x=m[g];for(let p=0,d=x.length;p<d;p++)t.update(x[p],n.ARRAY_BUFFER)}}function l(f){let u=[],m=f.index,g=f.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let S=0,_=v.length;S<_;S+=3){let E=v[S+0],A=v[S+1],b=v[S+2];u.push(E,A,A,b,b,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let S=0,_=v.length/3-1;S<_;S+=3){let E=S+0,A=S+1,b=S+2;u.push(E,A,A,b,b,E)}}else return;let p=new(ed(u)?ra:sa)(u,1);p.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,p)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function $x(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,m){n.drawElements(i,m,r,u*o),e.update(m,i,1)}function l(u,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,u*o,g),e.update(m,i,g))}function h(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function f(u,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)l(u[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=m[v]*x[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Jx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Kx(n,t,e){let i=new WeakMap,s=new we;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let y=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*E*4*f),b=new na(A,_,E,f);b.type=Fn,b.needsUpdate=!0;let R=S*4;for(let M=0;M<f;M++){let I=p[M],B=d[M],k=v[M],P=_*E*4*M;for(let X=0;X<I.count;X++){let W=X*R;m===!0&&(s.fromBufferAttribute(I,X),A[P+W+0]=s.x,A[P+W+1]=s.y,A[P+W+2]=s.z,A[P+W+3]=0),g===!0&&(s.fromBufferAttribute(B,X),A[P+W+4]=s.x,A[P+W+5]=s.y,A[P+W+6]=s.z,A[P+W+7]=0),x===!0&&(s.fromBufferAttribute(k,X),A[P+W+8]=s.x,A[P+W+9]=s.y,A[P+W+10]=s.z,A[P+W+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new qt(_,E)},i.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function jx(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var la=class extends Ke{constructor(t,e,i,s,r,o,a,c,l,h=Xs){if(h!==Xs&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xs&&(i=ss),i===void 0&&h===js&&(i=Ks),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rd=new Ke,gf=new la(1,1),od=new na,ad=new Sl,cd=new aa,xf=[],_f=[],yf=new Float32Array(16),vf=new Float32Array(9),Mf=new Float32Array(4);function sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ce(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ta(n,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),Ce(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),Ce(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),Ce(e,t)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;Mf.set(i),n.uniformMatrix2fv(this.addr,!1,Mf),Ce(e,i)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;vf.set(i),n.uniformMatrix3fv(this.addr,!1,vf),Ce(e,i)}}function r_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),Ce(e,i)}}function o_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),Ce(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),Ce(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),Ce(e,t)}}function h_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),Ce(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),Ce(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),Ce(e,t)}}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gf.compareFunction=td,r=gf):r=rd,e.setTexture2D(t||r,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ad,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cd,s)}function x_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||od,s)}function __(n){switch(n){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}function y_(n,t){n.uniform1fv(this.addr,t)}function v_(n,t){let e=sr(t,this.size,2);n.uniform2fv(this.addr,e)}function M_(n,t){let e=sr(t,this.size,3);n.uniform3fv(this.addr,e)}function b_(n,t){let e=sr(t,this.size,4);n.uniform4fv(this.addr,e)}function S_(n,t){let e=sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function w_(n,t){let e=sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function T_(n,t){let e=sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function E_(n,t){n.uniform1iv(this.addr,t)}function A_(n,t){n.uniform2iv(this.addr,t)}function C_(n,t){n.uniform3iv(this.addr,t)}function R_(n,t){n.uniform4iv(this.addr,t)}function I_(n,t){n.uniform1uiv(this.addr,t)}function P_(n,t){n.uniform2uiv(this.addr,t)}function L_(n,t){n.uniform3uiv(this.addr,t)}function D_(n,t){n.uniform4uiv(this.addr,t)}function U_(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rd,r[o])}function N_(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ad,r[o])}function O_(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cd,r[o])}function F_(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ce(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||od,r[o])}function k_(n){switch(n){case 5126:return y_;case 35664:return v_;case 35665:return M_;case 35666:return b_;case 35674:return S_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return F_}}var El=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},Al=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k_(e.type)}},Cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function bf(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){let i=n.name,s=i.length;for(Pc.lastIndex=0;;){let r=Pc.exec(i),o=Pc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bf(e,l===void 0?new El(a,n,t):new Al(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Cl(a),bf(e,f)),e=f}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);B_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Sf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var z_=37297,V_=0;function H_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wf=new Vt;function G_(n){te._getMatrix(wf,te.workingColorSpace,n);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+H_(n.getShaderSource(t),o)}else return s}function W_(n,t){let e=G_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X_(n,t){let e;switch(t){case em:e="Linear";break;case nm:e="Reinhard";break;case im:e="Cineon";break;case sm:e="ACESFilmic";break;case om:e="AgX";break;case am:e="Neutral";break;case rm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vo=new O;function q_(){te.getLuminanceCoefficients(Vo);let n=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Z_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Or(n){return n!==""}function Ef(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(n){return n.replace(J_,j_)}var K_=new Map;function j_(n,t){let e=Xt[t];if(e===void 0){let i=K_.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rl(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(Q_,ty)}function ty(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ey(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ba?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Up?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function ny(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Js:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function sy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hf:t="ENVMAP_BLENDING_MULTIPLY";break;case Qp:t="ENVMAP_BLENDING_MIX";break;case tm:t="ENVMAP_BLENDING_ADD";break}return t}function ry(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function oy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ey(e),l=ny(e),h=iy(e),f=sy(e),u=ry(e),m=Y_(e),g=Z_(r),x=s.createProgram(),p,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),d.length>0&&(d+=`
`)):(p=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),d=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,W_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=Rl(o),o=Ef(o,e),o=Af(o,e),a=Rl(a),a=Ef(a,e),a=Af(a,e),o=Cf(o),a=Cf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=v+p+o,_=v+d+a,E=Sf(s,s.VERTEX_SHADER,S),A=Sf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(I){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(E).trim(),P=s.getShaderInfoLog(A).trim(),X=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{let j=Tf(s,E,"vertex"),G=Tf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+j+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||P==="")&&(W=!1);W&&(I.diagnostics={runnable:X,programLog:B,vertexShader:{log:k,prefix:p},fragmentShader:{log:P,prefix:d}})}s.deleteShader(E),s.deleteShader(A),R=new Ys(s,x),y=$_(s,x)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,z_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var ay=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pl(t),e.set(t,i)),i}},Pl=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function cy(n,t,e,i,s,r,o){let a=new Hr,c=new Il,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,I,B,k){let P=B.fog,X=k.geometry,W=y.isMeshStandardMaterial?B.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),G=j&&j.mapping===Sa?j.image.height:null,st=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yt=ot!==void 0?ot.length:0,kt=0;X.morphAttributes.position!==void 0&&(kt=1),X.morphAttributes.normal!==void 0&&(kt=2),X.morphAttributes.color!==void 0&&(kt=3);let jt,Y,Q,xt;if(st){let oe=Nn[st];jt=oe.vertexShader,Y=oe.fragmentShader}else jt=y.vertexShader,Y=y.fragmentShader,c.update(y),Q=c.getVertexShaderID(y),xt=c.getFragmentShaderID(y);let it=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Pt=k.isInstancedMesh===!0,Ot=k.isBatchedMesh===!0,Zt=!!y.map,Dt=!!y.matcap,le=!!j,D=!!y.aoMap,Ye=!!y.lightMap,$t=!!y.bumpMap,Yt=!!y.normalMap,At=!!y.displacementMap,Rt=!!y.emissiveMap,ft=!!y.metalnessMap,C=!!y.roughnessMap,w=y.anisotropy>0,z=y.clearcoat>0,$=y.dispersion>0,K=y.iridescence>0,Z=y.sheen>0,wt=y.transmission>0,ct=w&&!!y.anisotropyMap,pt=z&&!!y.clearcoatMap,Qt=z&&!!y.clearcoatNormalMap,et=z&&!!y.clearcoatRoughnessMap,mt=K&&!!y.iridescenceMap,It=K&&!!y.iridescenceThicknessMap,Lt=Z&&!!y.sheenColorMap,gt=Z&&!!y.sheenRoughnessMap,Kt=!!y.specularMap,Wt=!!y.specularColorMap,fe=!!y.specularIntensityMap,L=wt&&!!y.transmissionMap,at=wt&&!!y.thicknessMap,q=!!y.gradientMap,J=!!y.alphaMap,ut=y.alphaTest>0,lt=!!y.alphaHash,Bt=!!y.extensions,Se=Ei;y.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Se=n.toneMapping);let Ne={shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:jt,fragmentShader:Y,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ot,batchingColor:Ot&&k._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ir,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:Dt,envMap:le,envMapMode:le&&j.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Ye,bumpMap:$t,normalMap:Yt,displacementMap:u&&At,emissiveMap:Rt,normalMapObjectSpace:Yt&&y.normalMapType===um,normalMapTangentSpace:Yt&&y.normalMapType===Qf,metalnessMap:ft,roughnessMap:C,anisotropy:w,anisotropyMap:ct,clearcoat:z,clearcoatMap:pt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:et,dispersion:$,iridescence:K,iridescenceMap:mt,iridescenceThicknessMap:It,sheen:Z,sheenColorMap:Lt,sheenRoughnessMap:gt,specularMap:Kt,specularColorMap:Wt,specularIntensityMap:fe,transmission:wt,transmissionMap:L,thicknessMap:at,gradientMap:q,opaque:y.transparent===!1&&y.blending===Ws&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:lt,combine:y.combine,mapUv:Zt&&x(y.map.channel),aoMapUv:D&&x(y.aoMap.channel),lightMapUv:Ye&&x(y.lightMap.channel),bumpMapUv:$t&&x(y.bumpMap.channel),normalMapUv:Yt&&x(y.normalMap.channel),displacementMapUv:At&&x(y.displacementMap.channel),emissiveMapUv:Rt&&x(y.emissiveMap.channel),metalnessMapUv:ft&&x(y.metalnessMap.channel),roughnessMapUv:C&&x(y.roughnessMap.channel),anisotropyMapUv:ct&&x(y.anisotropyMap.channel),clearcoatMapUv:pt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(y.sheenRoughnessMap.channel),specularMapUv:Kt&&x(y.specularMap.channel),specularColorMapUv:Wt&&x(y.specularColorMap.channel),specularIntensityMapUv:fe&&x(y.specularIntensityMap.channel),transmissionMapUv:L&&x(y.transmissionMap.channel),thicknessMapUv:at&&x(y.thicknessMap.channel),alphaMapUv:J&&x(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Yt||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(Zt||J),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ct,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:kt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===ce,decodeVideoTextureEmissive:Rt&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ti,flipSided:y.side===$e,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Bt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&y.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function d(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(v(M,y),S(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let M=g[y.type],I;if(M){let B=Nn[M];I=jm.clone(B.uniforms)}else I=y.uniforms;return I}function E(y,M){let I;for(let B=0,k=h.length;B<k;B++){let P=h[B];if(P.cacheKey===M){I=P,++I.usedTimes;break}}return I===void 0&&(I=new oy(n,M,y,r),h.push(I)),I}function A(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function b(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:R}}function ly(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function If(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,m,g,x,p){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=p),t++,d}function a(f,u,m,g,x,p){let d=o(f,u,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,u,m,g,x,p){let d=o(f,u,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||hy),i.length>1&&i.sort(u||If),s.length>1&&s.sort(u||If)}function h(){for(let f=t,u=n.length;f<u;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function uy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pf,n.set(i,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Jt};break;case"SpotLight":e={position:new O,direction:new O,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var py=0;function my(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gy(n){let t=new fy,e=dy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new pe,o=new pe;function a(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,v=0,S=0,_=0,E=0,A=0,b=0;l.sort(my);for(let y=0,M=l.length;y<M;y++){let I=l[y],B=I.color,k=I.intensity,P=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*k,f+=B.g*k,u+=B.b*k;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],k);b++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=I.shadow.matrix,v++}i.directional[m]=W,m++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(B).multiplyScalar(k),W.distance=P,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[x]=W;let j=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,j.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=j.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=X,_++}x++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(B).multiplyScalar(k),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=W,p++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let j=I.shadow,G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(k),W.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[d]=W,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==E||R.numLightProbes!==b)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=E,R.numLightProbes=b,i.version=py++)}function c(l,h){let f=0,u=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let S=l[d];if(S.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(S.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Lf(n){let t=new gy(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function xy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lf(n),t.set(s,[a])):r>=o.length?(a=new Lf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ll=class extends Ii{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vy(n,t,e){let i=new Gr,s=new qt,r=new qt,o=new we,a=new Ll({depthPacking:hm}),c=new Dl,l={},h=e.maxTextureSize,f={[Ai]:$e,[$e]:Ai,[ti]:ti},u=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:_y,fragmentShader:yy}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Tn;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let d=this.type;this.render=function(A,b,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Bn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=d!==jn&&this.type===jn,P=d===jn&&this.type!==jn;for(let X=0,W=A.length;X<W;X++){let j=A[X],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let st=G.getFrameExtents();if(s.multiply(st),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,G.mapSize.y=r.y)),G.map===null||k===!0||P===!0){let yt=this.type!==jn?{minFilter:qe,magFilter:qe}:{};G.map!==null&&G.map.dispose(),G.map=new ri(s.x,s.y,yt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ot=G.getViewportCount();for(let yt=0;yt<ot;yt++){let kt=G.getViewport(yt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),B.viewport(o),G.updateMatrices(j,yt),i=G.getFrustum(),_(b,R,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===jn&&v(G,R),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,M,I)};function v(A,b){let R=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ri(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,R,u,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,R,m,x,null)}function S(A,b,R,y){let M=null,I=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let B=M.uuid,k=b.uuid,P=l[B];P===void 0&&(P={},l[B]=P);let X=P[k];X===void 0&&(X=M.clone(),P[k]=X,b.addEventListener("dispose",E)),M=X}if(M.visible=b.visible,M.wireframe=b.wireframe,y===jn?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:f[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=n.properties.get(M);B.light=R}return M}function _(A,b,R,y,M){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===jn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let k=t.update(A),P=A.material;if(Array.isArray(P)){let X=k.groups;for(let W=0,j=X.length;W<j;W++){let G=X[W],st=P[G.materialIndex];if(st&&st.visible){let ot=S(A,st,y,M);A.onBeforeShadow(n,A,b,R,k,ot,G),n.renderBufferDirect(R,null,k,ot,A,G),A.onAfterShadow(n,A,b,R,k,ot,G)}}}else if(P.visible){let X=S(A,P,y,M);A.onBeforeShadow(n,A,b,R,k,X,null),n.renderBufferDirect(R,null,k,X,A,null),A.onAfterShadow(n,A,b,R,k,X,null)}}let B=A.children;for(let k=0,P=B.length;k<P;k++)_(B[k],b,R,y,M)}function E(A){A.target.removeEventListener("dispose",E);for(let R in l){let y=l[R],M=A.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var My={[Oc]:Fc,[kc]:Vc,[Bc]:Hc,[Zs]:zc,[Fc]:Oc,[Vc]:kc,[Hc]:Bc,[zc]:Zs};function by(n,t){function e(){let L=!1,at=new we,q=null,J=new we(0,0,0,0);return{setMask:function(ut){q!==ut&&!L&&(n.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){L=ut},setClear:function(ut,lt,Bt,Se,Ne){Ne===!0&&(ut*=Se,lt*=Se,Bt*=Se),at.set(ut,lt,Bt,Se),J.equals(at)===!1&&(n.clearColor(ut,lt,Bt,Se),J.copy(at))},reset:function(){L=!1,q=null,J.set(-1,0,0,0)}}}function i(){let L=!1,at=!1,q=null,J=null,ut=null;return{setReversed:function(lt){if(at!==lt){let Bt=t.get("EXT_clip_control");at?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Se=ut;ut=null,this.setClear(Se)}at=lt},getReversed:function(){return at},setTest:function(lt){lt?it(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(lt){q!==lt&&!L&&(n.depthMask(lt),q=lt)},setFunc:function(lt){if(at&&(lt=My[lt]),J!==lt){switch(lt){case Oc:n.depthFunc(n.NEVER);break;case Fc:n.depthFunc(n.ALWAYS);break;case kc:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Bc:n.depthFunc(n.EQUAL);break;case zc:n.depthFunc(n.GEQUAL);break;case Vc:n.depthFunc(n.GREATER);break;case Hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ut!==lt&&(at&&(lt=1-lt),n.clearDepth(lt),ut=lt)},reset:function(){L=!1,q=null,J=null,ut=null,at=!1}}}function s(){let L=!1,at=null,q=null,J=null,ut=null,lt=null,Bt=null,Se=null,Ne=null;return{setTest:function(oe){L||(oe?it(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(oe){at!==oe&&!L&&(n.stencilMask(oe),at=oe)},setFunc:function(oe,xn,Xn){(q!==oe||J!==xn||ut!==Xn)&&(n.stencilFunc(oe,xn,Xn),q=oe,J=xn,ut=Xn)},setOp:function(oe,xn,Xn){(lt!==oe||Bt!==xn||Se!==Xn)&&(n.stencilOp(oe,xn,Xn),lt=oe,Bt=xn,Se=Xn)},setLocked:function(oe){L=oe},setClear:function(oe){Ne!==oe&&(n.clearStencil(oe),Ne=oe)},reset:function(){L=!1,at=null,q=null,J=null,ut=null,lt=null,Bt=null,Se=null,Ne=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,S=null,_=null,E=null,A=null,b=new Jt(0,0,0),R=0,y=!1,M=null,I=null,B=null,k=null,P=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=j>=2);let st=null,ot={},yt=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),jt=new we().fromArray(yt),Y=new we().fromArray(kt);function Q(L,at,q,J){let ut=new Uint8Array(4),lt=n.createTexture();n.bindTexture(L,lt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<q;Bt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(at+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return lt}let xt={};xt[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(n.DEPTH_TEST),o.setFunc(Zs),$t(!1),Yt(Du),it(n.CULL_FACE),D(Bn);function it(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ct(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Pt(L,at){return f[L]!==at?(n.bindFramebuffer(L,at),f[L]=at,L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=at),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Ot(L,at){let q=m,J=!1;if(L){q=u.get(at),q===void 0&&(q=[],u.set(at,q));let ut=L.textures;if(q.length!==ut.length||q[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Bt=ut.length;lt<Bt;lt++)q[lt]=n.COLOR_ATTACHMENT0+lt;q.length=ut.length,J=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,J=!0);J&&n.drawBuffers(q)}function Zt(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let Dt={[ts]:n.FUNC_ADD,[Op]:n.FUNC_SUBTRACT,[Fp]:n.FUNC_REVERSE_SUBTRACT};Dt[kp]=n.MIN,Dt[Bp]=n.MAX;let le={[zp]:n.ZERO,[Vp]:n.ONE,[Hp]:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,[Zp]:n.SRC_ALPHA_SATURATE,[qp]:n.DST_COLOR,[Wp]:n.DST_ALPHA,[Gp]:n.ONE_MINUS_SRC_COLOR,[Nc]:n.ONE_MINUS_SRC_ALPHA,[Yp]:n.ONE_MINUS_DST_COLOR,[Xp]:n.ONE_MINUS_DST_ALPHA,[$p]:n.CONSTANT_COLOR,[Jp]:n.ONE_MINUS_CONSTANT_COLOR,[Kp]:n.CONSTANT_ALPHA,[jp]:n.ONE_MINUS_CONSTANT_ALPHA};function D(L,at,q,J,ut,lt,Bt,Se,Ne,oe){if(L===Bn){x===!0&&(Ct(n.BLEND),x=!1);return}if(x===!1&&(it(n.BLEND),x=!0),L!==Np){if(L!==p||oe!==y){if((d!==ts||_!==ts)&&(n.blendEquation(n.FUNC_ADD),d=ts,_=ts),oe)switch(L){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uu:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,S=null,E=null,A=null,b.set(0,0,0),R=0,p=L,y=oe}return}ut=ut||at,lt=lt||q,Bt=Bt||J,(at!==d||ut!==_)&&(n.blendEquationSeparate(Dt[at],Dt[ut]),d=at,_=ut),(q!==v||J!==S||lt!==E||Bt!==A)&&(n.blendFuncSeparate(le[q],le[J],le[lt],le[Bt]),v=q,S=J,E=lt,A=Bt),(Se.equals(b)===!1||Ne!==R)&&(n.blendColor(Se.r,Se.g,Se.b,Ne),b.copy(Se),R=Ne),p=L,y=!1}function Ye(L,at){L.side===ti?Ct(n.CULL_FACE):it(n.CULL_FACE);let q=L.side===$e;at&&(q=!q),$t(q),L.blending===Ws&&L.transparent===!1?D(Bn):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;a.setTest(J),J&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Rt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(L){M!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),M=L)}function Yt(L){L!==Lp?(it(n.CULL_FACE),L!==I&&(L===Du?n.cullFace(n.BACK):L===Dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),I=L}function At(L){L!==B&&(W&&n.lineWidth(L),B=L)}function Rt(L,at,q){L?(it(n.POLYGON_OFFSET_FILL),(k!==at||P!==q)&&(n.polygonOffset(at,q),k=at,P=q)):Ct(n.POLYGON_OFFSET_FILL)}function ft(L){L?it(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function C(L){L===void 0&&(L=n.TEXTURE0+X-1),st!==L&&(n.activeTexture(L),st=L)}function w(L,at,q){q===void 0&&(st===null?q=n.TEXTURE0+X-1:q=st);let J=ot[q];J===void 0&&(J={type:void 0,texture:void 0},ot[q]=J),(J.type!==L||J.texture!==at)&&(st!==q&&(n.activeTexture(q),st=q),n.bindTexture(L,at||xt[L]),J.type=L,J.texture=at)}function z(){let L=ot[st];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(L){jt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),jt.copy(L))}function gt(L){Y.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Kt(L,at){let q=l.get(at);q===void 0&&(q=new WeakMap,l.set(at,q));let J=q.get(L);J===void 0&&(J=n.getUniformBlockIndex(at,L.name),q.set(L,J))}function Wt(L,at){let J=l.get(at).get(L);c.get(at)!==J&&(n.uniformBlockBinding(at,J,L.__bindingPointIndex),c.set(at,J))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,ot={},f={},u=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,S=null,_=null,E=null,A=null,b=new Jt(0,0,0),R=0,y=!1,M=null,I=null,B=null,k=null,P=null,jt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Ct,bindFramebuffer:Pt,drawBuffers:Ot,useProgram:Zt,setBlending:D,setMaterial:Ye,setFlipSided:$t,setCullFace:Yt,setLineWidth:At,setPolygonOffset:Rt,setScissorTest:ft,activeTexture:C,bindTexture:w,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:K,texImage2D:mt,texImage3D:It,updateUBOMapping:Kt,uniformBlockBinding:Wt,texStorage2D:Qt,texStorage3D:et,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Lt,viewport:gt,reset:fe}}function Df(n,t,e,i){let s=Sy(i);switch(e){case Yf:return n*t;case $f:return n*t;case Jf:return n*t*2;case th:return n*t/s.components*s.byteLength;case eh:return n*t/s.components*s.byteLength;case Kf:return n*t*2/s.components*s.byteLength;case nh:return n*t*2/s.components*s.byteLength;case Zf:return n*t*3/s.components*s.byteLength;case Sn:return n*t*4/s.components*s.byteLength;case ih:return n*t*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $o:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zc:case Jc:return Math.max(n,16)*Math.max(t,8)/4;case Yc:case $c:return Math.max(n,8)*Math.max(t,8)/2;case Kc:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ko:case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jf:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xl:case _l:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sy(n){switch(n){case si:case Wf:return{byteLength:1,components:1};case zr:case Xf:case $r:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case ss:case Kl:case Fn:return{byteLength:4,components:1};case qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function wy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):ta("canvas")}function x(C,w,z){let $=1,K=ft(C);if((K.width>z||K.height>z)&&($=z/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor($*K.width),wt=Math.floor($*K.height);f===void 0&&(f=g(Z,wt));let ct=w?g(Z,wt):f;return ct.width=Z,ct.height=wt,ct.getContext("2d").drawImage(C,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+wt+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function p(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,w,z,$,K=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=w;if(w===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),w===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),w===n.RGBA){let wt=K?wa:te.getTransfer($);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=wt===ce?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(C,w){let z;return C?w===null||w===ss||w===Ks?z=n.DEPTH24_STENCIL8:w===Fn?z=n.DEPTH32F_STENCIL8:w===zr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ss||w===Ks?z=n.DEPTH_COMPONENT24:w===Fn?z=n.DEPTH_COMPONENT32F:w===zr&&(z=n.DEPTH_COMPONENT16),z}function E(C,w){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==qe&&C.minFilter!==On?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){let w=C.target;w.removeEventListener("dispose",A),R(w),w.isVideoTexture&&h.delete(w)}function b(C){let w=C.target;w.removeEventListener("dispose",b),M(w)}function R(C){let w=i.get(C);if(w.__webglInit===void 0)return;let z=C.source,$=u.get(z);if($){let K=$[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&y(C),Object.keys($).length===0&&u.delete(z)}i.remove(C)}function y(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let z=C.source,$=u.get(z);delete $[w.__cacheKey],o.memory.textures--}function M(C){let w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let K=0;K<w.__webglFramebuffer[$].length;K++)n.deleteFramebuffer(w.__webglFramebuffer[$][K]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=C.textures;for(let $=0,K=z.length;$<K;$++){let Z=i.get(z[$]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(z[$])}i.remove(C)}let I=0;function B(){I=0}function k(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function P(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function X(C,w){let z=i.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,C,w);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function W(C,w){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Y(z,C,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function j(C,w){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Y(z,C,w);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function G(C,w){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Q(z,C,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}let st={[Xc]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[qc]:n.MIRRORED_REPEAT},ot={[qe]:n.NEAREST,[cm]:n.NEAREST_MIPMAP_NEAREST,[Mo]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},yt={[fm]:n.NEVER,[_m]:n.ALWAYS,[dm]:n.LESS,[td]:n.LEQUAL,[pm]:n.EQUAL,[xm]:n.GEQUAL,[mm]:n.GREATER,[gm]:n.NOTEQUAL};function kt(C,w){if(w.type===Fn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===On||w.magFilter===sc||w.magFilter===Mo||w.magFilter===is||w.minFilter===On||w.minFilter===sc||w.minFilter===Mo||w.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,st[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,st[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,st[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ot[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ot[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==Mo&&w.minFilter!==is||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function jt(C,w){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",A));let $=w.source,K=u.get($);K===void 0&&(K={},u.set($,K));let Z=P(w);if(Z!==C.__cacheKey){K[Z]===void 0&&(K[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[Z].usedTimes++;let wt=K[C.__cacheKey];wt!==void 0&&(K[C.__cacheKey].usedTimes--,wt.usedTimes===0&&y(w)),C.__cacheKey=Z,C.__webglTexture=K[Z].texture}return z}function Y(C,w,z){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);let K=jt(C,w),Z=w.source;e.bindTexture($,C.__webglTexture,n.TEXTURE0+z);let wt=i.get(Z);if(Z.version!==wt.__version||K===!0){e.activeTexture(n.TEXTURE0+z);let ct=te.getPrimaries(te.workingColorSpace),pt=w.colorSpace===wi?null:te.getPrimaries(w.colorSpace),Qt=w.colorSpace===wi||ct===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let et=x(w.image,!1,s.maxTextureSize);et=Rt(w,et);let mt=r.convert(w.format,w.colorSpace),It=r.convert(w.type),Lt=S(w.internalFormat,mt,It,w.colorSpace,w.isVideoTexture);kt($,w);let gt,Kt=w.mipmaps,Wt=w.isVideoTexture!==!0,fe=wt.__version===void 0||K===!0,L=Z.dataReady,at=E(w,et);if(w.isDepthTexture)Lt=_(w.format===js,w.type),fe&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Lt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,Lt,et.width,et.height,0,mt,It,null));else if(w.isDataTexture)if(Kt.length>0){Wt&&fe&&e.texStorage2D(n.TEXTURE_2D,at,Lt,Kt[0].width,Kt[0].height);for(let q=0,J=Kt.length;q<J;q++)gt=Kt[q],Wt?L&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,It,gt.data):e.texImage2D(n.TEXTURE_2D,q,Lt,gt.width,gt.height,0,mt,It,gt.data);w.generateMipmaps=!1}else Wt?(fe&&e.texStorage2D(n.TEXTURE_2D,at,Lt,et.width,et.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et.width,et.height,mt,It,et.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,et.width,et.height,0,mt,It,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Wt&&fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Lt,Kt[0].width,Kt[0].height,et.depth);for(let q=0,J=Kt.length;q<J;q++)if(gt=Kt[q],w.format!==Sn)if(mt!==null)if(Wt){if(L)if(w.layerUpdates.size>0){let ut=Df(gt.width,gt.height,w.format,w.type);for(let lt of w.layerUpdates){let Bt=gt.data.subarray(lt*ut/gt.data.BYTES_PER_ELEMENT,(lt+1)*ut/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,lt,gt.width,gt.height,1,mt,Bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,et.depth,mt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Lt,gt.width,gt.height,et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,et.depth,mt,It,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,Lt,gt.width,gt.height,et.depth,0,mt,It,gt.data)}else{Wt&&fe&&e.texStorage2D(n.TEXTURE_2D,at,Lt,Kt[0].width,Kt[0].height);for(let q=0,J=Kt.length;q<J;q++)gt=Kt[q],w.format!==Sn?mt!==null?Wt?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,q,Lt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?L&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,It,gt.data):e.texImage2D(n.TEXTURE_2D,q,Lt,gt.width,gt.height,0,mt,It,gt.data)}else if(w.isDataArrayTexture)if(Wt){if(fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Lt,et.width,et.height,et.depth),L)if(w.layerUpdates.size>0){let q=Df(et.width,et.height,w.format,w.type);for(let J of w.layerUpdates){let ut=et.data.subarray(J*q/et.data.BYTES_PER_ELEMENT,(J+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,mt,It,ut)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,et.width,et.height,et.depth,0,mt,It,et.data);else if(w.isData3DTexture)Wt?(fe&&e.texStorage3D(n.TEXTURE_3D,at,Lt,et.width,et.height,et.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,et.width,et.height,et.depth,0,mt,It,et.data);else if(w.isFramebufferTexture){if(fe)if(Wt)e.texStorage2D(n.TEXTURE_2D,at,Lt,et.width,et.height);else{let q=et.width,J=et.height;for(let ut=0;ut<at;ut++)e.texImage2D(n.TEXTURE_2D,ut,Lt,q,J,0,mt,It,null),q>>=1,J>>=1}}else if(Kt.length>0){if(Wt&&fe){let q=ft(Kt[0]);e.texStorage2D(n.TEXTURE_2D,at,Lt,q.width,q.height)}for(let q=0,J=Kt.length;q<J;q++)gt=Kt[q],Wt?L&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,mt,It,gt):e.texImage2D(n.TEXTURE_2D,q,Lt,mt,It,gt);w.generateMipmaps=!1}else if(Wt){if(fe){let q=ft(et);e.texStorage2D(n.TEXTURE_2D,at,Lt,q.width,q.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,It,et)}else e.texImage2D(n.TEXTURE_2D,0,Lt,mt,It,et);p(w)&&d($),wt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Q(C,w,z){if(w.image.length!==6)return;let $=jt(C,w),K=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let Z=i.get(K);if(K.version!==Z.__version||$===!0){e.activeTexture(n.TEXTURE0+z);let wt=te.getPrimaries(te.workingColorSpace),ct=w.colorSpace===wi?null:te.getPrimaries(w.colorSpace),pt=w.colorSpace===wi||wt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,et=w.image[0]&&w.image[0].isDataTexture,mt=[];for(let J=0;J<6;J++)!Qt&&!et?mt[J]=x(w.image[J],!0,s.maxCubemapSize):mt[J]=et?w.image[J].image:w.image[J],mt[J]=Rt(w,mt[J]);let It=mt[0],Lt=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),Kt=S(w.internalFormat,Lt,gt,w.colorSpace),Wt=w.isVideoTexture!==!0,fe=Z.__version===void 0||$===!0,L=K.dataReady,at=E(w,It);kt(n.TEXTURE_CUBE_MAP,w);let q;if(Qt){Wt&&fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Kt,It.width,It.height);for(let J=0;J<6;J++){q=mt[J].mipmaps;for(let ut=0;ut<q.length;ut++){let lt=q[ut];w.format!==Sn?Lt!==null?Wt?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,lt.width,lt.height,Lt,lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Kt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,lt.width,lt.height,Lt,gt,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Kt,lt.width,lt.height,0,Lt,gt,lt.data)}}}else{if(q=w.mipmaps,Wt&&fe){q.length>0&&at++;let J=ft(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Wt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,mt[J].width,mt[J].height,Lt,gt,mt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,mt[J].width,mt[J].height,0,Lt,gt,mt[J].data);for(let ut=0;ut<q.length;ut++){let Bt=q[ut].image[J].image;Wt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Bt.width,Bt.height,Lt,gt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Kt,Bt.width,Bt.height,0,Lt,gt,Bt.data)}}else{Wt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,gt,mt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Lt,gt,mt[J]);for(let ut=0;ut<q.length;ut++){let lt=q[ut];Wt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Lt,gt,lt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Kt,Lt,gt,lt.image[J])}}}p(w)&&d(n.TEXTURE_CUBE_MAP),Z.__version=K.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function xt(C,w,z,$,K,Z){let wt=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),pt=S(z.internalFormat,wt,ct,z.colorSpace),Qt=i.get(w),et=i.get(z);if(et.__renderTarget=w,!Qt.__hasExternalTextures){let mt=Math.max(1,w.width>>Z),It=Math.max(1,w.height>>Z);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,Z,pt,mt,It,w.depth,0,wt,ct,null):e.texImage2D(K,Z,pt,mt,It,0,wt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Yt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,K,et.__webglTexture,0,$t(w)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,K,et.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(C,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let $=w.depthTexture,K=$&&$.isDepthTexture?$.type:null,Z=_(w.stencilBuffer,K),wt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=$t(w);Yt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Z,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,C)}else{let $=w.textures;for(let K=0;K<$.length;K++){let Z=$[K],wt=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),pt=S(Z.internalFormat,wt,ct,Z.colorSpace),Qt=$t(w);z&&Yt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,pt,w.width,w.height):Yt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,pt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);let K=$.__webglTexture,Z=$t(w);if(w.depthTexture.format===Xs)Yt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(w.depthTexture.format===js)Yt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Pt(C){let w=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=$}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ct(w.__webglFramebuffer,C)}else if(z){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),it(w.__webglDepthbuffer[$],C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),it(w.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(C,w,z){let $=i.get(C);w!==void 0&&xt($.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Pt(C)}function Zt(C){let w=C.texture,z=i.get(C),$=i.get(w);C.addEventListener("dispose",b);let K=C.textures,Z=C.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let pt=0;pt<w.mipmaps.length;pt++)z.__webglFramebuffer[ct][pt]=n.createFramebuffer()}else z.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)z.__webglFramebuffer[ct]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ct=0,pt=K.length;ct<pt;ct++){let Qt=i.get(K[ct]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Yt(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<K.length;ct++){let pt=K[ct];z.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);let Qt=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),mt=S(pt.internalFormat,Qt,et,pt.colorSpace,C.isXRRenderTarget===!0),It=$t(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,mt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),it(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),kt(n.TEXTURE_CUBE_MAP,w);for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)xt(z.__webglFramebuffer[ct][pt],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else xt(z.__webglFramebuffer[ct],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(w)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ct=0,pt=K.length;ct<pt;ct++){let Qt=K[ct],et=i.get(Qt);e.bindTexture(n.TEXTURE_2D,et.__webglTexture),kt(n.TEXTURE_2D,Qt),xt(z.__webglFramebuffer,C,Qt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),p(Qt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),kt(ct,w),w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)xt(z.__webglFramebuffer[pt],C,w,n.COLOR_ATTACHMENT0,ct,pt);else xt(z.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,ct,0);p(w)&&d(ct),e.unbindTexture()}C.depthBuffer&&Pt(C)}function Dt(C){let w=C.textures;for(let z=0,$=w.length;z<$;z++){let K=w[z];if(p(K)){let Z=v(C),wt=i.get(K).__webglTexture;e.bindTexture(Z,wt),d(Z),e.unbindTexture()}}}let le=[],D=[];function Ye(C){if(C.samples>0){if(Yt(C)===!1){let w=C.textures,z=C.width,$=C.height,K=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(C),ct=w.length>1;if(ct)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[pt]);let Qt=i.get(w[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,K,n.NEAREST),c===!0&&(le.length=0,D.length=0,le.push(n.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(le.push(Z),D.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[pt]);let Qt=i.get(w[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function $t(C){return Math.min(s.maxSamples,C.samples)}function Yt(C){let w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Rt(C,w){let z=C.colorSpace,$=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==ir&&z!==wi&&(te.getTransfer(z)===ce?($!==Sn||K!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Ot,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Yt}function Ty(n,t){function e(i,s=wi){let r,o=te.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wf)return n.BYTE;if(i===Xf)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===Yf)return n.ALPHA;if(i===Zf)return n.RGB;if(i===Sn)return n.RGBA;if(i===$f)return n.LUMINANCE;if(i===Jf)return n.LUMINANCE_ALPHA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===eh)return n.RED_INTEGER;if(i===Kf)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===Yo||i===Zo||i===$o||i===Jo)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yc||i===Zc||i===$c||i===Jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kc||i===jc||i===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kc||i===jc)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll||i===hl||i===ul||i===fl||i===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===el)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===al)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ko||i===pl||i===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ko)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jf||i===gl||i===xl||i===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ul=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},kn=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ey={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ey)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new kn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Vn({vertexShader:Ay,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Ci{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,g=null,x=new Nl,p=e.getContextAttributes(),d=null,v=null,S=[],_=[],E=new qt,A=null,b=new on;b.viewport=new we;let R=new on;R.viewport=new we;let y=[b,R],M=new Ul,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=S[Y];return Q===void 0&&(Q=new Br,S[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=S[Y];return Q===void 0&&(Q=new Br,S[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=S[Y];return Q===void 0&&(Q=new Br,S[Y]=Q),Q.getHandSpace()};function k(Y){let Q=_.indexOf(Y.inputSource);if(Q===-1)return;let xt=S[Q];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,l||o),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function P(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<S.length;Y++){let Q=_[Y];Q!==null&&(_[Y]=null,S[Y].disconnect(Q))}I=null,B=null,x.reset(),t.setRenderTarget(d),m=null,u=null,f=null,s=null,v=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",P),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new ri(m.framebufferWidth,m.framebufferHeight,{format:Sn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,xt=null,it=null;p.depth&&(it=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=p.stencil?js:Xs,xt=p.stencil?Ks:ss);let Ct={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new ri(u.textureWidth,u.textureHeight,{format:Sn,type:si,depthTexture:new la(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Y){for(let Q=0;Q<Y.removed.length;Q++){let xt=Y.removed[Q],it=_.indexOf(xt);it>=0&&(_[it]=null,S[it].disconnect(xt))}for(let Q=0;Q<Y.added.length;Q++){let xt=Y.added[Q],it=_.indexOf(xt);if(it===-1){for(let Pt=0;Pt<S.length;Pt++)if(Pt>=_.length){_.push(xt),it=Pt;break}else if(_[Pt]===null){_[Pt]=xt,it=Pt;break}if(it===-1)break}let Ct=S[it];Ct&&Ct.connect(xt)}}let W=new O,j=new O;function G(Y,Q,xt){W.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(xt.matrixWorld);let it=W.distanceTo(j),Ct=Q.projectionMatrix.elements,Pt=xt.projectionMatrix.elements,Ot=Ct[14]/(Ct[10]-1),Zt=Ct[14]/(Ct[10]+1),Dt=(Ct[9]+1)/Ct[5],le=(Ct[9]-1)/Ct[5],D=(Ct[8]-1)/Ct[0],Ye=(Pt[8]+1)/Pt[0],$t=Ot*D,Yt=Ot*Ye,At=it/(-D+Ye),Rt=At*-D;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Rt),Y.translateZ(At),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ft=Ot+At,C=Zt+At,w=$t-Rt,z=Yt+(it-Rt),$=Dt*Zt/C*ft,K=le*Zt/C*ft;Y.projectionMatrix.makePerspective(w,z,$,K,ft,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,xt=Y.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),M.near=R.near=b.near=Q,M.far=R.far=b.far=xt,(I!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,B=M.far),b.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,M.layers.mask=b.layers.mask|R.layers.mask;let it=Y.parent,Ct=M.cameras;st(M,it);for(let Pt=0;Pt<Ct.length;Pt++)st(Ct[Pt],it);Ct.length===2?G(M,b,R):M.projectionMatrix.copy(b.projectionMatrix),ot(Y,M,it)};function ot(Y,Q,xt){xt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let yt=null;function kt(Y,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let it=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let Pt=0;Pt<xt.length;Pt++){let Ot=xt[Pt],Zt=null;if(m!==null)Zt=m.getViewport(Ot);else{let le=f.getViewSubImage(u,Ot);Zt=le.viewport,Pt===0&&(t.setRenderTargetTextures(v,le.colorTexture,u.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(v))}let Dt=y[Pt];Dt===void 0&&(Dt=new on,Dt.layers.enable(Pt),Dt.viewport=new we,y[Pt]=Dt),Dt.matrix.fromArray(Ot.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Ot.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Pt===0&&(M.matrix.copy(Dt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(Dt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Pt=f.getDepthInformation(xt[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(t,Pt,s.renderState)}}for(let xt=0;xt<S.length;xt++){let it=_[xt],Ct=S[xt];it!==null&&Ct!==void 0&&Ct.update(it,Q,l||o)}yt&&yt(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let jt=new sd;jt.setAnimationLoop(kt),this.setAnimationLoop=function(Y){yt=Y},this.dispose=function(){}}},ji=new zn,Ry=new pe;function Iy(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,id(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,S,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,v,S):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===$e&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===$e&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),S=v.envMap,_=v.envMapRotation;S&&(p.envMap.value=S,ji.copy(_),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),p.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(ji)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,v,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=S*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$e&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Py(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let _=S.program;i.uniformBlockBinding(v,_)}function l(v,S){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));let E=S.program;i.updateUBOMapping(v,E);let A=t.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function h(v){let S=f();v.__bindingPointIndex=S;let _=n.createBuffer(),E=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let S=s[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,b=_.length;A<b;A++){let R=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,M=R.length;y<M;y++){let I=R[y];if(m(I,A,y,E)===!0){let B=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],P=0;for(let X=0;X<k.length;X++){let W=k[X],j=x(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,B+P,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,P),P+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,S,_,E){let A=v.value,b=S+"_"+_;if(E[b]===void 0)return typeof A=="number"||typeof A=="boolean"?E[b]=A:E[b]=A.clone(),!0;{let R=E[b];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return E[b]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(v){let S=v.uniforms,_=0,E=16;for(let b=0,R=S.length;b<R;b++){let y=Array.isArray(S[b])?S[b]:[S[b]];for(let M=0,I=y.length;M<I;M++){let B=y[M],k=Array.isArray(B.value)?B.value:[B.value];for(let P=0,X=k.length;P<X;P++){let W=k[P],j=x(W),G=_%E,st=G%j.boundary,ot=G+st;_+=st,ot!==0&&E-ot<j.storage&&(_+=E-ot),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=j.storage}}}let A=_%E;return A>0&&(_+=E-A),v.__size=_,v.__cache={},this}function x(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function p(v){let S=v.target;S.removeEventListener("dispose",p);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var ha=class{constructor(t={}){let{canvas:e=Nm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=Ei,this.toneMappingExposure=1;let _=this,E=!1,A=0,b=0,R=null,y=-1,M=null,I=new we,B=new we,k=null,P=new Jt(0),X=0,W=e.width,j=e.height,G=1,st=null,ot=null,yt=new we(0,0,W,j),kt=new we(0,0,W,j),jt=!1,Y=new Gr,Q=!1,xt=!1,it=new pe,Ct=new pe,Pt=new O,Ot=new we,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function le(){return R===null?G:1}let D=i;function Ye(T,U){return e.getContext(T,U)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),D===null){let U="webgl2";if(D=Ye(U,T),D===null)throw Ye(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let $t,Yt,At,Rt,ft,C,w,z,$,K,Z,wt,ct,pt,Qt,et,mt,It,Lt,gt,Kt,Wt,fe,L;function at(){$t=new Yx(D),$t.init(),Wt=new Ty(D,$t),Yt=new Vx(D,$t,t,Wt),At=new by(D,$t),Yt.reverseDepthBuffer&&u&&At.buffers.depth.setReversed(!0),Rt=new Jx(D),ft=new ly,C=new wy(D,$t,At,ft,Yt,Wt,Rt),w=new Gx(_),z=new qx(_),$=new i0(D),fe=new Bx(D,$),K=new Zx(D,$,Rt,fe),Z=new jx(D,K,$,Rt),Lt=new Kx(D,Yt,C),et=new Hx(ft),wt=new cy(_,w,z,$t,Yt,fe,et),ct=new Iy(_,ft),pt=new uy,Qt=new xy($t),It=new kx(_,w,z,At,Z,m,c),mt=new vy(_,Z,Yt),L=new Py(D,Rt,Yt,At),gt=new zx(D,$t,Rt),Kt=new $x(D,$t,Rt),Rt.programs=wt.programs,_.capabilities=Yt,_.extensions=$t,_.properties=ft,_.renderLists=pt,_.shadowMap=mt,_.state=At,_.info=Rt}at();let q=new Ol(_,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=$t.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=$t.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(W,j,!1))},this.getSize=function(T){return T.set(W,j)},this.setSize=function(T,U,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,j=U,e.width=Math.floor(T*G),e.height=Math.floor(U*G),V===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(W*G,j*G).floor()},this.setDrawingBufferSize=function(T,U,V){W=T,j=U,G=V,e.width=Math.floor(T*V),e.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(yt)},this.setViewport=function(T,U,V,H){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,U,V,H),At.viewport(I.copy(yt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(kt)},this.setScissor=function(T,U,V,H){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,U,V,H),At.scissor(B.copy(kt).multiplyScalar(G).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(T){At.setScissorTest(jt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(T=!0,U=!0,V=!0){let H=0;if(T){let N=!1;if(R!==null){let nt=R.texture.format;N=nt===ih||nt===nh||nt===eh}if(N){let nt=R.texture.type,ht=nt===si||nt===ss||nt===zr||nt===Ks||nt===jl||nt===Ql,vt=It.getClearColor(),Mt=It.getClearAlpha(),Ut=vt.r,zt=vt.g,bt=vt.b;ht?(g[0]=Ut,g[1]=zt,g[2]=bt,g[3]=Mt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ut,x[1]=zt,x[2]=bt,x[3]=Mt,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}U&&(H|=D.DEPTH_BUFFER_BIT),V&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),pt.dispose(),Qt.dispose(),ft.dispose(),w.dispose(),z.dispose(),Z.dispose(),fe.dispose(),L.dispose(),wt.dispose(),q.dispose(),q.removeEventListener("sessionstart",lu),q.removeEventListener("sessionend",hu),Wi.stop()};function J(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Rt.autoReset,U=mt.enabled,V=mt.autoUpdate,H=mt.needsUpdate,N=mt.type;at(),Rt.autoReset=T,mt.enabled=U,mt.autoUpdate=V,mt.needsUpdate=H,mt.type=N}function lt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){let U=T.target;U.removeEventListener("dispose",Bt),Se(U)}function Se(T){Ne(T),ft.remove(T)}function Ne(T){let U=ft.get(T).programs;U!==void 0&&(U.forEach(function(V){wt.releaseProgram(V)}),T.isShaderMaterial&&wt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,H,N,nt){U===null&&(U=Zt);let ht=N.isMesh&&N.matrixWorld.determinant()<0,vt=bp(T,U,V,H,N);At.setMaterial(H,ht);let Mt=V.index,Ut=1;if(H.wireframe===!0){if(Mt=K.getWireframeAttribute(V),Mt===void 0)return;Ut=2}let zt=V.drawRange,bt=V.attributes.position,ee=zt.start*Ut,de=(zt.start+zt.count)*Ut;nt!==null&&(ee=Math.max(ee,nt.start*Ut),de=Math.min(de,(nt.start+nt.count)*Ut)),Mt!==null?(ee=Math.max(ee,0),de=Math.min(de,Mt.count)):bt!=null&&(ee=Math.max(ee,0),de=Math.min(de,bt.count));let me=de-ee;if(me<0||me===1/0)return;fe.setup(N,H,vt,V,Mt);let Ze,ie=gt;if(Mt!==null&&(Ze=$.get(Mt),ie=Kt,ie.setIndex(Ze)),N.isMesh)H.wireframe===!0?(At.setLineWidth(H.wireframeLinewidth*le()),ie.setMode(D.LINES)):ie.setMode(D.TRIANGLES);else if(N.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),At.setLineWidth(Tt*le()),N.isLineSegments?ie.setMode(D.LINES):N.isLineLoop?ie.setMode(D.LINE_LOOP):ie.setMode(D.LINE_STRIP)}else N.isPoints?ie.setMode(D.POINTS):N.isSprite&&ie.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ie.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))ie.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Tt=N._multiDrawStarts,qn=N._multiDrawCounts,se=N._multiDrawCount,_n=Mt?$.get(Mt).bytesPerElement:1,Ss=ft.get(H).currentProgram.getUniforms();for(let nn=0;nn<se;nn++)Ss.setValue(D,"_gl_DrawID",nn),ie.render(Tt[nn]/_n,qn[nn])}else if(N.isInstancedMesh)ie.renderInstances(ee,me,N.count);else if(V.isInstancedBufferGeometry){let Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,qn=Math.min(V.instanceCount,Tt);ie.renderInstances(ee,me,qn)}else ie.render(ee,me)};function oe(T,U,V){T.transparent===!0&&T.side===ti&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,xo(T,U,V),T.side=Ai,T.needsUpdate=!0,xo(T,U,V),T.side=ti):xo(T,U,V)}this.compile=function(T,U,V=null){V===null&&(V=T),d=Qt.get(V),d.init(U),S.push(d),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),T!==V&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let H=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let nt=N.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){let vt=nt[ht];oe(vt,V,N),H.add(vt)}else oe(nt,V,N),H.add(nt)}),S.pop(),d=null,H},this.compileAsync=function(T,U,V=null){let H=this.compile(T,U,V);return new Promise(N=>{function nt(){if(H.forEach(function(ht){ft.get(ht).currentProgram.isReady()&&H.delete(ht)}),H.size===0){N(T);return}setTimeout(nt,10)}$t.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let xn=null;function Xn(T){xn&&xn(T)}function lu(){Wi.stop()}function hu(){Wi.start()}let Wi=new sd;Wi.setAnimationLoop(Xn),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(T){xn=T,q.setAnimationLoop(T),T===null?Wi.stop():Wi.start()},q.addEventListener("sessionstart",lu),q.addEventListener("sessionend",hu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,U,R),d=Qt.get(T,S.length),d.init(U),S.push(d),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Ct),xt=this.localClippingEnabled,Q=et.init(this.clippingPlanes,xt),p=pt.get(T,v.length),p.init(),v.push(p),q.enabled===!0&&q.isPresenting===!0){let nt=_.xr.getDepthSensingMesh();nt!==null&&$a(nt,U,-1/0,_.sortObjects)}$a(T,U,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(st,ot),Dt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Dt&&It.addToRenderList(p,T),this.info.render.frame++,Q===!0&&et.beginShadows();let V=d.state.shadowsArray;mt.render(V,T,U),Q===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=p.opaque,N=p.transmissive;if(d.setupLights(),U.isArrayCamera){let nt=U.cameras;if(N.length>0)for(let ht=0,vt=nt.length;ht<vt;ht++){let Mt=nt[ht];fu(H,N,T,Mt)}Dt&&It.render(T);for(let ht=0,vt=nt.length;ht<vt;ht++){let Mt=nt[ht];uu(p,T,Mt,Mt.viewport)}}else N.length>0&&fu(H,N,T,U),Dt&&It.render(T),uu(p,T,U);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,U),fe.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],Q===!0&&et.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function $a(T,U,V,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){H&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ct);let ht=Z.update(T),vt=T.material;vt.visible&&p.push(T,ht,vt,V,Ot.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let ht=Z.update(T),vt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ot.copy(ht.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(Ct)),Array.isArray(vt)){let Mt=ht.groups;for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){let bt=Mt[Ut],ee=vt[bt.materialIndex];ee&&ee.visible&&p.push(T,ht,ee,V,Ot.z,bt)}}else vt.visible&&p.push(T,ht,vt,V,Ot.z,null)}}let nt=T.children;for(let ht=0,vt=nt.length;ht<vt;ht++)$a(nt[ht],U,V,H)}function uu(T,U,V,H){let N=T.opaque,nt=T.transmissive,ht=T.transparent;d.setupLightsView(V),Q===!0&&et.setGlobalState(_.clippingPlanes,V),H&&At.viewport(I.copy(H)),N.length>0&&go(N,U,V),nt.length>0&&go(nt,U,V),ht.length>0&&go(ht,U,V),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function fu(T,U,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new ri(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?$r:si,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let nt=d.state.transmissionRenderTarget[H.id],ht=H.viewport||I;nt.setSize(ht.z,ht.w);let vt=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(P),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Dt&&It.render(V);let Mt=_.toneMapping;_.toneMapping=Ei;let Ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),Q===!0&&et.setGlobalState(_.clippingPlanes,H),go(T,V,H),C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let bt=0,ee=U.length;bt<ee;bt++){let de=U[bt],me=de.object,Ze=de.geometry,ie=de.material,Tt=de.group;if(ie.side===ti&&me.layers.test(H.layers)){let qn=ie.side;ie.side=$e,ie.needsUpdate=!0,du(me,V,H,Ze,ie,Tt),ie.side=qn,ie.needsUpdate=!0,zt=!0}}zt===!0&&(C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt))}_.setRenderTarget(vt),_.setClearColor(P,X),Ut!==void 0&&(H.viewport=Ut),_.toneMapping=Mt}function go(T,U,V){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,nt=T.length;N<nt;N++){let ht=T[N],vt=ht.object,Mt=ht.geometry,Ut=H===null?ht.material:H,zt=ht.group;vt.layers.test(V.layers)&&du(vt,U,V,Mt,Ut,zt)}}function du(T,U,V,H,N,nt){T.onBeforeRender(_,U,V,H,N,nt),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(_,U,V,H,T,nt),N.transparent===!0&&N.side===ti&&N.forceSinglePass===!1?(N.side=$e,N.needsUpdate=!0,_.renderBufferDirect(V,U,H,N,T,nt),N.side=Ai,N.needsUpdate=!0,_.renderBufferDirect(V,U,H,N,T,nt),N.side=ti):_.renderBufferDirect(V,U,H,N,T,nt),T.onAfterRender(_,U,V,H,N,nt)}function xo(T,U,V){U.isScene!==!0&&(U=Zt);let H=ft.get(T),N=d.state.lights,nt=d.state.shadowsArray,ht=N.state.version,vt=wt.getParameters(T,N.state,nt,U,V),Mt=wt.getProgramCacheKey(vt),Ut=H.programs;H.environment=T.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(T.isMeshStandardMaterial?z:w).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Bt),Ut=new Map,H.programs=Ut);let zt=Ut.get(Mt);if(zt!==void 0){if(H.currentProgram===zt&&H.lightsStateVersion===ht)return mu(T,vt),zt}else vt.uniforms=wt.getUniforms(T),T.onBeforeCompile(vt,_),zt=wt.acquireProgram(vt,Mt),Ut.set(Mt,zt),H.uniforms=vt.uniforms;let bt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(bt.clippingPlanes=et.uniform),mu(T,vt),H.needsLights=wp(T),H.lightsStateVersion=ht,H.needsLights&&(bt.ambientLightColor.value=N.state.ambient,bt.lightProbe.value=N.state.probe,bt.directionalLights.value=N.state.directional,bt.directionalLightShadows.value=N.state.directionalShadow,bt.spotLights.value=N.state.spot,bt.spotLightShadows.value=N.state.spotShadow,bt.rectAreaLights.value=N.state.rectArea,bt.ltc_1.value=N.state.rectAreaLTC1,bt.ltc_2.value=N.state.rectAreaLTC2,bt.pointLights.value=N.state.point,bt.pointLightShadows.value=N.state.pointShadow,bt.hemisphereLights.value=N.state.hemi,bt.directionalShadowMap.value=N.state.directionalShadowMap,bt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,bt.spotShadowMap.value=N.state.spotShadowMap,bt.spotLightMatrix.value=N.state.spotLightMatrix,bt.spotLightMap.value=N.state.spotLightMap,bt.pointShadowMap.value=N.state.pointShadowMap,bt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=zt,H.uniformsList=null,zt}function pu(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Ys.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function mu(T,U){let V=ft.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function bp(T,U,V,H,N){U.isScene!==!0&&(U=Zt),C.resetTextureUnits();let nt=U.fog,ht=H.isMeshStandardMaterial?U.environment:null,vt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ir,Mt=(H.isMeshStandardMaterial?z:w).get(H.envMap||ht),Ut=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,de=!!V.morphAttributes.color,me=Ei;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(me=_.toneMapping);let Ze=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ie=Ze!==void 0?Ze.length:0,Tt=ft.get(H),qn=d.state.lights;if(Q===!0&&(xt===!0||T!==M)){let ln=T===M&&H.id===y;et.setState(H,T,ln)}let se=!1;H.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==qn.state.version||Tt.outputColorSpace!==vt||N.isBatchedMesh&&Tt.batching===!1||!N.isBatchedMesh&&Tt.batching===!0||N.isBatchedMesh&&Tt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Tt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Tt.instancing===!1||!N.isInstancedMesh&&Tt.instancing===!0||N.isSkinnedMesh&&Tt.skinning===!1||!N.isSkinnedMesh&&Tt.skinning===!0||N.isInstancedMesh&&Tt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Tt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Tt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Tt.instancingMorph===!1&&N.morphTexture!==null||Tt.envMap!==Mt||H.fog===!0&&Tt.fog!==nt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==et.numPlanes||Tt.numIntersection!==et.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==zt||Tt.morphTargets!==bt||Tt.morphNormals!==ee||Tt.morphColors!==de||Tt.toneMapping!==me||Tt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Tt.__version=H.version);let _n=Tt.currentProgram;se===!0&&(_n=xo(H,U,N));let Ss=!1,nn=!1,_r=!1,ge=_n.getUniforms(),Dn=Tt.uniforms;if(At.useProgram(_n.program)&&(Ss=!0,nn=!0,_r=!0),H.id!==y&&(y=H.id,nn=!0),Ss||M!==T){At.buffers.depth.getReversed()?(it.copy(T.projectionMatrix),Fm(it),km(it),ge.setValue(D,"projectionMatrix",it)):ge.setValue(D,"projectionMatrix",T.projectionMatrix),ge.setValue(D,"viewMatrix",T.matrixWorldInverse);let mi=ge.map.cameraPosition;mi!==void 0&&mi.setValue(D,Pt.setFromMatrixPosition(T.matrixWorld)),Yt.logarithmicDepthBuffer&&ge.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,nn=!0,_r=!0)}if(N.isSkinnedMesh){ge.setOptional(D,N,"bindMatrix"),ge.setOptional(D,N,"bindMatrixInverse");let ln=N.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ge.setValue(D,"boneTexture",ln.boneTexture,C))}N.isBatchedMesh&&(ge.setOptional(D,N,"batchingTexture"),ge.setValue(D,"batchingTexture",N._matricesTexture,C),ge.setOptional(D,N,"batchingIdTexture"),ge.setValue(D,"batchingIdTexture",N._indirectTexture,C),ge.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&ge.setValue(D,"batchingColorTexture",N._colorsTexture,C));let yr=V.morphAttributes;if((yr.position!==void 0||yr.normal!==void 0||yr.color!==void 0)&&Lt.update(N,V,_n),(nn||Tt.receiveShadow!==N.receiveShadow)&&(Tt.receiveShadow=N.receiveShadow,ge.setValue(D,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Dn.envMap.value=Mt,Dn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Dn.envMapIntensity.value=U.environmentIntensity),nn&&(ge.setValue(D,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&Sp(Dn,_r),nt&&H.fog===!0&&ct.refreshFogUniforms(Dn,nt),ct.refreshMaterialUniforms(Dn,H,G,j,d.state.transmissionRenderTarget[T.id]),Ys.upload(D,pu(Tt),Dn,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ys.upload(D,pu(Tt),Dn,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(D,"center",N.center),ge.setValue(D,"modelViewMatrix",N.modelViewMatrix),ge.setValue(D,"normalMatrix",N.normalMatrix),ge.setValue(D,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let ln=H.uniformsGroups;for(let mi=0,gi=ln.length;mi<gi;mi++){let gu=ln[mi];L.update(gu,_n),L.bind(gu,_n)}}return _n}function Sp(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function wp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,U,V){ft.get(T.texture).__webglTexture=U,ft.get(T.depthTexture).__webglTexture=V;let H=ft.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let V=ft.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,V=0){R=T,A=U,b=V;let H=!0,N=null,nt=!1,ht=!1;if(T){let Mt=ft.get(T);if(Mt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Mt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Mt.__hasExternalTextures)C.rebindTextures(T,ft.get(T.texture).__webglTexture,ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let bt=T.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&ft.has(bt)&&(T.width!==bt.image.width||T.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ht=!0);let zt=ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?N=zt[U][V]:N=zt[U],nt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?N=ft.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?N=zt[V]:N=zt,I.copy(T.viewport),B.copy(T.scissor),k=T.scissorTest}else I.copy(yt).multiplyScalar(G).floor(),B.copy(kt).multiplyScalar(G).floor(),k=jt;if(At.bindFramebuffer(D.FRAMEBUFFER,N)&&H&&At.drawBuffers(T,N),At.viewport(I),At.scissor(B),At.setScissorTest(k),nt){let Mt=ft.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,V)}else if(ht){let Mt=ft.get(T.texture),Ut=U||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.__webglTexture,V||0,Ut)}y=-1},this.readRenderTargetPixels=function(T,U,V,H,N,nt,ht){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){At.bindFramebuffer(D.FRAMEBUFFER,vt);try{let Mt=T.texture,Ut=Mt.format,zt=Mt.type;if(!Yt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-H&&V>=0&&V<=T.height-N&&D.readPixels(U,V,H,N,Wt.convert(Ut),Wt.convert(zt),nt)}finally{let Mt=R!==null?ft.get(R).__webglFramebuffer:null;At.bindFramebuffer(D.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(T,U,V,H,N,nt,ht){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){let Mt=T.texture,Ut=Mt.format,zt=Mt.type;if(!Yt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-H&&V>=0&&V<=T.height-N){At.bindFramebuffer(D.FRAMEBUFFER,vt);let bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.bufferData(D.PIXEL_PACK_BUFFER,nt.byteLength,D.STREAM_READ),D.readPixels(U,V,H,N,Wt.convert(Ut),Wt.convert(zt),0);let ee=R!==null?ft.get(R).__webglFramebuffer:null;At.bindFramebuffer(D.FRAMEBUFFER,ee);let de=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Om(D,de,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,nt),D.deleteBuffer(bt),D.deleteSync(de),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,V=0){T.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let H=Math.pow(2,-V),N=Math.floor(T.image.width*H),nt=Math.floor(T.image.height*H),ht=U!==null?U.x:0,vt=U!==null?U.y:0;C.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,ht,vt,N,nt),At.unbindTexture()},this.copyTextureToTexture=function(T,U,V=null,H=null,N=0){T.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let nt,ht,vt,Mt,Ut,zt,bt,ee,de,me=T.isCompressedTexture?T.mipmaps[N]:T.image;V!==null?(nt=V.max.x-V.min.x,ht=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Mt=V.min.x,Ut=V.min.y,zt=V.isBox3?V.min.z:0):(nt=me.width,ht=me.height,vt=me.depth||1,Mt=0,Ut=0,zt=0),H!==null?(bt=H.x,ee=H.y,de=H.z):(bt=0,ee=0,de=0);let Ze=Wt.convert(U.format),ie=Wt.convert(U.type),Tt;U.isData3DTexture?(C.setTexture3D(U,0),Tt=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Tt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Tt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let qn=D.getParameter(D.UNPACK_ROW_LENGTH),se=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_n=D.getParameter(D.UNPACK_SKIP_PIXELS),Ss=D.getParameter(D.UNPACK_SKIP_ROWS),nn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Mt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);let _r=T.isDataArrayTexture||T.isData3DTexture,ge=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Dn=ft.get(T),yr=ft.get(U),ln=ft.get(Dn.__renderTarget),mi=ft.get(yr.__renderTarget);At.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let gi=0;gi<vt;gi++)_r&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(T).__webglTexture,N,zt+gi),T.isDepthTexture?(ge&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(U).__webglTexture,N,de+gi),D.blitFramebuffer(Mt,Ut,nt,ht,bt,ee,nt,ht,D.DEPTH_BUFFER_BIT,D.NEAREST)):ge?D.copyTexSubImage3D(Tt,N,bt,ee,de+gi,Mt,Ut,nt,ht):D.copyTexSubImage2D(Tt,N,bt,ee,de+gi,Mt,Ut,nt,ht);At.bindFramebuffer(D.READ_FRAMEBUFFER,null),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ge?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Tt,N,bt,ee,de,nt,ht,vt,Ze,ie,me.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Tt,N,bt,ee,de,nt,ht,vt,Ze,me.data):D.texSubImage3D(Tt,N,bt,ee,de,nt,ht,vt,Ze,ie,me):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,bt,ee,nt,ht,Ze,ie,me.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,bt,ee,me.width,me.height,Ze,me.data):D.texSubImage2D(D.TEXTURE_2D,N,bt,ee,nt,ht,Ze,ie,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,qn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,se),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_n),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ss),D.pixelStorei(D.UNPACK_SKIP_IMAGES,nn),N===0&&U.generateMipmaps&&D.generateMipmap(Tt),At.unbindTexture()},this.copyTextureToTexture3D=function(T,U,V=null,H=null,N=0){return T.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,V,H,N)},this.initRenderTarget=function(T){ft.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){A=0,b=0,R=null,At.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Wr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},He=new O,ua=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xr=class extends Ii{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Ir=new O,Bs=new O,zs=new O,Vs=new qt,Pr=new qt,ld=new pe,Ho=new O,Lr=new O,Go=new O,Uf=new qt,Lc=new qt,Nf=new qt,fa=class extends ke{constructor(t=new Xr){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Tn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fl(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new ua(i,3,0,!1)),ks.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=ks,this.material=t,this.center=new qt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Wo(Ho.set(-.5,-.5,0),zs,o,Bs,s,r),Wo(Lr.set(.5,-.5,0),zs,o,Bs,s,r),Wo(Go.set(.5,.5,0),zs,o,Bs,s,r),Uf.set(0,0),Lc.set(1,0),Nf.set(1,1);let a=t.ray.intersectTriangle(Ho,Lr,Go,!1,Ir);if(a===null&&(Wo(Lr.set(-.5,.5,0),zs,o,Bs,s,r),Lc.set(0,1),a=t.ray.intersectTriangle(Ho,Go,Lr,!1,Ir),a===null))return;let c=t.ray.origin.distanceTo(Ir);c<t.near||c>t.far||e.push({distance:c,point:Ir.clone(),uv:Ti.getInterpolation(Ir,Ho,Lr,Go,Uf,Lc,Nf,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wo(n,t,e,i,s,r){Vs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pr.x=r*Vs.x-s*Vs.y,Pr.y=s*Vs.x+r*Vs.y):Pr.copy(Vs),n.copy(t),n.x+=Pr.x,n.y+=Pr.y,n.applyMatrix4(ld)}var qr=class extends Ke{constructor(t=null,e=1,i=1,s,r,o,a,c,l=qe,h=qe,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new pe,Of=new pe,Xo=[],Ff=new wn,Ly=new pe,Dr=new Xe,Ur=new rs,pa=class extends Xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ly)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),Ff.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),Ur.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),Of.multiplyMatrices(i,Hs),Dr.matrixWorld=Of,Dr.raycast(t,Xo);for(let o=0,a=Xo.length;o<a;o++){let c=Xo[o];c.instanceId=r,c.object=this,e.push(c)}Xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,th,Fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ma=class extends Ke{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class n extends Tn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],g=0,x=[],p=i/2,d=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(m,2));function v(){let _=new O,E=new O,A=0,b=(e-t)/i;for(let R=0;R<=r;R++){let y=[],M=R/r,I=M*(e-t)+t;for(let B=0;B<=s;B++){let k=B/s,P=k*c+a,X=Math.sin(P),W=Math.cos(P);E.x=I*X,E.y=-M*i+p,E.z=I*W,f.push(E.x,E.y,E.z),_.set(X,b,W).normalize(),u.push(_.x,_.y,_.z),m.push(k,1-M),y.push(g++)}x.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let M=x[y][R],I=x[y+1][R],B=x[y+1][R+1],k=x[y][R+1];(t>0||y!==0)&&(h.push(M,I,k),A+=3),(e>0||y!==r-1)&&(h.push(I,B,k),A+=3)}l.addGroup(d,A,0),d+=A}function S(_){let E=g,A=new qt,b=new O,R=0,y=_===!0?t:e,M=_===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,p*M,0),u.push(0,M,0),m.push(.5,.5),g++;let I=g;for(let B=0;B<=s;B++){let P=B/s*c+a,X=Math.cos(P),W=Math.sin(P);b.x=y*W,b.y=p*M,b.z=y*X,f.push(b.x,b.y,b.z),u.push(0,M,0),A.x=X*.5+.5,A.y=W*.5*M+.5,m.push(A.x,A.y),g++}for(let B=0;B<s;B++){let k=E+B,P=I+B;_===!0?h.push(P,P+1,k):h.push(P+1,P,k),R+=3}l.addGroup(d,R,_===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},er=class n extends as{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ga=class n extends Tn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new O,u=new O,m=[],g=[],x=[],p=[];for(let d=0;d<=i;d++){let v=[],S=d/i,_=0;d===0&&o===0?_=.5/e:d===i&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let A=E/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(A+_,1-S),v.push(l++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let S=h[d][v+1],_=h[d][v],E=h[d+1][v],A=h[d+1][v+1];(d!==0||o>0)&&m.push(S,_,A),(d!==i-1||c<Math.PI)&&m.push(_,E,A)}this.setIndex(m),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xa=class n extends Tn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,f=new O,u=new O;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){let x=g/s*r,p=m/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,v=(s+1)*m+g;o.push(x,p,v),o.push(p,d,v)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _a=class extends Ii{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kl=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:r=t,a=2*e-i;break;case Bu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ku:o=t,c=2*i-e;break;case Bu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,d=-u*p+2*u*x-u*g,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,S=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let E=0;E!==a;++E)r[E]=d*o[h+E]+v*o[l+E]+S*o[c+E]+_*o[f+E];return r}},Bl=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},zl=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(e,this.TimeBufferType),this.values=qo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Dy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,u=f-i,m=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=yl;var cs=class extends En{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=jo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends En{};Vl.prototype.ValueTypeName="color";var Hl=class extends En{};Hl.prototype.ValueTypeName="number";var Gl=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ri.slerpFlat(r,0,o,l-a,o,l,c);return r}},ya=class extends En{InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends En{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=jo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends En{};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Uy=new Xl,ql=class{constructor(t){this.manager=t!==void 0?t:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Yr=class extends va{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Dc=new pe,kf=new O,Bf=new O,Yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zl=class extends Yl{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oh="\\[\\]\\.:\\/",Ny=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",Oy="[^"+oh.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",ah),ky=/(WCOD+)?/.source.replace("WCOD",Oy),By=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Vy=new RegExp("^"+Fy+ky+By+zy+"$"),Hy=["material","materials","bones","map"],$l=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(t){let e=Vy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=$l;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var zf=new pe,Ma=class{constructor(t,e,i=0,s=1/0){this.ray=new ia(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zf),this}intersectObject(t,e=!0,i=[]){return Jl(t,this,i,e),i.sort(Vf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Jl(t[s],this,i,e);return i.sort(Vf),i}};function Vf(n,t){return n.distance-t.distance}function Jl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var rr={y:.78,z:-.17,width:1.28,height:.31,depth:1.1},ud={y:1.1,z:-.75,width:1.05,height:.78,depth:.16},hd=rr.y+rr.height/2,Gy=rr.z+rr.depth/2,{smoothstep:lh,lerp:hh}=Jr;function Ea(n){return n.scale!==1?1/0:Math.min(n.staged?1/0:n.position.distanceTo(n.home),n.from?n.position.distanceTo(n.from):1/0)}function Wy(n){let t=lh(n,1.13,1.85),e=lh(n,0,.58);return{standing:t,turn:lh(n,.72,1.82),bodyY:hd-.785+.01+.24*e,shoeY:hd-.04+.27*e,shoeZ:Math.max(.08,Gy+.285-.87*n)}}function fd(n,t){let e=Ea(t);if(e>=1.85)return;let{standing:i,turn:s,bodyY:r,shoeY:o,shoeZ:a}=Wy(e),{p:c,body:l,feet:h}=n;if(t.angle!=null?c.rotation.y=t.angle*s:e===0&&(t.leg||t.exiting||!t.home.equals(n.home))&&(c.rotation.y=t.seatYaw??0),e===0&&(t.seatYaw=Math.atan2(Math.sin(c.rotation.y),Math.cos(c.rotation.y))),e===0&&t.angle==null){let f=Math.max(0,l.position.y+.57);l.position.y=r+.57*Math.abs(l.rotation.z)+f}else l.rotation.z*=i,l.position.y=hh(r,l.position.y,i);for(let f of h)f.position.y=hh(o,f.position.y,i),f.position.z=hh(a,f.position.z,i)}var Li=8.65,fh=[-3.67,3.67],dh=1.05,ph=.62,Pi=n=>-3.35+n*Li,Hn=n=>Pi(n)+4.96,or=Hn(1)+2.03,xe=(n,t)=>new O(n,0,t),hs=n=>Math.floor((n.z-Pi(0)+1.7)/Li);function xd(n,t){return xe(n[0]+(t?-.76:-1.95),n[1]+2.14)}function mh(n,t,e){if(e!=="desk"){let s=Hn(hs(n)),r=[n,xe(n.x,s)];if(e==="neighbor"){let a=n.x<0?3.25:-4.2;return[...r,xe(a,s),xe(a,s+.6)]}let o=n.x<0?.95:-.95;return[...r,xe(o,s),xe(o,s-1.1)]}let i=n.z+1.44;return[n,xe(n.x,i),xe(n.x+(t?.28:-.4),i)]}function _d(n){return[n,xe(n.x,n.z+2.12)]}function dd(n){let t=hs(n),e=Hn(t);return[n,xe(n.x,e),xe(t===0?13.25:8.45,e)]}function gh(n,t,e){let i=hs(n),s=[n,xe(n.x,Hn(i))];return i!==t&&s.push(xe(0,Hn(i)),xe(0,Hn(t))),s.push(xe(e,Hn(t))),s}function yd(n,t){let e=t?10.07:8.57;return[...gh(n,0,e),xe(e,.28)]}function vd(n,t){return[...gh(n,hs(t),t.x),xe(t.x,t.z+2.18)]}function Md(n,t=1/0){let e=hs(n),i=Math.sign(n.x)*2.23;if(e%2===1||e===t){let r=Pi(e)+3.8;return[n,xe(n.x,r),xe(i,r)]}let s=Pi(e+1)+5.94;return[n,xe(n.x,Hn(e)),xe(0,Hn(e)),xe(0,s),xe(i,s)]}function pd(n,t,e,i){return Math.max(0,Math.min(n,t)-Math.max(e,i),Math.min(e,i)-Math.max(n,t))}function md(n,t,e){for(let i=0;i<Math.max(1,n.length-1);i++){let s=n[i],r=n[i+1]??s;for(let o=0;o<Math.max(1,t.length-1);o++){let a=t[o],c=t[o+1]??a,l=pd(s.x,r.x,a.x,c.x),h=pd(s.z,r.z,a.z,c.z);if(l*l+h*h<e*e)return!0}}return!1}var uh=class{claims=new Map;park(t,e,i=1){this.claims.set(t,{path:[e],radius:1.03*i})}canStart(t,e,i=1){let s=1.03*i;for(let[r,o]of this.claims)if(r!==t&&(md(e,r.visit?.reserveReturn?r.visit.path:o.path,s+o.radius)||r.visit&&md(e,[r.home],s+o.radius)))return!1;return!0}start(t,e,i=1){return this.canStart(t,e,i)?(this.claims.set(t,{path:[...e],radius:1.03*i}),!0):!1}advance(t,e,i){let{path:s}=this.claims.get(t);if(s.length===1)return null;let r=s[1].clone().sub(e),o=r.length();return o<=i?(e.copy(s[1]),s.shift()):e.addScaledVector(r,i/o),s[0]=e,Math.atan2(r.x,r.z)}moving(t){return this.claims.get(t)?.path.length>1}remove(t){this.claims.delete(t)}};function bd(n){let t=n.filter(r=>r.parentId==null),e=new Map,i=new Map;for(let[r,o]of n.entries())o.parentId!=null&&(i.has(o.parentId)||i.set(o.parentId,[]),i.get(o.parentId).push(o),e.set(o.id,{index:r}));let s=t.length;for(let[r,o]of t.entries()){let a=r,c=0;for(let l of i.get(o.id)??[])c===2&&(a=s++,c=0),Object.assign(e.get(l.id),{bay:a,slot:c++})}return{managers:t,slots:e,desks:s,crews:i}}function gd(n,t){return[...gh(n,hs(t),t.x),t]}var Kr=class{traffic=new uh;actors=new Map;add(t,e,i,s){let r={home:e,scale:i,position:e.clone(),visible:!1};return this.actors.set(t,r),!s&&this.traffic.start(r,[e],i)&&(r.visible=!0),r}depart(t){let e=this.actors.get(t);return this.actors.delete(t),e?.visible?(e.exiting=!0,e):null}update(t,e,i,s,r=!1){let o=this.traffic;if(t.angle=null,r){if(t.exiting){o.remove(t),t.visible=!1;return}t.leg=null,t.visit=i,t.home=e,t.visible=!0,t.position.copy(i?i.path.at(-1):e),o.park(t,t.position,t.scale);return}if(!t.leg){let c,l;if(!t.visible)t.home=e,c=dd(e).reverse(),l="in";else if(t.visit){if(!t.exiting&&t.home.equals(e)&&t.visit.key===i?.key)return;c=[...t.visit.path].reverse(),l="return"}else if(t.exiting)c=dd(t.home),l="out";else if(!t.home.equals(e))c=gd(t.home,e),l="move";else if(i)c=i.path,l="visit";else return;let h=t.staged;if(o.start(t,c,t.scale))l==="move"&&(t.staged=!1);else{if(l!=="move"||t.staged||(t.wait=(t.wait??0)+s,t.wait<1.5))return;let f=Hn(hs(t.home)),u=t.scale===1?xe(-5.96,f):xe(6.5,f-1.36);if(c=gd(t.home,u),!o.start(t,c,t.scale))return;e=u,t.staged=!0}t.wait=0,t.leg=l,t.visible=!0,t.position.copy(c[0]),l==="visit"&&(t.visit=i),l==="move"&&(t.from=h?null:t.home,t.home=e)}if(t.seatYaw&&Ea(t)===0){let c=Math.abs(t.seatYaw);t.seatYaw=c<=9*s?0:t.seatYaw-Math.sign(t.seatYaw)*9*s;return}let a=Ea(t)<1.85?3.3:t.exiting?5.6:t.leg==="visit"?t.visit.speed??5.35:5.35;t.angle=o.advance(t,t.position,s*a),o.moving(t)||(t.leg==="out"&&(o.remove(t),t.visible=!1),t.leg==="return"&&(t.visit=null),t.from=null,t.leg=null)}};function xh(n,t,e){return t?.visible&&Un(n)&&!e.has(n.id)&&!n.question&&!n.meeting&&!n.outing&&n.talkingTo==null}function Aa(n){return!n.leg&&!n.visit&&n.position.equals(n.home)}function Xy(n,t,e,i,s,r){let{actors:o,traffic:a}=i,c=_d(n.home);if(!a.canStart(n,c))return;let l=new Map;for(let m of t){let g=o.get(m.id);if(!xh(m,g,s)||!Aa(g))continue;let{bay:x,slot:p}=e.get(m.id);l.has(x)||l.set(x,[]),l.get(x).push({id:m.id,actor:g,slot:p,bay:x})}if(!l.size)return;let h=[...l.values()][r%l.size],f=Math.floor(r/l.size);f%2&&h.reverse();let u=[];for(let m of h){let{actor:g,slot:x}=m,p=u.length?"desk":["aisle","neighbor","desk"][f%3],d=mh(g.home,x,p);p!=="desk"&&!a.canStart(g,d,g.scale)&&(d=mh(g.home,x,"desk")),a.canStart(g,d,g.scale)&&u.push({...m,delay:u.length*.36,request:{key:"wander",path:d,speed:3.75,reserveReturn:!0}})}if(u.length)return{kids:u,fetchAfter:f%3===1?3.25:2.2,request:{key:"roundup",path:c,reserveReturn:!0}}}function Sd(n,t,e,i,s,r,o=!1){let a=new Map,{managers:c,crews:l,slots:h}=t,{actors:f}=e;for(let[u,m]of c.entries()){let g=f.get(m.id);if(!g)continue;let x=l.get(m.id);if(s||!x){delete g.play;continue}let p=g.play??={next:i+1.1+u%7*2.3,round:0};if(!xh(m,g,r)||g.visit&&g.visit.key!=="roundup"||g.leg&&!g.visit){p.trip=null,p.next=Math.max(p.next,i+1.2);continue}if(!p.trip&&i>=p.next&&Aa(g)){if(p.trip=Xy(g,x,h,e,r,p.round),!p.trip){p.next=i+1.3;continue}p.trip.started=i,p.round++,p.next=i+(o?40:21+Math.random()*13)}let d=p.trip;if(!d)continue;let v=i-d.started;if(d.kids=d.kids.filter(({id:E,actor:A,bay:b,slot:R})=>{let y=h.get(E);return y?.bay===b&&y.slot===R&&f.get(E)===A&&(!A.leg||A.visit)&&n[y.index].parentId===m.id&&xh(n[y.index],A,r)}),!d.kids.length||v>9){p.trip=null;continue}let S=g.visit===d.request&&!g.leg;S&&(d.called??=i);let _=S?i-d.called:-1;if(_>=1&&d.kids.every(({actor:E})=>Aa(E))&&(d.settled??=i,i-d.settled>.55)){p.trip=null;continue}if(S||v>d.fetchAfter&&d.kids.some(({actor:E})=>E.visit)){let E=d.kids.find(({actor:A})=>A.visit)??d.kids[0];a.set(m.id,{request:d.request,target:E.actor.position,sinceCall:_})}for(let E of d.kids){if(v<E.delay)continue;let A=_>=.55+E.delay;a.set(E.id,{request:A?null:E.request,target:g.position,sinceCall:_,settled:A&&Aa(E.actor)})}}return a}var jr=new O;function fn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;jr.copy(t),jr[i]=0,jr.normalize();let l=.5*o/(o+a),h=1-jr.angleTo(n)/c;return Math.sign(jr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ca=class extends oi{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new O,c=new O,l=new O(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,g=new O,x=.5/s;for(let p=0,d=0;p<h.length;p+=3,d+=2)switch(a.fromArray(h,p),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[p+0]=l.x*Math.sign(a.x)+c.x*r,h[p+1]=l.y*Math.sign(a.y)+c.y*r,h[p+2]=l.z*Math.sign(a.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),u[d+0]=fn(g,c,"z","y",r,i),u[d+1]=1-fn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[d+0]=1-fn(g,c,"z","y",r,i),u[d+1]=1-fn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[d+0]=1-fn(g,c,"x","z",r,t),u[d+1]=fn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),u[d+0]=1-fn(g,c,"x","z",r,t),u[d+1]=1-fn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),u[d+0]=1-fn(g,c,"x","y",r,t),u[d+1]=1-fn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[d+0]=fn(g,c,"x","y",r,t),u[d+1]=1-fn(g,c,"y","x",r,e);break}}};var ne=4533836,St=16774873,Me=16289431,he=16762445,_h=new Map,qy=new oi,Yy=new as(1,1,1,12),Zy=new ga(1,10,7);function Di(n){return typeof n=="object"?n:(_h.has(n)||_h.set(n,new _a({color:n,roughness:1,flatShading:!0})),_h.get(n))}function wd(n,t,e,i,s){return n.add(t),t.position.set(e,i,s),t}function Et(n,t=0,e=0,i=0){return wd(n,new kn,t,e,i)}function An(n,t,e,i,s,r,o,a,c){let l=wd(n,new Xe(t,Di(e)),i,s,r);return l.scale.set(o,a,c),l.receiveShadow=!0,l.castShadow=!0,l}var F=(n,t,e,i,s,r,o,a)=>An(n,qy,t,e,i,s,r,o,a),Nt=(n,t,e,i,s,r,o)=>An(n,Yy,t,e,i,s,r,o,r),be=(n,t,e,i,s,r,o,a=r)=>An(n,Zy,t,e,i,s,r,o,a),us=n=>new un({color:n});function ar(n,t,e,i,s=i){for(let r=1;r<=3;r++){let o=Nt(n,new un({color:7287882,transparent:!0,opacity:.085,depthWrite:!1}),t,.009+r*.002,e,i*(.55+r*.18),.004);o.scale.z*=s/i,o.castShadow=!1}}function _e(n,t,e,i,s,r,o,a,c=.12){return An(n,new Ca(r,o,a,1,c),t,e,i,s,1,1,1)}function yh(n){n.updateWorldMatrix(!0,!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(i=>{if(!i.isMesh||i.material.transparent||i.userData.personal)return;let s=i.geometry.uuid+i.material.uuid;e.has(s)||e.set(s,[]),e.get(s).push(i)});for(let i of e.values()){if(i.length<2)continue;let s=new pa(i[0].geometry,i[0].material,i.length);i.forEach((r,o)=>{s.setMatrixAt(o,r.matrixWorld.clone().premultiply(t)),r.removeFromParent()}),s.castShadow=s.receiveShadow=!0,n.add(s)}}function Td(n,t,e){if(!n.rays){let s=n.rays=Et(n.p),r=us(e?16770900:16750923),o=us(6764892);for(let a of[-1,0,1]){let c=Et(s,a*.46,a?.2:.36,0);c.rotation.z=-a*.65,F(c,o,0,0,0,.205,.53,.08),F(c,r,0,0,.055,.115,.39,.05)}s.traverse(a=>a.castShadow=!1)}let i=n.rays;i.visible=t>.05,i.rotation.y=.64-n.p.rotation.y,i.position.y=n.body.position.y+3.5+.15*t,i.scale.setScalar((e?1.35:.85)*t)}function Ed(n,t){let{body:e,head:i,mouth:s,hands:r,eyes:o}=n,a=Math.sin(t*9),c=.5+.5*a;e.position.y+=.09*c,i.rotation.x=.24+.09*a,i.rotation.z=.13*Math.sin(t*4),s.scale.y=1.4+c,r.forEach((l,h)=>{l.position.set((h?1:-1)*(.75-.39*c),1.36+.47*c,.94-.18*c),o[h].scale.y=c>.94?.16:1}),Td(n,Math.min(1,t*8)*(.75+.25*a),!1)}function Ad(n,t,e,i){let{body:s,head:r,mouth:o,feet:a,hands:c,eyes:l}=n,h=t.leg==="return",f=Math.sin(i*(h?19:13)),u=t.angle!=null,m=e.sinceCall>=0,g=m&&e.sinceCall<.5?Math.sin(Math.PI*e.sinceCall*2):0,x=!m&&!u?Math.max(0,Math.sin(i*5)):0,p=.55*g+(u?.18*Math.abs(f):0);s.position.y=-.56+p+.09*x,s.rotation.z=u?.105*f:0,r.rotation.z=u?-.09*f:.23*Math.sin(i*4),r.rotation.x=e.settled?.23*Math.sin(i*11):m?-.22:-.08+.12*Math.cos(i*5),o.scale.y=1+2.3*g;for(let[d,v]of c.entries()){let S=d?1:-1,_=u?f*S:0;a[d].position.y=.2+p+Math.max(0,_)*.16,a[d].position.z=u?_*.36:.24,u?v.position.set(S*.69,1.32+.27*_,.43-.3*_):e.settled?v.position.set(S*.19,1.28,.62):v.position.set(S*(.51+.35*g-.24*x),1.39+.86*g+.62*x,.69),l[d].scale.y=x>.8||e.settled?.13:1+g*.35}g&&Td(n,g,!0)}function vh(n,t){return n.talkingTo===t.id||t.talkingTo===n.id||!!(n.meeting&&n.meeting===t.meeting)}function Cd(n){let t=new Map(n.map((o,a)=>[o.id,a])),e=new Map,i=n.map(()=>[]);function s(o,a){a==null||o===a||n[a].state==="done"||(i[o].push(a),i[a].push(o))}for(let[o,a]of n.entries())a.state!=="done"&&(s(o,t.get(a.talkingTo)),a.meeting&&(e.has(a.meeting)?s(o,e.get(a.meeting)):e.set(a.meeting,o)));let r=[];for(let o of i.keys()){if(r[o])continue;let a=[o];r[o]=a;for(let c of a)for(let l of i[c])r[l]||(r[l]=a,a.push(l));a.sort((c,l)=>c-l)}return r}function Rd(n,t,e){if(t.length!==2)return t.length>2;let i=t[0]===e?t[1]:t[0],s=n[e].talkingTo===n[i].id,r=n[i].talkingTo===n[e].id;return s===r?e<i:s}function $y(){let n=["01111111110","13333333331","12222222221","01111122210","00001222100","00012221000","00122210000","01222111110","13222222221","12222222221","01111111110"],t=[[0,0,0,0],[31,71,165,255],[64,168,255,255],[166,231,255,255]],e=Array.from(n.reverse().join("")).flatMap(s=>t[s]),i=new qr(new Uint8Array(e),n[0].length,n.length);return i.colorSpace=Le,i.needsUpdate=!0,i}var Jy=$y();function Ky(n){let t=new kn;n.add(t);for(let e=0;e<3;e++){let i=new fa(new Xr({map:Jy,depthWrite:!1}));i.renderOrder=2,i.raycast=()=>{},t.add(i)}return t}function Mh(n,t,e,i){if(!t||n.hearts?.visible){n.snores&&(n.snores.visible=!1);return}let s=n.snores??=Ky(n.p);s.visible=!0,s.rotation.y=.64-n.p.rotation.y,s.position.y=n.body.position.y+2.12;let r=i?1.55:e%3.5,o=Math.sin(r*Math.PI*2/3.5);n.head.rotation.x=.33+.1*o,n.mouth.scale.y=1+1.45*Math.max(0,o),s.children.forEach((a,c)=>{let l=(r-c*.55)/2.4;a.visible=l>0&&l<1,a.visible&&(a.position.set(.49+1.38*l+.07*Math.sin(l*6),3.1*l,.78),a.scale.setScalar(.31+.38*l),a.material.opacity=Math.min(1,l*9,(1-l)*2.3))})}function jy(n,t,e){let i=Di(St).clone(),s=new Map,r,o;function a(c){let l=Et(["Beanie","Kitty ears","Crown","Ribbon","Headphones","Glasses"].includes(c)?t:n);if(["Hoodie","Overalls","Sailor","Cardigan"].includes(c)){_e(l,c==="Overalls"?St:i,0,1.205,0,1.12,.84,.99,.13),F(l,St,0,.89,0,1.12,.085,.97);for(let h of[-1,1])_e(l,i,h*.52,1.32,0,.22,.39,.7)}if(c==="Hoodie"){_e(l,i,0,1.55,-.43,1.25,.57,.4,.15),_e(l,St,0,1.04,.51,.64,.21,.055,.03);for(let h of[-1,1])F(l,St,h*.14,1.4,.52,.055,.3,.04)}else if(c==="Overalls"){F(l,i,0,1,0,1.13,.4,1.02),F(l,i,0,1.24,.5,.73,.29,.05);for(let h of[-1,1])F(l,i,h*.28,1.44,0,.16,.42,1.05),F(l,he,h*.28,1.35,.55,.105,.105,.06);F(l,St,0,1.1,.54,.31,.12,.055)}else if(c==="Cardigan"){F(l,St,0,1.29,.51,.25,.66,.04);for(let h of[1.03,1.22,1.41])F(l,ne,0,h,.55,.09,.09,.06);for(let h of[-1,1])F(l,St,h*.32,1.1,.51,.22,.085,.06)}else if(c==="Sailor"){for(let h of[-1,1])F(l,St,h*.19,1.43,.51,.54,.16,.08).rotation.z=h*.67;F(l,Me,0,1.22,.59,.19,.31,.1),F(l,St,0,1.01,.5,1.01,.063,.035)}else if(c==="Beanie")_e(l,i,0,.81,0,1.67,.57,1.36,.2),_e(l,St,0,.61,0,1.76,.21,1.43,.07),be(l,i,0,1.22,0,.24,.24);else if(c==="Kitty ears")for(let h of[-1,1]){for(let f=0;f<4;f++)F(l,i,h*(.56+f*.045),.68+f*.14,0,.6-f*.135,.16,.34);F(l,16760526,h*.58,.78,.18,.24,.18,.04)}else if(c==="Crown"){Nt(l,he,0,.78,0,.68,.32);for(let h=0;h<6;h++){let f=h*Math.PI/3;F(l,he,.55*Math.sin(f),1,.55*Math.cos(f),.22,.3,.22)}F(l,16139897,0,.81,.68,.23,.23,.08).rotation.z=Math.PI/4}else if(c==="Ribbon"){for(let h of[-1,1])_e(l,i,.42+.25*h,.7,.49,.42,.4,.26,.08).rotation.z=h*.3;be(l,he,.42,.7,.68,.15,.15)}else if(c==="Headphones"){F(l,ne,0,.76,0,1.96,.14,.24);for(let h of[-1,1])F(l,ne,h*.91,.41,0,.14,.76,.24),_e(l,i,h,0,0,.36,.8,.86,.14),F(l,St,h*1.19,0,0,.04,.36,.38)}else if(c==="Glasses"){for(let h of[-1,1])for(let f of[-1,1])F(l,he,h*.34,f*.227,.81,.58,.068,.08),F(l,he,h*.34+f*.262,0,.81,.068,.48,.08);F(l,he,0,.06,.81,.17,.08,.08)}else if(c==="Bow tie"){for(let h of[-1,1])F(l,he,h*.16,1.43,.59,.26,.22,.12).rotation.z=h*.32;F(l,14369871,0,1.43,.65,.15,.15,.12)}else c==="Scarf"&&(_e(l,15552353,0,1.52,0,1.34,.23,1.22,.1),F(l,15552353,.29,1.23,.6,.26,.56,.12),F(l,St,.29,1.06,.67,.26,.09,.05));return l.traverse(h=>h.castShadow=!1),l}return(c,l)=>{if(!(c===r&&l===o)){r=c,o=l,i.color.set(Sr[c.color]);for(let h of s.values())h.visible=!1;for(let h of[c.hat,c.outfit,c.accessory])h==="Original"||h==="None"||(s.has(h)||s.set(h,a(h)),s.get(h).visible=!0);for(let h in e)e[h].visible=h===l&&["None","Ribbon"].includes(c.hat)}}}function Id(n,t,e,i){let s=Et(n,t,0,e),r=Et(s),o=Et(r,0,2.06,0);o.scale.setScalar(.8);let a=Di(16777215).clone(),c=new un({color:16777215}),l=[],h=[],f=[],u={};ar(s,0,0,.78,.68),_e(r,a,0,1.23,0,1.02,.87,.86,.2),F(r,ne,0,1.25,.435,.48,.29,.05),F(r,c,0,1.26,.467,.28,.065,.02),_e(o,a,0,0,0,1.61,1.31,1.31,.23);for(let _=-1;_<=1;_++)F(o,ne,.18*_,0,-.655,.085,.32,.039);_e(o,2499132,0,-.06,.62,1.42,.93,.23,.15);let m=Et(o,0,-.25,.755);F(m,c,0,0,0,.2,.055,.02);for(let _ of[-1,1]){F(o,a,.83*_,0,0,.21,.56,.62),F(o,c,.95*_,0,0,.055,.28,.34);let E=Et(o,_*.33,.022,.758);F(E,c,0,0,0,.155,.3,.04),F(o,16745617,_*.49,-.18,.748,.145,.058,.02),l.push(E),h.push(_e(r,a,_*.47,1.23,.49,.38,.38,.38,.1)),f.push(_e(s,a,_*.267,.69,.31,.43,.39,.51,.12))}for(let _ of new Set(Object.values(i).map(E=>E[2]))){let E=u[_]=Et(o,0,.65,0);if(_==="fin"){An(E,new er(.35,.63,4),a,0,.2,0,.72,1,1).rotation.x=-.3;for(let A of[-1,1])be(E,St,A*.53,-.165,.495,.21,.105,.16)}else if(_==="ears")for(let A of[-1,1])F(E,a,A*.48,.12,0,.27,.42,.34).rotation.z=-.32*A;else if(_==="square")F(E,ne,0,.18,0,.65,.51,.24),F(E,St,0,.18,.13,.34,.26,.03);else if(_==="pi"){F(E,ne,0,.39,0,.89,.17,.18);for(let A of[-1,1])F(E,ne,A*.205,.16,0,.14,.41,.18)}else if(_==="terminal"){for(let A of[-1,1])F(E,St,-.12,.22+A*.09,0,.32,.105,.13).rotation.z=-A*.65;F(E,St,.25,.07,0,.31,.1,.14)}else if(_==="goggles")for(let A of[-1,1])_e(E,ne,A*.29,.16,0,.51,.42,.29,.1);else if(_==="star")F(E,c,0,.22,0,.21,.68,.18),F(E,c,0,.22,0,.63,.19,.18);else for(let A=0;A<5;A++)F(E,a,0,.22,0,.72,.12,.16).rotation.z=A*.628}let g=Et(r,.32,1.55,.64),x=Et(r,.32,1.55,.64);Nt(g,7850751,0,0,0,.17,.38),Nt(x,15378769,0,0,0,.23,.11).rotation.x=Math.PI/2;for(let _ of[-.09,.09])F(x,ne,_,_,.06,.058,.058,.025);g.visible=x.visible=!1;let p=jy(r,o,u),d,v;function S(_,E=Tr(_)){let A=_.harness||_.name;if(A===d)return p(E,v);d=A;let[b,R,y]=Object.hasOwn(i,A)?i[A]:["#8dded7","#fef0bc","terminal"];a.color.set(b),c.color.set(R),v=y,p(E,v)}return{cup:g,cookie:x,p:s,body:r,head:o,eyes:l,hands:h,feet:f,mouth:m,dress:S,home:s.position.clone()}}var bh=class{constructor(){this.turns=new Map,this.cheer=null}clear(){this.turns.clear(),this.cheer=null}update(t){let e=new Set;for(let i of t){if(i.state!=="done"||i.question)continue;e.add(i.id);let s=i.completionId??JSON.stringify([i.task,i.output]);this.turns.get(i.id)?.key!==s&&this.turns.set(i.id,{key:s,ack:!1,started:null})}for(let i of this.turns.keys())e.has(i)||this.turns.delete(i)}pending(t){let e=this.turns.get(t.id);return!!e&&!e.ack}acknowledge(t){let e=this.turns.get(t.id);e&&(e.ack=!0)}wave(t,e){let i=this.turns.get(t.id);return!i||i.ack?null:(i.started==null&&(i.started=e,this.cheer={id:t.id,started:e}),e-i.started)}retain(t,e){let i=new Set(e.map(o=>o.id)),s=new Map(t.map(o=>[o.id,o])),r=e.map(o=>o.state!=="idle"||!this.pending(o)?o:{...s.get(o.id),closed:!1});for(let o of t){if(i.has(o.id)||!this.pending(o))continue;let a={...o,closed:!0};a.parentId!=null&&!i.has(a.parentId)&&delete a.parentId,r.push(a),i.add(o.id)}return r.sort((o,a)=>+(o.parentId!=null)-+(a.parentId!=null))}},ve=new bh;function Ld(n,t){let e=new Map(n.map(l=>[l.id,l])),i=new Set(t.map(l=>l.id)),s=new Set(t.filter(l=>l.detected).map(l=>l.harness)),r=new Set,o=[],a=[],c=[];for(let[l,h]of n.entries())h.presenceOnly&&(r.add(h.harness),s.has(h.harness))||i.has(h.id)||o.push({i:l,agent:h,mini:h.parentId!=null});for(let l of t){let h=e.get(l.id);if(l.parentId==null&&!h&&!r.has(l.harness)&&a.push(l),Pd(h)!==Pd(l)){let f=!!l.question&&l.requestId!==h?.requestId;c.push({agent:l,question:f})}}return{departures:o,arrivals:a,updates:c}}function Pd(n){return JSON.stringify({...n,terminal:void 0})}var cr={mint:6999474,coral:16025236,lilac:11639277,sky:7518702,lemon:16764245,peach:16755574},Ia=["plant","lamp","flowers","rocket","aquarium","cat","planet","arcade","none"],fs=Object.keys(cr);function Pa(n){if(!n)return{color:"mint",mug:"sky",item:"none"};let t=Array.from(String(n.harness||n.name)+":"+n.id).reduce((i,s)=>Math.imul(i,31)+s.charCodeAt(0)>>>0,0),e=n.desk||{};return{color:Object.hasOwn(cr,e.color)?e.color:fs[t%fs.length],mug:Object.hasOwn(cr,e.mug)?e.mug:fs[(t+2)%fs.length],item:Ia.includes(e.item)?e.item:Ia[t%5]}}var Ra=[{outfit:"Hoodie",color:"Sky",hat:"Headphones",accessory:"None"},{outfit:"Cardigan",color:"Grape",hat:"Ribbon",accessory:"None"},{outfit:"Overalls",color:"Mint",hat:"Kitty ears",accessory:"None"},{outfit:"Sailor",color:"Ink",hat:"None",accessory:"Bow tie"},{outfit:"Hoodie",color:"Honey",hat:"Beanie",accessory:"Scarf"},{outfit:"Cardigan",color:"Berry",hat:"None",accessory:"Glasses"}];function Dd(n,t=Math.random){let e=i=>i[Math.floor(t()*i.length)];n.look=e(Ra.filter(i=>i!==n.look)),n.parentId==null&&(n.desk={color:e(fs),mug:e(fs),item:e(Ia.filter(i=>i!=="none"&&i!==n.desk?.item))})}function Ud(n,t,e=Math.random){let i=n.filter(m=>m.parentId==null),s=[["mint","coral","arcade"],["lilac","lemon","flowers"],["coral","lilac","cat"],["sky","mint","planet"]];n.forEach((m,g)=>{m.look=Ra[g%Ra.length]});let r=12,o=i.map((m,g)=>{let[x,p,d]=s[g%s.length];return m.desk={color:x,mug:p,item:d},{agent:m,reviewAt:m.progress+2+Math.floor(e()*5),breakAt:19+e()*24,nextChat:5+e()*14,thirst:e()>.5}}),a=null,c=-10,l=-15,h=-10;function f(m){return!m.question&&!m.outing&&!m.meeting&&m.talkingTo==null&&(m.state==="thinking"||m.state==="working")}function u(m){for(let g of a.members)delete g.meeting,delete g.host,delete g.talkingTo;c=m,a=null}return function(g){for(let x of i)x.outing&&(g>=x.outing.end||x.question)&&delete x.outing;if(a){let{members:x,start:p}=a,d=g-p;if(d>=11||x.some(v=>v.question))u(g);else{let v=(d-4)/2;if(Number.isInteger(v)&&x[v]){let S=x[v],_=v===0?x.length===2?"Ready to review?":"Team check-in?":["Header is ready!","Artwork is ready!","Updating the roadmap.","Tests look good!"][S.id];S.output=_,t(S.name+" \xB7 "+_)}}}if(g>=r){let x=n.filter(p=>!p.managed&&f(p)&&!a?.members.includes(p));if(x.length){let p=x[Math.floor(e()*x.length)],d=v=>v[Math.floor(e()*v.length)];p.parentId!=null||e()<.5?(p.look=d(Ra.filter(v=>v!==p.look)),t(p.name+" picked a new outfit.")):(p.desk={...p.desk,item:d(Ia.filter(v=>v!==p.desk.item&&v!=="none")),mug:d(fs)},t(p.name+" changed their desk decoration to "+p.desk.item+".")),r=g+35+Math.floor(45*e())}}for(let x of o){let p=x.agent;if(!f(p)||a?.members.includes(p))continue;let d=i.filter(S=>S!==p&&f(S)),v=p.progress>=x.reviewAt&&g-h>=25&&d.length>=2;if(!a&&g-c>=5&&d.length&&(v||g>=x.nextChat)){let S=[p,...v?d:[d[Math.floor(e()*d.length)]]];if(a={members:S,start:g},v){for(let _ of S)_.meeting="review-"+g,_.host=p.id;h=g,x.reviewAt=p.progress+12}else p.talkingTo=S[1].id;x.nextChat=g+40+e()*25,t(v?p.name+" called a group review.":p.name+" went to chat with "+S[1].name+".");break}g>=x.breakAt&&g-l>=15&&p.state==="working"&&(p.outing={id:"break-"+g,kind:x.thirst?"water":"snack",end:g+12},l=g,x.breakAt=g+45+e()*30,x.thirst=!x.thirst)}}}var Nd=typeof Intl.Segmenter=="function"?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function Sh(n,t,e,i,s){let o=s?.type===e&&t.startsWith(s.text)?Od(s,i):0,a=t.slice(o),c=Nd?Nd.segment(a):a,l=[],h=i,f=o;for(let u of c){let m=u.segment??u;if(f+=m.length,l.push({at:h,end:f}),l.length===128)break;h+=(e==="thinking"?.058:.044)*(l.length<=2?1:Math.min(1,65/Math.min(128,t.length))),/[.!?…。！？]/u.test(m)?h+=.15:/[,;:，]/u.test(m)&&(h+=.08)}return{...n,text:t,type:e,steps:l,until:e==="help"?1/0:Math.max(i+4,h+2.5)}}function Od(n,t,e=!1){let{steps:i,text:s}=n;if(e||t>=i[i.length-1].at)return s.length;let r=0;for(let o of i){if(o.at>t)break;r=o.end}return r}function Fd(n,t,e,i){let s=Od(t,e,i),r=n.firstChild;r.firstChild.length!==s&&(r.firstChild.data=t.text.slice(0,s),r.lastChild.textContent=t.text.slice(s))}function kd(n,t,e){let i=t.conversation?.at(-1),s=i?.answer?i.messageId:n?.replyId,r=Qy(n,t,e);return!t.question&&i?.answer&&n?.replyId!==s?Sh({output:r.output,summary:r.summary,replyId:s,direct:!0},i.answer,"speech",e):n?.direct&&!t.question&&e<n.until&&n.output===r.output&&n.summary===r.summary?n:s?{...r,replyId:s}:r}function Qy(n,t,e){let i=t.output?.trim()||"",s=t.summary?.trim()||"",r=t.question?.trim()||"",o={output:i,summary:s};if(r)return n?.type==="help"&&n.text===r?{...n,...o}:Sh(o,r,"help",e,n);if(t.state==="idle")return o;let a=t.state==null||t.state==="thinking",c=a&&s&&s!==n?.summary,l=i&&i!==n?.output;if(c||l){let f=c&&(!l||t.state==="thinking");return Sh(o,f?s:i,f?"thinking":"speech",e,n)}return n?.type==="help"||!n?.text||n.type==="thinking"&&!a?o:(n.type==="thinking"?s:i)===n.text?{...n,...o}:o}function wh(n,t,e){return n?.type==="help"||!e&&t<n?.until}var Cn=document.querySelector("#world"),Bd=Lu(document.querySelector("#labels")),Ue=window.parent!==window&&location.search==="?preview",pn=new ha({canvas:Cn,alpha:!0,antialias:!1});pn.shadowMap.enabled=!0;pn.shadowMap.type=ba;pn.outputColorSpace=Le;var Bi=new Wr,Gn=new os(-10,10,8,-8,.1,100);Bi.add(new Yr(16774911,16767214,1.95));var ms=new Zr(16773327,2);ms.position.set(4,14,6);ms.castShadow=!0;Object.assign(ms.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.5,far:42});var zd=Ue?1024:2048;ms.shadow.mapSize.set(zd,zd);ms.shadow.normalBias=.018;ms.shadow.bias=-25e-5;Bi.add(ms);var Hd=12679256,ps=6802356,ur=7257320,ka=5281876,Ba=7488086,Th=23;function hr(){return Th=Th*16807%2147483647,Th/2147483647}function no(n,t,e,i,s=1,r=St){let o=Et(n,t,e,i);o.scale.setScalar(s),Nt(o,r,0,.23,0,.29,.46),Nt(o,r,0,.46,0,.34,.13),Nt(o,Ba,0,.53,0,.28,.02);for(let a=0;a<11;a++){let c=Et(o,0,.5,0);c.rotation.y=a*2.4;let l=.42+hr()*.46;be(c,[ka,9686616,3512432,11984484][a%4],.19,l*.7,0,.13,l*.69,.17).rotation.z=-.25-a*.075}}var mn=Et(Bi),gs=Pu({mat:Di,group:Et,box:F,cyl:Nt,batch:yh}),Ht=gs.finishes;function io(){return gs.current}function so(n){gs.select(n),Yd(),pn.shadowMap.needsUpdate=!0}var ki=or+5.85,xs=(or-5.85)/2;F(mn,Ht.base,0,-.56,xs,15.25,.28,ki-.05);F(mn,Ht.edge,0,-.34,xs,15.48,.38,ki+.18);F(mn,Ht.lip,0,-.14,xs,15.55,.19,ki+.24);F(mn,Hd,0,-.05,xs,15.3,.08,ki);for(let n=0;n<26;n++){let t=-7.65;for(;t<7.649;){let e=Math.min(7.65-t,2.5+hr()*2.6);F(mn,[16237199,16764056,16039048,16499856][Math.floor(hr()*4)],t+e/2,-.04,-5.85+(n+.5)*ki/26,e-.018,.08,ki/26-.02),t+=e}}gs.floor(mn,xs,ki,2);function za(n,t,e,i,s=mn){let r=Et(s,n,0,t);r.rotation.y=i,F(r,Ht.wall,0,2.2,0,e,4.4,.28),F(r,Ht.panel,0,.66,.15,e,1.32,.1);for(let o=-e/2;o<e/2;o+=.49)F(r,Ht.seam,o,.65,.21,.023,1.26,.03);for(let o of[.12,1.32,4.36])F(r,o===1.32?Ht.sill:Ht.trim,0,o,0,e+.1,.19,.51);F(r,Ht.cap,0,4.49,0,e+.14,.1,.53);for(let o of[-1,1])F(r,Ht.post,o*(e/2-.1),2.2,0,.24,4.4,.43);return r}var ds=za(0,-5.68,15.3,0),tv=za(-7.49,xs,ki,Math.PI/2);function Lh(n,t,e){let i=Et(n,t,2.84,.18);F(i,Ht.wood,0,0,0,e+.28,2.68,.12);let s=new un({color:0,transparent:!0,opacity:0,blending:Bn}),r=F(i,s,0,0,.093,e,2.48,.056);r.renderOrder=1,r.castShadow=!1;for(let o of[-1,0,1])F(i,Ht.frame,o*e/2,0,.2,.12,2.6,.14);for(let o of[-1,1])F(i,Ht.frame,0,o*1.25,.2,e+.2,.13,.15);F(i,Ht.frame,0,.18,.19,e,.075,.12),F(i,Ht.sill,0,-1.34,.22,e+.43,.14,.56);for(let o=0;o<3;o++)F(i,Ht.blind,0,1.27-o*.135,.31,e+.24,.093,.2);gs.windowTrim(i,e),n===ds&&no(i,e*.33,-1.25,.38,.52,Me)}for(let n of[-5.45,0,5.45])Lh(tv,n,4.1);Lh(ds,-4.35,4.1);function Gd(n,t,e,i,s){for(let r=0;r<s;r++){let o=.47+hr()*.35,a=[ps,Me,he,St,ur][r%5];F(n,a,t+r*.18,e+o/2,i,.16,o,.4),F(n,St,t+r*.18,e+o*.78,i+.21,.125,.05,.02)}}for(let n of[1.62,2.8])F(ds,Ht.wood,5.37,n,.49,3.27,.14,.7),Gd(ds,n===2.8?4.1:5.55,n+.08,.52,6),n===2.8&&no(ds,n===2.8?6.3:4.62,n+.07,.52,.83,n===2.8?St:he);var ro=Et(ds,1.82,2.69,.22);F(ro,Ht.wood,0,0,0,2.95,1.88,.16);F(ro,15180908,0,0,.09,2.76,1.68,.05);var Oi=[];for(let n=0;n<6;n++){let t=Et(ro);Oi.push(t),t.rotation.z=hr()*.38-.19,F(t,[St,he,ps,Me,St,ur][n],0,0,0,.59,.54,.02);for(let e=0;e<3;e++)F(t,11303282,-.05,-.12+e*.09,.02,.24+hr()*.15,.024,.02);be(t,12799832,0,.24,.03,.055,.055)}var Rh=Et(ro);gs.artwork(Rh);var oo=Et(ds,-1,3.06,.23);for(let n=0;n<2;n++)Nt(oo,n?St:Me,0,0,n*.09,.73-n*.105,.16).rotation.x=Math.PI/2;for(let n=0;n<12;n++)F(oo,ne,.52*Math.sin(n*Math.PI/6),.52*Math.cos(n*Math.PI/6),.19,.05,.07,.04);var Dh=Et(oo),Uh=Et(oo);F(Dh,ne,0,.185,.22,.058,.45,.05);F(Uh,ne,0,.12,.21,.082,.34,.05);function Va(n,t,e,i,s){Nt(n,s,t,e+.17,i,.145,.34),Nt(n,Ba,t,e+.345,i,.118,.006),An(n,new xa(.1,.034,5,10),s,t+.15,e+.18,i,1,1,1)}var ue=Et(mn,7.65,0,0),ev=5618090,Nh=10598857;for(let[n,t,e,i]of[[-.56,4.8,11.65,Ht.base],[-.34,4.93,11.88,Ht.edge],[-.14,4.98,11.94,Ht.lip]])F(ue,i,t/2,n,0,t,.26,e);for(let n=0;n<6;n++)for(let t=0;t<14;t++)F(ue,(n+t)%2?Ht.tile:Ht.check,n*.8+.4,-.05,(t-6.5)*.835,.795,.1,.83);var Wd=za(10.05,-5.68,4.8,0);for(let n=0;n<4;n++){let t=.54+n*1.08;F(ue,ev,t,.64,-4.63,1.05,1.25,1.36),F(ue,Ht.cabinet,t,.65,-3.94,.95,1.08,.07),F(ue,ne,t,.99,-3.86,.36,.07,.07)}F(ue,St,2.16,1.32,-4.59,4.5,.17,1.58);F(ue,Nh,1.74,1.42,-4.48,1.11,.06,.85);F(ue,5470089,1.74,1.46,-4.48,.93,.03,.66);Nt(ue,Nh,1.74,1.82,-5,.06,.8);F(ue,Nh,1.74,2.21,-4.81,.13,.13,.47);for(let n=0;n<3;n++)Nt(ue,St,2.73,1.45+n*.08,-4.54,.37,.065);F(Wd,Ht.wood,-.97,2.8,.5,2.45,.14,.72);for(let n=0;n<3;n++)Va(Wd,-1.86+n*.72,2.88,.51,[Me,St,ur][n]);var Qe=Et(ue,3.73,0,-4.45);F(Qe,Me,0,1.78,-.21,1.48,3.55,1.18);F(Qe,St,0,1.18,.4,1.36,2.16,.04);for(let n of[-1,1])F(Qe,Me,n*.7,1.17,.59,.08,2.26,.42);F(Qe,Me,0,2.92,.58,1.48,1.26,.44);for(let[n,t]of[.14,.85,1.56].entries()){F(Qe,St,0,t,.61,1.35,.07,.4);for(let e of[-.39,0,.39])Nt(Qe,[ps,he,Me][n],e,t+.24,.6,.14,.41),Nt(Qe,ne,e,t+.47,.6,.095,.075),Nt(Qe,St,e,t+.25,.6,.145,.14)}var fr=Et(Qe,.71,0,.9);F(fr,Ht.accent,-.71,1.18,0,1.43,2.19,.21);F(fr,St,-1.21,1.18,.15,.1,.65,.12);F(fr,St,-.58,1.79,.12,.61,.68,.05).rotation.z=.16;be(fr,he,-.59,2.03,.17,.1,.1,.05);F(Qe,Ht.accent,0,2.93,.88,1.43,1.16,.23);F(Qe,St,-.5,2.93,1.05,.1,.65,.12);for(let n of[-1,1])F(Qe,ne,n*.21,2.98,1.01,.09,.16,.06);F(Qe,ne,0,2.84,1.01,.16,.055,.05);F(ue,Ht.wood,2.38,.57,-1.55,4.15,1.14,1.2);F(ue,Ht.top,2.38,1.18,-1.55,4.32,.16,1.32);for(let n=0;n<10;n++)F(ue,Ht.counter,.48+n*.42,.56,-.94,.34,1.05,.05);var _s=Et(ue,.92,1.27,-1.54);F(_s,St,0,.58,0,1,1.16,.92);F(_s,ur,0,.56,.47,.78,.61,.07);Nt(_s,7915771,0,1.69,0,.43,1.08);for(let n of[1.28,2.04])Nt(_s,11725567,0,n,0,.47,.09);for(let n of[-1,1])F(_s,n===1?Me:St,n*.18,.81,.57,.17,.13,.2);var Oh=[],Fh=Et(ue,2.42,1.26,-1.44);Nt(Fh,St,0,.05,0,.6,.09);for(let[n,t]of[[-.25,-.15],[.24,-.13],[0,.23]]){let e=Et(Fh,n,.16,t);Oh.push(e),Nt(e,15308866,0,0,0,.234,.135);for(let i of[-.08,.08])F(e,Ba,i,.072,i,.065,.02,.065)}F(ue,ne,3.8,1.79,-1.56,1.02,1.05,.77);F(ue,Me,3.8,2.14,-1.46,1.09,.46,.9);F(ue,St,3.8,1.34,-1.22,1,.12,.71);Va(ue,3.8,1.42,-1.04,St);var nv=Array.from({length:3},()=>be(Bi,16774875,0,0,0,.075,.1));function iv(n){nv.forEach((t,e)=>{let i=(n*.7+e/3)%1;t.position.set(11.45+.12*Math.sin(i*6+e),1.84+i*1.08,-.82),t.scale.setScalar(.085*Math.sin(i*Math.PI))})}for(let n=0;n<7;n++)F(ue,n%2?16755589:16768144,4.12,.04,-.33+n*.22,1.23,.025,.22);var kh=[],li=Et(ue,2.37,0,4.18);ar(li,0,0,1.7);Nt(li,Ht.wood,0,.67,0,.21,1.3);Nt(li,Ht.top,0,1.33,0,1.18,.2);Nt(li,St,0,1.45,0,.48,.09);for(let n of[-1,1]){let t=n*1.46;Nt(li,Ht.wood,t,.41,.27,.16,.82),Nt(li,Me,t,.88,.27,.48,.23),Va(li,n*.76,1.43,.1,n===1?ps:ur);let e=Et(li,.2*n,1.68,0);kh.push(e),be(e,n===1?16743779:he,0,0,0,.2,.2),F(e,ka,.03*n,.21,0,.13,.07,.07)}var Bh=[];function zi(n,t,e,i,s,r,o,a){n.updateWorldMatrix(!0,!1);let c=new wn().setFromCenterAndSize(new O(e,i,s),new O(r,o,a));Bh.push({name:t,bounds:c.applyMatrix4(n.matrixWorld)})}function sv(n){return n.traverse(t=>{t.userData.personal=!0,t.castShadow=!1}),n}zi(ro,"Bulletin board",0,0,.18,3.1,2,.39);zi(Qe,"Fridge",0,1.78,.13,1.52,3.6,1.9);zi(ue,"Sink",1.74,1.83,-4.57,1.6,1,1.24);zi(_s,"Water cooler",0,1.18,.05,1.12,2.44,1.15);zi(Fh,"Cookies",0,.23,0,1.35,.68,1.33);zi(ue,"Coffee machine",3.8,1.87,-1.45,1.17,1.34,1.18);zi(li,"Fruit bowl",0,.99,0,3.63,2,2.3);zi(oo,"Clock",0,0,.08,1.5,1.5,.42);var to=new Map;function zh(n){to.set(n,performance.now())}var Xd=Bh.slice(1).map(n=>n.name),dn=Oi[0].clone();Bi.add(dn);dn.visible=!1;var Ih=new O,qd=new O,Na=0;function Yd(){let n=Na>0&&io()!=="studio";Rh.scale.set(n?.49:1,n?.59:1,1),Rh.position.x=n?.66:0,Oi.forEach((t,e)=>{t.position.set(n?-1.05+e%2*.58:(e%3-1)*.82,n?.51-Math.floor(e/2)*.51:.35-Math.floor(e/3)*.71,.14),t.scale.setScalar(n?.72:1),t.visible=e<Na}),Oi[0].getWorldPosition(qd)}function Zd(n,t,e){if(Na=n,Yd(),to.delete("Bulletin board"),dn.visible=!1,!t)return;let i=ai.find(s=>s.index===e&&s.p.visible)||re[e];i?.p.visible&&(i.p.getWorldPosition(Ih),Ih.y+=i.p.scale.y*1.9,dn.visible=!0),zh("Bulletin board")}function rv(n,t){if(dn.visible)if(!n||t||n>=.73)dn.visible=!1;else{let i=n/.73,s=Math.sin(Math.PI*i);dn.position.lerpVectors(Ih,qd,i),dn.position.y+=s*2.45,dn.rotation.set(0,.62*s,Math.sin(3*Math.PI*i)*.38),dn.scale.setScalar(1+.58*s)}Oi[0].visible=Na>0&&!dn.visible;let e=Math.max(0,(n-.73)/.27);Oi[0].scale.setScalar(Oi[1].scale.x*(1+.4*Math.sin(e*Math.PI)))}var ao=Et(_s,0,0,.61);Nt(ao,St,-.18,.33,0,.145,.26);Nt(ao,6078197,-.18,.57,0,.04,.23);var ov=Array.from({length:5},()=>be(ao,14811135,0,0,0,.072,.072)),Ha=Et(ue,1.74,1.51,-4.62);Nt(Ha,8643839,0,.33,0,.05,.65);var av=Array.from({length:7},()=>be(Ha,8118271,0,0,0,.06,.075)),Ga=Et(ue,3.8,1.86,-1.03);Nt(Ga,9584421,0,0,0,.04,.24);var Oa=Et(Ga);for(let[n,t]of[.58,.58,.39,.19].entries())F(Oa,16732798,0,.12-n*.11,0,t,.12,.1);for(let n of[-1,1])F(Oa,16732798,n*.16,.22,0,.18,.1,.1);for(let n of[Dh,Uh,dn,fr,ao,Ha,Ga,...Oh,...kh,...Oi])sv(n);function cv(n){let t=performance.now();function e(u,m=2400){if(!to.has(u))return 0;let g=(t-to.get(u))/m;return g>=1?(to.delete(u),0):n?.5:Math.max(1e-5,g)}rv(e("Bulletin board",1700),n);let i=e("Clock",1450),s=n?0:i*i*(3-2*i),r=new Date;Dh.rotation.z=-2*Math.PI*(r.getMinutes()/60+s*2),Uh.rotation.z=-2*Math.PI*((r.getHours()+r.getMinutes()/60)/12+s);let o=e("Fridge",3200);fr.rotation.y=1.68*Math.sin(Math.min(1,o*5,(1-o)*5)*Math.PI/2);let a=e("Cookies",1550);Oh.forEach((u,m)=>{let g=Jr.clamp((a-m*.16)/.66,0,1);u.position.y=.16+3.6*g*(1-g),u.rotation.x=2*Math.PI*g});let c=e("Fruit bowl",2150);kh.forEach((u,m)=>{let g=Jr.clamp((c-m*.18)/.82,0,1);u.position.y=1.68+Math.abs(Math.sin(2*Math.PI*g))*(1.15-g*.58),u.rotation.z=2*Math.PI*g*(m?1:-1)});let l=e("Water cooler");ao.visible=!!l,ov.forEach((u,m)=>{let g=(l*1.6+m/5)%1;u.position.set(.24*Math.sin(m*4+l*7),1.24+.91*g,-.21),u.scale.setScalar(.096*Math.sin(g*Math.PI))});let h=e("Sink");Ha.visible=!!h,av.forEach((u,m)=>{let g=(h*5+m/7)%1;u.position.set(.45*g*Math.cos(m*3),1.28*g*(1-g),.34*g*Math.sin(m*3))});let f=e("Coffee machine");Ga.visible=!!f,Oa.position.set(0,.72+f,.16),Oa.scale.setScalar(Math.sin(Math.PI*f))}for(let[n,t,e]of[[-6.62,-4.55,1.6],[-6.67,Pi(1)+1,1.35]])ar(mn,n,t,.75),no(mn,n,0,t,e);var Wn=[0,1].flatMap(n=>fh.map(t=>[t,Pi(n)])),lv=[16750707,13214201,16027570,7591079],Da=[],Vh=[];function hv(n,t){let e=document.createElement("canvas");e.width=152,e.height=108;let i=e.getContext("2d"),s=new ma(e);s.colorSpace=Le,s.magFilter=s.minFilter=qe,s.generateMipmaps=!1;let r=["#233753","#372758","#1e4156","#163d43"][t%4],o=new un({map:s}),a=An(n,new tr(1.025,.72),o,0,.78,.615,1,1,1);a.castShadow=!1;let c=["npm build","draw sky","git diff","npm test","fmt src","run lint"],l;Da[t]=(h,f,u,m)=>{let g=h?Math.floor(f*6)+t*27:-1,x=u||(m?"demo":"live")+g;if(l===x)return;if(l=x,qi(u)){i.setTransform(1,0,0,1,0,0),i.fillStyle=r,i.fillRect(0,0,e.width,e.height),i.font="bold 15px monospace";let d=wu(u);d.forEach(([v,S],_)=>{i.fillStyle=S,i.fillText(v,5,18+_*20,142)}),d.length<5&&!Number.isInteger(u.exitCode)&&(i.fillStyle="#86ffe2",i.fillRect(5,8+d.length*20,8,11)),s.needsUpdate=!0;return}i.setTransform(2,0,0,2,0,0),i.fillStyle=r,i.fillRect(0,0,76,54),i.font="bold 10px monospace";let p=(d,v,S="#86ffe2")=>{i.fillStyle=S,i.fillText(v,4,d)};if(p(11,"> pipshift","#fff4a2"),h&&!m)p(26,"working\u2026"),i.fillRect(4,36,5+g%16*4,5);else if(h){let d=c[Math.floor(g/30)%c.length],v=g%30;p(23,"$ "+d.slice(0,v)+(v<d.length?"_":"")),v>d.length&&(p(35,v>=25?"OK!":"running...","#fff"),i.fillRect(4,40,Math.min(66,(v-d.length)*4),6))}else p(26,"ready"),p(40,"$ _","#fff");s.needsUpdate=!0}}var $d=[];function uv(n,t,e,i){let s=Et(n,1.59,1.2,-.95),r={};function o(h){let f=Et(s);if(h==="plant"&&no(f,0,0,0,1.05,i),h==="flowers"){Nt(f,i,0,.21,0,.25,.42);for(let u of[-1,0,1]){let m=u===0?1.15:.89;Nt(f,ka,u*.19,.54,0,.035,.74);for(let g=0;g<6;g++){let x=g*Math.PI/3;be(f,u===0?Me:St,u*.26+.15*Math.sin(x),m+.15*Math.cos(x),0,.105,.11)}be(f,he,u*.26,m,.08,.12,.12)}}if(h==="lamp"&&(Nt(f,i,0,.06,0,.34,.12),Nt(f,Hd,0,.55,0,.055,1),be(f,us(16774835),0,.82,0,.26,.24),An(f,new as(.23,.47,.5,8),16759894,0,1.11,0,1,1,1),Nt(f,St,0,.88,0,.47,.07)),h==="rocket"){Nt(f,St,0,.72,0,.26,.92),An(f,new er(.27,.46,8),Me,0,1.39,0,1,1,1);for(let u of[-1,1])F(f,Me,u*.28,.26,0,.17,.49,.23).rotation.z=u*.29;be(f,ne,.08,.85,.22,.155,.16,.09),be(f,ur,.09,.86,.26,.11,.11,.08)}if(h==="cat"){f.rotation.y=.32,_e(f,St,0,.32,0,.78,.64,.62,.13),_e(f,St,0,.83,.06,.91,.65,.69,.12);for(let u of[-1,1])F(f,u===-1?he:ne,u*.29,1.19,.08,.25,.28,.32),F(f,Me,u*.29,1.21,.25,.13,.13,.04),F(f,ne,u*.21,.85,.41,.08,.14,.03),F(f,Me,u*.33,.74,.41,.12,.06,.03),_e(f,St,u*.24,.11,.31,.22,.21,.22,.05);F(f,Ba,0,.75,.42,.09,.06,.03),F(f,i,0,.5,0,.81,.12,.65),F(f,he,0,.44,.36,.14,.14,.06),F(f,he,.45,.34,-.1,.14,.51,.14).rotation.z=-.25,F(f,ne,.51,.62,-.1,.14,.16,.14)}if(h==="planet"){Nt(f,i,0,.07,0,.35,.14),Nt(f,he,0,.4,0,.05,.66);let u=Et(f,0,.92,0);u.rotation.z=.42,be(u,9860077,0,0,0,.44,.42),Nt(u,16369549,0,0,0,.66,.066),Nt(u,16749766,0,.17,0,.41,.08),be(u,St,-.19,.27,.25,.07,.07)}if(h==="arcade"){f.rotation.y=.36,F(f,ne,0,.68,0,.86,1.36,.55),F(f,i,0,1.29,.09,.96,.22,.79),F(f,he,0,1.29,.5,.58,.077,.04),F(f,2630213,0,.88,.28,.71,.46,.05),F(f,ps,0,.89,.32,.37,.17,.03);for(let u of[-1,1])F(f,ps,u*.2,.77,.32,.09,.1,.03),F(f,ne,u*.09,.9,.34,.056,.06,.02);F(f,i,0,.5,.19,.96,.18,.93),Nt(f,St,-.24,.68,.5,.035,.18),be(f,Me,-.24,.78,.5,.094,.094);for(let u of[.12,.3])Nt(f,he,u,.62,.51,.065,.07)}if(h==="aquarium"){F(f,6868958,0,.56,0,1.11,.95,.62);for(let u of[.07,1.02])F(f,ne,0,u,0,1.2,.13,.7);be(f,16745270,.05,.56,.33,.25,.15,.08),F(f,he,-.26,.55,.34,.18,.18,.05).rotation.z=.78,F(f,ne,.19,.6,.41,.05,.05,.04);for(let u=0;u<3;u++)be(f,St,.34+u*.053,.69+u*.09,.35,.038,.04)}return f.traverse(u=>{u.userData.personal=!0,u.castShadow=!1}),f}let a,c,l;$d[t]=(h,f,u)=>{let{item:m,mug:g,color:x}=Pa(h);if(e.color.set(cr[x]),i.color.set(cr[g]),h&&c===h.id&&m!==a&&(l=f),(c!==h?.id||u)&&(l=void 0),c=h?.id,l!=null){let p=Math.min(1,(f-l)/.48);s.scale.setScalar(1-.55*(1-p)*Math.cos(p*Math.PI*2)),p===1&&(l=void 0)}else s.scale.setScalar(1);m!==a&&(r[a]&&(r[a].visible=!1),m!=="none"&&(r[m]??=o(m),r[m].visible=!0),a=m)}}function Jd(n,t,e,i=mn){let s=Et(i,n,0,t),r=lv[e%4];s.scale.x=.95,ar(s,0,0,2.72,1.63);let o=Di(St).clone(),a=Di(St).clone();for(let[u,m,g,x]of[[0,-1.45,4.64,.17],[-2.26,-.03,.17,2.98],[2.26,-.65,.17,1.63]])F(s,o,u,.98,m,g,1.95,x),F(s,Ht.frame,u,1.97,m,g+.05,.09,x+.05),F(s,9531268,u,.1,m,g+.03,.16,x+.03);for(let u=0;u<3;u++)F(s,[he,St,Me][u],-.35+u*.47,1.61,-1.34,.33,.32,.04).rotation.z=u*.14-.13;F(s,Ht.wood,-1.04,.57,.02,1.97,1.09,1.64);for(let u=0;u<2;u++)F(s,Ht.top,-1.04,.33+u*.48,.86,1.89,.425,.04),F(s,Ht.wood,-1.04,.37+u*.48,.9,.41,.073,.07);F(s,Ht.top,-1.05,1.14,0,2.18,.19,2.2),F(s,16769967,0,1.1,-.94,4.35,.16,.73),uv(s,e,o,a),Gd(s,.42,1.18,-1,3);let c=Et(s,-1.22,1.25,-.16);c.rotation.y=.98,F(c,St,0,.09,0,1.21,.18,.86),_e(c,15390396,0,.71,-.12,1.24,1.12,1),_e(c,St,0,.72,.32,1.4,1.21,.42),_e(c,ne,0,.78,.54,1.17,.86,.085,.06),_e(c,us([5478575,7824545,5475744,4689542][e%4]),0,.78,.59,1.03,.73,.034,.04),hv(c,e),F(c,ka,.46,.23,.55,.09,.045,.03);for(let u=0;u<5;u++)F(c,9861249,-.627,.76,-.39+u*.105,.01,.38,.046);let l=Et(s,-.27,1.27,.47);l.rotation.y=1.28,F(l,St,0,0,0,1.03,.1,.47);for(let u=0;u<3;u++)for(let m=0;m<7;m++)F(l,u===2?14858662:13213330,m*.13-.39,.07,u*.128-.13,.106,.042,.097);Va(s,-1.68,1.25,.8,a);let h=Et(i,n+dh,0,t+ph);for(let u=0;u<5;u++){let m=Et(h);m.rotation.y=u*1.26,F(m,ne,0,.21,.32,.08,.09,.61),be(m,ne,0,.12,.57,.12,.12)}Nt(h,ne,0,.45,0,.12,.57);let f=Et(h);Vh[e]=f,f.rotation.y=.52;for(let{y:u,z:m,width:g,height:x,depth:p}of[rr,ud])_e(f,r,0,u,m,g,x,p,Math.min(.12,p/2));f.traverse(u=>{u.userData.personal=!0,u.castShadow=!1})}var Fi=new Map;function Hh(n){Fi.set(n.id,performance.now())}function Kd(n,t,e){let{head:i,eyes:s,p:r}=n;if(i.rotation.y=0,n.hearts&&(n.hearts.visible=!1),!Fi.has(t.id))return;let o=(performance.now()-Fi.get(t.id))/1600;if(o>=1){Fi.delete(t.id);return}if(!n.hearts){let c=n.hearts=Et(r);for(let l=0;l<3;l++){let h=Et(c),f=us(l===1?16728442:16745376);for(let u of[-1,1])F(h,f,u*.123,.13,0,.19,.13,.08);for(let u=0;u<3;u++)F(h,f,0,.03-.097*u,0,.52-.17*u,.105,.08);F(h,St,-.135,.115,.05,.08,.08,.025)}c.traverse(l=>l.castShadow=!1)}let a=n.hearts;a.visible=!0,a.rotation.y=.64-r.rotation.y,a.children.forEach((c,l)=>{let h=e?.5:Math.min(1,Math.max(0,(o-l*.11)*1.29));c.position.set((l-1)*(.6+.49*h),n.body.position.y+3.12+h*1.28+l%2*.37,.24),c.scale.setScalar((l===1?1.45:1)*Math.sin(h*Math.PI))}),e||(i.rotation.z=.24*Math.sin(o*16),i.rotation.x=.2*Math.sin(o*19),i.rotation.y=Math.sin(Math.PI*o)*Math.atan2(Math.sin(.64-r.rotation.y),Math.cos(.64-r.rotation.y)));for(let c of s)c.scale.y=.16}function co(n){let[t,e]=Wn[n];return Id(Bi,t+dh,e+ph,_o)}Wn.forEach(([n,t],e)=>Jd(n,t,e));var Ua,Eh;function Gh(n,t,e,i=.3){Ua=n?{canvas:n,agent:t,data:{...e},angle:i}:null}function fv(){if(!Ua)return;let{canvas:n,agent:t,data:e,angle:i}=Ua;if(Ua=null,!n.isConnected)return;Wh(t,e,i);let s=Math.min(Cn.width,Cn.height);n.getContext("2d").clearRect(0,0,n.width,n.height),n.getContext("2d").drawImage(Cn,0,Cn.height-s,s,s,0,0,n.width,n.height),pn.setViewport(0,0,Cn.width,Cn.height)}function Wh(n,t,e){if(!Eh){let a=new Wr,c=co(0);a.add(c.p,new Yr(16775935,16768748,2.35));let l=new Zr(16775149,1.95);l.position.set(3,7,4),a.add(l),c.p.position.set(0,0,0),c.body.position.y=-.58,c.feet.forEach(f=>f.position.y=.2),c.hands.forEach((f,u)=>f.position.set(u?.67:-.67,1.16,.23));let h=new os(-2,2,2,-2,.1,40);h.position.set(0,3.25,9),h.lookAt(0,1.39,0),Eh={studio:a,model:c,lens:h}}let{studio:i,model:s,lens:r}=Eh;s.dress(n,t),s.p.rotation.y=e;let o=Math.min(Cn.width,Cn.height);pn.setViewport(0,0,o,o),pn.render(i,r)}var re=Wn.map((n,t)=>co(t)),ai=[],lr=[],eo=[],ci=0;function dv(n){let t=Math.ceil(Math.max(0,n-4)/2);if(t!==ci&&!(t<ci&&eo.some(e=>e.active))){for(;lr.length<t;){let e=Li,i=Pi(lr.length+2),s=or+(lr.length+.5)*e,r=Et(Bi);lr.push(r);let o=za(-7.49,s,e,Math.PI/2,r);Lh(o,0,3.8),gs.floor(r,s,e,1),F(r,Ht.base,0,-.56,s,15.25,.28,e),F(r,Ht.edge,0,-.34,s,15.48,.38,e),F(r,Ht.lip,0,-.14,s,15.55,.19,e);for(let a=0;a<13;a++)F(r,a%2?16764056:16237199,0,-.045,s+(a-6)*e/13,15.3,.09,e/13-.012);for(let a of fh){let c=Wn.length;Wn.push([a,i]),Jd(a,i,c,r);let l=co(c);l.p.traverse(h=>h.castShadow=!1),re.push(l)}lr.length%2===0&&no(r,-6.64,0,i+1,1.13)}lr.forEach((e,i)=>e.visible=i<t),ci=t,pn.shadowMap.needsUpdate=!0,ui()}}var De=new Kr,hi=new Map;function Xh(n){for(let t of n)hi.set(t.id,!0)}function qh(n,t,e,i){n.p.visible=t.visible,n.p.position.copy(t.position),t.angle!=null&&Ni(n.p,t.angle,e,i)}function jd(n,t,e){if(fd(n,t),t.scale!==1)return;let i=t.from??t.home;if(!t.position.equals(i))return;let s=re[e]?.home===i?e:re.findIndex(r=>r.home===i);s>=0&&(Vh[s].rotation.y=n.p.rotation.y)}function Qd(n,t,e,i,s=!1){let{p:r,body:o,head:a,hands:c,feet:l,eyes:h}=n;if(n.stars&&(n.stars.visible=!1),n.clapMarks&&(n.clapMarks.visible=!1),t==null&&!e)return;let f=t!=null,u=Math.sin(i*9),m=Math.abs(Math.sin(i*10));if(f){let g=s?.32:.39,x=Math.sin(Math.min(t*5,1)*Math.PI)*.25,p=g+x+.065*Math.max(0,u);if(o.position.y=(s?-.58:0)+p,l.forEach(d=>{d.position.y=(s?.2:.76)+p,d.position.z=.11}),a.rotation.z=.12*u,a.rotation.x=-.09,n.mouth.scale.y=1.8,!n.stars){let d=n.stars=Et(r);for(let v=0;v<6;v++){let S=Et(d),_=[he,Me,ps][v%3];F(S,_,0,0,0,.1,.31,.06),F(S,_,0,0,0,.28,.1,.06)}}n.stars.visible=!0,n.stars.children.forEach((d,v)=>{let S=(t*.83+v/6)%1;d.position.set((v%2?1:-1)*(.84+S*.67),2+S*1.33,0),d.scale.setScalar(.12+.85*Math.sin(S*Math.PI)),d.rotation.z=S*2+v})}else{if(a.rotation.x=.12*m,o.position.y+=.09*m,!n.clapMarks){let g=n.clapMarks=Et(o,0,1.56,1.06);for(let x of[-1,1])F(g,he,x*.31,.06,0,.11,.31,.1).rotation.z=-x*.82}n.clapMarks.visible=m<.54,n.clapMarks.scale.setScalar(1.2-m)}c.forEach((g,x)=>{let p=x?1:-1;f?g.position.set(p*1.08+u*.16,2.48+.32*p*u,.32):g.position.set(p*(.18+.44*m),1.5+.09*m,.78),h[x].scale.y=.86})}function Fa(n,t){let e=ve.cheer;return e&&e.id!==n.id&&t-e.started<2.55&&n.state!=="idle"&&n.state!=="done"}function tp(n){for(let t of n){hi.delete(t.agent.id);let e=De.depart(t.agent.id);if(!e)continue;let i=eo.find(s=>!s.active);i||(i=co(0),eo.push(i)),i.active=!0,i.dress(t.agent),i.p.visible=!0,i.actor=e,i.p.scale.setScalar(e.scale),i.p.position.copy(e.position)}}function pv(n,t,e){for(let i of eo){if(!i.active)continue;let s=i.actor;if(De.update(s,s.home,null,t,e),qh(i,s,t,e),i.active=s.visible,!i.active)continue;let r=s.angle==null?0:Math.sin(n*14);i.body.position.y=-.57+.12*Math.abs(r);let o=s.leg==="out"&&s.position.x>(s.home.z<0?9.4:4.95);i.head.rotation.y=o?-.9:0,i.hands[0].position.set(-.93,o?2.34+.28*Math.sin(13*n):1.25,.34),o||(i.hands[0].position.x=-.46),i.feet.forEach((a,c)=>{a.position.y=.2,a.position.z=.26*r*(c?1:-1)}),jd(i,s)}}var Be=null,Ph=new Map;function mv(n,t,e){if(Be){let{i:s,id:r,uid:o,arrival:a}=Be,c=n[s];(!c||c.id!==o||c.outing?.id!==r||c.question||c.meeting||c.talkingTo!=null||t[s].length>1||a!=null&&e>=a+4||c.state==="idle"||c.state==="done")&&(Be=null)}if(Be)return;let i=n.findIndex((s,r)=>s.outing?.id&&Ph.get(s.id)!==s.outing.id&&!s.question&&!s.meeting&&s.talkingTo==null&&t[r].length===1&&!Ui.has(r)&&!hi.has(s.id)&&Un(s));if(i>=0){let{id:s,kind:r}=n[i].outing;Ph.set(n[i].id,s);let o=r==="snack",a=yd(re[i].home,o);Be={i,id:s,uid:n[i].id,path:a,snack:o}}}function gv(n,{managers:t,slots:e,crews:i},s,r,o,a){let c=0,l=re.slice(0,t.length);for(let u of t){let m=i.get(u.id);if(!m)continue;let g=[u,...m];m.forEach(x=>{if(!ai[c]){let P=co([3,1,2,0][c%4]);P.p.scale.setScalar(.52),P.p.traverse(X=>X.castShadow=!1),ai.push(P)}let p=ai[c++],{index:d,bay:v,slot:S}=e.get(x.id);p.index=d,l[d]=p,p.dress(x);let _=xd(Wn[v],S),E=De.actors.get(x.id)??De.add(x.id,_,.52,hi.has(u.id)),A=s.get(x.id);(E.visible||!hi.has(u.id))&&De.update(E,_,A?.request,o,a),qh(p,E,o,a);let b=a?0:r+c*1.2,R=g.some(P=>P!==x&&vh(x,P)),y=new O(Wn[v][0]-1.18,0,Wn[v][1]-.16),M=p.p.visible&&!E.leg&&!E.visit?ve.wave(x,r):null,I=p.p.visible&&!E.leg&&M==null&&!R&&(x.state==="idle"||x.state==="done"),B=ja(x,R||Fi.has(x.id)||E.leg||E.visit),k=A&&(E.visit||A.settled);if(!E.leg){let P=k&&A.sinceCall>=0?A.target:B==="typing"?y:null,X=P?Math.atan2(P.x-p.p.position.x,P.z-p.p.position.z):.52+(k?.42*Math.sin(b*3):0);Ni(p.p,X,o,a)}p.body.rotation.z=0,p.rays&&(p.rays.visible=!1),p.body.position.y=-.58+(I?.045*Math.sin(b*1.8):.08*Math.sin(b*5)),p.head.rotation.z=(B==="thinking"?.21:.04)*Math.sin(b*2),p.feet.forEach((P,X)=>{P.position.y=.2,P.position.z=E.leg?.26*Math.sin(b*14+X*Math.PI):.31}),p.head.rotation.x=B==="thinking"?-.14:0,p.mouth.scale.y=1,p.hands.forEach((P,X)=>P.position.set(X?.47:-.47,1.3+(B==="typing"?.21*Math.sin(b*10+X*3):B==="thinking"&&X?.36:.04),.49)),p.eyes.forEach(P=>P.scale.y=I||b%3.8>3.66?.1:1),k&&Ad(p,E,A,b),M!=null&&(p.p.rotation.y=.62),Qd(p,a&&M!=null?1:M,!a&&Fa(x,r),b,!0),Kd(p,x,a),Mh(p,I,b,a)})}for(let u=c;u<ai.length;u++)ai[u].p.visible=!1;let h=new Map;if(!c)return h;let f=l[n.findIndex(u=>u.id===ve.cheer?.id)];for(let[u,m]of n.entries()){if(m.state==="done"||!l[u].p.visible||De.actors.get(m.id)?.leg)continue;if(m.parentId!=null&&!a&&f&&Fa(m,r)){let p=f.p.position.clone().sub(l[u].p.position);l[u].p.rotation.y=Math.atan2(p.x,p.z);continue}let g=n.map((p,d)=>d).filter(p=>{let d=n[p];return u!==p&&d.state!=="done"&&(m.parentId!=null||d.parentId!=null)&&vh(m,d)});if(!g.length)continue;let x=g.reduce((p,d)=>p.add(l[d].p.position),new O).multiplyScalar(1/g.length);m.parentId!=null?(x.sub(l[u].p.position),l[u].p.rotation.y=Math.atan2(x.x,x.z)):h.set(u,x)}return h}for(let{p:n}of re)n.traverse(t=>t.castShadow=!1);yh(mn);Ue||so(Ru());pn.shadowMap.autoUpdate=!1;pn.shadowMap.needsUpdate=!0;var Qr=1,Ah=0,Ch=0,ze,je;function ui(n=1,t=0,e=0){Qr=n===0?1:Math.min(2.7+ci,Math.max(.78,Qr*n)),ze=innerWidth,je=innerHeight;let i=(f,u)=>Math.min(u,Math.max(-u,f));Ah=n===0?0:i(Ah+t,ze*.42*Qr),Ch=n===0?0:i(Ch+e,je*.42*Qr);let s=Ue?Math.max(28.5/ze,18.5/je):Math.max((28.5+ci*Li*.6)/ze,(18+ci*Li*.42)/(je-(ze<650?144:128)))/Qr,r=xs+ci*Li/2,o=1+ci*.4;Gn.far=100*o;let a=2.38;Gn.position.set(a+12*o,12.3*o,r+16*o),Gn.lookAt(a,0,r);let c=-Ah*s,l=Ue?2.1:1.85+Ch*s;Object.assign(Gn,{left:c-ze*s/2,right:c+ze*s/2,bottom:l-je*s/2,top:l+je*s/2}),Gn.updateProjectionMatrix(),Gn.updateMatrixWorld();let h=Math.min(.93,715/ze,610/je);(Cn.width!==Math.round(ze*h)||Cn.height!==Math.round(je*h))&&pn.setSize(Math.round(ze*h),Math.round(je*h),!1)}ui();window.addEventListener("resize",()=>ui());var La=new Ma;function Wa(n,t){La.setFromCamera(new qt(2*n/ze-1,1-2*t/je),Gn);let e=[...ai,...re].filter(c=>c.p.visible),i=La.intersectObjects(e.map(c=>c.p)).find(c=>{for(let l=c.object;l;l=l.parent)if(!l.visible)return!1;return!0})?.object,s=ai.find(c=>i&&c.p.getObjectById(i.id));if(s)return s.index;if(i)return re.findIndex(c=>c.p.getObjectById(i.id));let r=1/0,o=-1,a=new O;for(let{name:c,bounds:l}of Bh){if(!La.ray.intersectBox(l,a))continue;let h=a.distanceToSquared(La.ray.origin);h<r&&(r=h,o=c)}return o}function Vd(n,t,e,i=0){let s=t.clone();s.y+=e,s.project(Gn),n.style.left=Math.round((s.x+1)*ze/2)+"px",n.style.top=Math.round((1-s.y)*je/2-i)+"px",n.style.zIndex=Math.round(20+s.y*-8)}var Ui=new Map;function Yh(){Fi.clear(),hi.clear(),Ui.clear(),Be=null,Ph.clear(),De=new Kr;for(let n of eo)n.active=n.p.visible=!1}function Ni(n,t,e,i){let s=t-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*(i?1:1-Math.exp(-10*e))}function ep(n,t,e,i,s,r){iv(s?0:t),cv(s);let o=bd(n),{managers:a,slots:c,desks:l}=o,h=l,f=new Set(n.map(b=>b.id));for(let[b,R]of De.actors){if(!f.has(b)||R.scale!==(c.has(b)?.52:1)){De.traffic.remove(R),De.actors.delete(b);continue}let y=Math.max(R.position.z,R.home.z,R.from?.z??0,...R.visit?.path.map(M=>M.z)??[]);y>or&&(h=Math.max(h,4+2*Math.ceil((y-or)/Li)))}dv(h);for(let b of Vh)b.rotation.y=0;pv(t,e,s);let u=new Set;Ui.clear();for(let[b,R]of a.entries()){let y=re[b].home,M=De.actors.get(R.id)??De.add(R.id,y,1,hi.has(R.id));!M.visible||M.leg==="in"||M.leg==="move"||!M.home.equals(y)?(u.add(b),hi.set(R.id,!0)):hi.delete(R.id),M.visit&&Ui.set(b,M.visit)}let m=new Set(Fi.keys());for(let b of n)b.talkingTo!=null&&m.add(b.talkingTo),Fa(b,t)&&m.add(b.id);let g=Sd(n,o,De,t,s,m,Ue),x=gv(n,o,g,t,e,s),p=Tu(n,a,c,s?0:t);Da.forEach((b,R)=>{a[R]||b(!1,0,p.get(R),r)}),$d.forEach((b,R)=>b(a[R],t,s));let d=Cd(a);mv(a,d,t);for(let[b,R]of d.entries()){let y=De.actors.get(a[b].id),M=R.find(G=>G!==b),I=R.length>2,B=Rd(a,R,b),k=Be?.i===b,P=re[b].home,X=g.get(a[b].id)?.request,W=X?X.key:k?"break":B?JSON.stringify(R.map(G=>[G,a[G].id])):"",j=null;W&&!u.has(b)&&(j=X??{key:W,path:k?Be.path:I?Md(P,1+ci):vd(P,re[M].home)}),De.update(y,P,j,e,s),qh(re[b],y,e,s),y.visit?Ui.set(b,y.visit):Ui.delete(b),y.ready=y.visible&&!y.leg&&(y.visit?.key??"")===W&&!u.has(b),!y.visit&&!u.has(b)&&ve.wave(a[b],t)}for(let[b,R]of d.entries())if(!(R[0]!==b||R.length<2)&&R.every(y=>De.actors.get(a[y].id).ready)){let y=new O;for(let M of R)y.add(re[M].p.position);y.multiplyScalar(1/R.length);for(let M of R)x.set(M,y)}let v=n.findIndex(b=>b.id===ve.cheer?.id),S=v>=0&&n[v].parentId!=null?ai.find(b=>b.index===v)?.p:re[v]?.p;re.forEach(({p:b,body:R,head:y,hands:M,feet:I,eyes:B,mouth:k},P)=>{let X=a[P];if(!X){b.visible=!1;return}let W=De.actors.get(X.id);if(i[P].tag.hidden=!W.visible,!W.visible){i[P].bubble.hidden=!0,Da[P](!1,0);return}re[P].dress(X);let j=Be?.i===P&&W.ready&&W.visit?.key==="break";j&&(Be.arrival??=t);let G=j?t-Be.arrival:0,st=j&&(s||G>.45);re[P].cup.visible=st&&!Be.snack,re[P].cookie.visible=st&&Be.snack;let ot=Ui.has(P)||u.has(P),yt=ot?null:ve.wave(X,t),kt=!ot&&!s&&S&&Fa(X,t),jt=g.get(X.id),Y=jt&&jt.sinceCall>=0&&W.ready;re[P].rays&&(re[P].rays.visible=!1);let Q=x.get(P),xt=!ot&&Q===void 0&&yt==null&&(X.state==="idle"||X.state==="done"),it=W.angle!=null,Ct=ja(X,ot||kt||yt!=null||Q!==void 0||Fi.has(X.id)||i[P].message?.direct&&wh(i[P].message,t,!1)),Pt=Ct==="thinking",Ot=Ct==="typing",Zt=s?0:t+P*2,Dt=Math.sin(Zt*13);if(Da[P](Ot,s?3:t,p.get(P),r),yt!=null)Ni(b,.62+.11*Math.sin(Zt*5),e,s);else if(kt)Ni(b,Math.atan2(S.position.x-b.position.x,S.position.z-b.position.z),e,!1);else if(Y)Ni(b,Math.atan2(jt.target.x-b.position.x,jt.target.z-b.position.z),e,s);else if(Q!==void 0&&!u.has(P)){let Rt=Q.clone().sub(b.position);Ni(b,Math.atan2(Rt.x,Rt.z),e,s)}else if(j)Ni(b,st?.52:Math.PI,e,s);else if(!it){let Rt=new O(Wn[P][0]-1.18,0,Wn[P][1]-.16),ft=Math.atan2(Rt.x-b.position.x,Rt.z-b.position.z);Ni(b,Ot?ft:.52+(Pt?.13*Math.sin(Zt*1.6):0),e,s)}R.position.y=-.57+(it?Math.abs(Dt)*.16:.046*Math.sin(Zt*3)),y.rotation.z=Pt?.17*Math.sin(Zt*2):.043*Math.sin(Zt*3),y.rotation.x=Q!==void 0?.15*Math.sin(Zt*10):Pt?-.14+.055*Math.sin(Zt*2):Ot?.058*Dt:0,k.scale.y=Q!==void 0?1.6+Dt:1;for(let Rt=0;Rt<2;Rt++){let ft=2*Rt-1;B[Rt].scale.y=xt||Zt%4.1>3.95?.08:1,I[Rt].position.set(ft*.26,.206+(it?Math.max(0,ft*Dt)*.15:0),it?ft*Dt*.25:.3),M[Rt].position.set(ft*.37,1.28+(it?.22*ft*Dt:Q!==void 0?.18*ft*Dt:Ot?ft*.124*Dt:0),Ot?.89:.56),Pt&&Rt&&M[Rt].position.set(.22,1.61+.04*Math.sin(Zt*3),.66)}if(j){let Rt=Be.snack?re[P].cookie:re[P].cup,ft=s?0:Math.max(0,Math.sin((G-1)*4));M[1].position.set(.29-.22*ft,1.49+.3*ft,st?.63:.92),Rt.position.copy(M[1].position),Rt.position.y+=.16,Rt.position.z+=.12,Rt.rotation.x=Be.snack?0:-.78*ft,Rt.scale.setScalar(Be.snack&&!s?Math.max(.46,1-.26*Math.floor(G/1.5)):1),ft>.72&&B.forEach(C=>C.scale.y=.14),y.rotation.x=.1*ft}it?(R.rotation.z=.085*Dt,M.forEach((Rt,ft)=>Rt.position.z=.32+.37*Dt*(ft?1:-1))):R.rotation.z=xt?.075*Math.sin(Zt*2):0,jd(re[P],W,P),Y&&Ed(re[P],jt.sinceCall),Qd(re[P],s&&yt!=null?1:yt,kt,Zt),Kd(re[P],X,s),Mh(re[P],xt,Zt,s),i[P].bubble.classList.toggle("travelling",ot);let{bubble:le,message:D,tag:Ye}=i[P],$t=Ui.get(P)?.key==="break",Yt=wh(D,t,$t);!Yt&&!le.hidden&&le.matches(":hover")&&Ye.classList.remove("reveal"),Yt&&Fd(le,D,t,s),le.hidden=!Yt,Vd(i[P].tag,b.position,ot?-.18:.04);let At=D.type==="thinking"?ze<=740||je<=575?16:25:0;Vd(le,b.position,(yt!=null?3.85:3.14-(ot?.57:0))+(re[P].hearts?.visible?1.53:0),At),i[P].bubble.dataset.chat=Q!==void 0?"yes":"no"});let _=i.slice(0,a.length).map(({bubble:b},R)=>({b,i:R})).filter(({b})=>!b.hidden);for(let{b}of _)b.style.translate="";let E=_.map(({b,i:R})=>({b,i:R,r:b.getBoundingClientRect(),color:getComputedStyle(b).backgroundColor})).filter(b=>b.r.width).sort((b,R)=>R.r.bottom-b.r.bottom),A=[];for(let{b,i:R,r:y,color:M}of E){let I=Math.max(8-y.left,Math.min(0,ze-8-y.right)),B=0;for(let X of A)y.left+I<X.right+7&&y.right+I>X.left-7&&y.bottom-B>X.top-12&&y.top-B<X.bottom+9&&(B=y.bottom-X.top+12);B=Math.min(B,y.top-7),(B||I)&&(b.style.translate=Math.round(I)+"px "+Math.round(-B)+"px");let k=re[R].head.getWorldPosition(new O).project(Gn),P={left:y.left+I,right:y.right+I,top:y.top-B,bottom:y.bottom-B};A.push(P),Bd.add(P,{x:(k.x+1)*ze/2,y:(1-k.y)*je/2},b.dataset.type==="thinking",ze<=740||je<=575,M)}Bd.finish(),fv(),pn.render(Bi,Gn)}var Xa=class{constructor(t){this.browser=t,this.Recognition=t.SpeechRecognition||t.webkitSpeechRecognition,this.synth=t.speechSynthesis,this.epoch=0}get available(){return!!this.Recognition}get duplex(){return this.available&&!!this.synth&&!!this.browser.SpeechSynthesisUtterance}stop(t=""){++this.epoch;let{mic:e,speaker:i,finish:s}=this;this.mic=this.speaker=this.finish=null,clearTimeout(this.timeout),e?.abort(),i&&this.synth.cancel(),s?.(t)}start({status:t,finish:e,submit:i,active:s}){this.stop();let r=this.epoch;this.finish=e;let o=()=>r===this.epoch&&s(),a=l=>{r===this.epoch&&this.stop(l)},c=()=>{if(o())try{let l=this.mic=new this.Recognition;l.lang=this.browser.navigator.language,l.continuous=!1,l.interimResults=!0;let h="",f=()=>o()&&l===this.mic;l.onresult=u=>{if(!f())return;let m=Array.from(u.results);h=m.filter(g=>g.isFinal).map(g=>g[0].transcript).join(" ").trim(),t("Listening",m.map(g=>g[0].transcript).join(" "))},l.onerror=u=>{f()&&a({"no-speech":"No speech heard. Try again.","audio-capture":"No microphone available.","not-allowed":"Microphone blocked. Check browser permissions.","service-not-allowed":"Speech recognition is blocked in this browser.",network:"Speech service unavailable. Check your connection or type instead."}[u.error]||"Unable to hear you. Try again or type.")},l.onend=async()=>{if(f()){if(this.mic=null,clearTimeout(this.timeout),!h)return a("No speech heard. Try again.");if(!i)return this.stop(),t("Draft",h);t("Waiting",h);try{let u=await i(h);if(!o())return;if(!u)return a("No spoken reply was returned.");t("Speaking");let m=u.match(/.{1,155}(?:\s+|$)|.{1,155}/gsu)||[],g=()=>{if(!o())return;if(!m.length){this.timeout=setTimeout(c,350);return}let x=this.speaker=new this.browser.SpeechSynthesisUtterance(m.shift());x.lang=this.browser.navigator.language,x.onend=()=>{!o()||this.speaker!==x||(clearTimeout(this.timeout),this.speaker=null,g())},x.onerror=()=>{this.speaker===x&&a("Could not play the reply. It\u2019s in the chat.")},this.timeout=setTimeout(()=>a("Voice timed out. Read the reply in chat."),45e3),this.synth.speak(x)};g()}catch(u){a(u.message)}}},t("Listening"),this.timeout=setTimeout(()=>a("Mic timed out. Try again."),6e4),l.start()}catch{a("Speech recognition unavailable. Try another browser or type.")}};c()}};function np(n,t){let[e,i,s,r]=n,o=t%40;for(let a of[e,i,s,r])a.state="working",a.output=a.summary=a.question="",delete a.talkingTo,delete a.meeting,delete a.outing;if(o<4&&(s.state="thinking",s.summary="What ships first?",i.state="help",i.question="Sunrise or starry sky?"),o>=1&&o<9&&(r.talkingTo=s.id,o>=4&&o<6&&(r.output="Ready to ship?"),o>=6&&(s.output="One last test!")),o>=5&&o<15&&(i.outing={kind:"snack",id:"snack-"+Math.floor(t/40)}),o>=10&&o<14&&(r.state="thinking",r.summary="Try mobile too\u2026"),o>=14&&o<18&&(r.state="done",r.output="Tests passed!"),o>=18&&o<27){for(let a of[e,s,r])a.meeting="review";o>=21&&o<24&&(s.output="All set?"),o>=24&&(r.output="Let's ship!")}o>=24&&o<35&&(i.outing={kind:"water",id:"water-"+Math.floor(t/40)}),o>=30&&o<33&&(e.output="It's live!"),o>=32&&o<38&&(e.talkingTo=s.id,o>=35&&(e.output="Nice work!"))}var dr={kitty:{outfit:"Overalls",color:"Sky",hat:"Kitty ears",accessory:"Glasses"},winter:{outfit:"Hoodie",color:"Mint",hat:"Beanie",accessory:"Scarf"},studio:{outfit:"Cardigan",color:"Grape",hat:"Headphones",accessory:"Bow tie"},royal:{outfit:"Sailor",color:"Ink",hat:"Crown",accessory:"None"}};var _t=n=>document.querySelector(n),Ln=_t("#world"),Gt=_t("dialog"),en=_t("section"),op={talk:"M9 3H15V14H9ZM5 10V15H7V17H17V15H19V10M12 17V21M8 21H16",agents:"M3 7h3V4h3v3h5V4h3v3h3v12H3z M7 12v2m8-2v2m-5 2h2",inbox:"M2 5h19v14H2z M2 6l9.5 7L21 6",activity:"M3 3h17v18H3z M7 8h9m-9 4h9m-9 4h5",settings:"M10 2h4v3l2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1v3h-4v-3l-2-1-3 1-2-4 2-2v-2L3 9l2-4 3 1 2-1z M9 10h6v5H9z",sound:"M3 9h4l5-5v16l-5-5H3z M16 10l5 5m0-5-5 5",on:"M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6m3-9q6 6 0 12",board:"M3 5H21V21H3ZM10 2H14V8H10ZM7 12H17M7 16H14",design:"M3 3H17V10H3ZM17 6H21V13H12V16M10 16H14V22H10Z",studio:"M2 10H5V7H8V4H16V7H19V10H22V12H20V21H4V12H2ZM10 21V14H14V21",tea:"M4 9H18V16H16V19H6V16H4ZM18 10H22V15H18M2 21H20M8 6V2M13 6V2",arcade:"M3 5H21V14H19V17H15V20H9V17H5V14H3ZM8 9V13M16 9V13M6 11H10",seaside:"M2 16H22V18H19V21H5V18H2ZM12 2V13H4V11H6V8H8V5H10V2ZM16 7V13H21V11H19V9H17",fit:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"};function fo(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+op[n]+'" fill="'+({board:"#ffdd76",design:"#ff9cae",studio:"#ffac8b",tea:"#9ade9b",arcade:"#d09aff",seaside:"#76d7ff",agents:"#9ce0cc",inbox:"#ff9cae",activity:"#c4affb"}[n]||"none")+'" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/></svg>'}for(let n of Object.keys(op))_t("#"+n)&&_t("#"+n).insertAdjacentHTML("afterbegin",fo(n));var xv=[["Orca","Build the landing page",68,"working"],["OpenCode","Choose a launch illustration",42,"help","Sunrise or starry sky?"],["Pi","Plan the next release",24,"thinking"],["Claude Code","Run the browser tests",94,"working"]],dt=[],Hi=[],Ft=null,Jh=0,pi=0,lo=matchMedia("(prefers-reduced-motion: reduce)").matches,an=!1,ys=[],Ms=new Map;function _v(n){let t=document.createElement("button"),e=document.createElement("button");return t.className="tag",e.hidden=!0,t.innerHTML="<i></i><span></span>",e.onpointerenter=()=>t.classList.add("reveal"),e.onpointerleave=()=>t.classList.remove("reveal"),t.onclick=()=>ou(n),e.onclick=()=>{let i=dt[n];i&&Ms.get(i.id)?.direct&&Pn(i)?di(i.id):mr(n)},_t("#labels").append(t,e),{tag:t,bubble:e}}var ap=[["Header is ready!","Links are wired up.","Mobile layout fits!"],["Drawing the sky\u2026","Colors are in!","Artwork exported."],["What ships first?","Sorting the wishlist\u2026","Drafted a roadmap!"],["12 tests passed!","Checking Firefox\u2026","No broken links!"]];function yv(n){return n.question?n.question:n.state==="thinking"&&n.summary?n.summary:n.output||n.summary||n.task}var eu=n=>n.progress==null?"":n.progress+"%";function gn(){Au(Ft?.url||(Ue?"showcase":"demo")),ve.update(dt);let n=dt.filter(i=>i.parentId==null).length;for(;ys.length<n;)ys.push(_v(ys.length));let t=new Set(dt.map(i=>i.id));for(let i of Ms.keys())t.has(i)||Ms.delete(i);ys.forEach(({tag:i,bubble:s},r)=>{let o=dt[r]?.parentId==null?dt[r]:null;if(i.hidden=!o,!o){s.hidden=!0;return}let a=dt.filter(h=>h.parentId===o.id);i.querySelector("span").textContent=o.name+(a.length?" +"+a.length:""),i.querySelector("i").dataset.state=o.state,i.setAttribute("aria-label",[o.name,o.state,eu(o)].filter(Boolean).join(" \xB7 "));let c=kd(Ms.get(o.id),o,pi);Ms.set(o.id,c),ys[r].message=c;let l=c.text||"";if((s.title!==l||s.dataset.type!==(c.type||""))&&(s.className="bubble "+(c.type||""),s.dataset.type=c.type||"",s.title=l,s.replaceChildren(),l)){let h=tt("span",l,s);h.setAttribute("aria-hidden","true"),tt("em","",h)}s.setAttribute("aria-label",(o.question?"Answer ":"Inspect ")+o.name+" \xB7 "+l)}),_t("#empty").hidden=!Ft||dt.length>0,_t("#agents strong").textContent=dt.length;let e=_t("#inbox strong");e.textContent=dt.filter(i=>i.question||ve.pending(i)).length,e.hidden=e.textContent==="0",_t("#connect span").textContent=Ft?Ft.status:"Demo office",_t("#connect i").dataset.state=Ft?.status==="Offline"?"offline":"working"}var Rn=[];function po(n,t=!0){if(JSON.stringify(Rn)===JSON.stringify(n))return;let e=t&&n.length&&n[0].id!==Rn[0]?.id;Rn=n;let i=e?dt.findIndex(r=>r.id===Rn[0].agentId):-1;Zd(Rn.length,e&&!lo,i);let s=_t("#board");s.title="Bulletin board \xB7 "+Rn.length,e?(s.classList.add("unread"),fi(Rn[0].author+" pinned a note.")):(!t||!Rn.length)&&s.classList.remove("unread"),Gt.open&&Gt.classList.contains("bulletin")&&cp()}function Kh(n,t){po([vr(n,t),...Rn.slice(0,29)])}function cp(){_t("#board").classList.remove("unread");let n=_t(".pinboard"),t=Gt.scrollTop,e=Gt.scrollHeight;n.replaceChildren(),Rn.length||(tt("p","No notes yet. Use \u201CPin reply\u201D in a local chat or ask a connected agent to post a note.",n).className="blank-board");for(let i of Rn){let s=tt("article","",n);i.text.length>150&&(s.className="wide"),tt("h3",i.author,s),tt("p",i.text,s).dir="auto";let r=tt("time",new Date(i.created).toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),s);r.dateTime=new Date(i.created).toISOString()}t>0&&(Gt.scrollTop=t+Gt.scrollHeight-e)}function nu(){cn("Bulletin board",'<div class="pinboard"></div>'),Gt.classList.add("bulletin"),cp()}_t("#board").onclick=nu;function lp(n){let t=tt("label","",n);t.className="context-choice pin-choice";let e=tt("input","",t);return e.type="checkbox",t.append("Pin reply to bulletin board"),e}var hp;function up(){Ft=null,Yh(),Ms.clear(),ve.clear(),pi=0,Jh=0,an=!1,dt=xv.map(([n,t,e,i,s],r)=>({id:r,name:n,task:t,progress:e,state:i,question:s,summary:i==="thinking"?ap[r][0]:void 0})),Hi=[],dt.push({id:4,parentId:0,name:"Orca \xB7 1",harness:"Orca",task:"Check the mobile layout",progress:61,state:"working",output:"The buttons fit on a phone!"},{id:5,parentId:0,name:"Orca \xB7 2",harness:"Orca",task:"Review colors",progress:35,state:"thinking",summary:"Comparing two shades of plum."}),po([vr(dt[2],"Release plan is on the desk. I saved the first review slot for the new artwork.",12e4),vr(dt[4],"The buttons fit on a phone! I\u2019ll check the landscape layout next.",36e4),vr(dt[0],"The header is in place. OpenCode, could you send over the sky illustration?",54e4)],!1),hp=Ud(dt,fi),dt.forEach(n=>fi(n.name+" \xB7 "+(n.question||n.task))),gn()}function fi(n){Hi.unshift({msg:n,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}),Hi.length=Math.min(Hi.length,80)}up();function vv(){let n=Math.floor(pi);if(n!==Jh){if(Jh=n,Ue){np(dt,n),gn();return}hp(n);for(let t of dt)t.managed&&t.due<=pi&&(t.state="done",t.output=t.environment?"Demo \xB7 "+dt.filter(e=>e.parentId==null).length+" occupied cubicles, with snacks and water in the kitchen on the right.":"Demo reply \xB7 "+t.harness+" received prompt "+(t.history.length+1)+".",t.personalize&&(!t.look||Math.random()<.35)&&Dd(t),t.pin&&Kh(t,t.output),t.history.push({prompt:t.task,answer:t.output}),delete t.due,fi(t.name+" \xB7 "+t.output));if(n%6===0&&dt.forEach((t,e)=>{if(!(ve.pending(t)||t.managed||t.parentId!=null||t.meeting||t.question||t.outing||t.talkingTo!=null||dt.some(i=>i.talkingTo===e))){if(Math.floor(n/6)%4===e){let i=t.state==="thinking"?"summary":"output";t[i]=ap[e][Math.floor(n/24)%3]}t.state==="done"?(t.state="thinking",t.progress=0):t.state==="thinking"&&(e!==2||n%24===0)?t.state="working":t.state==="working"&&(t.progress=Math.min(100,t.progress+3),t.progress===100&&(t.state="done",t.output="All done!",fi(t.name+" finished "+t.task),Kh(t,["The landing page is ready for review. All the links are wired up.","The launch illustration is ready. Look for the new sky in the header!","The release roadmap is ready for review.","All 12 browser tests passed. I checked the links on mobile too."][e])))}}),n%55===0&&!dt.some(t=>t.question)){let t=dt.find(e=>e.parentId==null&&!e.managed&&!ve.pending(e)&&!e.outing&&!e.meeting&&e.talkingTo==null&&!dt.some(i=>i.talkingTo===e.id));if(!t){gn(),Pe?.();return}t.question="Which browser should I check next?",t.state="help",fi(t.name+" \xB7 "+t.question),xr()}gn(),Pe?.()}}var Zh=0,qa=!1,ho=Ue&&location.hash==="#wardrobe",$h=Ue&&location.hash==="#rooms",jh="kitty";function Ya(n){ho?Wh(dt[2],dr[jh],.3+pi*Math.PI/4):ep(dt,pi,n,ys,lo,!Ft)}function fp(n){parent.postMessage(n,location.origin==="null"?"*":location.origin)}Ue&&(dt[2].look=dr.kitty,document.body.classList.add("preview"),ho&&(document.body.style.background="transparent"),($h||ho)&&(_t("#labels").hidden=!0),$h&&so("arcade"),window.addEventListener("message",n=>{if(n.source!==parent||typeof n.data?.playOffice!="boolean")return;an=!n.data.playOffice;let{room:t,outfit:e}=n.data;$h&&Object.hasOwn(xi,t)&&io()!==t&&(so(t),an&&Ya(0)),ho&&Object.hasOwn(dr,e)&&jh!==e&&(jh=e,pi=0,an&&Ya(0)),document.body.classList.toggle("still",an)}),window.addEventListener("resize",()=>{an&&Ya(0)}),Ln.addEventListener("webglcontextlost",()=>fp("office-lost")),Ln.addEventListener("webglcontextrestored",()=>{qa=!1}));function dp(n){if(requestAnimationFrame(dp),Ue&&qa&&an||n-Zh<(Ue?49:33))return;let t=Math.min(.1,(n-Zh)/1e3);Zh=n,an||(pi+=t,!Ft&&!ho&&vv()),Ya(an?0:t),Ue&&!qa&&(qa=!0,fp("office-ready"))}requestAnimationFrame(dp);var tn=null,uo;function pp(n){zh(n),n==="Clock"&&bs(new Date().toLocaleString([],{weekday:"long",hour:"numeric",minute:"2-digit"})),xr()}function mp(n){Hh(n),xr()}Ln.oncontextmenu=n=>n.preventDefault();Ln.onpointerdown=n=>{tn={x:n.clientX,y:n.clientY,moved:!1},Ln.setPointerCapture(n.pointerId),clearTimeout(uo);let t=dt[Wa(n.clientX,n.clientY)];t&&(uo=setTimeout(()=>{!tn||tn.moved||Gt.open||(tn.petted=!0,mp(t))},450))};var vs=tt("div","",document.body);vs.id="miniTip";vs.hidden=!0;function iu(n,t){ys.forEach(({tag:s},r)=>s.classList.toggle("reveal",r===n));let e=dt[n],i=typeof n=="string";vs.hidden=!i&&e?.parentId==null,vs.hidden||(vs.textContent=n==="Clock"?new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):i?n:e.name,vs.style.left=Math.max(95,Math.min(innerWidth-95,t.clientX))+"px",vs.style.top=t.clientY-18+"px")}Ln.onpointerleave=()=>iu(-1);Ln.onpointermove=n=>{if(!tn){let i=Wa(n.clientX,n.clientY),s=dt[i];iu(i,n),Ln.style.cursor=s||typeof i=="string"?"pointer":"grab";return}let t=n.clientX-tn.x,e=n.clientY-tn.y;!tn.moved&&Math.hypot(t,e)<4||(clearTimeout(uo),tn={x:n.clientX,y:n.clientY,moved:!0},ui(1,t,e))};Ln.onpointercancel=()=>{clearTimeout(uo),tn=null};Ln.onpointerup=n=>{if(clearTimeout(uo),tn&&!tn.moved&&!tn.petted){let t=Wa(n.clientX,n.clientY);typeof t=="string"?(iu(-1),t==="Bulletin board"?nu():pp(t)):t>=0&&dt[t]&&ou(t)}tn=null};Ln.onwheel=n=>{n.preventDefault(),ui(n.deltaY>0?.92:1.09)};_t("#plus").onclick=()=>ui(1.2);_t("#minus").onclick=()=>ui(.83333);_t("#fit").onclick=()=>ui(0);var Vi,pr=!1;function xr(){if(!pr)return;let n=Vi.createOscillator(),t=Vi.createGain();n.type="sine",n.frequency.value=640,n.frequency.exponentialRampToValueAtTime(960,Vi.currentTime+.075),t.gain.value=.065,t.gain.exponentialRampToValueAtTime(1e-4,Vi.currentTime+.17),n.connect(t).connect(Vi.destination),n.start(),n.stop(Vi.currentTime+.18)}_t("#sound").onclick=()=>{Vi??=new AudioContext,Vi.resume(),pr=!pr,_t("#sound").innerHTML=fo(pr?"on":"sound"),_t("#sound").title=pr?"Mute sounds":"Enable sounds",_t("#sound").setAttribute("aria-label",_t("#sound").title),xr()};var ip,Pe;function bs(n){clearTimeout(ip),_t("#toast").textContent=n,ip=setTimeout(()=>_t("#toast").textContent="",3600)}function cn(n,t=""){Gt.classList.remove("design-picker","bulletin","setup-tour","inspector"),Pe=null,mo(),en.innerHTML="<h2></h2>"+t,_t("h2").textContent=n,Gt.setAttribute("aria-label",n),Gt.open||Gt.showModal(),Gt.scrollTop=0}_t("#close").onclick=()=>Gt.close();Gt.onclick=n=>{if(n.target!==Gt)return;let t=Gt.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&Gt.close()};Gt.onclose=()=>{Gt.open||(Gt.classList.contains("setup-tour")&&Ka(),Gt.classList.remove("design-picker","bulletin","setup-tour","inspector"),Pe=null,mo(),en.replaceChildren())};function tt(n,t,e=en){let i=document.createElement(n);return i.textContent=t,e.append(i),i}var In=new Xa(window),Qh;function mo(){In.stop(),Qh?.()}document.addEventListener("visibilitychange",()=>{document.hidden&&mo()});window.addEventListener("pagehide",mo);Gt.addEventListener("cancel",mo);function Te(n,t,e,i=""){let s=tt("button",t,n);return s.type="button",s.className=i,s.onclick=e,s}function su(n,t,e){let i=tt("div","",t);i.className="mic-bar";let s=tt("small","",t);s.className="voice-status",s.role="status";let r=()=>Gt.open&&n.isConnected&&!document.hidden,o=Te(i,"Dictate",()=>h(!1),"mic");o.insertAdjacentHTML("afterbegin",fo("talk"));let a=e&&Te(i,"Voice mode",()=>h(!0),"voice-mode"),c=tt("small","",t);c.className="mic-note",c.textContent=In.available?(a&&!In.duplex?"Spoken replies unavailable. ":"")+"Your browser may process speech online."+(a&&In.duplex?" Voice mode sends each utterance and reads replies aloud.":""):"Speech input unavailable here. Type or use a browser with speech recognition.";function l(f=!1){o.disabled=f||!In.available,a&&(a.disabled=f||!In.duplex)}function h(f){if(In.finish){In.stop();return}if(n.readOnly)return;if(f&&n.value.trim()){s.textContent="Send or clear your draft first.";return}let u=f?a:o,m=u.innerHTML;n.readOnly=!0,a&&Pe?.(),l(!0),u.disabled=!1,u.classList.add("recording"),u.textContent=f?"End voice":"Cancel mic",In.start({active:r,submit:f?e:null,status(g,x){if(g==="Draft"){let p=[n.value.trim(),x].filter(Boolean).join(" ");if(p.length>n.maxLength){s.textContent="Draft too long. Try a shorter phrase.";return}n.value=p,n.focus()}else s.textContent=g+"\u2026"+(x?" "+x:"")},finish(g){u.innerHTML=m,u.classList.remove("recording"),n.readOnly=!1,s.textContent=g,l(),Pe?.()}})}return l(),f=>{n.readOnly||l(f)}}function Pn(n){return n&&!n.closed&&(!Ft||Ft.local&&n.managed||n.messages===!0)}function ru(n){if(!n.managed)return n.conversation||[];let t=n.history||[];return Un(n)?[...t,{prompt:n.task}]:t}function tu(n){return n.managed?Un(n):!!n.conversation?.length&&!n.conversation.at(-1).answer}var Mv=0;function bv(n,t,e){let i="chat-"+ ++Mv;return n.managed?(xp(n.id,null,t,!1,e),n.completionId=i):(n.conversation=[...(n.conversation||[]).slice(-7),{messageId:i,prompt:t}],setTimeout(()=>{if(Ft||!dt.includes(n))return;let s=n.conversation.at(-1);s.messageId===i&&(s.answer=/^(hi|hey|hello)\b/i.test(t)?"Hello! I\u2019m "+n.name+". How can I help?":"I\u2019m "+n.name+". My task is to "+n.task.replace(/^./,r=>r.toLowerCase())+".",e&&Kh(n,s.answer),gn(),Pe?.())},850)),{messageId:i}}function ou(n){let t=dt[n];if(!t||t.question||ve.pending(t))return mr(n);di(t.id)}function au(n,t){Gt.classList.add("inspector");let e=tt("div","");e.className="inspector-tabs",e.role="group",e.setAttribute("aria-label","Agent views"),_t("h2").after(e);for(let[i,s]of[["Chat",()=>di(n.id)],["Terminal",()=>Sv(n.id)],["Details",()=>mr(dt.findIndex(r=>r.id===n.id))]]){let r=Te(e,i,s);r.setAttribute("aria-pressed",String(i===t)),i===t&&(r.onclick=null)}}async function gp(n,t,e,i=!1){if(Ft!==t||!Pn(n))throw Error("This agent is unavailable.");if(!t)return bv(n,e,i);let s=await Ve(t,n.managed?"prompt":"message",{id:n.id,prompt:e,...i?{pin:!0}:{}});return t===Ft&&await gr(t),s}function Sv(n){let t=Ft,e=()=>Ft===t&&dt.find(r=>r.id===n),i=e();if(!i)return Gi(!1);cn(i.name),au(i,"Terminal");let s=Eu({section:en,append:tt,action:Te,current:e,conversation:ru,writable:Pn,busy:tu,deliver:gp,link:t});Pe=()=>e()?s():Gi(!1)}function sp(n,t){let e=ru(t);n.replaceChildren(),e.length||(tt("p",t.task,n),t.summary&&tt("p",t.summary,n),t.output&&tt("p",t.output,n));for(let i of e)tt("p",i.prompt,n).className="mine",tt("p",i.answer||"Waiting for "+t.name+"\u2026",n);t.failure&&tt("p",t.failure,n),n.scrollTop=n.scrollHeight}function di(n){let t=Ft,e=dt.filter(Pn),i=n==null?e[0]:dt.find(E=>E.id===n);if(!i&&n!=null)return Gi(!1);if(cn(i?.name||"Talk to an agent"),!i){tt("p","No agents can receive messages here yet. Detected sessions are read only."),tt("p","Start a chat with an installed harness or connect an agent with a message inbox."),Te(en,"Start a harness",()=>_t("#create").click(),"primary"),Pe=()=>{dt.some(Pn)&&di()};return}if(au(i,"Chat"),!Pn(i)){let E=tt("div","");E.className="chat-log",E.role="log",tt("p","Read-only session. This agent has no connected inbox."),t?.local&&Te(en,"Start a harness",()=>_t("#create").click(),"primary"),Pe=()=>{let A=dt.find(b=>b.id===n);if(!A||Ft!==t)return Gi(!1);if(Pn(A))return di(n);sp(E,A)},Pe();return}let s=tt("select","");s.setAttribute("aria-label","Message recipient");function r(){let E=dt.filter(Pn),A=E.findIndex(b=>b.id===i.id);s.replaceChildren(...E.map(b=>new Option(b.name+(b.parentId!=null?" \xB7 mini":""),String(b.id)))),s.selectedIndex=A,s.onchange=()=>di(E[s.selectedIndex].id)}r();let o=tt("div","");o.className="chat-log",o.role="log";let a=tt("form","");a.className="chat-form";let c=tt("textarea","",a);c.rows=2,c.maxLength=4e3,c.placeholder="Message "+i.name+"\u2026",c.setAttribute("aria-label","Message");let l=tt("button","Send",a);l.className="primary";let h=!t||i.managed?lp(en):null,f=tt("small","");f.role="alert";let u=!1,m,g,x=()=>dt.find(E=>E.id===i.id),p=()=>Gt.open&&c.isConnected&&Ft===t&&Pn(x());function d(E,A){let b=m;b&&(clearTimeout(b.timer),Qh=m=null,E?b.reject(new Error(E)):b.resolve(A))}async function v(E,A){if(!p()||u||tu(x()))throw Error("Wait for this agent to reply.");if(!E||E.length>4e3)throw Error("Send a message of up to 4,000 characters.");let b=In.epoch;u=!0,_(),f.textContent="";try{let R=await gp(x(),t,E,h?.checked);if(h&&(h.checked=!1),!p())return;if(A||(c.value=""),A&&b===In.epoch){if(typeof R.messageId!="string")throw Error("Sent. This bridge cannot match voice replies.");return new Promise((y,M)=>{m={id:R.messageId,resolve:y,reject:M,timer:setTimeout(()=>d("Still waiting. Check this chat later."),19e4)},Qh=()=>d("Stopped")})}}finally{u=!1,p()&&_()}}let S=su(c,en,E=>v(E,!0));tt("small",t?i.managed?"Uses the configured provider. Usage may cost money.":"Messages go to the connected agent\u2019s inbox.":"Demo \xB7 simulated replies.");function _(){let E=x();if(!p()){c.isConnected&&Gt.open&&A(!1);return}let A=dt.filter(Pn);(s.options.length!==A.length||Array.from(s.options).some((M,I)=>M.value!==String(A[I]?.id)))&&r();let b=ru(E),R=JSON.stringify([b,E.failure,E.output,E.summary,E.task]);g!==R&&(g=R,sp(o,E));let y=u||tu(E);if(h&&(h.disabled=y),S(y),l.disabled=y||c.readOnly,!!m)if(E.managed)E.completionId===m.id&&!Un(E)&&d(E.failure,E.output);else{let M=b.find(I=>I.messageId===m.id)?.answer;M&&d(null,M)}}a.onsubmit=async E=>{if(E.preventDefault(),!(c.readOnly||l.disabled||!c.value.trim()))try{await v(c.value.trim(),!1)}catch(A){f.textContent=A.message}},c.onkeydown=E=>{E.key==="Enter"&&!E.shiftKey&&!E.isComposing&&(E.preventDefault(),a.requestSubmit())},Pe=_,_()}_t("#talk").onclick=()=>di();var rp=0;function xp(n,t,e,i,s,r){let o=dt.find(a=>a.id===n);o||(o={id:"sample-"+ ++rp,name:br(t)+" "+rp,harness:t,managed:!0,history:[],progress:null},dt.splice(dt.filter(a=>a.parentId==null).length,0,o),Xh([o])),o.personalize=r??o.personalize??!0,o.pin=s,o.environment=i,o.task=e,o.state="thinking",o.output="",o.due=pi+(n==null?5:2),an=!1,gn()}function _p(n){let t=tt("form","");t.className="composer";let e=Ft,i;if(!n){let S=tt("label","Harness",t);i=tt("select","",S),i.name="harness",i.disabled=!0}let s=tt("label",n?"Follow-up prompt":"First prompt",t),r=tt("textarea","",s);r.placeholder=n?"Ask another question\u2026":"Suggest three names for a tiny moon base.",r.rows=3,r.required=!0,r.maxLength=4e3,su(r,t);let o=tt("small",e?Ja(n?.launchMode||"chat")+" Provider fees may apply.":"Simulated replies only.",t),a=tt("label","",t);a.className="context-choice";let c=tt("input","",a);c.type="checkbox",a.append("Include office layout, desk and team counts");let l=tt("label","",t);l.className="context-choice";let h=tt("input","",l);h.type="checkbox",h.name="personalize",h.checked=n?.personalize??!0,l.append("Let agent choose clothes and desk decor");let f=lp(t);if(!e){let S=tt("a","Run real agents locally \u2197",o);S.href="https://github.com/gabecodez/pipshift#start-your-office",S.target="_blank",S.rel="noopener"}let u=tt("p","",t);u.role="alert";let m=tt("button",n?"Send prompt":e?"Create agent":"Create demo agent",t);m.className="primary";let g=!!n,x=!1;function p(S){m.disabled=!g||x||Un(S),n&&(m.textContent=Un(S)?"Waiting for reply\u2026":"Send prompt"),d&&(d.disabled=m.disabled),i&&g&&(i.disabled=x)}n||(r.required=!1,r.placeholder="Optional \xB7 Leave blank for a short hello",m.textContent=e?"Start harness":"Start demo harness",o.prepend("A blank prompt sends a greeting request. "));let d=n?tt("button","Close desk",t):null;d&&(d.type="button",d.className="close-desk",d.onclick=async()=>{x=!0,p(n);try{e?(await Ve(e,"dismiss",{id:n.id}),ve.acknowledge(n),gr(e)):(ve.acknowledge(n),Pe=null,Za(dt.filter(S=>S!==n))),Gt.close()}catch(S){u.textContent=S.message,x=!1,p(n)}}),p(n);let v;return n||(v=vu({select:i,form:t,input:r,submit:m,note:o,error:u,link:e,append:tt,setReady(S){g=S,p()}}),r.focus()),t.onsubmit=async S=>{S.preventDefault();let _=r.value.trim()||(n?"":"Say hello and tell me you are ready in one short sentence.");if(!(r.readOnly||m.disabled||!_)){x=!0,p(n);try{if(v?.app){let E=await v.open();t.isConnected&&Gt.close(),bs(E.notice);return}e?(await Ve(e,n?"prompt":"create",{...n?{id:n.id}:{harness:i.value},prompt:_,environment:c.checked,pin:f.checked,personalize:h.checked}),gr(e)):xp(n?.id,i?.value,_,c.checked,f.checked,h.checked),t.isConnected&&Gt.close(),bs(n?"Prompt sent":"Desk added \xB7 Select the agent to follow up")}catch(E){x=!1,p(n),u.textContent=E.message}}},p}_t("#create").onclick=()=>{if(cn("Start a harness"),Ft&&!Ft.local){tt("p","Create agents from your local office.");let n=tt("a","Open local office \u2197");n.href="http://127.0.0.1:8765/";return}_p()};function Gi(n){cn(n?"Inbox":"Agents");let t=new Map,e=tt("p",n?"All caught up!":"Waiting for an agent to check in.");Pe=()=>{let i=dt.filter(s=>!n||s.question||ve.pending(s));e.hidden=i.length>0;for(let[s,r]of t)i.some(o=>o.id===s)||(r.remove(),t.delete(s));for(let s of i){let r=t.get(s.id);r||(r=tt("button",""),r.className="row",r.innerHTML="<i></i><span></span><small></small>",r.onclick=()=>(n?mr:ou)(dt.findIndex(o=>o.id===s.id)),t.set(s.id,r)),r.querySelector("i").dataset.state=s.state,r.querySelector("span").textContent=(s.parentId!=null?"\u21B3 "+dt.find(o=>o.id===s.parentId)?.name+" / ":"")+s.name+" \xB7 "+(ve.pending(s)?"Task finished":n?s.question:s.state),r.querySelector("small").textContent=ve.pending(s)?"Review \u203A":n?"Reply \u203A":eu(s)}},Pe()}_t("#agents").onclick=()=>Gi(!1);_t("#inbox").onclick=()=>Gi(!0);_t("#activity").onclick=()=>{cn("Activity"),Hi.length||tt("p","No activity yet."),Hi.forEach(n=>{tt("small",n.time),tt("p",n.msg)})};function yp(n,t=Tr(n)){cn("Wardrobe");let e={...t},i=.3,s=tt("div","");s.className="fitting";let r=tt("canvas","",s);r.width=r.height=152,r.setAttribute("aria-label",n.name+" outfit preview");let o=f=>{i+=f*Math.PI/4,Gh(r,n,e,i)};for(let f of[-1,1]){let u=Te(s,f===1?"\u203A":"\u2039",()=>o(f));u.setAttribute("aria-label",f===1?"Rotate right":"Rotate left"),f===-1&&s.prepend(u)}tt("small",n.name+(vo(n)?" \xB7 Agent chooses":" \xB7 Your saved outfit"));let a={};for(let[f,u]of[["outfit","Clothes"],["hat","Headwear"],["accessory","Accessory"]]){let m=tt("label",u);m.className="closet-row";let g=a[f]=tt("select","",m);g.name=f;for(let x of yo[f])g.add(new Option(x,x));g.onchange=()=>{e[f]=g.value,l()}}let c=tt("div","");c.className="swatches";for(let f of yo.color){let u=Te(c,"",()=>{e.color=f,l()});u.style.backgroundColor="#"+Sr[f].toString(16).padStart(6,"0"),u.setAttribute("aria-label",f),u.title=f}function l(){for(let[f,u]of Object.entries(a))u.value=e[f];for(let f of c.children)f.setAttribute("aria-pressed",f.title===e.color);Gh(r,n,e,i)}let h=tt("div","");h.className="agent-actions",Te(h,"Reset",()=>{Object.assign(e,wr()),l()}),Te(h,"Wear it",()=>{let f=ic(n,e);Gt.close(),Hh(n),bs(f?"Outfit saved":"Outfit applied for this tab only")},"primary"),vo(n)||Te(en,"Let agent choose again",()=>{let f=ic(n,null);Gt.close(),bs(f?"Following the agent\u2019s outfit choices":"Following agent choices for this tab")},"auto-outfit"),l()}function mr(n){let t=dt[n];if(!t)return Gi(!1);cn(t.name,'<small></small><p></p><progress max="100"></progress>'),au(t,"Details");let e=tt("div","");e.className="agent-actions",Pn(t)?Te(e,"Message",()=>di(t.id),"message-agent"):t.detected&&Ft?.local&&Te(e,"New chat",()=>_t("#create").click()),Te(e,"Pet",()=>{Gt.close(),mp(t)},"pet-agent"),Te(e,"Outfit",()=>yp(dt.find(p=>p.id===t.id)||t),"edit-outfit");let i=tt("pre","");i.className="desk-terminal",i.setAttribute("aria-label","Terminal preview");let s=tt("small",""),r=tt("p",""),o=tt("div",""),a=t.managed&&!t.closed&&(!Ft||Ft.local),c=tt("button","Acknowledge",en);c.className="primary acknowledge",c.onclick=()=>{let p=dt.find(d=>d.id===t.id);!p||!ve.pending(p)||(ve.acknowledge(p),Pe=null,Gt.close(),p.closed?Za(dt.filter(d=>d.id!==p.id)):(!Ft&&!p.managed&&(p.state="thinking",p.progress=0,delete p.output),gn()))};let l=tt("details","");l.hidden=!0;let h,f=()=>{n=dt.findIndex(E=>E.id===t.id);let p=dt[n];if(!p||p.id!==t.id)return Gi(!1);if(c.hidden=!ve.pending(p),c.textContent=p.closed?"Acknowledge & say goodbye":"Acknowledge",t.closed!==p.closed||t.question!==p.question||t.requestId!==p.requestId)return mr(n);let d=dt.filter(E=>E.parentId===t.id||E.id===t.parentId);o.replaceChildren(),d.length&&tt("small",t.parentId==null?"Subagents":"Project manager",o);for(let E of d){let A=tt("button",E.name+" \xB7 "+(E.question||E.state),o);A.className="row",A.onclick=()=>mr(dt.indexOf(E))}let v=dt.find(E=>E.id===p.talkingTo||E.talkingTo===p.id);if(_t("section small").textContent=[p.meeting?"Group discussion":v?"Chatting with "+v.name:p.state,eu(p),p.detected?"Local \xB7 read only":Ft?"Connected office":"Demo"].filter(Boolean).join(" \xB7 "),_t("section p").textContent=p.task,i.textContent=qi(p.terminal),i.hidden=!i.textContent,a){h(p);let E=p.history.slice(0,p.output?-1:void 0);if(E.length&&l.childElementCount!==1+2*E.length){l.replaceChildren(),tt("summary","Earlier turns \xB7 "+E.length,l);for(let A of E)tt("p",A.prompt,l),tt("p",A.answer,l);l.hidden=!1}}let S=Tr(p);s.textContent=[vo(p)?p.look?"Agent\u2019s pick":"Default outfit":"Your pick",S.outfit==="Original"?"Original":S.color+" "+S.outfit,S.hat,S.accessory].filter(E=>E!=="None").join(" \xB7 ");let _=Pa(p);r.hidden=p.parentId!=null,r.textContent=[_.color+" cubicle",_.mug+" mug",_.item==="none"?"":_.item].filter(Boolean).join(" \xB7 "),p.host!=null&&(r.textContent+=" \u2014 review led by "+(dt.find(E=>E.id===p.host)?.name||"teammate")),_t("progress").hidden=p.progress==null,_t("progress").value=p.progress??0;for(let E of["output","summary"]){let A=_t("."+E),b=E==="output"&&a&&p.failure||p[E];A.hidden=!b,A.textContent=b||""}};if(tt("p","").className="summary",tt("p","").className="output",en.append(c),a&&(h=_p(t)),f(),Pe=f,t.answer&&tt("p","Your reply \xB7 "+t.answer),!t.question)return;let u=tt("form","");tt("p",t.question,u);let m=tt("textarea","",u);m.placeholder="Type your reply\u2026",m.setAttribute("aria-label","Reply"),m.maxLength=1500,su(m,u),m.required=!0,m.focus();let g=tt("button","Send reply",u);g.className="primary";let x=tt("p","",u);x.role="alert",u.onsubmit=async p=>{p.preventDefault();let d=m.value.trim();if(m.readOnly||!d||g.disabled)return;g.disabled=!0;let v=Ft;try{if(v){if(await Ve(v,"reply",{id:t.id,requestId:t.requestId,answer:d}),Ft!==v)return}else t.answer=d,t.output="Got it, thanks!",delete t.question,t.state="thinking",t.progress=Math.min(100,t.progress+5);fi("You answered "+t.name+" \xB7 "+d),u.isConnected&&Gt.close(),xr(),bs("Reply sent to "+t.name),v?gr(v):gn()}catch(S){x.textContent="Reply failed. "+S.message,g.disabled=!1}}}function vp(n){let t=tt("div","");t.className="designs";function e(){for(let i of t.children)i.setAttribute("aria-pressed",String(i.dataset.design===io()))}for(let[i,s]of Object.entries(xi)){let r=Te(t,s.name,()=>{r.focus(),so(i),e(),n(Iu(i))});r.dataset.design=i,r.insertAdjacentHTML("afterbegin",fo(i))}return e(),t}function cu(){cn("Office design"),Gt.classList.add("design-picker"),vp(t=>{_t("h2").textContent=t?"Office design":"Office design \xB7 This visit only"}).querySelector('[aria-pressed="true"]').focus()}_t("#design").onclick=cu;function Mp(){Su({panel:cn,append:tt,action:Te,section:en,link:Ft,roomChoices:vp})}_t("#settings").onclick=()=>{cn("Settings",'<label><input id="motion" type="checkbox">Reduce motion</label><br><label><input id="audio" type="checkbox">Sound effects</label><br><label id="pauseRow"><input id="pause" type="checkbox">Pause demo</label><p>Drag to pan. Scroll or use + and \u2212 to zoom. Select a coworker to message them or change their outfit. Press and hold a robot to pet it.</p><p>\u{1F7E2} Working\u3000\u{1F7E3} Thinking<br>\u{1F7E1} Active \xB7 no specific action reported<br>\u{1F534} Needs help\u3000\u{1F535} Done</p><a href="https://github.com/gabecodez/pipshift" target="_blank" rel="noopener">Source &amp; setup on GitHub \u2197</a>');let n=Te(en,"Office design \xB7 "+xi[io()].name,cu,"row");n.insertAdjacentHTML("afterbegin",fo("design")),_t("h2").after(n);let t=tt("details","");tt("summary","Explore office items",t);let e=tt("div","",t);e.className="item-actions",Te(e,"Bulletin board",nu);for(let i of Xd)Te(e,i,()=>{Gt.close(),pp(i)});n.after(t),n.before(Te(en,"Replay setup guide",Mp,"row")),_t("#motion").checked=lo,_t("#motion").onchange=i=>{lo=i.target.checked,document.body.classList.toggle("still",lo)},_t("#audio").checked=pr,_t("#audio").onchange=()=>_t("#sound").click(),_t("#pauseRow").hidden=!!Ft,_t("#pause").checked=an,_t("#pause").onchange=i=>an=i.target.checked};function Za(n){if(n=ve.retain(dt,n),JSON.stringify(n)===JSON.stringify(dt))return;let{departures:t,arrivals:e,updates:i}=Ld(dt,n);for(let{agent:s}of t)fi(s.name+" left the office.");t.length&&tp(t),Xh(e);for(let{agent:s,question:r}of i)r&&xr(),fi(s.name+" \xB7 "+yv(s)+(s.talkingTo?" \u2192 "+s.talkingTo:""));dt=n,gn(),Pe?.()}async function gr(n){let t=++n.seq;n.pending=!0;try{let e=await Ve(n,"agents");if(n!==Ft||n.seq!==t)return;n.status=n.local?"Local office":"Live office",po(e.notes,!!n.loaded),n.loaded=!0,Za(e.roster)}catch{if(n!==Ft||n.seq!==t)return;n.status="Offline"}n.pending=!1,gn()}setInterval(()=>{Ft&&!Ft.pending&&gr(Ft)},2500);_t("#connect").onclick=()=>{if(Ft){cn(Ft.status,'<p></p><small></small><button class="primary">Return to demo</button>'),_t("section p").textContent=Ft.local?"Watching supported local harnesses. Detected sessions are read only.":Ft.url,_t("section small").textContent=Ft.status==="Offline"?"Showing last known data. Retrying\u2026":"Updates every 2.5 seconds.",_t("section button").onclick=()=>{up(),Gt.close()};return}cn("Connect agents",'<p>Run python3 bridge.py serve and open the local office to detect active local harnesses. Or connect here with your bridge token.</p><form><label>Bridge URL<input required type="url" value="http://127.0.0.1:8765"></label><label>Bridge token<input type="password" required autocomplete="off" placeholder="Only use a Pipshift token"></label><button class="primary">Connect</button><p role="alert"></p></form><a href="https://github.com/gabecodez/pipshift#start-your-office" target="_blank" rel="noopener">Bridge setup \u2197</a>');let n=_t("form"),t=_t("form button");n.onsubmit=async e=>{e.preventDefault(),t.disabled=!0;try{let i={url:yu(n.elements[0].value),token:n.elements[1].value,status:"Live office",seq:0},s=await Ve(i,"agents");if(!n.isConnected||!Gt.open)return;Gt.close(),Ft=i,Hi=[],dt=[],Ms.clear(),ve.clear(),Yh(),an=!1,po(s.notes,!1),i.loaded=!0,Za(s.roster),gn(),s.roster.length||bs("Connected! Waiting for agents.")}catch(i){t.disabled=!1,_t("form p")?.replaceChildren("Could not connect. "+i.message)}}};if(!Ue&&location.search!=="?demo"&&location.origin==="http://127.0.0.1:8765")Ft={local:!0,url:location.origin,status:"Local office",seq:0},dt=[],Hi=[],po([],!1),gn(),gr(Ft);else if(!Ue){let n=dt.find(e=>e.name==="Pi"),t=location.hash.match(/^#wardrobe-(.+)$/)?.[1];location.hash==="#design"?cu():location.hash==="#talk"?di(n.id):t&&Object.hasOwn(dr,t)&&yp(n,dr[t])}!Ue&&!Gt.open&&bu()&&Mp();})();
