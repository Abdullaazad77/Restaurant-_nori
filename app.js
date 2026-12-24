const food=[
[10,1,8,15500,'رول البركان','Volcano roll','روبيان مطهو، سمسم ومايونيز حار','Cooked shrimp, sesame and spicy mayo',false,3,1,2],
[5,1,8,16000,'تونا حارّة','Spicy tuna','تونا نيئة، بصل أخضر وصلصة الفلفل','Raw tuna, scallions and chili sauce',true,3,0,1],
[3,2,6,19500,'نيغيري نوري','Nori nigiri','تشكيلة سمك نيء فوق أرز السوشي','A selection of raw fish over sushi rice',true,0,1,0],
[9,3,10,26000,'ساشيمي البحر','Ocean sashimi','سلمون وتونا نيئة مع فجل ياباني','Raw salmon and tuna with daikon',true,0,0,0],
[0,1,8,14000,'كاليفورنيا','California','سوريمي مطهو، خيار وأفوكادو','Cooked surimi, cucumber and avocado',false,0,2,2],
[4,1,8,16500,'رول السلمون','Salmon roll','سلمون نيء وروبيان مطهو وجبن كريمي','Raw salmon, cooked shrimp and cream cheese',true,0,1,1],
[6,2,6,15000,'نيغيري إيبي','Ebi selection','روبيان مطهو وأومليت ياباني وأرز','Cooked shrimp, tamago and sushi rice',false,0,2,0],
[7,4,10,21000,'ثنائي السلمون','Salmon duo','نيغيري سلمون نيء مع رول السمسم','Raw salmon nigiri and sesame rolls',true,1,1,1],
[8,4,24,44000,'مائدة كيوتو','Kyoto platter','تشكيلة ماكي ونيغيري بأسماك نيئة','Assorted maki and nigiri with raw fish',true,1,1,2],
[1,4,40,72000,'قارب نوري','Nori boat','تشكيلة رول ونيغيري بالسلمون والتونا النيئة','Rolls and nigiri with raw salmon and tuna',true,2,1,2],
[2,1,8,14500,'رول التمبورا','Tempura roll','روبيان مقلي، خيار وصلصة حلوة','Fried shrimp, cucumber and sweet glaze',false,0,3,3],
[12,1,8,12500,'ماكي مقرمش','Crispy maki','خيار، أفوكادو وفتات تمبورا','Cucumber, avocado and tempura crumbs',false,0,1,3]
]
const $=s=>document.querySelector(s),modal=$('dialog')
let en=false,cat=0,noRaw=false,mild=false,limit=0,people=2,portion=8,cooked=false,offset=0
const t=(a,b)=>en?b:a
const nameOf=d=>d[en?5:4],desc=d=>d[en?7:6]
const money=n=>n.toLocaleString('en-US')+t(' د.ع',' IQD')
const pcs=n=>n+t(n>=3&&n<=10?' قطع':' قطعة',' pcs')
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const labels=()=>t(['الكل','ماكي','نيغيري','ساشيمي','تشكيلات'],['All','Maki','Nigiri','Sashimi','Platters'])
$('.petals').innerHTML=Array.from({length:13},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${i*2.7}s;animation-duration:${8+i%6}s"></i>`).join('')
function render(){
 document.documentElement.lang=t('ar','en')
 document.documentElement.dir=t('rtl','ltr')
 $('#lang').textContent=t('EN','عربي')
 $('#guide span').textContent=t('دليل السوشي','Sushi guide')
 $('h1').textContent=t('على ذوق الشيف','Chef’s selection')
 $('.intro p').textContent=t('اكتشف تشكيلة سوشي تناسبك وتناسب ضيوفك.','Discover a sushi selection for your table.')
 $('#plan').innerHTML=t('صمّم تشكيلتك','Build your tasting')+arrow
 $('h2').textContent=t('قائمة السوشي','Sushi menu')
 $('#about').textContent=t('عن نوري','About Nori')
 menu()
}
function menu(){
 const count=Number(noRaw)+Number(mild)+Number(!!limit)
 $('#filters span').textContent=t('تصفية','Filters')+(count?' · '+count:'')
 $('#filters').classList.toggle('active',count>0)
 $('nav').innerHTML=labels().map((s,i)=>`<button aria-pressed="${cat===i}" onclick="filterBy(${i})">${s}</button>`).join('')
 $('#grid').innerHTML=food.map((d,i)=>({d,i})).filter(({d})=>(!cat||cat===d[1])&&(!noRaw||!d[8])&&(!mild||!d[9])&&(!limit||d[3]<=limit)).map(({d,i},k)=>`
 <button class="dish" style="--delay:${Math.min(k,5)*60}ms" onclick="detail(${i})">
 <span class="photo"><img src="${d[0]}.jpg" alt=""><span>${pcs(d[2])}</span></span>
 <b>${nameOf(d)}</b><span class="desc">${desc(d)}</span><span class="row"><strong>${money(d[3])}</strong>${arrow}</span></button>`).join('')||`<button class="empty" onclick="resetFilters()">${t('لا توجد نتائج · مسح الفلاتر','No matches · Clear filters')}</button>`
}
function filterBy(i){
 const pinned=$('nav').getBoundingClientRect().top<=1
 cat=i;menu()
 if(pinned)window.scrollTo(0,$('#grid').offsetTop-$('nav').offsetHeight)
}
function show(body){
 $('#panel').innerHTML=body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('#close').focus({preventScroll:true})
}
function topPanel(title,body){show(`<div class="pad top"><h3>${title}</h3>${body}</div>`)}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#lang').onclick=()=>{en=!en;render()}
function detail(i,back=false){
 const d=food[i]
 const meters=t(['الحرارة','الحلاوة','القرمشة'],['Heat','Sweetness','Crunch']).map((s,k)=>`<div class="meter"><span>${s}</span>${[1,2,3].map(v=>`<i class="${d[9+k]>=v?'on':''}" style="animation-delay:${v*80}ms"></i>`).join('')}${d[9+k]}/3</div>`).join('')
 show(`<img class="cover" src="${d[0]}.jpg" alt=""><div class="pad"><h3>${nameOf(d)}</h3><p>${desc(d)}</p><div class="row">${pcs(d[2])}<strong>${money(d[3])}</strong></div>${meters}<button class="primary" onclick="${back?'result()':'modal.close()'}">${back?t('العودة للتشكيلة','Back to tasting'):t('العودة للقائمة','Back to menu')}</button></div>`)
}
function choices(id,names,active){
 return `<div class="choices" id="${id}">${names.map((s,i)=>`<button aria-pressed="${i===active}" onclick="selectChoice(this)">${s}</button>`).join('')}</div>`
}
function selectChoice(el){
 for(const b of el.parentElement.children)b.setAttribute('aria-pressed',b===el)
}
function value(id){return [...$('#'+id).children].findIndex(b=>b.getAttribute('aria-pressed')==='true')}
function resetFilters(){
 noRaw=mild=false;limit=0;modal.close();menu()
}
$('#filters').onclick=()=>{
 const limits=[0,15000,20000,30000]
 topPanel(t('تصفية الأطباق','Filter dishes'),`
 <label>${t('الأسماك النيئة','Raw fish')}</label>${choices('raw',t(['الكل','بدون نيء'],['Any','No raw fish']),+noRaw)}
 <label>${t('الحرارة','Heat')}</label>${choices('heat',t(['الكل','غير حار'],['Any','Not spicy']),+mild)}
 <label for="limit">${t('أعلى سعر للطبق','Maximum dish price')}</label><select id="limit">${limits.map(n=>`<option value="${n}" ${n===limit?'selected':''}>${n?money(n):t('بدون حد','No limit')}</option>`).join('')}</select>
 <button class="primary" id="apply">${t('عرض النتائج','Show results')}</button><button class="secondary" onclick="resetFilters()">${t('مسح الفلاتر','Reset filters')}</button>`)
 $('#apply').onclick=()=>{noRaw=!!value('raw');mild=!!value('heat');limit=Number($('#limit').value);modal.close();menu()}
}
const row=(i,n=1,back=false)=>`<button class="result" onclick="detail(${i},${back})"><img src="${food[i][0]}.jpg" alt=""><span>${nameOf(food[i])}${n>1?' × '+n:''}<small>${pcs(food[i][2]*n)}</small></span><strong>${money(food[i][3]*n)}</strong></button>`
function plan(){
 topPanel(t('تشكيلة التذوّق','Tasting planner'),`
 <label>${t('عدد الأشخاص','Guests')}</label>${choices('guests',[1,2,3,4,5,6],people-1)}
 <label>${t('قطع لكل شخص','Pieces per guest')}</label>${choices('portion',[8,12],portion===8?0:1)}
 <label>${t('اختيار المكوّنات','Preferences')}</label>${choices('pref',t(['متنوّعة','بدون سمك نيء'],['Mixed','No raw fish']),+cooked)}
 <p>${t('للتخطيط فقط. اختيارات التشكيلة مستقلة عن فلاتر القائمة.','For planning only. These choices are independent of menu filters.')}</p>
 <button id="build" class="primary">${t('اكتشف التشكيلة','See selection')} ${arrow}</button>`)
 $('#build').onclick=()=>{
 people=value('guests')+1;portion=value('portion')?12:8;cooked=!!value('pref');offset=0;result()
 }
}
$('#plan').onclick=()=>{cooked=noRaw;plan()}
function optionsFor(target,excludeRaw){
 // Retain several distinct plate combinations for each possible piece count.
 const dp=Array.from({length:target+5},()=>[])
 dp[0]=[{score:0,items:{}}]
 food.forEach((dish,i)=>{
  if(dish[1]===4||(excludeRaw&&dish[8]))return
  const step=dish[2]
  for(let s=dp.length-1;s>=0;s--){
   for(let n=1;s+n*step<dp.length;n++){
    const bucket=dp[s+n*step]
    for(const prev of dp[s])bucket.push({score:prev.score+5-(n-1)**2,items:{...prev.items,[i]:n}})
    bucket.sort((a,b)=>b.score-a.score)
    if(bucket.length>8)bucket.length=8
   }
  }
 })
 return dp.slice(target).flat().slice(0,8).map(x=>x.items)
}
function assemble(){
 const variants=optionsFor(people*portion,cooked)
 return variants[offset%variants.length]
}
function result(){
 const entries=Object.entries(assemble())
 const total=entries.reduce((a,[i,n])=>a+n*food[i][3],0)
 const pieces=entries.reduce((a,[i,n])=>a+n*food[i][2],0)
 topPanel(t('تشكيلتك','Your tasting'),`<div class="summary">
 <p>${t('الأشخاص','Guests')} · ${people} &nbsp; | &nbsp; ${pcs(pieces)} ${pieces>people*portion?' (+'+(pieces-people*portion)+')':''}</p>
 <div class="row">${t('المجموع','Total')}<strong>${money(total)}</strong></div>
 <p>${t('متوسط تكلفة الشخص','Average per guest')} ≈ ${money(Math.round(total/people))}</p></div>
 ${entries.map(([i,n])=>row(i,n,true)).join('')}
 <button class="primary" onclick="offset++;result()">${t('اقتراح آخر','Another selection')}</button>
 <button class="secondary" onclick="plan()">${t('تعديل التفضيلات','Edit preferences')}</button>`)
}
$('#guide').onclick=()=>{
 const info=t(['لفائف أرز وحشوة مع ورق النوري، وقد يكون الأرز من الخارج.','قطعة أرز صغيرة تعلوها شريحة سمك أو روبيان أو بيض.','شرائح سمك تُقدّم دون أرز، وتُقدّم في نوري نيئة.','أطباق تجمع أكثر من صنف للتذوق والمشاركة.'],['Rice and fillings rolled with nori, sometimes with rice on the outside.','A small mound of rice topped with fish, shrimp or egg.','Sliced fish served without rice, raw at Nori.','A combination of sushi styles for sharing.'])
 topPanel(t('دليل السوشي','Sushi guide'),info.map((s,i)=>`<details ${i===0?'open':''}><summary>${labels()[i+1]}</summary><p>${s}</p><button class="secondary" onclick="resetFilters();filterBy(${i+1});$('main').scrollIntoView()">${t('تصفّح القسم','Browse section')}</button></details>`).join(''))
}
const norm=s=>s.toLowerCase().replace(/[ً-ْ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').trim()
$('#find').onclick=()=>{
 topPanel('',`<input type="search" placeholder="${t('ابحث باسم الطبق أو المكوّن','Search dishes or ingredients')}"><div id="results"></div>`)
 const input=$('input')
 input.oninput=()=>$('#results').innerHTML=food.map((d,i)=>norm(d.slice(4,8).join(' ')).includes(norm(input.value))?row(i):'').join('')||`<p>${t('لم نجد نتائج','No matches')}</p>`
 input.focus();input.oninput()
}
$('#brand').onclick=$('#about').onclick=()=>topPanel(t('نوري · بغداد','Nori · Baghdad'),`<p>${t('مطعم ياباني افتراضي لعرض المنيو. الأسعار والمكوّنات ومؤشرات النكهة تجريبية.','Fictional Japanese restaurant. Prices, ingredients and flavor profiles are illustrative.')}</p>`)
render()
