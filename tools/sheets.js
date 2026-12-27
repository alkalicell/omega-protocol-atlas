// Status reference for both examples in each row. Each entry pairs the sheet ID and the label.
function posterEffects(id,frames){
 const s=frames[0][1],v=frames[0][2]||0
 const mid=[3427,'故障：中'],remote=[3428,'故障：遠'],filters=[[3499,'防護程序M'],[3500,'防護程序F']]
 const worlds=[[3442,'近世界'],[3443,'遠世界']],stack=n=>[3444,n+' 層',n]
 const shine=[[3446,'光芒 · 可回充'],[3448,'光輝 · 已使用']]
 return ({
  loop:[[3004,'第一'],[3005,'第二'],[3006,'第三'],[3451,'第四'],[3456,'循環程序']],
  panto:s===0?[[3004,'第一'],[3005,'第二'],[3006,'第三'],[3451,'第四']]:[[3424,'跟蹤導彈P'],[3507,'大功率波動炮P']],
  fire:filters,party:s>=3?[mid,remote]:s===2?[]:[...filters,mid,remote],knock:[v?remote:mid],
  arms:[[3425,'紫圈單吃'],[3426,'白圈分攤']],
  hw:s===2||s===3?[[3526,'紅毒'],[3429,'藍毒'],[3516,'魔法受傷加重']]:s===10?[[3529,'紅綠線'],[3530,'藍線'],[3432,'紅毒免疫'],[3433,'藍毒免疫']]:[[3525,'大圈'],[3524,'分攤'],[3503,'近線預兆'],[3441,'遠線預兆']],
  tv:s===3?[]:[[3452,'小電視 · 左右圖示相同，看角色身側的面板']],
  delta:[[3440,'近線預兆'],[3504,'遠線預兆'],[3529,'近線'],[3530,'遠線'],...worlds],
  dworld:s===4?[stack(1)]:frames[0][3]<.7?[frames[0][1]===2?[2534,'破滅之印：貳']:[3452,'小電視'],[3529,'近線'],...worlds]:[[3529,'近線'],[3516,'魔法受傷加重'],...worlds,stack(1)],
  sigma:[mid,remote],stower:[mid,remote,[3456,'循環程序']],
  sworld:s===4?[stack(1),stack(2)]:[...worlds,stack(1),stack(2)],
  omega:[[3004,'第一'],[3005,'第二'],...worlds,stack(1),stack(2)],
  oworld:[[3004,'第一'],...worlds,stack(2),stack(3)],
  olast:s>=2?[stack(3)]:[[3005,'第二'],...worlds,stack(3)],
  memory:frames[1][1]===0?[stack(3)]:[stack(3),[3446,'潛能量的光芒']],arrow:[[3446,'潛能量的光芒']],exa:[[3446,'潛能量的光芒']],agun:[[3446,'潛能量的光芒']],
  dive:shine,meteor:shine,magic:[[3532,'魔數'],...shine]
 })[id]||[]
}
const fs=require('node:fs')
const dist='docs/'
const stub={},document={querySelector:q=>(stub[q]??={})}
let follow=-1
const escape=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const fmt=(x,y,v,n,c,anchor='start',w=700)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}" font-size="${n}" font-weight="${w}" font-family="Noto Sans CJK TC, Arial, sans-serif">${escape(v)}</text>`
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const fit=(v,max=925,sz=29)=>Math.min(sz,Math.floor(max/[...v].reduce((x,c)=>x+(c.charCodeAt(0)<128?.65:1),.2)))
const prefix=(s,p)=>s.replace(/id="([\w-]+)"/g,'id="'+p+'$1"').replaceAll('url(#','url(#'+p).replaceAll('href="#','href="#'+p)
const fade='#a7bbd3',white='#f1f6ff'
function jpSource(){
 const pair=rayJobs(0).slice().sort().join('')
 const detail=pair==='13'?'日服筆記示例，騎士先開無敵，絕槍戰士接第二組。':
  pair==='23'?'日服野團實戰示例，第二組結束後把一仇交給暗黑騎士。':
  '自訂示例，請雙坦先確認無敵冷卻與換坦順序。'
 return 'Lily Doll 巨集未指定無敵順序。'+detail
}
function posterLB(late){
 const i=tankCast(2,late),who=t=>roles[t]+' '+tankNames[rayJobs(2)[t]]
 return late?who(i)+' → H1 → '+who(1-i)+' → H2。':'由 '+who(i)+' 開坦克三級極限技。開場順位為戰士、騎士、暗黑騎士、絕槍戰士。'
}
function build(k){
 jobPair=[1,3];mogPlan=0
 const lily=k===0,title=guides[k],accent=k===1?'#ffba90':lily?'#67e8f3':'#b4b3ff',key=['lily','moogle','tuufless'][k],base=dist+key
 const blocks=[],phaseAnchors=[],map=[],chunks=[],W=1000
 let y=0,part=0,defs='',ix=0
 const sideBit=1<<tvProfile(k,0).marked[1]
 const tvExample=w=>w===1?tvDefault|sideBit:tvDefault&~sideBit
 const path=(id,s,v=0,w=0,f=.67)=>'./#m='+id+'&g='+k+'&v='+v+'&mode=0&step='+(s+1)+'&at='+f+(id==='sworld'&&w?'&legs=cross':id==='tv'&&w?'&shoulders='+tvExample(w)+'&screen=2':'&weapon='+w)
 const label=(x,h,str,n,c)=>fmt(x,y+h,str,n,c)
 const phase=p=>{
  if(part===p)return
  part=p;phaseAnchors.push(y)
  makeField(p)
  defs+=prefix(stub['#defs'].innerHTML+'<g id="floor">'+stub['#floor'].innerHTML+'</g>','p'+p)
  chunks.push(box(0,y,W,98,k===1?'#452620':lily?'#103443':'#292747'),label(35,67,'P'+p,52,accent),label(143,65,phases[p-1],44,white),fmt(959,y+63,title,28,accent,'end'))
  y+=98
 }
 const capture=(id,s,v,f,w)=>{
  sigmaCross=id==='sworld'?w:0
  weapon=id==='tv'?0:w
  tvLeft=id==='tv'&&w?tvExample(w):tvDefault
  const pic=scenePose(id,s,k,v,f)
  if(id==='tv'&&w)pic.onlyScreen=2
  return pic
 }
 const diagram=(id,s,v,f,w,cx)=>{
  const pic=capture(id,s,v,f,w)
  const body='<use href="#floor"/>'+pic.art+linkedPlayers(pic,pic.P,f)+drawPartyMembers(pic,pic.P,true,true)
  return g([cx,y+343],'<g transform="scale(.94)">'+prefix(body,'p'+part)+'</g>')
 }
 const rayRow=(id,emit=row)=>{
  const r=solarRound(id,k),n=r.n,one=roles[r.first],two=roles[r.second]
  const frames=solarHits[id].map((sec,i)=>{
   const s=n?[0,4,4,2][n]:i
   return [(i?'第二擊　'+two:'第一擊　'+one),s,0,poseAt(id,s,sec+.08)]
  })
  const lines=[]
  if(!n){
   lines.push('本圖以 MT '+tankNames[rayJobs(k)[0]]+'、ST '+tankNames[rayJobs(k)[1]]+'示範。四組各讀條一次，兩擊約隔 3 秒。')
   if(k===0)lines.push(jpSource())
   if(k===1)lines.push('方案一全組合　無敵 → 無敵 → 減傷換坦 → 減傷換坦。','方案二　有戰士　無敵 → 減傷換坦 → 無敵 → 減傷換坦。','方案三　槍暗、暗戰、槍戰　減傷換坦 → 無敵 → 無敵 → 減傷換坦。','開無敵的人選與起手一仇由雙坦約定。換坦時在讀條中挑釁。')
   if(k===2)lines.push('騎槍、騎暗、槍暗　依騎、槍、暗先後各開無敵，再換坦兩組。','戰騎、戰槍　搭檔無敵 → 換坦 → 戰士無敵 → 換坦。','戰暗　換坦 → 暗黑騎士無敵 → 戰士無敵 → 換坦。','戰騎速推若神聖領域未轉好，另議第一組，作者建議戰士改第二組。')
  }
  if(n)lines.push(['','六人一層。準備 Σ。','四人兩層、四人一層。準備 Ω。','全員三層。補滿接線者，盲信結束前將 F 壓到 20% 以下。'][n])
  if(k===1&&!n)lines.push('下列四組使用方案'+'一二三'[mogPlan]+'。')
  if(r.prepare)lines.push('上一組兩擊都結束後，讀條前將一仇交給 '+one+'。')
  lines.push(r.swap?'雙坦分開開減傷。'+two+' 讀條中挑釁，'+one+' 退避。第二擊不再讀條。':one+' 在正北開'+r.skill+'吃兩擊。'+roles[1-r.first]+' 在王背後跟人群站，不挑釁。')
  lines.push('兩擊後仍有普攻。圖中由 '+two+' 接續承受。')
  if(solarMit(id,k))lines.push(solarMit(id,k))
  emit(id,frames,lines,'太陽射線　'+rayWhen[n]+'・'+(r.swap?'換坦':'無敵'))
 }


 const row=(id,frames,lines,heading)=>{
  const item=data.find(a=>a.id===id)
  phase(item.p)
  if((id==='exa'||id==='agun')&&frames[1][1]===3){
   if(k===1)lines.push('方案一、二在兩次擋槍各排一次無敵。方案三改排擋槍二與宇宙龍炎二。')
   if(k===2)lines.push('本例騎士 MT、絕槍 ST，改由騎士在第一次擋槍開無敵，第二次換絕槍。')
  }
  if(k===1){

   if(id==='panto'&&frames[0][3]===.48)lines[0]='同號高順位北、低順位南。南北全蓋時改高西、低東。'
   if(id==='kyrios')lines[1]='由西經南到東　D3、H1、D1、D2、H2、D4'
   if(id==='party'&&frames[0][1]===0){
    frames=[['面向 A 橫排',0],['同圖比順位，分左右',1,0,.93]]
    lines=['由左到右　'+order,'同圖形兩人，高順位左、低順位右。此例 □ 的 ST 左、D2 右。']
   }
   if(id==='limit'&&frames[0][1]===1&&frames[0][3]===undefined){
    frames[0][0]='A 側引弓，雙坦截線'
    lines[0]='MT 接北半往 A，ST 接南半往 C。西北線順轉，東北線逆轉。'
   }
   if(id==='arms'&&frames[0][1]===0){
    frames[0][0]='先看狀態，原地各自標記'
    frames[0][3]=.294
    lines=['各自標好再走。紫圈標攻擊，1 西、2 西南、3 東南、4 東。','白圈標鎖鏈，無點名標禁止。同號分攤，1 去西北，2 去東北。','貼邊等第三圈過後短切，第四圈炸完再回場邊。']
   }
   if(id==='tv'&&!heading){
    frames[0][0]='固定式・王照東'
    frames[1][0]='固定式・王照西'
    lines=['電視順位　'+order,'小電視 2、3 固定在西側 D 點上下。無點名 2、3 固定東側。','王照東側無點名或西側小電視。小電視 1 照另一組，2 照北，3 照南。']
   }
   if(id==='tv'&&heading&&frames[0][1]!==3)lines.push('小電視 1 貼北側場邊。無點名 1、4、5 偏安全側。2 踩王圈，3 貼邊。')
   if(id==='delta'&&frames[0][1]===0){
    frames[0][0]='大眼為北，紅綠線在蟲側'
    frames[1][0]='同色拳由外組調整'
    lines=['紅綠線在蟲側兩個斜點附近並排拉開。藍線在光頭側，內長外短。','同色由外組換位。藍外組往場內平移一小步，維持短線。']
   }
   if(id==='dworld'&&frames[0][1]===2&&frames[0][3]>.7)lines[1]='外綠先斷、接近傳。內綠接遠傳。沒有世界的藍線不拿層。'
   if(id==='sigma'&&!heading)lines=['雙手為南，全員往北排兩橫排，從左到右 ○ × △ □。','鋼鐵點名後比左右。雙標左組上北下南，右組上西下東。','單標左組無標去西北、右組無標去東北，各自搭檔去對角。','引手後記住腳下地標，下一步對塔。']

   if(id==='oworld'||id==='olast')lines=lines.map(str=>str.replace('遠右內','遠左內').replace('遠世界在右內','遠世界在左內'))
   if(id==='magic')lines[0]='預排兩組坦克和補師，每人各用一次三級極限技。'
  }
  if(id==='dworld'&&frames[0][1]===2&&frames[0][3]<.7)lines=[lines[0],'安全側留在原位。危險側等全隊破滅之印：貳消失，再靠向搭檔。', ['外綠合斷後疊在 5 點，不接世界。','外綠安全側站斜標不動，危險側穿過搭檔到場邊。','內綠接觸後，危險側留斜標，原安全側再往場邊。'][k],'第二對接完遠世界，等魔法受傷加重消失再合斷。']
  if(id==='sigma'&&!heading&&k!==1)lines.unshift(lily?'到北側 M 面前排兩列，由北往南 ○ × △ □。':'兩臂之間面北排兩列，由北往南 ○ × △ □。')
  if(id==='sigma'&&!heading)lines.push('紅色倒錐是炮標。雙標對、單標對各自從頭數。本例雙標 ○、△，單標 ×、□。')
  if(id==='tv'&&!heading)lines.push((k===1?'從場標 4 往 3 排，不用手標。':'')+'小電視和無點名各自照順序重新數。')
  if(id==='oworld'&&!frames[0][1]){
   lines.push(['攻擊 1、2 引電視，3、4 左右外，無標後外。依兩層優先順序給標。','一層標攻擊，兩層加麻將 Ⅱ 標禁止，其他兩層標鎖鏈，麻將 Ⅰ 不標。','攻擊 1、2 引電視，禁止 1 北、2 南，鎖鏈在電視對面貼邊。'][k])
   if(k===1)lines.push('面向電視，禁止 1 → 2 → 鎖鏈 1 → 2 → 3，前兩名分左右引電視。')
  }
  if(k===1&&id==='oworld'&&frames[0][1]===1)lines.unshift('傳遞位從左繞後到右，先排攻擊 1～4，再由鎖鏈 2、1 依序補空。','本例攻擊 1 左、2 後左，鎖鏈 2 補後右，鎖鏈 1 補右。')
  if(id==='olast'&&!frames[0][1])lines.unshift(['清標後重排，麻將 Ⅱ 不標。攻擊 1、2 接線，3、4 左右外，無標後外。','麻將 Ⅱ 不標，三層禁止 1、2 左右接線。兩層攻擊 1～4 由左繞後到右。','攻擊 1、2 接線，禁止 1、2 左右外，鎖鏈 1、2 後左後右。'][k])
  if(id==='memory'&&frames[1][1]===2)lines=[
   ['巨集指定 ST 開坦克三級極限技。','雙坦依陣容議定，讀條前半開坦克三級極限技。',posterLB(false)][k],
   '搭配團減與護盾。之後才獲得個人回充，開場坦仍可負責魔數。',
   '本例 MT 北內、ST 在 2 號標點稍外接普攻，六人西南內。']
  if(id==='magic')lines[0]=['MT → H1 → ST → H2。','雙坦先議定順序，H1 再 H2。暗黑騎士採復活打法時先開。',posterLB(true)][k]
  if(id==='panto'&&frames[0][3]===.48)lines.unshift('第四塔後，MT 回 A，維持王朝北。')
  frames=frames.map(([cap,s,v=0,f=.67,w=0])=>[cap+'  ·  '+atTime(id,s+f),s,v,f,w])
  if(frames[0][1]!==4&&(id==='dworld'&&frames[0][1]===3||id==='sworld'&&frames[0][1]===2))lines.push('世界結算後確認下一組太陽射線分工。')
  if(id==='exa'&&frames[0][1]===1&&frames[0][3]>.8||id==='agun'&&frames[0][1]===2&&frames[0][2]===1)lines.splice(k?-1:lines.length,0,'分攤後 ST 回到 2 號標點稍外側，與 MT 接兩次普攻。')
  ix++
  const effects=posterEffects(id,frames), gap=effects.length?55:0
  const common=item.rows.every(row=>row.length===2)||id==='limit'&&!frames[0][1]||id==='tv'&&frames[0][1]===3&&frames[1][1]===3||
   id==='panto'&&frames[0][1]!==0||id==='hw'&&frames[0][1]===10||
   id==='olast'&&frames[0][1]===3||id==='memory'&&frames[1][1]===0||
   id==='meteor'&&frames[0][1]===3
  const h=628+gap+lines.length*43,name=(heading||item.title)+(common?' ・ 共通':'')
  chunks.push(box(0,y,W,h,'#0b1220'),box(25,y+18,950,h-28,common?'#303339':'#121e30',19))
  chunks.push(label(52,70,String(ix).padStart(2,'0'),27,accent),label(109,70,name,fit(name,477,35),white),fmt(947,y+68,item.en,fit(item.en,390,22),fade,'end'))
  frames.forEach(([cap,s,v=0,f=.67,w=0],j)=>{
   const x=j?736:264
   chunks.push(fmt(x,y+114,cap,fit(cap,441,28),accent,'middle'),diagram(id,s,v,f,w,x))
   map.push({y,h,l:j,name:name+'　'+cap,url:path(id,s,v,w,f)})
  })
  if(effects.length){
   const widths=effects.map(([,name])=>75+25*[...name].length)
   const total=widths.reduce((a,b)=>a+b,0)
   let x=500-total/2
   chunks.push(box(49,y+579,902,52,'#0a1423',10))
   effects.forEach(([value,name,count],i)=>{
    chunks.push(sprite(statusSrc(value,count),x+13,y+581,36,48),label(x+54,614,name,24,'#dfebfd'))
    x+=widths[i]
   })
  }
  lines.forEach((str,j)=>chunks.push(label(51,610+gap+j*43,str,fit(str,886,28),j===0?white:fade)))
  blocks.push({p:item.p,id,name,ix,lines,effects,frames:frames.map(([cap,s,v=0,f=.67,w=0])=>{
   const pic=capture(id,s,v,f,w)
   const svg=prefix('<use href="#floor"/>'+pic.art+linkedPlayers(pic,pic.P,f)+drawPartyMembers(pic,pic.P,true,true),'p'+part)
   return {cap,url:path(id,s,v,w,f),svg}
  })})
  y+=h
 }
 const order='H1 → MT → ST → D1 → D2 → D3 → D4 → H2'
 chunks.push(box(0,0,W,302,'#0b1220'),box(39,41,9,142,accent,4),label(75,75,'最終幻想 XIV　/　絕境戰',25,accent),label(72,145,'歐米茄絕境驗證戰',59,white),label(74,191,title+'　P1 – P6   一圖流',32,accent),label(42,244,'基本順位　'+order,28,white),label(42,280,'時間從機制動畫起算。站位依攻略圖文示範，未取得八人同場軌跡。',24,fade))
 y=302
 row('pull',[['一仇在 A 側・普攻 2',0,0,poseAt('pull',0,pullHits[1]+.1)],['MT 讀條中回人群',1,0,.79]],['MT 穿過場心，讓王面朝 A。七人留在 C 側。','開場三次普攻都打在一仇身上。讀條開始後 MT 回到人群。'],'開場普攻與循環程序')
 row('pull',[['MT 在 C 側・普攻 4',2,0,poseAt('pull',2,pullHits[3]+.1)],['普攻 5',2,0,poseAt('pull',2,pullHits[4]+.1)]],['王從起讀到第四塔結束都朝 A。讀完後，MT 在 C 側再接兩次普攻。'],'循環程序　讀條後')
 row('loop',[['八人先在南側集合',0,0,.025],['3 號一起往正前方攔線',0,0,.16]],['每個麻將號碼各有兩人。先確認自己的號碼和同號搭檔。','3 號站在人群和王之間，其餘六人原地等。','同號只比兩人　'+order],'循環程序　南側起手')
 row('loop',[['兩名 3 號都已接到線',0,0,.24],['1 號踩塔，3 號拉開',0]],['北 → 東 → 南 → 西，找兩座塔與兩個空位。A 稍偏西也算北塔。','同號高順位取第一個，低順位取第二個。3 號各截一條線再往外拉。','踩塔順序　1 → 2 → 3 → 4　　　接線順序　3 → 4 → 1 → 2'])
 row('loop',[['4 號走入原來的線',1,0,.15],['線頭轉交，再往空位拉',1,0,.25]],['等上一輪線爆炸，4 號切進王與 3 號之間。看線頭改連自己再拉開。','本例 D3 接 MT 的線拉南，H2 接 D1 的線拉西。ST 踩北，D4 踩東。','接線後生命上限暫降至 1%。兩輪後要踩塔，先確認已補血。'],'循環程序　交接')
 row('loop',[['第 3 輪・1 號接線',2,0,.24],['第 4 輪・2 號拉開',3,0,.67]],['下一組從旁邊切入。先確認連線轉手，再分頭走。','第 3、4 輪踩塔者原先都接過線，生命上限恢復後先補血。'],'循環程序　後兩輪')
 row('panto',[['第一對火扇，先找安地',0,0,.48],['第二對出現，確認轉向',0,0,.81]],[lily?'同號高順位北、低順位南。南北全蓋時改高東、低西。':'高順位以西北為基準，低順位看東南。被蓋順轉。南北全蓋時高西低東。','順著火扇轉向，導彈在前，三人分攤在後。黃圈淡去後在原地炸。','導彈順序　1 → 2 → 3 → 4　　　光束順序　3 → 4 → 1 → 2'])
 row('panto',[['1 號直接往前放圈',1,0,poseAt('panto',1,pantoLock(-1)+.02)],['第 1 輪導彈與光束',1,0,.68]],['1 號貼前方火扇後緣，其他三人貼後方火扇前緣，隨火扇逐次前進。','第一輪 1 號單吃導彈，3 號引直線，和 2、4 號一起分攤。'],'全能之主　第一輪')
 row('panto',[['第一批，2 號先跟隊',2,0,poseAt('panto',2,pantoLock(1)+.02)],['第二批，2 號切內',2,0,poseAt('panto',2,pantoLock(2)+.02)]],['1 號從外側回隊。2 號先跟著隊伍放一批地火，再從內圈超車。','每一批各自鎖定、原地爆炸。等圈出現就讓開，避開上一批。'],'全能之主　地火')
 row('panto',[['第三批，2 號到前方',2,0,poseAt('panto',2,pantoLock(3)+.02)],['第 2 輪導彈與光束',2,0,.68]],['紅圈只在該輪導彈爆炸時出現。2 號單吃，1、3、4 分攤光束。','約 6 秒一輪，接著換 3、4 號。4 號留前方避地火。'],'全能之主　導彈')
 row('panto',[['第 3 輪・3 號導彈',3,0,.68],['第 4 輪・4 號導彈',4,0,.68]],['第 3 輪由 1 號引光束，第 4 輪由 2 號引光束。','最後一輪導彈結束後，4 號在前方避開地火。'],'全能之主　後兩輪')
 row('panto',[['最後一批地火爆炸',4,0,poseAt('panto',4,pantoLock(pantoLast)+3.19)],['4 號留前方',4,0,poseAt('panto',4,100.87)]],['4 號在前方避開腳下圈。1、2、3 號分攤後繼續躲地火。'],'全能之主　末輪')
 row('kyrios',[['雙坦在北，六人圈內',1,0,poseAt('kyrios',1,107.95)],['首批三人吃直線',1,0,poseAt('kyrios',1,108.09)]],['雙坦北側重疊開無敵，連吃五次扇形。其他六人分兩批吃直線。','由西經南到東　'+(lily?'D3、D1、H1、H2、D2、D4':'H1、D1、D3、D4、D2、H2')])
 row('fire',[['雙坦北，兩補南',0,0,.1],['防禦程序生效，確認目標',1,0,.1]],['例　M 側 MT、H1、D1、D3　／　F 側 ST、H2、D2、D4','防護程序M 就打 F，防護程序F 就打 M。先維持站位，等雙坦吃完死刑。'],'防禦程序　四人一組')
 row('fire',[['兩王各自讀條 5 秒',2,0,.37],['雙坦紅圈，其他人遠離',2,0,.54]],['一王一坦，各打一仇。雙坦分開開減傷，其他人遠離兩個半徑 5 公尺的紅圈。','太陽射線結束後再排協同順位。'],'太陽射線　雙坦同時受擊')
 row('party',[['同列重複，下方換邊',0],['交換後的左右組',1,0,.93]],['由北往南，左列 H1、MT、D1、D3，右列 H2、ST、D2、D4。','示例　左列 ○ 重複，MT 換到右組。右列 □ 重複，D2 換到左組。'],'隊伍協同　圖形分組')
 row('party',[['盾 ＋ 刀腳',2,0,.7,0],['盾 ＋ 普通腿',2,0,.7,1]],['外側 M 和正對面的 F 成對。看 F 的腿，先不用拉開配對線。','M 持盾，靠近 M。刀腳留正中，普通腿避開十字。'],'隊伍協同　男盾')
 row('party',[['劍 ＋ 刀腳',2,0,.7,3],['劍 ＋ 普通腿',2,0,.7,2]],['M 持劍，離開 M 的圓。刀腳靠 F 的正面，普通腿站側面。'],'隊伍協同　男劍')
 row('party',[['故障：中',4,1,.39],['故障：遠',4,0,.39]],['大眼為北，由近眼讀到遠眼。左列固定 ○ × △ □。','中線右列　○ × △ □　　　遠線右列　'+(k!==2?'□ △ × ○':'□ × △ ○'),'中線 20～26。遠線 35 以上，頭尾貼近眼炮兩側，中兩排靠場邊。'],'隊伍協同　大眼散開')
 row('knock',[['右側雙標示例・遠線',0,1],['三男在 B・遠線落點',3,1]],['同側兩標，離眼較遠的標記者和同圖搭檔換組。各一標不換。',k!==2?'此例 H2（×）比 D4（△）更遠，H2 與 D1 換。':'此例 D4（△）比 H2（×）更遠，D4 與 D3 換。','三男作北。左組西，右組中線南、遠線東。落地再檢查距離。'])
 row('limit',[['MT 拉 M，F 留在中央',0,0,.28],['兩王在場中重合',0,0,.42]],['擊退分攤後先確認仇恨。原本負責 M 的坦克接回 M，穿過場心將 M 拉中。','F 本來就在中央。協作程序LB 後，F 自行移到北方讀條。'],'協作程序LB　雙體回場')
 row('limit',[['M 向 MT 普攻',0,0,poseAt('limit',0,66.12)],['M 停手，F 繼續普攻',0,0,poseAt('limit',0,74.32)]],['兩王回場後，M 和 F 各打自己的一仇。M 準備護盾時，F 仍會攻擊另一坦。'],'協作程序LB　雙坦普攻')
 row('limit',[['真南引弓，雙坦截線',1],['兩坦到盾前分開',3,0,.555]],[lily?'MT 接西半含 A，ST 接東半含 C，兩坦順時針拉。':'MT 接西北或東北，ST 接西南或東南，兩坦順時針拉。',(k===2?'面向盾，本例':'面向盾，')+'MT 左、ST 右。中盾坦繞外，另七人回中。','宇宙記憶用團減。先擊倒 M，再擊倒 F。'])
 row('limit',[['線先連非坦克',1,1,poseAt('limit',1,87.48)],['兩坦直接接線',1,1,poseAt('limit',1,88.25)]],['六人留在引弓位，雙坦各截一條，確認劍線轉移後拉開。','線在西北與東南時，MT 接西北，ST 接東南，兩坦順時針拉。'],'極限技　接劍線')
 row('limit',[['盾連擊S・MT 中盾',3,0,.672],['MT 繞外、ST 回中',4,0,.32]],['以 MT 中盾為例。ST 中盾時兩人交換分工。','中盾者沿目標圈外側繞行，其餘七人在中央分攤能量投射。'],'協作程序LB　盾連擊S')
 row('limit',[['七人分攤',4,0,.68],['宇宙記憶',5,0,poseAt('limit',5,120.42)]],['雙坦一人繞外，一人回中。七人一起開減傷處理核爆與能量投射。','宇宙記憶由大眼施放，全隊補滿並開團減。'],'協作程序LB　分攤與宇宙記憶')
 row('arms',[['紫、白、無標各自排序',0,0,.12],['貼邊等第三圈',1,0,.505]],['紫圈依基本順位由西繞南至東。白圈各搭配一名無標。','兩組白圈往北。貼邊等第三圈炸完，短切進去避第四圈，再回場邊。'])
 row('arms',[['白圈與無點名分攤',3,0,.32],['紫圈散開，避第二批拳頭',3,0,.91]],['第二輪等第一批拳頭與第三圈都炸過，斜切進兩者重疊處。','白圈先結算，紫圈維持間距。最後一圈擴散波後還有拳頭。'],'轉場　狙擊與拳頭')
 row('hw',[['分路繞行，線組等待',1,0,.16],['塔組就位，線組出圈',1,0,poseAt('hw',1,62.1)]],[hwTraffic[k]+(lily?'先到先選塔。':''),'例中藍毒配大圈，紅毒配分攤。先選同色塔，分路繞行，別穿過帶毒隊友。'],'你好，世界　分路選塔')
 row('hw',[['塔判定，先接任務',1,0,.73],['等塔炸完，再靠近塔主',2,0,.16]],['紅綠線在塔外吃大圈。藍線在兩座分攤塔之間，各跟一人分攤。','吃到大圈或分攤，接手的是下輪任務。紅毒和藍毒要碰到塔主才會傳。'],'你好，世界　前 3 輪')
 row('hw',[['一對一接毒，藍線拉斷',2,0,.38],['紅綠線往內，藍線穿出',3,0,.14]],[hwHandover[k],'D1 找 MT、D2 找 ST。D3、D4 等易傷消失，再分別穿過 H1、H2。'],'你好，世界　接毒')
 row('hw',[['等易傷消失，合紅綠線',3,0,.37],['原塔主留在原處等毒爆',3,0,poseAt('hw',3,71.3)]],['紅綠線接毒後折返內側，等魔法受傷加重消失才碰斷。','遠離原塔主周圍 5 公尺，舊毒炸完再換路。新毒各自倒數 27 秒。'],'你好，世界　避開舊毒')
 row('hw',[['第 2 輪・重新選塔',4,0,.18],['第 3 輪・重新選塔',7,0,.18]],['大圈改遠線，分攤改近線。上一輪近線接大圈，遠線接分攤。',hwTraffic[k]+' 每輪看新塔位置，圖中方位僅為示例。'],'你好，世界　換路')
 row('hw',[['先合紅綠線',10,0,.37],['兩個大圈單吃，兩組三人分攤',10,0,.48]],['六人都在分攤側，紅綠線先合斷，回兩側參加分攤。','已經有免疫，不用傳毒。補血，等易傷消失。'],'你好，世界　第四輪')
 row('hw',[['再拉斷藍線',10,0,.78],['避開最後一輪舊毒',10,0,poseAt('hw',10,136)]],['分攤後補血，等魔法受傷加重消失再拉斷藍線。原塔主分開等毒爆。','全員集合補血，確認有上溢免疫抵消嚴重錯誤的大圈。'],'你好，世界　結束')
 row('tv',[['電視照東・轉身定位',2,0,.97],['電視照西・八人命中',3,1,.67]],['電視順位　'+(lily?'MT、ST、D1、D2、D3、D4、H1、H2':'H1、H2、MT、ST、D1、D2、D3、D4'),'白箭頭指角色正面，藍箭頭指照射方向。王電視照無標 2、3。','小電視 1 照外，2 照北，3 照南。四面各照兩人，每人只中一次。'])
 const two=tvPlan('tv',k,0)[2],who=roles[two.owner],duo=two.targets.map(i=>roles[i]).join('、')
 row('tv',[[who+' 左側・面'+tvDirection(two.aim+90),2,0,.97,1],[who+' 右側・面'+tvDirection(two.aim-90),2,0,.97,2]],['本例只標出 2 號小電視的半場。'+who+' 兩種面向都照到 '+duo+'。',k===2?'2、3 號可向外稍斜，避免照到無標 3。確認兩人都在照射側。':'每面會從照射半場隨機選兩人。半場內只留指定兩人。'],'小電視　左右轉身')
 row('tv',[['電視後・第一次普攻',3,0,poseAt('tv',3,174.76)],['第二次普攻',3,0,poseAt('tv',3,177.81)]],['電視結算後仍會普攻一仇，注意坦克血量。'],'探測式波動炮　後續普攻')
 row('blue',[['散開與兩個分攤標',1],['H1 和 D2 換組示例',2,0,.16]],['左列　MT、D3、H1、D1　　　右列　ST、D4、H2、D2','同側雙標，較南的標記者跟對面近戰交換。兩組到 C 兩側分攤。'])
 row('rings',[['第二圈後，等直線',0,0,.67],['切進去躲第三圈',1,0,.25]],['本例點 D1、D4，兩列都不換人。第二圈先炸，個人直線稍後才到。','等直線命中再切進第二圈的空位。移往 C，先別急著出外圈。'],'擴散波　第二輪')
 row('rings',[['第三輪・D4 與 D2 有分攤標',2,0,.55],['D2 與 D1 互換',3,0,.085]],['右列有兩個分攤標。D4 留右，D2 到左，左列的 D1 補到右組。','先等八方直線打完，再往南側走。'],'第三輪　同側雙標換位')
 row('rings',[['第三圈後回外分攤',1,0,.584],['第三輪・先在外分攤',3,0,.545]],['第二輪在第三圈炸過的位置分攤。第三輪先在原本的外圈分攤。','第三輪先分攤，等第二圈炸完再進。藍屏讀完前壓到 20% 以下。'],'擴散波　兩輪分攤時機')
 rayRow('ray')
 row('delta',[['大眼為北，藍蟲側',0],['同色拳由內組調整',1]],['藍線去蟲側，紅綠線去最終歐米茄側。異色拳重疊引導。',lily?'內藍先斷，外藍往手臂移動時斷。':'外藍實體化即斷，內藍引完拳後再拉斷。','藍線內組兩人引盾，其他六人就近各引一手。'])
 row('delta',[['長藍線斷後靠向短線',2,0,.73],['離開拳圈',3,0,.6]],[k===2?'外組長線斷後往內組靠，短線組原地等。':'內組長線斷後往外組靠，短線組原地等。','等上一條線的易傷消失、拳圈出現，再離開拉斷短藍線。內藍引盾。'],'Δ　拳頭落點')
 row('dworld',[['電視朝北，小電視朝南',1,0,.56],['紅綠線四人吃電視',1,0,.67]],['王電視照 D1、D3。H2 左側有小電視，面西照南，照到 D2、D4。','白箭頭指角色正面，藍箭頭指照射方向。其他藍線留在兩面之間。'],'Δ 電視與小電視')
 row('dworld',[['安全側不動，等狀態消失',2,0,poseAt('dworld',2,79.24)],['危險側靠近斷線',2,0,poseAt('dworld',2,deltaFirst(k)-.34)]],['本例蟲在西，朝北打 210°，兩側各超過半場 15°。','眼睛旁邊沒有安全區，八人站在斜邊南側，等蟲炮判定。'],'Δ 蟲炮範圍')
 row('dworld',[['蟲炮判定',2,0,.92],['一傳，世界第二跳',3,0,.79]],['中盾者往光頭側，另三名藍線分攤。中盾和小電視可能是同一人。',lily?'外綠先斷、不拿層。無世界藍線接近傳，內綠接遠傳。':'內綠餘約 15 秒斷、接近傳。外綠接遠傳，餘約 2 秒合斷。','近、遠各傳兩跳，接遠世界的紅綠線還不能碰斷。'],'Δ 分攤與一傳')
 row('dworld',[['先靠近，保持間隔',3,0,poseAt('dworld',3,93.65)],['易傷消失後合斷',3,0,poseAt('dworld',3,deltaSecond+.04)]],['最後一對接完遠世界，等全隊魔法受傷加重消失才合斷。',k===2?'本例斷線時紅綠線倒數約 2 秒。六人一層，兩人零層。':'世界傷害的易傷持續 5 秒。結束後六人一層、兩人零層。'],'Δ　最後一條紅綠線')
 rayRow('dworld')
 row('sigma',[['手臂為南，先排圖形',0,0,poseAt('sigma',0,130.55)],['鋼鐵點名，比順位',1,0,.38]],['雙標的上對左北右南，下對左西右東。四種圖形由上往下比。',lily?'單標上對無標東北、下對無標西北。搭檔各去對角。':'單標上對無標西北、下對無標東北。搭檔各去對角。','散開後記自己的實際地標，擊退塔沿用。'])
 row('sigma',[['中線八方散開',2,0,.98],['遠線八方散開',2,1,.98]],['無標引手，其他六人分開引炮。記住腳下地標，出塔後再對應塔位。'],'Σ　手臂與八方散開')
 row('stower',[['中線六塔',3],['遠線五塔',3,1]],['圖表皆真北向上。星尖在 A、密側在 C，從最北一排左側起順時針讀。','中線　'+towerLists(false)[k],'遠線　'+towerLists(true)[k],'＋ 表示兩人同塔。中線進塔心，遠線靠塔外緣，搭檔距離仍須合格。'])
 row('stower',[['中線・擊退前',2,0,.72],['中線・擊退後',2,0,.96]],['從中心朝認領塔走出一小段。擊退 13 單位後，確認搭檔距離與人數。'],'Σ　擊退落點')
 const run=(cap,sec,cross=0,v=1)=>[cap,1,v,poseAt('sworld',1,sec),cross]
 row('sworld',[['順轉起跑位',0,1,.93],run('刀腳・進中線',173.71)],[
 ['一層且無世界者標攻擊。攻擊 1～3 站 F 側，其餘站對面。','攻擊 1～3 在 F 側。攻擊 4、禁止、兩名世界持有者在對面。','F 側三人都沒有世界，至少兩人有一層。本例雙坦引手。'][k],
 '面向 F，以 F 為北。刀腳時跟在尾炮後，進中線避開兩側。'],'Σ　起跑與刀腳')
 row('sworld',[run('十字・斜外等候',173.71,1),run('十字消失後分流',176.32,1)],[
 '普通腿先躲在斜外側，十字消失再起跑。尾炮每 0.6 秒轉 9°。',
 ['攻擊 1 西北、2 東北。順轉 2 追一個場標，1 往另一角。','攻擊 2 順著轉向走一個場標，3 往反方向引手。','本例攻擊 1 隨轉向，2 往另一角。禁止 1 北外、2 南外。'][k]],'Σ　十字與引手')
 row('sworld',[run('順轉・沿途離隊',176.98),run('順轉・第 14 發',178.43)],[
 ['順轉時攻擊 3 追到東、4 追到西。兩人靠場邊，遠世界收在西內。','順轉攻擊 1 追到東、4 追到西，各走兩個場標。遠世界在西內。','順轉鎖鏈 1 追到西，鎖鏈 2 在西偏南四格，近世界走到西內。'][k],
 k===2?'遠世界在南內。兩名禁止留在南北外圈。':'近世界收南內，另兩人停在南外。引手兩人各守一角。'],'Σ　尾炮沿途分流')
 row('sworld',[run('逆轉・各自分流',176.98,0,0),run('逆轉・到位',179.94,0,0)],[
 ['逆轉時攻擊 1、2 固定西北、東北。3 西外、4 東外，遠世界東內。','逆轉時攻擊 2 西北、3 東北。1 西外、4 東外，遠世界東內。','逆轉時攻擊 1 西北、2 東北。近世界東內，鎖鏈 1 東、2 東偏南。'][k],
 '等引手與世界結算，保持各自站位。'],'Σ　逆時針')
 row('sworld',[['手臂與兩個世界',2,1,.006],['世界第二跳',2,1,.79]],[
 '引手兩人避開兩條世界傳遞路線。近世界每次找最近者，遠世界找最遠者。','兩個世界各命中三人，結束後四人兩層、四人一層。'],'Σ　順轉二傳')
 rayRow('sworld')
 row('omega',[['第一組・盾＋刀腳・A',1,0,.88],['第二組・劍＋杖・B',2,0,.89]],['刀腳　男盾選男側近（男一），男劍選女側近（女一）。','普通腿　男盾選男側中（男三），男劍選男側遠（男七）。','避開中央掃射，第二輪轉 90°，遠點間開疾跑。F 普攻只命中一仇坦克。'])
 row('oworld',[['王電視照東',0,0,.85],['電視命中 D1、D2',1,0,.18]],['這輪只有王電視。排除 Ⅰ 世界，先選 Ⅱ 且兩層者，再補其他兩層。','D1 和 D2 分開站在電視側。其餘六人留在另一側處理世界。'],'Ω 王電視')
 row('oworld',[['世界第二跳',1,0,.79],['三傳後的層數',2]],[(k===2?'遠世界在南內，近世界在電視對側內圈。':'面向電視，遠右內、近後內。')+'三傳後兩人三層、六人兩層。'],'Ω 三傳')
 row('olast',[['三層者各截一條線',0,0,omegaBlasterMoments(k).at(-3)[0]],['接到後分到蟲的左右',0,0,omegaBlasterMoments(k).at(-2)[0]]],['走進蟲和原持線者之間，確認線轉到自己再拉開。線爆完才微調。','面向蟲，遠世界在右內，近世界在後內。兩條傳遞各命中三人。'],'Ω　接蟲線')
 row('olast',[['第一跳',1,0,.5],['第二跳',1,0,.79]],['綠色為近世界，金色為遠世界。每一跳都從上次受擊者重判最近或最遠。','四傳後全員三層。補滿接線者，處理雙擊，盲信前將 F 壓至 20% 以下。'],'Ω　四傳')
 rayRow('olast')
 row('olast',[['盲信・目標圈南緣集合',3,0,poseAt('olast',3,299.46)],['擊退至南側場邊',3,0,.68]],['盲信讀完前，F 的體力要低於 20%。全員集合，往正南被擊退。','落地後進入過場。從擊退到 P6 能選取王約 55 秒。'],'盲信　擊退與過場')
 row('memory',[['過場結束・南側起點',0,0,.0001],['MT 往 A，ST 往 2 外',0,0,.39]],[lily?'巨集寫 ST 東外，本圖配合補師距離，示範站 2 號稍外接最遠普攻。':'本例 MT 往北穿過場心，ST 在 2 號稍外接最遠普攻。六人直走西南內圈。'],'宇宙記憶　開場')
 row('memory',[['宇宙記憶',0],['主仇恨與最遠者接普攻',2,0,.36]],['預排一坦三級極限技，配合護盾與團減。普攻 MT 北內，ST 在 2 號標點稍外側。','開場傷害後，八人各可回充一次極限技。每次等量表回滿再接下一棒。'])
 row('arrow',[['天箭內先亮示例',0],['第一次宇宙龍炎',2]],[k===1?'六人在西南躲箭，龍炎時踩 3 號標。雙坦分角。':'六人在西南躲箭。雙坦分角，本例 MT 西北、ST 東南。','宇宙龍炎時 MT 北內、ST 東內吃最近，西南六人最遠。普攻前 ST 退到 2 號標點稍外側。'])
 row('arrow',[['內先亮・第二拍',1,0,.17],['外先亮・第二拍',1,1,.17]],['兩組直線先後出現，先躲第一組，再往剛才炸過的位置移動。','左右圖為不同開局，分別點圖可看完整路徑。'],'天箭　兩種起手')
 const compass=clockOrders[k].map(i=>roles[i]).join('、')
 row('exa',[['第三圈位置與首發地火',1,0,.32],['第六圈鎖定',1,0,9.56/13.2]],['首發通過後往生成方向轉彎。第六圈一固定就往八方散開。','北起順時針　'+compass])
 row('exa',[['八方向散開',2,0,poseAt('exa',2,135.96)],['雙坦與六人分攤',3,0,.67]],[k!==2?'兩批直線後，南 C 集合，兩坦站最前。':'兩批直線後，東 B 集合，兩坦站最前。'],'地火與波動炮　散開與分攤')
 row('exa',[['首批隨機四人',2,0,.34],['其餘四人',2,0,.67]],['這次先打 MT、ST、H2、D1，再打另外四人。實際依當次隨機點名。','兩批都過後才收隊。雙坦朝同一側站在王和六人中間。'],'地火後　兩批波動炮')
 row('agun',[['內先亮・兩人一組',0,0,poseAt('agun',0,158.09)],['外先亮・兩人一組',0,1,poseAt('agun',0,158.09)]],['依數字場標兩兩集合，和搭檔一起躲天箭，再分成八方。',k===2?'D3 往 A，MT 留在 4。其餘三組坦補走向正點、輸出留在斜點。':'坦補走向正點，輸出留在斜點。每次只跨過已經炸完的線。'],'宇宙天箭與波動炮　雙人站位')
 row('agun',[['天箭中第一批直線',2,1,.24],['雙坦擋槍',3]],['天箭重新判斷內外。八方和上一次相同，兩次直線打不同四人。',k!==2?'等最後天箭結束再到南 C 分攤。':'等最後天箭結束再到東 B 分攤。'])
 row('agun',[['第一批直線',2,0,.23],['第二批直線',2,0,.61]],['這次先打坦補只是示例。等第二批與最後一拍天箭結束再集合。'],'天箭　兩批波動炮')
 row('dive',[['第六圈鎖定後，雙坦切入',0,0,poseAt('dive',0,208.6)],['六圈後原方向分攤',1,0,poseAt('dive',1,212.48)]],['中央集合，看外圈四道地火依序出現。腳下第一圈固定才起跑。','第六圈固定，面向王，MT 走左前、ST 走右前，六人在外側分攤。','落地後沿原方位調整內外，ST 最遠。兩名近戰各交一次三級極限技。'])
 row('dive',[['第一次普攻',2,0,.57],['第二次普攻',2,0,.85]],['圖中第六圈旁的安全區在北。六人原方向向內，雙坦留在各自一側。','ST 沿自己的方向退到目標圈外。兩次普攻都由主仇恨和最遠者承受。'],'第二次宇宙龍炎後　兩次普攻')
 row('meteor',[['隕石八方',0,0,poseAt('meteor',0,234.96)],['法系瞄準中央五顆小隕石',1,0,poseAt('meteor',1,239.5)]],['北起順時針　'+clockOrders[k].map(i=>roles[k!==2?(i===0?6:i===6?0:i):i]).join('、'),'法系三級極限技清中間五顆，再從北向南用遠敏三級極限技打兩顆大隕石。','D3 有核爆，五人在南 C。D3 無核爆，五人在北 A。'])
 row('meteor',[['散開第 1 批',1,0,.01],['散開第 2 批',1,0,.26]],['首輪兩批各四人，兩批相隔約一秒。第一批之後約六秒，下一輪開始。'],'宇宙流星　分批判定')
 row('meteor',[['散開第 3 批',1,0,.51],['散開第 4 批',1,0,.76]],['新一輪點名會重抽。兩批相隔約一秒，第一批四人中招後，接著換其餘四人。'],'宇宙流星　第二輪')
 row('meteor',[['D3 有核爆，五人往南',3,0,poseAt('meteor',3,253.6)],['D3 無核爆，五人往北',3,1,poseAt('meteor',3,253.6)]],['D3 留在北側施放極限技。核爆標記出現就分頭就位，三人散開、五人分攤。'],'宇宙流星　依 D3 調整')
 row('magic',[['坦三級極限技擋傷害',0],['補三級極限技清倒數',1]],['本例第一次 MT 接 H1，第二次 ST 接 H2。','等魔數狀態出現才開補三級極限技。最後一次近戰三級極限技不再回充。'])
 chunks.push(box(0,y,W,158,'#101b2c'),label(42,54,'歐米茄絕境驗證戰　/　'+title+'　　非官方繁中整理',29,accent),label(42,96,k===1?'依莫古力攻略組修正版一圖流及影片整理　BV1Fk4y1n7MD / BV1vz4y1B7xP':lily?'依 Lily Doll 公開巨集主文整理　Lodestone 5178791':'依 Tuufless 的 Elemental 圖解整理　ffxiv.tuufless.com/elemental/top/',23,white),label(42,133,'場圖 © 莫古力攻略組 Nanjolno灰　遊戲圖示 © SQUARE ENIX',23,fade))
 y+=158
 const svg=`<svg width="1000" height="${y}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${chunks.join('')}</svg>`
 fs.writeFileSync('.build/'+key+'.svg',svg)

 console.log(key,svg.length,y)
 web({key,title,k,defs,blocks,accent,rayRow,capture})
}
function web({key,title,k,defs,blocks,accent,rayRow,capture}){
 const combos=[0,1,2,3].flatMap(j=>[0,1,2,3].filter(l=>l!==j).map(l=>[j,l]))
 const legal=Object.fromEntries(combos.map(pair=>[pair.join(''),[0,1,2].filter(i=>mogAllowed(i,pair))]))
 const lb=blocks.filter(o=>k===2&&(o.id==='magic'||o.id==='memory'&&o.frames[1].url.includes('step=3')))
 const templates=[],plans={}
 const rows=blocks.filter(o=>o.name.startsWith('太陽射線　')&&o.p===5)
 const guns=blocks.filter(o=>k&&['exa','agun'].includes(o.id)&&o.frames[1].cap.includes('雙坦'))
 const remember=svg=>{
  let n=templates.indexOf(svg)
  if(n<0)n=templates.push(svg)-1
  return n
 }
 for(const index of k===1?[0,1,2]:[0]){
  for(const pair of combos){
   if(!mogAllowed(index,pair))continue
   jobPair=pair;mogPlan=index
   const code=(k===1?String(index):'')+pair.join('')
   const option={axis:index,team:'MT '+tankNames[rayJobs(k)[0]]+' ／ ST '+tankNames[rayJobs(k)[1]],r:[],guns:''}
   option.label=solarRounds(k).map(r=>[r.summary,r.swap?roles[r.first]+' → '+roles[r.second]:r.skill])
   for(const id of rayIds)rayRow(id,(id,frames,lines,name)=>{
    const pics=frames.map(([caption,s,v,f])=>{
     const pic=capture(id,s,v,f,0)
     const svg=prefix('<use href="#floor"/>'+pic.art+linkedPlayers(pic,pic.P,f)+drawPartyMembers(pic,pic.P,true,true),'p5')
     return [caption+'  ·  '+atTime(id,s+f),remember(svg)]
    })
    option.r.push({lines,name,pics})
   })
   if(k===1)option.guns=mogPlan===2?'方案三　第一次擋槍用減傷，第二次擋槍與第二次宇宙龍炎各用一次無敵。':'兩次宇宙龍炎用減傷，兩次擋槍各安排一坦開無敵。'
   if(k===2)option.guns=code==='13'?'騎士 MT 先開無敵，絕槍 ST 第二次開，另一坦搭配減傷。':'通常由 ST 先開無敵，MT 第二次開，另一坦搭配減傷。'
   if(!k)option.source=jpSource()
   option.lb=lb.map(({id,ix,frames})=>{
    const u=new URLSearchParams(frames[0].url.split('#')[1])
    const f=+u.get('at'),pic=capture(id,+u.get('step')-1,+u.get('v'),f,0)
    const svg=prefix('<use href="#floor"/>'+pic.art+linkedPlayers(pic,pic.P,f)+drawPartyMembers(pic,pic.P,true,true),'p6')
    return [id+'-'+ix,posterLB(id==='magic'),remember(svg)]
   })
   plans[code]=option
  }
 }
 mogPlan=0;jobPair=[1,3]
 const choices=['方案一','方案二','方案三']
 const select=(id,title,labels)=>'<label>'+title+'<select id="'+id+'" aria-label="'+title+'">'+labels.map((name,i)=>'<option value="'+i+'">'+name+'</option>').join('')+'</select></label>'
 const tankControls=`<section class="tankTools"><div class="tankHead"><b>太陽射線 · 雙坦分工</b><a href="#${rows[3].id}-${rows[3].ix}">盲信前 ↓</a></div><div class="selection">${select('mtJob','MT',tankNames)}<button type="button" id="reverseJobs" aria-label="交換 MT 與 ST 職業" title="交換 MT 與 ST 職業">⇄</button>${select('stJob','ST',tankNames)}${k===1?select('axisMenu','無敵軸',choices):''}</div><div id="pairSource" aria-live="polite"></div><div class="rayHeading"><span>時機</span><span>處理</span><span>技能或換坦順序</span></div><div id="rayLinks"></div><small>點選組別跳至判定圖。下載長圖採用騎士與絕槍戰士的預設示例。</small></section>`
 const planData=JSON.stringify({k,legal,plans,templates,rows:rows.map(o=>o.id+'-'+o.ix),guns:guns.map(o=>o.id+'-'+o.ix)})


 const src=k===1?'https://www.bilibili.com/opus/800287973844189204':k===0?'https://jp.finalfantasyxiv.com/lodestone/character/34120564/blog/5178791/':'https://ffxiv.tuufless.com/elemental/top/'
 const posterLinks=`<nav class="switcher" aria-label="切換攻略"><a href="lily.html" ${k===0?'aria-current="page"':''}>Lily Doll</a><a href="moogle.html" ${k===1?'aria-current="page"':''}>莫古力</a><a href="tuufless.html" ${k===2?'aria-current="page"':''}>Tuufless</a></nav>`
 // One reusable image for each legal quadrant, weapon and cannon axis.
 // The two rounds are selected independently on the page.
 const times={},omegaTemplates={},omegaFrame=blocks.find(b=>b.id==='omega')
 function omegaPic(id,f){
  const u=new URLSearchParams(f.url.split('#')[1])
  const s=+u.get('step')-1,at=+u.get('at')
  const pic=capture(id,s,+u.get('v'),at,0)
  let art=pic.art+linkedPlayers(pic,pic.P,at)+drawPartyMembers(pic,pic.P,true,true)
  if(id==='omega'&&s===1){
   art=art.replace(omegaClones(omegaActive().rounds[1],false),'')
  }
  return prefix('<use href="#floor"/>'+art,'p5')
 }
 for(let m=0;m<4;m++)for(let w=0;w<4;w++)for(let axis=0;axis<2;axis++){
  for(let n=0;n<2;n++){
   omegaCode=n?[(m+3)%4,0,0,w,1-axis,0,0].join(''):[m,0,w,0,axis,0,0].join('')
   omegaTemplates['r'+[n,m,w,axis].join('')]=omegaPic('omega',omegaFrame.frames[n])
  }
 }
 const worldBlocks=blocks.filter(({id,frames})=>id==='oworld'||id==='olast'&&+new URLSearchParams(frames[0].url.split('#')[1]).get('step')<=2)
 for(let tv=0;tv<2;tv++)for(let bug=0;bug<4;bug++){
  omegaCode='30020'+tv+bug
  for(const b of worldBlocks){
   const key=b.ix+'-'+tv+bug
   const adjust=b.id==='olast'&&b.frames[0].url.includes('step=1')
   if(adjust)times[key]=omegaBlasterMoments(k).slice(-3,-1).map(([p])=>[p,atTime('olast',p)])
   omegaTemplates[key]=b.frames.map((f,n)=>{
    const url=adjust?f.url.replace(/&at=[^&]+/,'&at='+times[key][n][0]):f.url
    return omegaPic(b.id,{url})
   })
  }
 }
 omegaCode=omegaKit.base
 const omegaData=JSON.stringify({times,imgs:omegaTemplates,ix:omegaFrame.ix,world:worldBlocks.map(b=>[b.ix,b.id])}).replaceAll('<','\\u003c')
 const omegaSettings='<section class="omegaTool"><b>Ω　機制變化</b><div class="omegaSettings" id="omegaOptions"></div><p id="omegaAnswer" aria-live="polite"></p><small>點圖可播放所選組合。下載長圖採用預設示例。</small></section>'


 const flow=blocks.map(({p,id,name,frames,lines,effects,ix},i)=>{
  const header=blocks[i-1]?.p===p?'':`<h2 id="p${p}"><span>P${p}</span> ${phases[p-1]}</h2>`
  return header+(id==="omega"?omegaSettings:"")+(ix===rows[0].ix?tankControls:"")+`<article id="${id}-${ix}"${name.endsWith(" ・ 共通")?' class="common"':""}><h3><span>${String(ix).padStart(2,'0')}</span>${name}</h3><p class="castNames">${data.find(d=>d.id===id).en}</p><div class="frames">${frames.map(({svg,url,cap})=>`<a href="${url.replaceAll('&','&amp;')}" aria-label="開啟動畫　${name} ${cap}"><strong>${cap}</strong><svg viewBox="-245 -245 490 490" role="img" aria-label="${cap}">${svg}</svg></a>`).join('')}</div>${effects.length?`<div class="effectStrip" aria-label="相關狀態對照">${effects.map(([n,label,stacks])=>`<span title="${statusNames[n][0]}　#${n}">${statusIcon(n,stacks)}${label}</span>`).join('')}</div>`:''}<ul>${lines.map(x=>'<li>'+escape(x)+'</li>').join('')}</ul></article>`
 }).join('')
 const html=`<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex"><title>${title} 一圖流｜歐米茄絕境驗證戰</title>
<link rel="stylesheet" href="posters.css"><link rel="icon" href="data:,"></head>
<body style="--ac:${accent}"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>
<div class="top"><div class="wrap"><div class="links"><div class="skillSwitch" data-skill-switch role="group" aria-label="招式名稱語言"><span>招式</span><button type="button" lang="zh-Hant" data-skills="zh" title="繁體中文" aria-label="招式名稱・繁體中文" aria-pressed="true">中</button><button type="button" lang="en" data-skills="en" title="English" aria-label="招式名稱・English" aria-pressed="false">EN</button><button type="button" lang="ja" data-skills="ja" title="日本語" aria-label="招式名稱・日本語" aria-pressed="false">日</button></div><a id="back" href="./#m=pull&amp;g=${k}">← 動畫攻略</a><b>${title}　／　一圖流</b><a class="download" href="${key}.jpg" download="TOP-${title}.jpg">下載長圖 ↓</a></div><nav class="tabs" aria-label="階段">${phases.map((x,i)=>`<a href="#p${i+1}">P${i+1}<span> ${x}</span></a>`).join('')}<button type="button" role="switch" id="foldShared" aria-checked="false"><i></i>摺疊共通</button></nav></div></div>
<main class="wrap"><header><small>最終幻想 XIV　/　絕境戰</small><h1>歐米茄絕境驗證戰</h1>${posterLinks}<p>基本順位　H1 → MT → ST → D1 → D2 → D3 → D4 → H2</p><p>灰底為三套攻略共通的處理方式。點圖回到對應時刻。依公開技能時間軸編排，點名與走位為教學示例。</p><button id="zoom" aria-pressed="false">放大站位圖</button><a href="${src}" target="_blank" rel="noreferrer">攻略原文 ↗</a></header>${flow}<p class="credit">P3、P4 地板取自 Tuufless。外緣、其他場地與雙股連線取自莫古力攻略組一圖流。箭頭、擊退及核爆使用 RaidPlan 圖示，倒錐採用 Tabler。<a href="credits.txt" target="_blank" rel="noopener">素材來源及授權</a>。場標、職能與狀態圖示取自 XIVAPI，隊員標記取自 FFXIV Online Wiki。FINAL FANTASY XIV © SQUARE ENIX。</p><footer>${title}　/　非官方繁中圖解　<a href="#top">回頁首 ↑</a></footer></main>
<script>
function updateTanks(data){
 const {k,legal,plans,templates,rows,guns}=data
 const pref='omega-party-v2',params=new URLSearchParams(location.search)
 let saved={}
 try{saved=JSON.parse(localStorage.getItem(pref))||{}}catch{}
 const raw=params.get('axis')||'',old=/^[0-2][0-3]{2}$/.test(raw)
 const legacy=old?raw.slice(1):params.get('jp')==='1'?'23':null
 const valid=s=>typeof s==='string'&&Object.hasOwn(legal,s)
 const linked=[params.get('jobs'),legacy].find(valid)
 let jobs=linked||[saved.jobs,'13'].find(valid)
 let axis=old?+raw[0]:/^[0-2]$/.test(raw)?+raw:linked?0:Number(saved.axis)
 const el=id=>document.getElementById(id)
 const menu=el('axisMenu'),selectors=[el('mtJob'),el('stJob')],tabs=el('rayLinks')
 function syncParty(q){
  q.delete('jp')
  q.set('jobs',jobs);q.set('axis',axis)
 }
 function redraw(){
  if(!legal[jobs].includes(axis))axis=0
  const plan=plans[(k===1?String(axis):'')+jobs]
  selectors.forEach((sel,i)=>{
   sel.value=jobs[i]
   for(const opt of sel.options)opt.disabled=opt.value===jobs[1-i]
  })
  if(menu){
   menu.value=String(axis)
   for(const opt of menu.options)opt.disabled=!legal[jobs].includes(+opt.value)
  }
  el('pairSource').textContent=plan.source||''
  try{localStorage.setItem(pref,JSON.stringify({jobs,axis}))}catch{}
  const page=new URL(location.href)
  syncParty(page.searchParams)
  try{history.replaceState(null,'',page)}catch{}
  for(const a of document.querySelectorAll('.switcher a')){
   const u=new URL(a.href)
   syncParty(u.searchParams)
   a.href=u.href
  }
  for(const a of document.querySelectorAll('.frames a,#back')){
   const [path,hash]=a.getAttribute('href').split('#'),q=new URLSearchParams(hash)
   syncParty(q)
   a.setAttribute('href',path+'#'+q)
  }
  tabs.replaceChildren()
  rows.forEach((id,i)=>{
   const a=el(id),r=plan.r[i]
   const jump=document.createElement('a')
   jump.href='#'+id
   const title=document.createElement('b')
   title.textContent=['Δ 前','Σ 前','Ω 前','盲信前'][i]
   const label=document.createElement('strong'),move=document.createElement('span')
   label.textContent=plan.label[i][0];move.textContent=plan.label[i][1]
   jump.append(title,label,move)
   tabs.append(jump)
   a.querySelector('h3').lastChild.textContent=r.name
   a.querySelector('ul').replaceChildren(...r.lines.map(line=>{
    const li=document.createElement('li')
    li.textContent=line
    return li
   }))
   a.querySelectorAll('.frames a').forEach((frame,n)=>{
    const [label,num]=r.pics[n]
    frame.querySelector('strong').textContent=label
    frame.setAttribute('aria-label','開啟動畫　'+r.name+' '+label)
    const svg=frame.querySelector('svg')
    svg.setAttribute('aria-label',label)
    svg.innerHTML=templates[num]
   })
  })
  guns.forEach(id=>el(id).querySelector('li:last-child').textContent=plan.guns)
  for(const [id,text,num] of plan.lb){
   const card=el(id)
   card.querySelector('li').textContent=text
   card.querySelector('.frames a svg').innerHTML=templates[num]
  }
 }
 if(menu)menu.onchange=()=>{axis=+menu.value;redraw()}
 for(const sel of selectors)sel.onchange=()=>{
  const next=selectors.map(a=>a.value).join('')
  if(valid(next))jobs=next
  redraw()
 }
 el('reverseJobs').onclick=()=>{jobs=jobs[1]+jobs[0];redraw()}
 redraw()
}

updateTanks(${planData})
${makeOmegaKit.toString()}
function setupOmega(kit,{times,imgs,ix,world}){
 let code=kit.normal(new URLSearchParams(location.search).get('omega'))
 const bar=document.getElementById('omegaOptions')
 const current=document.getElementById('omega-'+ix)
 function render(){
  const {rounds,shift,tv,bug}=kit.evaluate(code)
  bar.innerHTML=kit.controls(code,'omega')+kit.controls(code,'oworld')+kit.controls(code,'olast')
  document.getElementById('omegaAnswer').textContent=rounds[0].note+'　→　'+shift+' 90°　→　'+rounds[1].note
  const apply=(card,pictures,captions,stamps)=>{
   card.querySelectorAll('.frames a').forEach((a,n)=>{
    const title=a.querySelector('strong')
    if(stamps){
     a.setAttribute('href',a.getAttribute('href').replace(/&at=[^&]+/,'&at='+stamps[n][0]))
     title.textContent=title.textContent.split('·')[0].trim()+'  ·  '+stamps[n][1]
     a.setAttribute('aria-label','開啟動畫　'+title.textContent)
     a.querySelector('svg').setAttribute('aria-label',title.textContent)
    }
    if(captions){
     const label=captions[n]+'  ·  '+title.textContent.split('·').at(-1).trim()
     title.textContent=label
     a.setAttribute('aria-label','開啟動畫　'+label)
     a.querySelector('svg').setAttribute('aria-label',label)
    }
    a.querySelector('svg').innerHTML=pictures[n]
   })
  }
  apply(current,rounds.map(r=>imgs['r'+[r.n,r.m,r.w,+r.blockNS].join('')]),rounds.map(r=>r.tag+'・'+r.aim))
  world.forEach(([i,id],j)=>apply(document.getElementById(id+'-'+i),imgs[i+'-'+tv+bug],j?null:[tv?'王電視照西':'王電視照東','電視命中 D1、D2'],times[i+'-'+tv+bug]))
  for(const a of document.querySelectorAll('.switcher a')){
   const url=new URL(a.href)
   if(code===kit.base)url.searchParams.delete('omega')
   else url.searchParams.set('omega',code)
   a.href=url.href
  }
  for(const a of document.querySelectorAll('.frames a,#back')){
   const current=a.getAttribute('href').replace(/&omega=[0-3]{7}/g,'')
   const updated=current+(code===kit.base?'':'&omega='+code)
   if(updated!==a.getAttribute('href'))a.setAttribute('href',updated)
  }
 }
 bar.onclick=event=>{
  const b=event.target.closest('[data-omega]')
  if(!b)return
  code=kit.change(code,b.dataset.omega,b.dataset.value)
  const url=new URL(location.href)
  if(code===kit.base)url.searchParams.delete('omega')
  else url.searchParams.set('omega',code)
  try{history.replaceState(null,'',url)}catch{}
  render()
 }
 document.querySelector('.tankTools')?.addEventListener('change',()=>queueMicrotask(render))
 render()
}


setupOmega(makeOmegaKit(),${omegaData})

const sharedSwitch=document.getElementById('foldShared')
const sharedPref='omega-hide-common'
const fullyShared=document.getElementById('p4')
const hint=document.createElement('button')
hint.type='button'
hint.className='commonHint'
hint.textContent='三者攻略一樣　顯示 P4 共通段落'
fullyShared.after(hint)
function foldCommon(value,keep){
 const top=document.querySelector('.top').offsetHeight
 const anchor=keep&&[...document.querySelectorAll('h2,article:not(.common),.tankTools,.omegaTool')].find(a=>a.getBoundingClientRect().bottom>top)
 const start=anchor?anchor.getBoundingClientRect().top:0
 document.body.classList.toggle('foldCommon',value)
 sharedSwitch.setAttribute('aria-checked',String(value))
 if(anchor){
  const end=anchor.getBoundingClientRect().top
  if(start<top+100)window.scrollBy(0,end-start)
  else if(end<top)anchor.scrollIntoView({block:'start'})
 }
 if(keep)try{localStorage.setItem(sharedPref,value?'1':'0')}catch{}
}
sharedSwitch.onclick=()=>foldCommon(!document.body.classList.contains('foldCommon'),true)
hint.onclick=()=>{foldCommon(false,false);fullyShared.scrollIntoView({block:'start'});try{localStorage.setItem(sharedPref,'0')}catch{}}
let folded=false
try{folded=localStorage.getItem(sharedPref)==='1'}catch{}
foldCommon(folded&&!document.getElementById(location.hash.slice(1))?.classList.contains('common'),false)

const zoom=document.getElementById('zoom')
zoom.onclick=()=>{const big=document.body.classList.toggle('big');zoom.setAttribute('aria-pressed',big);zoom.textContent=big?'恢復雙欄':'放大站位圖'}
const heads=[...document.querySelectorAll('h2')],links=[...document.querySelectorAll('.tabs a')]
function track(){
 let current=0
 heads.forEach((h,i)=>{if(h.getBoundingClientRect().top<148)current=i})
 links.forEach((a,i)=>a.classList.toggle('here',i===current))
}
addEventListener('scroll',track,{passive:true});track()
</script><script src="names.js"></script></body></html>`
 fs.writeFileSync(dist+key+'.html',html)
}

build(0)
build(1)
build(2)
