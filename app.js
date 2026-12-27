const $=s=>document.querySelector(s),main=$('main'),input=$('input'),get=k=>JSON.parse(localStorage[k]||'[]'),save=(k,v)=>localStorage[k]=JSON.stringify(v)
const icon=(d,w=20)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"><path d="${d}"/></svg>`
const star='M6 21V4h12v17l-6-4z',arr=icon('M4 12h16m-6-6 6 6-6 6',17)
const subjects={
法律:['宪法 · 民法 · 刑法 · 行政法','#386491','M12 3v17M5 6h14M7 21h10M5 6l-4 9q4 5 8 0zM15 15q4 5 8 0l-4-9zM1 15h8m6 0h8'],
政治:['毛泽东思想 · 中国式现代化','#ac5142','M4 22V3q4-3 9 0t8 0v12q-4 3-8 0t-9 0M10 6l1 4-3-2h4l-3 2z'],
经济:['政治经济学 · 市场 · 宏观政策','#a4752b','M3 21h19M5 18v-6h3v6m3 0V9h3v9m3 0V6h3v12M2 9l7-5 4 1 7-4'],
公文:['文种 · 格式 · 办理与管理','#367b71','M5 17V3h14v14a2 2 0 0 1 0 4H5a2 2 0 0 1 0-4h14M9 7h6m-6 4h6M17 17v4'],
哲学:['唯物论 · 辩证法 · 认识论','#796694','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2a5 5 0 0 1 0 10 5 5 0 0 0 0 10M12 7h.1M12 17h.1'],
历史文化:['中国史 · 世界史 · 文化常识','#996040','M12 1v3L3 8h18L12 4M6 8v4l-4 2h20l-4-2V8M6 14v6m12-6v6m-8 0v-4h4v4M3 21h18M9 10h6'],
管理:['管理职能 · 组织 · 决策','#4b7593','M9 3h6v5H9zM12 8v4m-8 4v-4h16v4M2 16h5v5H2zM10 16h5v5h-5zM18 16h5v5h-5z'],
科技:['自然科学 · 科技常识','#58805c','M12 2c8 0 8 20 0 20S4 2 12 2M3 7c4-7 22 4 18 10S-1 13 3 7M3 17C-1 10 17 0 21 7S7 24 3 17M12 12h.1']}
const nav={home:'知识总览',gallery:'图解卡片',test:'专项练习',fav:'我的收藏'}
$('nav').innerHTML=Object.entries(nav).map(([k,v])=>`<a href="#${k}">${v}</a>`).join('')
$('form span').innerHTML=icon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6')
$('form').onsubmit=e=>{e.preventDefault();if(input.value.trim())location.hash='search/'+encodeURIComponent(input.value.trim())}
$('#hot').onclick=e=>{if(e.target.tagName==='A'){input.value=e.target.textContent;$('form').requestSubmit()}}
function mode(){document.body.classList.toggle('dark',localStorage.mode==='1');$('#theme').innerHTML=icon(localStorage.mode==='1'?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2':'M21 14A10 10 0 0 1 10 3 9 9 0 1 0 21 14Z')}
$('#theme').onclick=()=>{localStorage.mode=localStorage.mode==='1'?0:1;mode()};mode()
const cards=new Map()
for(let n of notes){let t=document.createElement('template');t.innerHTML=n.html;t.content.querySelectorAll('img').forEach(i=>cards.set(i.getAttribute('src'),{n,title:i.alt||n.title}))}
$('#stats').textContent='8 大学科　 /　 '+notes.length+' 篇专题与索引　 /　 '+cards.size+' 张图解卡片'
const heading=t=>'<h2>'+t+'</h2>',back='<a class="back" href="#home">← 知识总览</a>',by=id=>notes.find(n=>n.id==id)
const bookmark=id=>`<button class="mark ${get('fav').includes(id)?'on':''}" data-id="${id}" aria-label="收藏或取消收藏">${icon(star)}</button>`
const rows=ns=>ns.map(n=>`<div class="row"><a href="#note/${n.id}"><em>${n.subject}</em>${n.title}</a>${bookmark(n.id)}</div>`).join('')||'<p>暂无内容</p>'
const tabs=(k,v)=>'<div class="tabs">'+['全部',...Object.keys(subjects)].map(x=>`<a class="${(v||'全部')===x?'active':''}" href="#${k}/${x}">${x}</a>`).join('')+'</div>'
const gallery=list=>'<div class="grid pics">'+list.map(([src,{title,n}])=>`<div><img loading="lazy" src="${src}" alt="${title}"><a href="#note/${n.id}">${title} ↗</a></div>`).join('')+'</div>'
function render(){
let [k,...parts]=location.hash.slice(1).split('/'),v;try{v=decodeURIComponent(parts.join('/'))}catch{}
if(!k)k='home'
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(nav[k]?k:'home')))
$('#hero').hidden=!['home','search'].includes(k)
input.value=k==='search'?v:''
let html='',n=by(v),match=n=>!v||v==='全部'||n.subject===v
if(k==='home'){
html=heading('学科导航')+'<div class="grid">'+Object.entries(subjects).map(([x,[d,c,p]])=>`<a href="#subject/${x}" style="--c:${c}"><div class="badge">${icon(p,30)}</div><strong>${x}</strong><p>${d}</p><small>${notes.filter(n=>n.subject===x).length} 篇笔记 · ${[...cards.values()].filter(o=>o.n.subject===x).length} 张图卡</small>${arr}</a>`).join('')+'</div>'
let rec=get('recent').map(by).filter(Boolean)
html+=heading(rec.length?'最近阅读':'精选专题')+rows(rec.length?rec:notes.filter(n=>/高频易混|市场均衡|常见文种|三大规律/.test(n.title)))
}else if(k==='subject'&&Object.hasOwn(subjects,v))html=back+heading(v)+tabs(k,v).replace(/<a [^>]+>全部<\/a>/,'')+rows(notes.filter(match))
else if(k==='note'&&n){
save('recent',[n.id,...get('recent').filter(i=>i!==n.id)].slice(0,5))
html=back+`　/　<a href="#subject/${n.subject}">${n.subject}</a><article>${bookmark(n.id)}<h1>${n.title}</h1>${n.html}<a href="#test/${n.subject}">开始本科练习 →</a></article>`
}else if(k==='gallery')html=heading('图解卡片')+tabs(k,v)+gallery([...cards].filter(([,o])=>match(o.n)))
else if(k==='fav')html=heading('我的收藏')+'<p>点击专题旁的书签即可收藏，记录保存在当前浏览器。</p>'+rows(get('fav').map(by).filter(Boolean))
else if(k==='search'){
let test=s=>v.trim().split(/\s+/).every(w=>s.toLowerCase().replace(/[\s·-]/g,"").includes(w.toLowerCase().replace(/[\s·-]/g,""))),res=notes.filter(n=>test(n.subject+n.title+n.text)),pics=[...cards].filter(([,o])=>test(o.title))
html=back+heading('找到 '+res.length+' 篇笔记和 '+pics.length+' 张图卡')+(res.length?rows(res):'')+gallery(pics)
}else if(k==='test'){
let qs=quiz.filter(match),i=0,score=0
main.innerHTML=heading('专项练习')+tabs(k,v)+'<article></article>'
function show(){
let a=$('article'),q=qs[i]
if(!q){a.innerHTML=heading('答对 '+score+' / '+qs.length+' 题')+'<button class="primary">再练一次</button>';$('article button').onclick=render;return}
a.innerHTML=`<em>${q.subject}</em> ${i+1} / ${qs.length}<h3>${q.q}</h3>`+q.options.map((o,j)=>`<button class="option">${'ABCD'[j]}.　${o}</button>`).join('')
let bs=[...a.querySelectorAll('button')]
bs.forEach((b,j)=>b.onclick=()=>{bs.forEach(x=>x.disabled=true);bs[q.answer].classList.add('right');if(j===q.answer)score++;else b.classList.add('wrong');a.insertAdjacentHTML('beforeend',`<p>${j===q.answer?'回答正确':'正确答案为 '+'ABCD'[q.answer]}。 ${q.why}</p><button class="primary">${++i===qs.length?'查看结果':'下一题'}</button>`);$('.primary').onclick=show})
}show();scrollTo(0,0);return
}else html=back
main.innerHTML=html;scrollTo(0,0)
}
main.onclick=e=>{
let b=e.target.closest('.mark')
if(b){let id=b.dataset.id,f=get('fav');save('fav',f.includes(id)?f.filter(x=>x!==id):[id,...f]);if(location.hash==='#fav')render();else b.outerHTML=bookmark(id)}
if(e.target.matches('img')){$('dialog img').src=e.target.src;$('dialog').showModal()}
}
$('dialog').onclick=e=>e.target.tagName==='IMG'?e.target.classList.toggle('zoom'):$('dialog').close()
$('dialog').onclose=()=>$('dialog img').className=''
onhashchange=render;render()
