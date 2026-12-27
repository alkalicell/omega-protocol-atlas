const statusNames={"2530":["破滅之印：叁","","破滅之印：叁",2,219861],"2941":["魔法受傷加重","","魔法受傷加重",2,215057],"2534":["破滅之印：貳","","破滅之印：貳",2,219861],"3004":["第一目標","","第一目標",2,215401],"3005":["第二目標","","第二目標",2,215402],"3006":["第三目標","","第三目標",2,215403],"3451":["第四目標","","第四目標",2,215118],"3456":["循環程序","","循環程序",2,215892],"3424":["跟蹤導彈P","","跟蹤導彈P",2,215126],"3425":["狙擊式波動炮","","狙擊式波動炮",2,215127],"3426":["狙擊式大功率波動炮","","狙擊式大功率波動炮",2,215128],"3427":["故障：中","","故障：中",2,215129],"3428":["故障：遠","","故障：遠",2,215130],"3429":["嚴重錯誤：性能","","嚴重錯誤：性能",2,215131],"3430":["修復錯誤：同步","","修復錯誤：同步",2,215918],"3431":["修復錯誤：上溢","","修復錯誤：上溢",2,215919],"3432":["修復錯誤：下溢","","修復錯誤：下溢",2,215920],"3433":["修復錯誤：性能","","修復錯誤：性能",2,215132],"3434":["潛在錯誤：同步","","潛在錯誤：同步",2,215133],"3435":["潛在錯誤：性能","","潛在錯誤：性能",2,215134],"3436":["代碼異味：同步","","代碼異味：同步",2,215135],"3437":["代碼異味：上溢","","代碼異味：上溢",2,215136],"3438":["代碼異味：下溢","","代碼異味：下溢",2,215137],"3439":["代碼異味：性能","","代碼異味：性能",2,215138],"3440":["代碼異味：近","","代碼異味：近",2,215139],"3441":["代碼異味：遠","","代碼異味：遠",2,215140],"3442":["你好，近處世界","","你好，近處世界",2,215141],"3443":["你好，遠處世界","","你好，遠處世界",2,215142],"3444":["潛能量高漲","","潛能量高漲",1,219657],"3446":["潛能量的光芒","","潛能量的光芒",1,215143],"3448":["潛能量的光輝","","潛能量的光輝",1,215145],"3452":["探測式波動炮","","探測式波動炮",2,215146],"3453":["探測式波動炮","","探測式波動炮",2,215146],"3495":["跟蹤導彈P","","跟蹤導彈P",2,215126],"3496":["跟蹤導彈P","","跟蹤導彈P",2,215126],"3497":["跟蹤導彈P","","跟蹤導彈P",2,215126],"3499":["防護程序M","","防護程序M",2,215911],"3500":["防護程序F","","防護程序F",2,215912],"3503":["代碼異味：近","","代碼異味：近",2,215139],"3504":["代碼異味：遠","","代碼異味：遠",2,215140],"3507":["大功率波動炮P","","大功率波動炮P",2,215026],"3508":["大功率波動炮P","","大功率波動炮P",2,215026],"3509":["大功率波動炮P","","大功率波動炮P",2,215026],"3510":["大功率波動炮P","","大功率波動炮P",2,215026],"3516":["魔法受傷加重","","魔法受傷加重",2,218021],"3524":["嚴重錯誤：同步","","嚴重錯誤：同步",2,215915],"3525":["嚴重錯誤：上溢","","嚴重錯誤：上溢",2,215916],"3526":["嚴重錯誤：下溢","","嚴重錯誤：下溢",2,215917],"3527":["潛在錯誤","","潛在錯誤",2,215921],"3528":["潛在錯誤：下溢","","潛在錯誤：下溢",2,215922],"3529":["迴歸方程：近","","迴歸方程：近",2,215923],"3530":["迴歸方程：遠","","迴歸方程：遠",2,215924],"3532":["魔數","","魔數",2,215171]}
// The identifiers here are decimal Status sheet row numbers. Labels are teaching shorthand.
const effectInfo={
 2530:['印','破滅之印：叁','斷線時兩端各造成一次補丁，全隊各疊兩層。再疊到第三層會被附加死亡宣告。等印和魔法受傷加重一起消失再斷下一條。'],
 2941:['傷','魔法受傷加重','大圈或分攤命中後短暫出現。藍線組等圖示消失再往外拉。'],
 2534:['印','破滅之印：貳','累積兩層會附加死亡宣告。Δ 的第一對紅綠線等這個狀態消失後再合斷。'],
 3004:['Ⅰ','第一目標','P1 第 1 輪處理踩塔或導彈。P5 Ω 的第一組世界在電視時結算。'],
 3005:['Ⅱ','第二目標','P1 第 2 輪處理踩塔或導彈。P5 Ω 的第二組世界在蟲放線時結算。'],
 3006:['Ⅲ','第三目標','循環程序第 1 輪接線、第 3 輪踩塔。全能之主重新抽號。'],
 3451:['Ⅳ','第四目標','循環程序第 2 輪接線、第 4 輪踩塔。全能之主重新抽號。'],
 3456:['塔','循環程序','在個人倒數結束前，進入自己的單人塔並等塔消失。'],
 3424:['彈','跟蹤導彈P','倒數歸零時以持有者為中心炸半徑 5。每組一人離隊放圈。'],
 3507:['炮','大功率波動炮P','倒數歸零時王朝目標打出寬 6 的直線。目標和兩名隊友站在同一直線上承傷。'],
 3499:['M','防護程序M','對歐米茄 M 造成的傷害為零。改打 F。變身時重新確認目標。'],
 3500:['F','防護程序F','對歐米茄 F 造成的傷害為零。改打 M。變身時重新確認目標。'],
 3427:['中','故障：中','和同圖形搭檔保持 20～26 單位。太近或太遠都會增加承傷。'],
 3428:['遠','故障：遠','拉開同圖形搭檔，太近會增加承傷。P2 依 Tuufless 的站法拉至 35 以上，Σ 往場邊拉。'],
 3425:['紫','狙擊式波動炮','四人各自單吃半徑 6 的圓。持有者提前倒下會立刻改點其他人。'],
 3426:['白','狙擊式大功率波動炮','兩人各與一名無標者分攤半徑 6 的圓。結算後有魔法受傷加重，兩組不可重疊。'],
 3436:['分','代碼異味：同步','初始 3 秒後轉為同步錯誤，準備雙人分攤。'],
 3437:['大','代碼異味：上溢','初始 3 秒後轉為上溢錯誤，準備放大圈。'],
 3438:['紅','代碼異味：下溢','初始 3 秒後轉成可接觸傳遞的紅色錯誤。'],
 3439:['藍','代碼異味：性能','初始 3 秒後轉成可接觸傳遞的藍色錯誤。'],
 3524:['分','嚴重錯誤：同步','半徑 5 分攤。前三輪與一名遠線者分攤，讓對方取得下一輪同步。'],
 3525:['大','嚴重錯誤：上溢','半徑 20 大圈。前三輪只覆蓋指定的近線者，讓對方接手。第四輪完全分開。'],
 3526:['紅','嚴重錯誤：下溢','紅色，持續 27 秒。接觸可傳色或蓋掉藍色。存活到期爆炸，可消除紅塔的潛在錯誤。'],
 3429:['藍','嚴重錯誤：性能','藍色，持續 27 秒。接觸可傳色或蓋掉紅色。存活到期爆炸，可消除藍塔的潛在錯誤。'],
 3503:['近','代碼異味：近 · P3','倒數結束轉為近線。線實體化前先保持距離。'],
 3441:['遠','代碼異味：遠 · P3','倒數結束轉為遠線。線實體化前先在分攤側靠近。'],
 3440:['近','代碼異味：近 · Δ','紅綠線。先分內外，避免兩人過早相遇。與 P3 同名，狀態編號不同。'],
 3504:['遠','代碼異味：遠 · Δ','藍線。先分內外，按攻略約定的次序拉開。與 P3 同名，狀態編號不同。'],
 3529:['近','迴歸方程：近','紅綠線實體化後，靠近另一端觸發全隊傷害。必須在時限內斷線。'],
 3530:['遠','迴歸方程：遠','藍線實體化後，遠離另一端觸發全隊傷害。必須在時限內斷線。'],
 3527:['大','潛在錯誤','第一輪近線者需要被指定的大圈命中，消除倒數。'],
 3434:['分','潛在錯誤：同步','70 秒內需要吃到同步分攤清除。漏吃會在到期時引爆。'],
 3528:['紅','潛在錯誤：下溢','站紅塔取得。必須帶紅色錯誤並活到它爆炸，才能解除。'],
 3435:['藍','潛在錯誤：性能','站藍塔取得。必須帶藍色錯誤並活到它爆炸，才能解除。'],
 3430:['分','修復錯誤：同步','處理完同步後獲得，阻止再次取得同步錯誤。'],
 3431:['大','修復錯誤：上溢','阻擋下一次上溢後消耗。保留到嚴重錯誤 才能抵銷全隊上溢。'],
 3432:['紅','修復錯誤：下溢','紅色結算後阻止再感染紅色錯誤。'],
 3433:['藍','修復錯誤：性能','藍色結算後阻止再感染藍色錯誤。'],
 3516:['傷','魔法受傷加重','斷線後約 1 秒全隊魔法受傷加重。你好，世界斷線還會附加破滅之印：叁。Δ 世界傷害的易傷持續 5 秒，最後一對要等全隊的易傷都消失才合斷。'],
 3452:['右','右側小電視','小電視照角色右邊的半場。要照北，角色面西。要照南，角色面東。'],
 3453:['左','左側小電視','小電視照角色左邊的半場。要照北，角色面東。要照南，角色面西。'],
 3442:['近','你好，近處世界','持有者先吃半徑 8 的圓，再跳給最近者，接著以新目標為中心再找最近者。後兩下半徑 4。'],
 3443:['遠','你好，遠處世界','持有者先吃半徑 8 的圓，再跳給最遠者，接著以新目標為中心再找最遠者。後兩下半徑 4。'],
 3444:['層','潛能量高漲','每輪兩條世界鏈各三人，各得一層。進 P6 前八人都需要三層。'],
 3446:['輝','潛能量的光芒','減少受到的傷害。個人第一次使用極限技後，返還剛消耗的格數，並轉為「潛能量的光輝」。'],
 3448:['光','潛能量的光輝','保留減傷，已用過個人回充。再次使用極限技會消耗量表。倒下會失去潛能量保護。'],
 3532:['6秒','魔數','兩次全體傷害後各出現一次。六秒內由補師三級極限技消除。等狀態實際出現才施放。']
}
const variantsOf={3424:[3424,3495,3496,3497],3507:[3507,3508,3509,3510]}
const numbers=[3004,3005,3006,3451],filters=[3499,3500],world=[3442,3443,3444],monitors=[3452,3453],shine=[3446,3448]
const hwCycle=[['大圈','遠線','分攤','近線'],['分攤','近線','大圈','遠線'],['近線','大圈','遠線','分攤'],['遠線','分攤','近線','大圈']]
const hwGroups=[[3437,3436,3438,3439,3434,3527],[3525,3524,3503,3441],[3526,3429,3528,3435,3530],[3529,2941,2530,3516,3432,3433],[3529,3530,3431,3430]]
const phaseStates=[numbers.concat([3456,3424,3507]),[...filters,3427,3428],[3425,3426,...hwGroups.flat(),...monitors],[],[2534,3440,3504,3529,3530,3516,...monitors,3427,3428,3456,3004,3005,...world],[3444,...shine,3532]]
const statusSrc=(id,count=1)=>'reference/'+(statusNames[id][4]+([3444,2530,3516].includes(id)?count-1:0))+'.png'
function statusIcon(id,count=1){
 const title=effectInfo[id][1]+(id===3444||count>1?' '+count+' 層':'')
 return `<img class="effectIcon" src="${fileAt(statusSrc(id,count))}" width="24" height="32" alt="${title}" title="${title} · #${id}">`
}
const allStacks=()=>[1,2,3].map(n=>statusIcon(3444,n)).join('')
function liveReference(){
 const stills=[['local','紅綠線',1075],['remote','藍線',1300]]
 return `<details class="realTethers"><summary>實戰截圖 · Δ 連線</summary><div>${stills.map(([key,label,time])=>`<a href="https://www.bilibili.com/video/BV1vz4y1B7xP/?p=1&amp;t=${time}" target="_blank" rel="noopener noreferrer"><img src="${fileAt('reference/'+key+'.jpg')}" loading="lazy" width="480" height="270" alt="莫古力實戰視角 · ${label}">${label}　查看影片 ↗</a>`).join('')}</div><p>截圖來自莫古力攻略組 Δ 實戰影片預覽。這裡只比對連線外觀，分組以各自攻略為準。</p></details>`
}
const stackStage=['dworld','sworld','oworld','olast']
function statusEntry(id){
 const [,,cn,cat,ico]=statusNames[id], [code,title,description]=effectInfo[id]
 const ids=variantsOf[id]||[id]
 return `<article class="statusEntry"><header>${id===3444?allStacks():statusIcon(id,id===2530?2:1)}<strong>${title}</strong><span class="${cat===1?'buff':''}">${cat===1?'增益':'減益'}</span></header>${title!==cn?'<small>狀態名　'+cn+'</small>':''}<p>${description}</p><div class="statuslinks">${ids.map(n=>link('https://v2.xivapi.com/api/sheet/Status/'+n+'?fields=Name,Description,Icon,StatusCategory','#'+n+' · '+n.toString(16).toUpperCase())).join('')}${link('https://v2.xivapi.com/api/asset?path=ui/icon/'+Math.floor(ico/1000)+'000/'+ico+'_hr1.tex&format=png','查閱圖示 ↗')}</div></article>`
}
function statusTabs(phase){
 return '<div class="statusIndex" role="group" aria-label="各階段玩家狀態表">'+[1,2,3,4,5,6].map(i=>'<button data-library="'+i+'" aria-pressed="'+(i===phase)+'">P'+i+'</button>').join('')+'</div>'
}
function statusLibrary(id,phase){
 const group=phaseStates[phase-1]
 const list=id?[id,...group.filter(n=>n!==id)]:group
 return `${statusTabs(phase)}<p>列出本階段的主要玩家狀態。按編號查閱資料列，編號依序為十進位及十六進位。狀態名依國服資料表轉為繁體，另附攻略常用簡稱。</p>${phase===3?'<p>四種免疫雖能阻止再感染，在遊戲資料中分類為減益。</p>':''}${list.length?list.map(statusEntry).join(''):'<h3>分攤標記與擴散波</h3><p>P4 的分攤用頭頂點名判斷，地板攻擊看擴散順序。這兩種提示沒有對應的個人分組狀態。</p>'}`
}
function floorDetails(){
 const phase=item.p
 return `<div class="mapLayout"><svg viewBox="-245 -245 490 490" aria-label="地標位置與空場圖"><use href="#floor"/></svg><div class="coords"><div>標點</div><div>X</div><div>Z</div>${marks.map(([m,x,z],i)=>`<b style="color:${wayColors[i>>1]}"><img src="${fileAt(waySrc(m))}" width="24" height="24" alt="">${m}</b><div>${x}</div><div>${z}</div>`).join('')}</div></div>
 <p>場心 X 100、Z 100，半徑 20。北方 Z 較小。A 至 D 距場心 13，斜角採用預設座標的小數三位。所有標點的 Y 均為 0，MapID 908。</p>
 <p>三欄共用 Tuufless 的座標。Lily Doll、莫古力圖解可核對八方排列，兩者的獨立座標檔尚未核實。</p>
 <h3>實戰場標 · P1</h3>
 <a href="${fileAt('reference/waymarks.jpg')}" target="_blank" rel="noopener" class="referencePhoto"><img src="${fileAt('reference/waymarks.jpg')}" alt="Tuufless 實戰場標，近側為 C，遠側為 A"></a>
 <p>點照片可放大。遊戲內英文字母為圓形底座，數字為方形底座。俯視圖只顯示底座與字形。</p>
 <details class="original"><summary>P${phase} 地板紋理對照 · Tuufless</summary><img loading="lazy" src="${fileAt('reference/arena-'+phase+'.jpg')}" alt="Tuufless 的 P${phase} 場地與範例站位"><p>這張圖保留原攻略的站位，僅用於核對紋理。不同解法的分工請看各自的動畫。</p></details>
 <p>P3、P4 的地板採用 Tuufless 的轉場及你好世界攻略原圖，取相同位置未被角色遮住的區域對齊。場地外緣和其他階段底圖來自莫古力攻略組一圖流。雙股連線依實戰與攻略圖的配色繪製。部分紋路經拼接，光效與實戰有差異。紅色大環是目標圈，角色中心為站位示例。</p>
 ${link('https://ffxiv.tuufless.com/images/ultimates/top/markers.jpg','實戰截圖來源 ↗')}${link('https://ffxiv.tuufless.com/images/ultimates/top/'+floorRefs[phase-1]+'.jpg','本階段參考圖 ↗')}${link('https://ffxiv.tuufless.com/elemental/top/','地標資料 ↗')}${link('https://www.bilibili.com/opus/800287973844189204','莫古力一圖流 ↗')}`
}
function weaponViews(){
 return `<div class="weaponstrip">${weaponTypes.map((label,i)=>{
 const w=weapons(i,true)
 return `<button data-weapon="${i}" aria-pressed="${weapon===i}"><svg viewBox="-245 -245 490 490" aria-label="${label}，綠圈標示可站位置"><use href="#floor"/><g clip-path="url(#clip)">${w.fx}</g>${w.core}</svg><strong>${label.replace('男','').replace('女','')}</strong></button>`
 }).join('')}</div>`
}
function tetherPrompt(id,k,now){
 const wait=(text,icon=0)=>[text,icon,'holdLine']
 const move=text=>[text,0,'moveLine']
 if(id==='hw'){
  const e=hwEvents(hwRound(now),k)
  const {tower:T,remote,clear,near,far,last}=e
  const debuff=hwWindow(e,now)
  if(debuff==='tower')return wait('等大圈與分攤的易傷消失',2941)
  if(debuff==='remote'&&!last)return wait('紅綠線等破滅之印與易傷消失')
  if(last){
   if(now>=T-3.7&&now<near)return move('紅綠線先靠攏，實體化就斷')
   if(now>=near&&now<T)return wait('紅綠線已斷，準備三人分攤')
   if(now>=clear&&now<far)return move('補血後拉開藍線')
  }else{
   if(now>=T-2.2&&now<T)return wait('藍線靠近，紅綠線保持距離')
   if(now>=clear&&now<far)return move('藍線穿過分攤接毒')
   if(now>=far&&now<remote.hit)return wait('藍線已斷')
   if(now>=remote.clear&&now<near)return move('印與易傷已消失，紅綠線靠近')
  }
 }
 if(id==='delta'){
  if(now>=61.2&&now<61.2+patchDuration)return wait('短藍線等魔法受傷加重消失',3516)
  if(now>=61.2+patchDuration&&now<63.2)return wait('短藍線等拳圈出現')
  if(now>=63.2&&now<64.9)return move('離開拳圈，拉斷短藍線')
 }
 if(id==='dworld'){
  const first=k===2?'內組':'外組'
  if(now>=74.9&&now<deltaClear)return wait(first+'等全隊破滅之印：貳消失',2534)
  if(now>=deltaClear&&now<deltaFirst(k))return move(k===2?'印已消失，內組靠近合斷（線剩約 15 秒）':'印已消失，危險側靠近合斷')
  if(now>=87&&now<deltaWorldClear)return wait('最後一對保持距離，等全隊魔法受傷加重消失',3516)
  if(now>=deltaWorldClear&&now<deltaSecond(k))return move(k===2?'易傷已消失，線剩約 2 秒時合斷':'易傷已消失，靠近合斷紅綠線')
  if(now>=deltaSecond(k)&&now<deltaSecond(k)+.82)return move('最後一條紅綠線已斷')
 }
 return null
}
let previousHUD=''
function drawStatus(id,s,k,v,f,pic){
 const now=timeMap(id,s+f),pass=hwPass(s)
 if(id==='hw')s=hwPart(s)
 const pills=[]
 const show=(name,id,style='')=>pills.push([name,id,style])
 const people=a=>a.map(i=>roles[i]).join(' ')
 const nearCode=pic.bonds.filter(b=>b[2]==='local'),blueCode=pic.bonds.filter(b=>b[2]==='remote')
 const dynamis=stackStage.indexOf(id),snap=id==='sworld'?2:id==='dworld'?3:1
 const distance=(id==='party'?!v:v)?3428:3427
 if(id==='pull'){
  if(s===1)show('循環程序 ・ MT 回人群',0,'sky')
  else if(!s)show(now<3.72?'MT 往 A 穿過場心':'正面朝 A',0,'sky')
  else show(now<20.5?'王維持朝 A':'南側集合',0,'sky')
 }else if(id==='loop'){
  const order=s+1,next=(s+2)%4+1
  show('踩塔 '+people(all.filter(i=>+pic.badges[i]===order)),numbers[s],'yellow')
  const carriers=pic.bonds.map(b=>b[1])
  const caught=carriers.length&&carriers.every(i=>carrier(s).includes(i))
  const state=!caught?'原持線':f<.3?'接到線':f<.79?'持線':f<.925?'爆炸':'判定後'
  if(!s&&!caught)show(f<.035?'南側集合':'3 號往前攔線',3006,'violet')
  else show(carriers.length?state+' '+people(carriers):'連線結束',caught?numbers[next-1]:0,'violet')
 }else if(id==='panto'){
  const {time,drops,hit,stage}=pic.panto
  if(hit){
   show(s+' 號導彈爆炸',3424,'red')
   show(((s+1)%4+1)+' 號引光束',3507,'sky')
  }else{
   const burst=drops.find(d=>d.burst),newest=drops.filter(d=>d.visible).at(-1)
   const which=n=>n<=0?'起手第 '+(n+2)+' 批':'第 '+((n-1)%3+1)+' 批'
   const phase=burst?which(burst.n)+'地火爆炸':newest?which(newest.n)+'地火鎖定':time>9?'地火結束':!stage?'確認新號碼':stage===1?'第一對火扇・找安全區':rotation===1?'火扇順時針':'火扇逆時針'
   show(phase,0,'yellow')
   if(time>9.14)show('4 號往外避地火',0,'sky')
   if(time<9)show('下一發 '+Math.max(1,Math.floor(time/3)+2)+' 號導彈',3424,'sky')
  }
 }else if(id==='kyrios'&&s){
  const hit=kyriosTime(s,f)
  if(hit.pulse)show('雙坦扇形 '+hit.pulse+' / 5',0,'red')
  if(hit.beam||tellWindow(id,now,k,v))show('第 '+s+' 批直線'+(hit.beam?'判定':'點名'),0,'yellow')
 }else if(id==='fire'&&s){
  show('防護程序M → 打 F',3499,'sky');show('防護程序F → 打 M',3500,'yellow')
 }else if(['party','knock','sigma','stower'].includes(id)){
  if(id==='party'&&s===2)show(weaponTypes[weapon],0,'yellow')
  if(id==='sigma'&&now<124.8)show('找兩隻手臂',0,'yellow')
  else{
   show(distance===3427?'故障：中':'故障：遠',distance,'silver')
   if(id==='sigma')show(now<sigmaCall?'手臂為南・先排圖形':now<136.5?'六人鋼鐵點名':'依順位散開',0,'yellow')
  }
 }else if(id==='limit'){
  if(s<=1){
   const holders=pic.bonds.map(b=>b[1])
   if(holders.length)show((holders.every(i=>i<2)?'已截線 ':'原持線 ')+people(holders),0,'sky')
  }
  show([now<62.2?'分攤後回場中':now<67.68?'MT 拉 M 回中・F 原地':now<77.4?'M 與 F 重合':'全員引弓','雙坦截線','弓箭與扇形',now<106.7?'兩坦引盾':roles[shieldTank]+' 中盾',roles[shieldTank]+' 繞外・'+roles[1-shieldTank]+' 回中','宇宙記憶',p2Kill[p2Target(now)]||'雙體已擊破'][s],0,'yellow')
 }else if(id==='arms'){
  if(now<violetHit-1e-6)show('紫圈 × 4',3425,'violet')
  if(now<whiteHit-1e-6){
   show('白圈 × 2',3426,'silver')
   show(k===1&&now<armMove?now<armMark?'確認狀態':'各自標記':'無點名 × 2',0,'silver')
  }else show(now<violetHit?'白圈分攤':now<28.9?'紫圈散開':'第二批拳頭',0,'silver')
 }else if(id==='hw'||id==='delta'||id==='dworld'&&s<3){
  const hw=id==='hw'
  for(const [list,label,color,ready,active] of [[nearCode,'紅綠','local',hw?3503:3440,3529],[blueCode,'藍線','remote',hw?3441:3504,3530]]){
   const count=list.length
   if(count){
    show(label+' '+(list[0][3]?(color==='local'?'靠近斷':'拉開斷'):'預備')+(count>1?' × '+count:''),list[0][3]?active:ready,color)
   }
  }
  if(id==='delta'&&now>=64.9&&now<64.9+patchDuration||id==='dworld'&&s===2&&now>=deltaFirst(k)&&now<deltaFirst(k)+patchDuration)show('魔法受傷加重',3516,'red')
  if(id==='dworld'&&now>=73.6&&now<74.9)show('破滅之印：貳',2534,'violet')
  if(id==='delta'&&s===0){show('近世界 MT',3442,'mint');show('遠世界 ST',3443,'yellow')}
  if(hw){
   if(s===5)show(now<150.1?'上溢免疫':'嚴重錯誤',now<150.1?3431:0,'yellow')
   else{
    const round=hwEvents(pass,k),{last,appear,tower,near,far,expiry,contact}=round
    const reached=x=>now>=x-1e-6
    const patch=hwWindow(round,now)
    if(!patch)show('第 '+(pass+1)+' 輪',0,'silver')
    if(reached(expiry))show(now<expiry+.85?'舊毒爆炸':last?'保留上溢免疫':'依新分工換路',last&&now>=expiry+.85?3431:0,'yellow')
    else if(reached(far)&&last)show('藍線已斷',0,'remote')
    else if(reached(tower)&&last)show('三人分攤 × 2',0,'yellow')
    else if(reached(near)&&!last)show('紅綠線已斷',0,'local')
    else if(reached(contact)&&!patch)show('接毒完成',0,'sky')
    else if(!reached(tower)&&!(last&&reached(near))){
     if(now>appear-1&&now<tower-3.35)show('線組在圈內等',0,'yellow')
     else show(v?'紅大藍分':'藍大紅分',s===0&&now<44.3?3437:3525,'violet')
    }
    if(patch&&patch!=='tower')show('破滅之印：叁',2530,'patchMark')
   }
  }
 }else if(id==='tv'){
  if(!tvActive(id,now))show('電視已結算',0,'silver')
 }else if(dynamis>=0){
  if(s>snap||id==='dworld'&&s===3&&f>=.84){
   show(['六人 1 層','四人 2 層、四人 1 層','兩人 3 層、六人 2 層','全員 3 層'][dynamis],3444,'yellow')
  }else{
   const target=badge=>roles[pic.badges.indexOf(badge)]
   show('近世界 '+target('近'),3442,'mint');show('遠世界 '+target('遠'),3443,'yellow')
   if(id==='sworld'&&s<=1){
    const n=sigmaShot(now)
    if(n){
     pills.length=0
     show('尾炮 '+n+' / 14',0,'red')
     show(now<173.92?(sigmaCross?'十字・外側等候':'刀腳・進中線'):now<178.76?'按分工移動':'準備引手',0,'yellow')
    }else if(now>=158.6)show(sigmaCross?'F 十字':'F 刀腳',0,'yellow')
   }
   if(id==='olast'&&!s){
    const owners=pic.bonds.map(b=>b[1]),pair=worldOrder(id,k).slice(0,2)
    const caught=owners.filter(i=>pair.includes(i)),old=owners.filter(i=>!pair.includes(i))
    if(old.length)show('原持線 '+people(old),0,'violet')
    if(caught.length)show('已截線 '+people(caught),0,'violet')
    if(!owners.length)show(f<.9?'線爆炸 '+people(pair):'線已結算',0,'violet')
   }
   if(s===snap){
    const n=f<.46?0:f<.74?1:2
    const name=(label,far)=>roles[worldHops(pic.P,pic.badges.indexOf(label),far)[n]]
    pills.length=0
    show(['起爆','第一跳','第二跳'][n],0,'silver')
    show('近 '+name('近',false),3442,'mint');show('遠 '+name('遠',true),3443,'yellow')
   }
  }
  if(id==='dworld'&&s===3){if(now<deltaSecond(k))show('紅綠線',3529,'local');else show('魔法受傷加重',3516,'red')}
 }else if(id==='omega'){
  const n=now>=omegaTime.hit1+.055?1:0,r=omegaActive().rounds[n]
  if(now<omegaTime.pair1){show('Ⅰ 電視時結算',3004,'sky');show('Ⅱ 蟲線時結算',3005,'violet')}
  else {show(r.tag,0,'sky');if(now>=omegaTime.light)show('掃'+r.axis+'　'+r.note,0,'yellow')}
 }else if(sectionOf.get(id).p===6){
  if(s===4&&['exa','agun'].includes(id))show('主仇恨＋最遠者',0,'red')
  else if(id==='exa'&&s<=1||id==='dive'&&s===0){
   const clock=now-firstBait(id),idx=puddleTimes().filter(t=>t<=clock+1e-5).length
   if(!idx)show('外圈地火 '+Math.min(4,Math.floor(clock+5+1e-6)+1)+' / 4',0,'red')
   else show(clock>9.62?(id==='exa'?'八方散開':'雙坦切入，六人留外'):'腳下圈 '+idx+' / 6',0,'yellow')
   if(clock>=2&&clock<12)show('移動地火',0,'red')
  }else if(id==='exa'&&s===2){
   if(now>=136&&now<138.65)show(now<138?'第一批直線':'第二批直線',0,'sky')
  }else if(id==='arrow'||id==='agun'){
   const n=arrowHit(id,now),max=v?7:8
   if(n>=0&&n<max)show('天箭 '+(n+1)+' / '+max,0,'yellow')
   if(id==='agun'&&now>=169.9&&now<172.6)show(now<171.9?'第一批直線':'第二批直線',0,'sky')
   if(id==='arrow'&&now>=99.3&&now<100.2)show('雙坦＋六人分攤',0,'red')
  }else if(id==='meteor'&&s===1){
   const hit=[236.7,237.7,242.7,243.7].findIndex(t=>now>=t-1e-5&&now<t+.55)
   show(hit<0?'等待下一批':'四人分散 '+(hit+1)+' / 4',0,'yellow')
  }else if(id==='meteor'&&s===2){
   show('D3 北向南・遠敏三級極限技',0,'sky')
  }else if(id==='meteor'&&s===3){
   show(now>=meteorClock.hit?'核爆＋五人分攤':v?'D3 無核爆・五人北 A':'D3 有核爆・五人南 C',0,'yellow')
  }else if(id==='memory'&&s===0){
   show('潛能量 × 3',3444,'yellow')
   show(now<61.8?'MT 往 A，ST 往 2 外':now<64.25?'宇宙記憶讀條':now<67.8?tankLabel(k)+' ・ 坦克三級極限技':'宇宙記憶',0,'sky')
  }
  else if(id==='magic'&&(s===1||s===2&&f>=.48))show('魔數 · 補三級極限技清除',3532,'red')
  else if(id==='magic'&&s===3)show('光輝 · 不回充',3448,'silver')
  else if(id==='dive'&&s===3||id==='meteor'&&(s===1||s===2)||id==='magic'){
   show('光芒 · 可回充',3446,'yellow');show('使用後 → 光輝',3448,'silver')
  }else if(id!=='meteor')show('光芒 · 可回充',3446,'yellow')
 }
 if(tvActive(id,now)){
  const rows=tvPlan(id,k,v),focus=tvReady(id,now)?tvFocus:-1
  const hit=now>=tvEnd(id)-1e-6
  const tv=rows.find(row=>row.owner>=0&&row.owner===follow)
  if(id!=='oworld'&&focus>=0||id==='tv')pills.length=0
  const chosen=focus>=0?rows[focus]:tv
  if(chosen){
   const {owner,status,face,aim,targets}=chosen
   const label=owner<0?'王電視':roles[owner]+' '+(status===3452?'右':'左')+'側小電視'
   show(label,hit?0:status,'sky')
   if(owner>=0)show((tvReady(id,now)?'面':'定位後面')+tvDirection(face)+' → 照'+tvDirection(aim),0,'mint')
   show((hit?'命中 ':'目標 ')+people(targets),0,'silver')
  }else{
   show('電視照'+tvDirection(rows[0].aim)+(hit?' · 命中 '+people(rows[0].targets):''),0,'sky')
   if(id==='tv'){
    if(hit)show('八人各中一次',0,'silver')
    else for(const code of monitors){
     const a=rows.filter(r=>r.status===code).map(r=>r.owner)
     if(a.length)show(people(a)+' '+(code===3452?'右':'左')+'側小電視',code,'mint')
    }
   }else if(id!=='oworld'&&!hit){
    const n=rows[1].status
    show(roles[tvBlue]+' '+(n===3452?'右':'左')+'側小電視',n,'mint')
   }
  }
 }
 if(id==='dworld'&&s===2&&now>=76.4-1e-6&&now<86.74)show(now<86.4-1e-6?'蟲炮 210°・站到斜邊外':'蟲炮判定',0,'red')
 if(id==='olast'&&s===3){
  if(now>=exitClock.cut)pills.length=0
  show(now<exitClock.clear?'目標圈南緣集合':now<exitClock.push?'盲信結束':now<exitClock.land?'擊退':now<exitClock.cut?'南側落地':'過場動畫',0,'sky')
 }
 const ray=solarAt(id,now,k)
 if(ray&&!(id==='fire'&&ray.hit)){
  const targets=ray.targets.map(i=>roles[i]).join('、')
  if(!ray.simultaneous)pills.length=0
  if(ray.simultaneous)show(targets+' 遠離人群',0,'red')
  else if(ray.hit)show((ray.index?'第二擊 ・ ':'第一擊 ・ ')+targets+' 受擊',0,'red')
  else if(!ray.swap)show(targets+' '+ray.skill+(ray.index?' ・ 繼續接第二擊':' ・ 覆蓋兩擊'),0,'yellow')
  else if(ray.index)show('新一仇 '+targets+' 接第二擊',0,'yellow')
  else if(ray.provoke)show('讀條中　'+roles[1-ray.first]+' 挑釁，'+targets+' 退避',0,'yellow')
  else show('一仇 '+targets+' 鎖定第一擊',0,'red')
 }
 if(rayIds.includes(id)&&now>=solarHits[id][1]+.66&&now<normalSwings[id].at(-1)+.63){
  const {second,handoff}=solarRound(id)
  if(handoff>=0){
   const next=roles[handoff]+' 接下一組'
   show(id==='dworld'&&pairCode(jobPair)==='03'?roles[second]+' 再接兩次普攻，'+next:'兩擊結束，'+next,0,'sky')
  }
 }
 const target=$('#autoTarget'),label=swingLabel(id,hitTargets(pic))
 if(target.textContent!==label)target.textContent=label
 const prompt=tetherPrompt(id,k,now)
 if(prompt){
  // Keep the world/monitor events visible, remove any contradictory generic cues.
  for(let i=pills.length-1;i>=0;i--){
   const [name,code,style]=pills[i]
   if(['local','remote'].includes(style)||code===prompt[1]&&code||id==='hw'&&['三人分攤 × 2','紅大藍分','藍大紅分'].includes(name))pills.splice(i,1)
  }
  pills.unshift(prompt)
 }
 const h=pills.map(([name,code,style])=>{
 if(style==='patchMark')return `<button class="patchMark" data-effect="2530">${statusIcon(2530,2)}${name}${statusIcon(3516,2)}魔法受傷加重</button>`
 const label=code?statusNames[code][2]:name
 return code?`<button class="${style}" data-effect="${code}" title="${label}">${style==='local'||style==='remote'?strandPreview(style,46):id==='hw'&&code===3516?'':[2534,3516,3425,3426,3427,3428,3442,3443,3004,3005,3452,3453,2941].includes(code)?statusIcon(code):code===3444&&/層|×/.test(name)?statusIcon(code,id==='memory'?3:[1,2,3,3][dynamis]):''}${name}</button>`:`<span class="${style}">${name}</span>`
 }).join('')
 if(h!==previousHUD){previousHUD=h;$('#hud').innerHTML=h}
}
