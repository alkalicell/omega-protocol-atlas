const phaseOffsets=new Map()
for(let seg of wholeTimeline.segments){
 let offsetSec=seg.at-timing[seg.it.id][0][1]
 if(!phaseOffsets.has(seg.it.p))phaseOffsets.set(seg.it.p,offsetSec)
 assert(Math.abs(offsetSec-phaseOffsets.get(seg.it.p))<1e-7,seg.it.id)
}
console.log('phase clock offsets',Object.fromEntries(phaseOffsets))
assert(Math.abs(phaseOffsets.get(6)-phaseOffsets.get(5)-exitClock.push)<1e-6)
assert.equal(exitClock.end-exitClock.push+1e-6>=54.7,true)
assert.equal(phaseOffsets.get(3),phaseOffsets.get(2)+p2Finish.female)
assert.equal(prepTime.arms,9.3)
assert(p2Finish.female<p2Finish.deadline)
// A cast ending, a hit and the next auto are different events. The bar
// must survive step boundaries, but an early kill interrupts its fill.
for(const [id,start,end,count] of [
 ['pull',11,15,1],['loop',21.1,29,1],['panto',64.2,69.2,1],
 ['fire',3.4,6.4,2],['fire',9.5,14.5,2],['party',27.9,30.9,2],
 ['limit',77.4,82.4,1],['hw',36.3,41.3,1],['hw',55.4,64.4,1],
 ['tv',161.4,171.4,1],['blue',16.4,21.4,1],['rings',53.6,61.6,1],
 ['ray',18.6,23.6,1],['dworld',100.2,105.2,1],['sworld',189.3,194.3,1],['olast',271.8,276.8,1],
 ['memory',61.8,67.8,1],['arrow',91.3,99.3,1],['dive',204.4,212.4,1],['magic',291.9,321.9,1]
]){
 const markup=overheadCasts(id,(start+end)/2,0,0)
 assert.equal((markup.match(/data-progress="0.50000"/g)||[]).length,count,id+' '+start)
 assert(!overheadCasts(id,start-.001,0,0).includes('data-caster'))
 assert(!overheadCasts(id,end,0,0).includes('data-caster'))
}
for(const t of [88.4,114.8,122.29,122.31,141,145.19]){
 const bar=fightScripts.limit.at(t,1).art
 assert(bar.includes('data-caster="F" data-cast="激光驟雨" data-progress="'+((t-87.4)/60).toFixed(5)+'"'))
 if(t===114.8)assert.equal((bar.match(/data-cast="宇宙記憶"/g)||[]).length,2)
}
for(const it of data){
 const lead=leadTime(it)
 if(lead)assert(overheadCasts(it.id,timing[it.id][0][1]-lead*.5,0,0).includes('data-caster'),it.id)
 for(const [title,at,v,captions] of positionShots(it.id)){
  assert.equal(captions.length,3,title)
  assert(new Set(captions).size>1,title)
  assert(at>=timing[it.id][0][1]&&at<=timing[it.id].at(-1)[1],title)
  const frames=guides.map((_,k)=>positionDiagram(it.id,at,k,v))
  assert(frames.every(s=>!(/NaN|Infinity|undefined/.test(s))),title)
  assert(new Set(frames).size>1,title)
 }
}
assert.equal(positionShots('kyrios').length,1)
assert.equal(positionShots('panto')[0][2],1)
for(let k=0;k<3;k++){
 const [name,time,v]=positionShots('panto')[0]
 const pos=fightScripts.panto.at(time,k,v).P
 const dir=k===0?1:-1
 assert(pos[1][0]*dir>0&&pos[3][0]*dir<0,name)
 for(const [at,n] of [[54,4],[61.22,3],[64.92,2]]){
  const pic=fightScripts.delta.at(at,k)
  const wires=linkedPlayers(pic,pic.P,0)
  assert.equal((wires.match(/data-strand=/g)||[]).length,n)
  assert(!wires.includes('<image'))
  assert.notEqual(wires,linkedPlayers({...pic,now:at+.08},pic.P,0))
 }
}
console.log('OK cast windows, caster ownership, interruption, comparison frames and tethers')

for(let k=0;k<3;k++){
 for(const [at,target] of [[120.3,'M'],[p2Finish.male-.01,'M'],[p2Finish.male,'F'],[p2Finish.female-.01,'F'],[p2Finish.female,null]]){
  const pic=fightScripts.limit.at(at,k)
  const rings=Array.from(pic.art.matchAll(/data-target-ring="(.*?)"/g),m=>m[1])
  assert.deepEqual(rings,target?[target]:[])
  assert(!/NaN|Infinity|undefined/.test(pic.art))
  assert.equal(pic.art.includes('激光驟雨'),!!target)
  assert.deepEqual(hitTargets(pic),[])
 }
 for(let [id,t,n] of [['blue',20,2],['rings',31,2],['rings',41,2],['knock',55,2],['sigma',134.8,0],['sigma',135.11,6],['sigma',142.68,6],['sigma',143.21,0],['kyrios',106,3],['limit',105,3],['meteor',246.78,3],['meteor',254.77,0]]){
  const pic=fightScripts[id].at(t,k)
  for(let mini of [true,false]){
   const markup=drawPartyMembers(pic,pic.P,true,mini)
   assert.equal((markup.match(/data-cue=/g)||[]).length,n,id+' '+t)
  }
 }
 for(lbFrom of [0,1])for(stackCase=0;stackCase<4;stackCase++){
  const q=fightScripts.knock.at(60.15,k,lbFrom),p=fightScripts.limit.at(60.15,k)
  for(const i of all)assert(spanOf(q.P[i],p.P[i])<1e-5)
  for(const v of [0,1]){
   const before=fightScripts.limit.at(87.5,k,v),after=fightScripts.limit.at(87.62,k,v)
   assert(before.P.every(p=>spanOf(before.P[0],p)<1e-7))
   assert.deepEqual(after.bonds.filter(b=>b[2]==='blade').map(b=>b[1]).sort(),[0,1])
   for(let [src,i] of after.bonds.filter(b=>b[2]==='blade')){
    let q=after.P[i]
    assert(Math.abs(spanOf(src,q)+spanOf(q,before.P[0])-spanOf(src,before.P[0]))<1e-5)
   }
  }
 }
 stackCase=0
 for(tvBlue=0;tvBlue<4;tvBlue++){
  const guard=k===2?5:7,runner=guard-1,from=fightScripts.dworld.at(74.68,k).P
  for(let j=0;j<750;j++){
   let time=74.7+j/60
   const pic=fightScripts.dworld.at(time,k)
   if(k!==2||time<deltaFirst(k)+.32)assert(spanOf(pic.P[guard],from[guard])<1e-6,'anchor')
   if(time<deltaClear)assert(spanOf(pic.P[runner],from[runner])<1e-6,'runner')
   assert.equal(pic.bonds.length,time<deltaFirst(k)-1e-6?2:1,'bonds '+time)
   if(k===1&&time>deltaFirst(k))assert.equal(pic.P[guard][0],from[guard][0])
   if(time>=86.4)for(const [x,y] of pic.P)assert(y>(x+205)*Math.tan(Math.PI/12))
   if(time>=87){
    assert.deepEqual(worldHops(pic.P,0,false),[[0,2,3],[0,7,6],[0,4,5]][k])
    assert.deepEqual(worldHops(pic.P,1,true),[[1,5,4],[1,4,5],[1,6,7]][k])
    if(k===0){
     const [mt,st,h1,h2]=pic.P
     assert(h1[0]<0&&h2[0]>0&&h1[1]<h2[1])
     assert(spanOf(O,h2)>19*unit&&spanOf(O,h2)<20*unit)
     for(const initial of [mt,st])for(const p of pic.P)if(p!==initial)assert(spanOf(initial,p)>8*unit)
     assert(spanOf(h1,h2)>4*unit)
    }
   }
  }
 }
 for(let a=0;a<4;a++)for(let z=0;z<4;z++)if(a!==z){
  jobPair=[a,z]
  const defaults={'01':'11 10 00 01','02':'02 22 00 02','03':'03 33 00 03','12':'11 22 21 12','13':'11 33 31 13','23':'23 33 22 23'}
  const mapJobs=()=>solarRounds().map(r=>''+jobPair[r.first]+jobPair[r.second]).join(' ')
  chosenRounds=''
  assert.equal(mapJobs(),defaults[pairCode(jobPair)])
  const lb=[tankCast(k),tankCast(k,true)]
  for(chosenRounds of rayChoices()){
   assert.deepEqual([tankCast(k),tankCast(k,true)],lb)
   assert.equal(solarRounds().filter(r=>!r.swap).map(r=>r.n+1).join(''),chosenRounds)
   for(const r of solarRounds()){
    if(r.handoff>=0)assert.equal(r.handoff,solarRounds()[r.n+1].first)
    if(r.swap)assert.notEqual(r.first,r.second)
    else assert.equal(r.first,r.second)
   }
   for(const id of [...rayIds,'omega','oworld']){
    const part=id==='omega'||id==='oworld'?'sworld':id
    const round=solarRound(part)
    for(const at of normalSwings[id]){
     const pic=fightScripts[id].at(at+.12,k)
     const tank=at<solarHits[part][0]?round.first:round.second
     assert.deepEqual(hitTargets(pic).map(x=>x.owner),[tank])
     const label='普攻 → '+roles[tank]
     assert(!drawPartyMembers(pic,pic.P,true).includes('data-hit-label'))
     drawStatus(id,pic.step,k,0,timeMap(id,pic.now,true)-pic.step,pic)
     assert.equal(svgStub['#autoTarget'].textContent,label)
     assert(!svgStub['#hud']?.innerHTML?.includes('普攻 →'))
     assert.equal(hitTargets(fightScripts[id].at(at+.64,k)).length,0)
    }
   }
   for(let id of rayIds){
    const r=solarRound(id),slots=solarSlots(id)
    assert.equal(slots.filter(p=>spanOf(p,slots[2])<1e-7).length,r.swap?6:7)
    const t=normalSwings[id].at(-1)+.12,pic=fightScripts[id].at(t,k)
    assert.equal(hitTargets(pic)[0]?.owner,r.second,id+' '+t)
   }
  }
 }
}
// Include the staggered M swings in LB, as well as the two simultaneous
// attacks in Firewall and each P6 splash pair. Test both ends of each cue.
for(const [id,times] of Object.entries(normalSwings)){
 const extra=id==='limit'?times.slice(0,3).map(t=>t+.96):[]
 for(const k of [0,1,2])for(const t of [...times,...extra])for(const age of [.01,.32,.58]){
  const pic=fightScripts[id].at(t+age,k)
  const hits=hitTargets(pic),feedback=hitFeedback(pic,pic.P,false)
  assert(hits.length>0,id+' '+t)
  if(p6Swings.includes(id))assert.deepEqual(hits.map(e=>[e.owner,e.radius]),[[0,5],[1,5]])
  if(id==='fire')assert.deepEqual(hits.map(e=>[e.source,e.owner]),[['F',1],['M',0]])
  if(id==='limit')assert.deepEqual(hits.map(e=>e.owner),[extra.includes(t)?0:1])
  if(['pull','hw','tv'].includes(id))assert.deepEqual(hits.map(e=>e.owner),[0])
  const cue=swingLabel(id,hits)
  assert(!cue.includes('坦克'))
  assert(!feedback.includes('data-hit-label'))
  if(id==='pull'){
   const drawing=drawPartyMembers(pic,pic.P,true)
   assert.equal((drawing.match(/data-player="/g)||[]).length,8)
   assert(drawing.includes('data-hit-flash="MT"'))
   assert(!drawing.includes('8 人'))
   if(hits[0].number>=4){
    assert(pic.P.every(p=>spanOf(pic.P[0],p)<1e-5))
    assert.equal(new Set(pullIcons(pic,pic.P).map(p=>p.join(','))).size,8)
   }
  }
  assert.equal((feedback.match(/data-auto-hit=/g)||[]).length,hits.length)
  for(const {owner} of hits){
   assert(cue.includes(roles[owner]))
   if(id!=='pull'&&pic.P.some((p,i)=>i!==owner&&spanOf(p,pic.P[owner])<60))assert(!feedback.includes('<path'))
  }
 }
}
for(let n=1;n<=6;n++){
 makeField(n)
 assert.equal((svgStub['#floor'].innerHTML.match(/data-base="circle"/g)||[]).length,4)
 assert.equal((svgStub['#floor'].innerHTML.match(/data-base="square"/g)||[]).length,4)
}
console.log('OK clocks, cues, knockback, intercepts, green holders, hops, tank cooldowns, auto attacks, waymarks')

// Compare positions in the mechanic's local frame rather than absolute screen coordinates.
const faceOffset=(p,heading)=>(angleOf(p)-heading+540)%360-180
for(const k of [0,1,2]){
  for (const v of [0,1]) {
    const shield=fightScripts.limit.at(106.65,k,v).P
    const face=v?225:135
    assert(faceOffset(shield[0],face)<0 && faceOffset(shield[1],face)>0)
    const sig=fightScripts.sigma.at(130.55,k,v).P
    for (const [n,[i,j]] of sigmaPairs.entries()){
      if(k===1) assert(sig[i][1]<sig[j][1] && sig[j][1]<0 && sig[i][0]===sig[j][0])
      else assert(sig[i][0]<sig[j][0] && sig[i][1]===sig[j][1] && Math.sign(sig[i][1])===(k===2?1:-1))
      if(n>0) assert(sig[i][k===1?0:1]>sig[sigmaPairs[n-1][0]][k===1?0:1])
    }
    const towers=fightScripts.stower.at(156.4,k,v).P
    for(const [i,j] of sigmaPairs){
      const distance=spanOf(towers[i],towers[j])/unit
      assert(v?distance>=34:distance>=20&&distance<=26)
    }
  }
  for(const t of [22.1,32.3,42.6]){
    const id=t<29?'blue':'rings'
    const {L,R,left,right,share}=bluePattern(t)
    const spread=fightScripts[id].at(t,k).P
    const stack=fightScripts[id].at(share,k).P
    for(const side of [left,right])assert(side.every(i=>spanOf(stack[i],stack[side[0]])<.001))
    if(k<2)for(const side of [L,R])side.forEach((i,n)=>assert(Math.abs(Math.abs(faceOffset(spread[i],0))-(67.5+22.5*n))<1e-5))
  }
  for(const [n,T] of hwTimes.entries()){
    const e=hwEvents(n,k),{far,near,remote,local}=e
    const at=t=>fightScripts.hw.at(t,k)
    const marks=t=>{const pic=at(t);return drawPartyMembers(pic,pic.P,true)}
    assert(T<e.towerStatus&&e.towerStatus<e.clear&&e.clear<far)
    const status='data-effect-id="2941"'
    assert(!marks(T-.01).includes(status))
    assert(marks(T+.04).includes(status)&&!marks(e.clear+.01).includes(status))
    if(n<3)assert(remote.clear<near&&far<e.contact)
    else assert(local.clear<T&&near===e.active+hwFirstCheck)
    for(const {kind,at:cut,hit,clear,ids} of e.events){
     const has=t=>at(t).bonds.some(x=>x[2]===kind)
     const distance=t=>spanOf(...ids.map(i=>at(t).P[i]))/unit
     assert(has(cut-.002)&&!has(cut+.002))
     if(n!==3||kind==='remote')assert.equal(distance(cut-.01)>hwRange,kind==='local')
     assert.equal(distance(cut+.01)>hwRange,kind==='remote')
     assert(at(hit+.01).art.includes('data-patch-break="'+kind+'"'))
     assert(!at(cut-.01).art.includes('data-patch-break="'+kind+'"'))
     assert(!at(clear).art.includes('data-patch-break="'+kind+'"'))
     for(const icon of ['219862.png','218022.png']){
      assert(!marks(hit-.01).includes(icon))
      assert(marks(hit+.03).includes(icon)&&marks(clear-.01).includes(icon))
      assert(!marks(clear+.01).includes(icon))
     }
    }
    if(n<3){
      assert.equal(tetherPrompt('hw',k,far+.5)[2],'holdLine')
      assert.equal(tetherPrompt('hw',k,remote.clear+.02)[2],'moveLine')
      for(const i of hwPairs(n)[0])assert(Math.abs(spanOf(hwState(k,far).P[i],O)/unit-13)<.001)
      assert(near>far+patchDuration)
    }else assert(near<T&&far>T+1)
  }
  for (const [t,expect] of [[78,'holdLine'],[80,'moveLine'],[93.99,'holdLine'],[94.02,'moveLine']]){
    assert.equal(tetherPrompt('dworld',k,t)[2],expect)
  }
  for (const [t,count] of [[79.69,2],[deltaFirst(k)+.01,1],[94.01,1],[deltaSecond(k)+.01,0]]) {
    assert.equal(fightScripts.dworld.at(t,k).bonds.filter(b=>b[2]==='local').length,count)
  }
  if(k===1)assert(fightScripts.dworld.at(73.6,k).P[2][0]>0)
}
for(const tv of [0,1]){
  omegaCode=omegaKit.change(omegaCode,5,tv)
  const P=omegaFormation('oworld',2)
  assert(P[2][1]<0&&P[3][1]>0&&P[5][1]>0)
  assert(P[4][0]*(tv?1:-1)>0)
}
console.log('OK shield, Sigma, towers, stacks, HW, Delta and Omega')

for(let k of [0,1,2])for(let tv of [0,1])for(let bug of [0,1,2,3]){
 omegaCode=omegaKit.change(omegaCode,'5',tv)
 omegaCode=omegaKit.change(omegaCode,'6',bug)
 const {actors,lines,src,at}=omegaBlaster(k)
 const begin=timeMap('olast',0),end=timeMap('olast',.77),hits={}
 for(let t=begin;t<end;t+=.01){
  const P=at(t)
  for(let i of [0,1]){
    let j=t<lines[i].hit?i+2:i
    const dx=P[j][0]-src[0],dy=P[j][1]-src[1],ds=Math.hypot(dx,dy)
    P.forEach(([x,y],id)=>{
      if(id===j)return
      const s=((x-src[0])*dx+(y-src[1])*dy)/ds,d=Math.abs((x-src[0])*dy-(y-src[1])*dx)/ds
      const key=i+'-'+j+'-'+id
      if(s>0&&s<ds&&d<16.5) hits[key]=Math.min(hits[key]??Infinity,Math.round(d*10)/10)
    })
  }
 }
 assert.deepEqual(hits,{},[k,tv,bug].join("/"))
}
