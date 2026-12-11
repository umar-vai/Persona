/* ================= QARD: accounts and the interest free loan pool =================
   Inlined into the app script by build.py (marker QARD). Needs the app helpers esc, $, toast,
   setView, drawOther, lang, view. Talks to the Worker API in worker/index.js.
   Persona only keeps a ledger. It never holds or sends money. */
const QT={en:{
 sQPool:'Pool',sQMine:'My requests',sQAcct:'Account',sQAdmin:'Admin',
 hPool:'Qard pool',pPool:'A shared pool for interest free loans. People give into it, people in need borrow from it, and every repayment goes back in. The number below is live.',
 avail:'Available to lend now',live:'LIVE',given:'Given into the pool',out:'Out on loan now',back:'Paid back so far',wait:'Requests waiting',
 inPool:'In the pool',onLoan:'On loan',
 rule:'How it works',rule1:'There is no interest. You pay back only what you took.',rule2:'You ask with a reason. An admin reads it and decides.',rule3:'When the money is released, the pool goes down at once. Every repayment makes it go up again.',rule4:'Persona only keeps the ledger. It never holds or sends money. The money moves outside the site and an admin records it here.',
 hReq:'Ask for a loan',pReq:'Tell us honestly why you need it. You can have one open request at a time.',
 fAmt:'Amount',fMonths:'Pay back within',fMonthsU:'months',fCat:'What is it for',fReason:'Your reason',fPayout:'How we can reach you (phone or bKash number)',fAdult:'I am 18 or older and I will pay back what I borrow.',
 send:'Send request',sent:'Request sent',
 cat:{education:'Education',health:'Health',work:'Work or business',family:'Family',home:'Home',other:'Other'},
 st:{pending:'Waiting for review',approved:'Approved, waiting for release',rejected:'Not approved',released:'Released',repaid:'Fully paid back',cancelled:'Cancelled'},
 recent:'Recent activity',none:'Nothing yet.',aDeposit:'Added to the pool',aRelease:'Released as a loan',aRepay:'Paid back',
 needSign:'Sign in to ask for a loan',needSignP:'Anyone can see the pool. To ask for a loan you need an account.',
 hMine:'My requests',pMine:'Your requests and loans, and how much you have paid back.',noReq:'You have not asked for anything yet.',cancel:'Cancel request',paid:'Paid back',owed:'Still to pay back',asked:'Asked',decided:'Decided',relOn:'Released',note:'Note from the admin',
 hAcct:'Your account',pAcct:'An account lets you ask for a loan and see your requests. We keep your name, email and picture from Google, and nothing else.',
 signGoogle:'Sign in with Google',signOut:'Sign out',signedAs:'Signed in as',member:'Member',admin:'Admin',
 noGoogle:'Google sign in is not set up on this site yet.',
 offline:'This part needs the live site. Open the site online to use accounts and the pool.',loading:'Loading the pool',retry:'Try again',
 hAdmin:'Admin',pAdmin:'Record money that came in, decide on requests, release money and record repayments. Every change updates the pool for everyone at once.',
 addPool:'Record money added to the pool',donor:'From (optional)',nt:'Note (optional)',record:'Record',
 queue:'Requests',approve:'Approve',reject:'Do not approve',release:'Release money',repay:'Record repayment',repAmt:'Amount paid back',
 confRel:'Release this loan now? Send the money first, outside the site. The pool will go down at once.',
 ledger:'Ledger',when:'When',what:'What',amt:'Amount',who:'Who',
 adults:'You must be 18 or older to ask for a loan.',reach:'Contact',email:'Email',
 devTitle:'Test sign in (this computer only)',devGo:'Sign in for testing',mths:'months',
 done:'Done',loginFirst:'Sign in to see your requests.',openOne:'You already have an open request or loan. Finish it first.'},
bn:{
 sQPool:'পুল',sQMine:'আমার আবেদন',sQAcct:'অ্যাকাউন্ট',sQAdmin:'অ্যাডমিন',
 hPool:'কর্জের পুল',pPool:'সুদ ছাড়া ধারের একটা যৌথ পুল। মানুষ এতে টাকা দেয়, প্রয়োজনে মানুষ এখান থেকে ধার নেয়, আর প্রতিটা ফেরত আবার পুলে ফিরে আসে। নিচের সংখ্যাটা সরাসরি বদলায়।',
 avail:'এখন ধার দেওয়ার মতো আছে',live:'সরাসরি',given:'পুলে জমা হয়েছে',out:'এখন ধারে আছে',back:'এ পর্যন্ত ফেরত এসেছে',wait:'অপেক্ষায় আবেদন',
 inPool:'পুলে আছে',onLoan:'ধারে আছে',
 rule:'কীভাবে চলে',rule1:'কোনো সুদ নেই। যা নিয়েছ শুধু তাই ফেরত দেবে।',rule2:'কারণ লিখে আবেদন করো। অ্যাডমিন পড়ে সিদ্ধান্ত নেন।',rule3:'টাকা ছাড়া হলে পুল থেকে সঙ্গে সঙ্গে কমে যায়। প্রতিটা ফেরতে আবার বাড়ে।',rule4:'Persona শুধু হিসাব রাখে। টাকা নিজে ধরে না বা পাঠায় না। টাকা সাইটের বাইরে লেনদেন হয়, অ্যাডমিন এখানে লিখে রাখেন।',
 hReq:'ধারের আবেদন',pReq:'কেন দরকার সৎভাবে লেখো। একসঙ্গে একটাই খোলা আবেদন থাকতে পারে।',
 fAmt:'পরিমাণ',fMonths:'ফেরত দেবে',fMonthsU:'মাসের মধ্যে',fCat:'কীসের জন্য',fReason:'তোমার কারণ',fPayout:'কীভাবে যোগাযোগ করব (ফোন বা বিকাশ নম্বর)',fAdult:'আমার বয়স ১৮ বা তার বেশি এবং যা নেব তা ফেরত দেব।',
 send:'আবেদন পাঠাও',sent:'আবেদন পাঠানো হয়েছে',
 cat:{education:'পড়াশোনা',health:'চিকিৎসা',work:'কাজ বা ব্যবসা',family:'পরিবার',home:'ঘর',other:'অন্য'},
 st:{pending:'দেখার অপেক্ষায়',approved:'অনুমোদিত, টাকা ছাড়ার অপেক্ষায়',rejected:'অনুমোদন হয়নি',released:'টাকা ছাড়া হয়েছে',repaid:'পুরো ফেরত দেওয়া হয়েছে',cancelled:'বাতিল'},
 recent:'সাম্প্রতিক লেনদেন',none:'এখনো কিছু নেই।',aDeposit:'পুলে যোগ হয়েছে',aRelease:'ধার হিসেবে ছাড়া হয়েছে',aRepay:'ফেরত এসেছে',
 needSign:'ধার চাইতে সাইন ইন করো',needSignP:'পুল সবাই দেখতে পারে। ধার চাইতে একটা অ্যাকাউন্ট লাগবে।',
 hMine:'আমার আবেদন',pMine:'তোমার আবেদন, ধার আর কতটা ফেরত দিয়েছ।',noReq:'তুমি এখনো কিছু চাওনি।',cancel:'আবেদন বাতিল করো',paid:'ফেরত দিয়েছ',owed:'ফেরত দিতে বাকি',asked:'আবেদন',decided:'সিদ্ধান্ত',relOn:'ছাড়া হয়েছে',note:'অ্যাডমিনের মন্তব্য',
 hAcct:'তোমার অ্যাকাউন্ট',pAcct:'অ্যাকাউন্ট থাকলে ধার চাইতে আর আবেদন দেখতে পারবে। Google থেকে শুধু নাম, ইমেইল আর ছবি রাখি, আর কিছু না।',
 signGoogle:'Google দিয়ে সাইন ইন',signOut:'সাইন আউট',signedAs:'সাইন ইন করা আছে',member:'সদস্য',admin:'অ্যাডমিন',
 noGoogle:'এই সাইটে Google সাইন ইন এখনো চালু হয়নি।',
 offline:'এই অংশ চালাতে সাইটটা অনলাইনে খুলতে হবে।',loading:'পুল আসছে',retry:'আবার চেষ্টা করো',
 hAdmin:'অ্যাডমিন',pAdmin:'যে টাকা এসেছে তা লেখো, আবেদনে সিদ্ধান্ত দাও, টাকা ছাড়ো আর ফেরত লেখো। প্রতিটা পরিবর্তন সবার জন্য সঙ্গে সঙ্গে পুল বদলে দেয়।',
 addPool:'পুলে আসা টাকা লেখো',donor:'কার কাছ থেকে (ঐচ্ছিক)',nt:'মন্তব্য (ঐচ্ছিক)',record:'লেখো',
 queue:'আবেদন',approve:'অনুমোদন',reject:'অনুমোদন নয়',release:'টাকা ছাড়ো',repay:'ফেরত লেখো',repAmt:'ফেরত আসা পরিমাণ',
 confRel:'এখনই এই ধার ছাড়বে? আগে সাইটের বাইরে টাকা পাঠাও। পুল সঙ্গে সঙ্গে কমে যাবে।',
 ledger:'খাতা',when:'কখন',what:'কী',amt:'পরিমাণ',who:'কে',
 adults:'ধার চাইতে ১৮ বছর বা তার বেশি বয়স লাগে।',reach:'যোগাযোগ',email:'ইমেইল',
 devTitle:'পরীক্ষার সাইন ইন (শুধু এই কম্পিউটারে)',devGo:'পরীক্ষার জন্য সাইন ইন',mths:'মাস',
 done:'হয়েছে',loginFirst:'আবেদন দেখতে সাইন ইন করো।',openOne:'তোমার একটা খোলা আবেদন বা ধার আছে। আগে সেটা শেষ করো।'}};
for(const l of ['en','bn'])for(const k of ['sQPool','sQMine','sQAcct','sQAdmin'])UI[l][k]=QT[l][k];UI.en.sQard='Qard';UI.bn.sQard='ধার';
const qt=k=>{const a=QT[lang]||QT.en;return a[k]!==undefined?a[k]:QT.en[k]!==undefined?QT.en[k]:k};
const qSt={pending:'#ffc861',approved:'#4fb3ff',rejected:'#ff3344',released:'#8ff0bf',repaid:'#8ff0bf',cancelled:'#5e6c74'};
const QA={cfg:null,user:null,loans:[],pool:null,adm:{loans:[],ledger:[]},loaded:false,loading:false,off:false,err:'',gsi:0};
const qn=n=>new Intl.NumberFormat('en-US').format(n||0);
const qm=n=>`${QA.cfg?QA.cfg.currency:'BDT'} ${qn(n)}`;
const qd=ms=>ms?new Date(ms).toLocaleDateString(lang==='bn'?'bn-BD':'en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
const qtm=ms=>new Date(ms).toLocaleTimeString(lang==='bn'?'bn-BD':'en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
const qAdmin=()=>!!(QA.user&&QA.user.role==='admin');
async function qApi(path,body){const o={credentials:'same-origin',headers:{}};if(body!==undefined){o.method='POST';o.headers['content-type']='application/json';o.body=JSON.stringify(body)}
 const r=await fetch(path,o);let d={};try{d=await r.json()}catch(e){}if(!r.ok)throw new Error(d.error||('Error '+r.status));return d}
async function qLoadAdmin(){if(!qAdmin())return;try{const [a,l]=await Promise.all([qApi('/api/admin/loans'),qApi('/api/admin/ledger')]);QA.adm={loans:a.loans,ledger:l.ledger}}catch(e){}}
async function qLoad(){if(QA.loading)return;QA.loading=true;
 try{const [c,m,p]=await Promise.all([qApi('/api/config'),qApi('/api/me'),qApi('/api/pool')]);QA.cfg=c;QA.user=m.user;QA.loans=m.loans;QA.pool=p;QA.off=false;await qLoadAdmin()}catch(e){QA.off=true}
 QA.loading=false;QA.loaded=true;qNav();if(view[0]==='q'&&V[view])drawOther()}
function qNav(){if(secOf(view)==='qard')drawSub()}
function qGate(inner){if(!QA.loaded){qLoad();return `<div class="card qcard" style="margin-top:14px"><p>${esc(qt('loading'))}</p></div>`}
 if(QA.off)return `<div class="qnote"><b>${esc(qt('offline'))}</b></div><button class="btn" type="button" id="qRetry">${esc(qt('retry'))}</button>`;return inner()}
const qHead=(lb,h,p)=>`<div class="vhead"><div><span class="lb">// QARD · ${lb}</span><h1>${esc(qt(h))}</h1><p>${esc(qt(p))}</p></div></div>`;
function qSign(){return `<div class="qcard card ticks"><h2>${esc(qt('needSign'))}</h2><p>${esc(qt('needSignP'))}</p>${qGoogle()}</div>`}
function qGoogle(){let h='';if(QA.cfg&&QA.cfg.googleClientId)h='<div class="gbtn" style="min-height:44px"></div>';else h=`<p class="qerr" style="color:var(--ink-dim)">${esc(qt('noGoogle'))}</p>`;
 if(QA.cfg&&QA.cfg.devLogin)h+=`<div class="qdev qform"><span class="label">${esc(qt('devTitle'))}</span><input id="qDevMail" type="email" value="test@example.com" aria-label="Email"><button class="btn" type="button" id="qDev">${esc(qt('devGo'))}</button></div>`;return `${h}<div class="qerr" id="qErr">${esc(QA.err)}</div>`}
function qActRows(list){if(!list||!list.length)return `<p style="margin:0;color:var(--ink-dim)">${esc(qt('none'))}</p>`;
 return `<div class="qact">${list.map(a=>{const k=a.kind==='deposit'?['aDeposit','in']:a.kind==='release'?['aRelease','out']:['aRepay','in'];
  return `<div><span class="k">${esc(qt(k[0]))}${a.category?' · '+esc(qt('cat')[a.category]||''):''}</span><span></span><b class="${k[1]}">${esc(qn(a.amount))}</b><time>${esc(qd(a.at))}</time></div>`}).join('')}</div>`}
/* ----- pool ----- */
function qPoolView(){return qHead('POOL','hPool','pPool')+qGate(()=>{const p=QA.pool||{},inn=(p.deposited||0)+(p.repaid||0),pa=inn?Math.max(0,p.available/inn*100):0,po=inn?Math.min(100-pa,(p.released-p.repaid)/inn*100):0;
 const open=QA.loans.find(l=>['pending','approved','released'].includes(l.status));
 return `<div class="card ticks qhero"><div><span class="qlive"><i></i>${esc(qt('live'))} · <span id="qAsOf">${esc(qtm(p.asOf||Date.now()))}</span></span><span class="label" style="display:block;margin-top:8px">${esc(qt('avail'))}</span><b class="big tnum" data-qp="available">${esc(qm(p.available))}</b>
  <div class="qbar" role="img" aria-label="${esc(qt('inPool'))}"><i data-qbar="a" style="width:${pa}%;background:var(--ok)"></i><i data-qbar="o" style="width:${po}%;background:#ffc861"></i></div>
  <div class="qleg"><span><i style="background:var(--ok)"></i>${esc(qt('inPool'))}</span><span><i style="background:#ffc861"></i>${esc(qt('onLoan'))}</span></div></div>
  <div class="kv kv2" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['given','deposited'],['out','outstanding'],['back','repaid'],['wait','pending']].map(([l,k])=>`<div><span class="label">${esc(qt(l))}</span><b class="tnum" data-qp="${k}" ${k==='pending'?'data-qraw':''}>${k==='pending'?esc(qn(p[k])):esc(qm(p[k]))}</b></div>`).join('')}</div></div>
 <div class="qgrid"><div>${QA.user?(open?`<div class="card ticks qcard"><h2>${esc(qt('hReq'))}</h2><p>${esc(qt('openOne'))}</p><button class="btn" type="button" data-go2="qmine">${esc(qt('sQMine'))}</button></div>`:qForm()):qSign()}
  <div class="card ticks qcard" style="margin-top:14px"><h2>${esc(qt('rule'))}</h2>${['rule1','rule2','rule3','rule4'].map(k=>`<p>${esc(qt(k))}</p>`).join('')}</div></div>
  <div class="card ticks qcard"><h2>${esc(qt('recent'))}</h2><div id="qRec">${qActRows(p.recent)}</div></div></div>`})}
function qForm(){const c=QA.cfg;return `<div class="card ticks qcard"><h2>${esc(qt('hReq'))}</h2><p>${esc(qt('pReq'))}</p><form class="qform" id="qReq" novalidate>
 <div class="qrow2"><label><span class="label">${esc(qt('fAmt'))} (${esc(c.currency)}, ${esc(qn(c.minLoan))} to ${esc(qn(c.maxLoan))})</span><input id="qAmt" type="number" inputmode="numeric" min="${c.minLoan}" max="${c.maxLoan}" step="50" required></label>
 <label><span class="label">${esc(qt('fMonths'))} (${esc(qt('fMonthsU'))})</span><select id="qMon">${Array.from({length:c.maxMonths},(_,i)=>`<option value="${i+1}" ${i+1===3?'selected':''}>${i+1}</option>`).join('')}</select></label></div>
 <label><span class="label">${esc(qt('fCat'))}</span><select id="qCat">${c.cats.map(k=>`<option value="${k}">${esc(qt('cat')[k]||k)}</option>`).join('')}</select></label>
 <label><span class="label">${esc(qt('fReason'))}</span><textarea id="qWhy" maxlength="600" required></textarea></label>
 <label><span class="label">${esc(qt('fPayout'))}</span><input id="qPay" maxlength="160" required></label>
 <label class="qchk"><input id="qAdult" type="checkbox"><span>${esc(qt('fAdult'))}</span></label>
 <div class="qerr" id="qErr" role="alert">${esc(QA.err)}</div><div><button class="btn hot" type="submit">${esc(qt('send'))}</button></div></form></div>`}
/* ----- my requests ----- */
function qMineView(){return qHead('MINE','hMine','pMine')+qGate(()=>{if(!QA.user)return `<div style="margin-top:14px">${qSign()}</div>`;
 if(!QA.loans.length)return `<div class="card ticks qcard" style="margin-top:14px"><p>${esc(qt('noReq'))}</p><button class="btn hot" type="button" data-go2="qpool">${esc(qt('hReq'))}</button></div>`;
 return QA.loans.map(l=>qLoanCard(l,false)).join('')})}
function qLoanCard(l,adm){const pr=l.status==='released'||l.status==='repaid'?Math.min(100,l.repaid/l.amount*100):0;
 return `<div class="card ticks qloan"><div class="qtop"><span class="qamt tnum">${esc(qm(l.amount))}</span><span class="qchip" style="--c:${qSt[l.status]}">${esc(qt('st')[l.status])}</span></div>
 ${adm?`<div class="qmeta"><span>${esc(l.name)}</span><span>${esc(l.email)}</span><span>${esc(qt('reach'))}: ${esc(l.payout||'')}</span></div>`:''}
 <p>${esc(l.reason)}</p><div class="qmeta"><span>${esc(qt('cat')[l.category]||l.category)}</span><span>${esc(l.months)} ${esc(qt('mths'))}</span><span>${esc(qt('asked'))} ${esc(qd(l.createdAt))}</span>${l.decidedAt?`<span>${esc(qt('decided'))} ${esc(qd(l.decidedAt))}</span>`:''}${l.releasedAt?`<span>${esc(qt('relOn'))} ${esc(qd(l.releasedAt))}</span>`:''}</div>
 ${l.adminNote?`<p><span class="label">${esc(qt('note'))}</span> ${esc(l.adminNote)}</p>`:''}
 ${l.status==='released'||l.status==='repaid'?`<div class="qprog"><i style="width:${pr}%"></i></div><div class="qmeta"><span>${esc(qt('paid'))} ${esc(qm(l.repaid))}</span><span>${esc(qt('owed'))} ${esc(qm(l.owed))}</span></div>`:''}
 <div class="qacts">${adm?qAdminActs(l):(['pending','approved'].includes(l.status)?`<button class="btn" type="button" data-qcancel="${esc(l.id)}">${esc(qt('cancel'))}</button>`:'')}</div></div>`}
function qAdminActs(l){if(l.status==='pending')return `<input class="wide" data-qnote="${esc(l.id)}" placeholder="${esc(qt('nt'))}" maxlength="300"><button class="btn hot" type="button" data-qdec="${esc(l.id)}|approve">${esc(qt('approve'))}</button><button class="btn" type="button" data-qdec="${esc(l.id)}|reject">${esc(qt('reject'))}</button>`;
 if(l.status==='approved')return `<button class="btn hot" type="button" data-qrel="${esc(l.id)}">${esc(qt('release'))}</button>`;
 if(l.status==='released')return `<input type="number" inputmode="numeric" min="1" max="${l.owed}" data-qrep="${esc(l.id)}" placeholder="${esc(qt('repAmt'))}" aria-label="${esc(qt('repAmt'))}"><button class="btn hot" type="button" data-qrepb="${esc(l.id)}">${esc(qt('repay'))}</button>`;return ''}
/* ----- account ----- */
function qAcctView(){return qHead('ACCOUNT','hAcct','pAcct')+qGate(()=>{const u=QA.user;if(!u)return `<div style="margin-top:14px">${qSign()}</div>`;
 return `<div class="card ticks qcard" style="margin-top:14px"><div class="qwho">${u.picture?`<img src="${esc(u.picture)}" alt="" referrerpolicy="no-referrer">`:`<div class="qav">${esc(ini(u.name||'U'))}</div>`}<div><b>${esc(u.name)}${u.role==='admin'?`<span class="qadm">${esc(qt('admin').toUpperCase())}</span>`:''}</b><span>${esc(u.email)}</span></div></div>
 <div class="qacts" style="margin-top:14px"><button class="btn" type="button" id="qOut">${esc(qt('signOut'))}</button><button class="btn" type="button" data-go2="qmine">${esc(qt('sQMine'))}</button></div></div>`})}
/* ----- admin ----- */
function qAdminView(){return qHead('ADMIN','hAdmin','pAdmin')+qGate(()=>{if(!qAdmin())return `<div class="qnote"><b>${esc(qt('admin'))}</b></div>`;const p=QA.pool||{};
 return `<div class="card ticks qhero"><div><span class="label">${esc(qt('avail'))}</span><b class="big tnum" data-qp="available">${esc(qm(p.available))}</b></div><div class="kv kv2" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['given','deposited'],['out','outstanding'],['back','repaid'],['wait','pending']].map(([l,k])=>`<div><span class="label">${esc(qt(l))}</span><b class="tnum" data-qp="${k}">${k==='pending'?esc(qn(p[k])):esc(qm(p[k]))}</b></div>`).join('')}</div></div>
 <div class="card ticks qcard"><h2>${esc(qt('addPool'))}</h2><form class="qform" id="qDep" novalidate><div class="qrow2"><label><span class="label">${esc(qt('fAmt'))} (${esc(QA.cfg.currency)})</span><input id="qDAmt" type="number" inputmode="numeric" min="1" required></label><label><span class="label">${esc(qt('donor'))}</span><input id="qDWho" maxlength="80"></label></div><label><span class="label">${esc(qt('nt'))}</span><input id="qDNote" maxlength="200"></label><div class="qerr" id="qErr" role="alert">${esc(QA.err)}</div><div><button class="btn hot" type="submit">${esc(qt('record'))}</button></div></form></div>
 <span class="sec2">${esc(qt('queue'))}</span>${QA.adm.loans.length?QA.adm.loans.map(l=>qLoanCard(l,true)).join(''):`<div class="card qcard"><p>${esc(qt('none'))}</p></div>`}
 <span class="sec2">${esc(qt('ledger'))}</span><div class="card qcard qwrap"><table class="qtab"><thead><tr><th>${esc(qt('when'))}</th><th>${esc(qt('what'))}</th><th>${esc(qt('who'))}</th><th>${esc(qt('amt'))}</th></tr></thead><tbody>${QA.adm.ledger.map(g=>`<tr><td>${esc(qd(g.at))}</td><td>${esc(qt(g.kind==='deposit'?'aDeposit':g.kind==='release'?'aRelease':'aRepay'))}</td><td>${esc(g.borrower||g.donor||'')}</td><td class="tnum">${esc(qn(g.amount))}</td></tr>`).join('')}</tbody></table></div>`})}
/* ----- live pool numbers without redrawing the page ----- */
function qPaint(){const p=QA.pool;if(!p)return;document.querySelectorAll('[data-qp]').forEach(e=>{const k=e.dataset.qp,txt=e.hasAttribute('data-qraw')||k==='pending'?qn(p[k]):qm(p[k]);if(e.textContent!==txt){e.textContent=txt;e.classList.remove('qflash');void e.offsetWidth;e.classList.add('qflash')}});
 const inn=p.deposited+p.repaid,a=inn?Math.max(0,p.available/inn*100):0,o=inn?Math.min(100-a,(p.released-p.repaid)/inn*100):0,ba=document.querySelector('[data-qbar=a]'),bo=document.querySelector('[data-qbar=o]');if(ba)ba.style.width=a+'%';if(bo)bo.style.width=o+'%';
 const t0=$('qAsOf');if(t0)t0.textContent=qtm(p.asOf||Date.now());const r=$('qRec');if(r)r.innerHTML=qActRows(p.recent)}
setInterval(()=>{if(document.hidden||!QA.cfg||!(view==='qpool'||view==='qadmin'))return;qApi('/api/pool').then(p=>{QA.pool=p;qPaint()}).catch(()=>{})},5000);
/* ----- Google sign in ----- */
function qGsi(cb){if(window.google&&google.accounts&&google.accounts.id)return cb();if(QA.gsi===1)return;QA.gsi=1;const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>{QA.gsi=2;cb()};s.onerror=()=>{QA.gsi=0;QA.err='Could not reach Google.';const e=$('qErr');if(e)e.textContent=QA.err};document.head.appendChild(s)}
async function qCred(r){QA.err='';try{await qApi('/api/auth/google',{credential:r.credential});QA.loaded=false;QA.loading=false;await qLoad();toast(qt('signedAs')+' '+QA.user.name)}catch(e){QA.err=e.message;const x=$('qErr');if(x)x.textContent=QA.err}}
async function qAct(fn,msg){QA.err='';try{await fn();await qLoad();if(msg)toast(msg)}catch(e){QA.err=e.message;const x=$('qErr');if(x)x.textContent=e.message;else toast(e.message)}}
function qBind(el){const cfg=QA.cfg;
 if($('qRetry'))$('qRetry').onclick=()=>{QA.loaded=false;QA.loading=false;drawOther()};
 el.querySelectorAll('[data-go2]').forEach(b=>b.onclick=()=>setView(b.dataset.go2));
 const gb=el.querySelector('.gbtn');if(gb&&cfg&&cfg.googleClientId)qGsi(()=>{google.accounts.id.initialize({client_id:cfg.googleClientId,callback:qCred});google.accounts.id.renderButton(gb,{theme:'filled_black',size:'large',text:'signin_with',shape:'rectangular'})});
 if($('qDev'))$('qDev').onclick=()=>qAct(()=>qApi('/api/auth/dev',{email:$('qDevMail').value,name:$('qDevMail').value.split('@')[0]}));
 if($('qOut'))$('qOut').onclick=()=>qAct(async()=>{await qApi('/api/auth/logout',{});if(window.google&&google.accounts)google.accounts.id.disableAutoSelect()});
 const rq=$('qReq');if(rq)rq.onsubmit=e=>{e.preventDefault();qAct(async()=>{await qApi('/api/loans',{amount:+$('qAmt').value,months:+$('qMon').value,category:$('qCat').value,reason:$('qWhy').value,payout:$('qPay').value,adult:$('qAdult').checked});setView('qmine')},qt('sent'))};
 const dp=$('qDep');if(dp)dp.onsubmit=e=>{e.preventDefault();qAct(()=>qApi('/api/admin/deposit',{amount:+$('qDAmt').value,donor:$('qDWho').value,note:$('qDNote').value}),qt('done'))};
 el.querySelectorAll('[data-qcancel]').forEach(b=>b.onclick=()=>qAct(()=>qApi('/api/loans/'+b.dataset.qcancel+'/cancel',{})));
 el.querySelectorAll('[data-qdec]').forEach(b=>b.onclick=()=>{const [id,action]=b.dataset.qdec.split('|'),n=el.querySelector(`[data-qnote="${id}"]`);qAct(()=>qApi('/api/admin/loans/'+id+'/decide',{action,note:n?n.value:''}))});
 el.querySelectorAll('[data-qrel]').forEach(b=>b.onclick=()=>{if(confirm(qt('confRel')))qAct(()=>qApi('/api/admin/loans/'+b.dataset.qrel+'/release',{}),qt('done'))});
 el.querySelectorAll('[data-qrepb]').forEach(b=>b.onclick=()=>{const i=el.querySelector(`[data-qrep="${b.dataset.qrepb}"]`);qAct(()=>qApi('/api/admin/loans/'+b.dataset.qrepb+'/repay',{amount:+i.value}),qt('done'))})}
