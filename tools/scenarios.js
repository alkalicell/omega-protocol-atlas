const phaseOffsets=new Map()
for(let seg of wholeTimeline.segments){
 let offsetSec=seg.at-timing[seg.it.id][0][1]
 if(!phaseOffsets.has(seg.it.p))phaseOffsets.set(seg.it.p,offsetSec)
 assert(Math.abs(offsetSec-phaseOffsets.get(seg.it.p))<1e-7,seg.it.id)
}
console.log('phase clock offsets',Object.fromEntries(phaseOffsets))
assert(Math.abs(phaseOffsets.get(6)-phaseOffsets.get(5)-exitClock.push)<1e-6)
assert.equal(exitClock.end-exitClock.push+1e-6>=54.7,true)
for(let k=0;k<3;k++){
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
   }
  }
 }
 for(let a=0;a<4;a++)for(let z=0;z<4;z++)if(a!==z){
  jobPair=[a,z]
  for(mogPlan of (k===1?[0,1,2].filter(i=>mogAllowed(i,jobPair)):[0])){
   const tank=solarRound('sworld',k).second
   for(const at of normalSwings.omega){
    const pic=fightScripts.omega.at(at+.12,k)
    assert.deepEqual(hitTargets(pic).map(x=>x.owner),[tank])
    const live=drawPartyMembers(pic,pic.P,true)
    const label='普攻 → 坦克 '+roles[tank]
    assert(live.includes('>'+label+'</text>'))
    assert(!hitFeedback(pic,pic.P,false).includes('<path'))
    assert(drawPartyMembers(pic,pic.P,true,true).includes('>普攻 → 一仇坦克</text>'))
    drawStatus('omega',pic.step,k,0,timeMap('omega',pic.now,true)-pic.step,pic)
    assert(svgStub['#hud'].innerHTML.includes('F '+label))
    assert.equal(hitTargets(fightScripts.omega.at(at+.64,k)).length,0)
   }
   for(let id of rayIds){
    const r=solarRound(id,k),slots=solarSlots(id,k)
    assert.equal(slots.filter(p=>spanOf(p,slots[2])<1e-7).length,r.swap?6:7)
    const t=normalSwings[id].at(-1)+.12,pic=fightScripts[id].at(t,k)
    assert.equal(hitTargets(pic)[0]?.owner,r.second,id+' '+t)
   }
  }
 }
}
for(let [id,times] of Object.entries(normalSwings))for(let t of times){
 const pic=fightScripts[id].at(t+.08,0)
 const hits=hitTargets(pic)
 assert(hits.length>0,id+' '+t)
 if(p6Swings.includes(id))assert.deepEqual(hits.map(e=>e.owner),[0,1])
 assert(drawPartyMembers(pic,pic.P,true).includes('data-auto-hit'))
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
    const {far,near}=hwEvents(n)
    if(n<3){
      assert.equal(tetherPrompt('hw',k,far+.5)[2],'holdLine')
      assert.equal(tetherPrompt('hw',k,far+1.2)[2],'moveLine')
      for(const i of hwPairs(n)[0])assert(Math.abs(spanOf(hwState(k,far).P[i],O)/unit-13)<.001)
      assert(near>far+patchDuration)
    }else assert(near<T&&far>T+1)
  }
  for (const [t,expect] of [[78,'holdLine'],[80,'moveLine'],[93.99,'holdLine'],[94.02,'moveLine']]){
    assert.equal(tetherPrompt('dworld',k,t)[2],expect)
  }
  for (const [t,count] of [[79.69,2],[deltaFirst(k)+.01,1],[94.01,1],[deltaSecond+.01,0]]) {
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
