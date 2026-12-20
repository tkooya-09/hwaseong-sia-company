// Project two shallow window stacks in the facade's own coordinate frame.
// One textured sheet per stack, with batched returns instead of separate meshes.
export function windowStacks({length,floors,base,top,point,columns,seed,core,sign,entry},panel,windows,light){
 if(length<13||floors<3||top-base<5||floors>100)return
 const palette=['#90837a','#727e86','#526a70','#937661','#727d72']
 const trim=palette[seed%palette.length],reveal='#697679',stone='#deddd3'
 const radius=Math.min(.132,4.3/length),depth=.48
 for(const center of [.18,.82]){
  const grid=columns>=4?columns:0
  const a=grid?Math.max(.016,Math.round((center-radius)*grid)/grid):center-radius
  const b=grid?Math.min(.984,Math.round((center+radius)*grid)/grid):center+radius
  if(b<=a||core>=a-1.52/length&&core<=b+1.52/length)continue
  const y1=sign?base+(top-base)*Math.floor((floors-1)*.55)/(floors-1):top
  const rows=sign?Math.floor((floors-1)*.55):floors-1
  if(!rows||y1-base<2)continue
  const left=point(a,base,depth),right=point(b,base,depth)
  const tl=point(a,y1,depth),tr=point(b,y1,depth)
  const cols=Math.max(1,Math.round((b-a)*length/2.65)),offset=(seed%4)/4
  windows(left,right,tr,tl,[[offset,0],[offset+cols/4,0],[offset+cols/4,rows/4],[offset,rows/4]])
  for(const t of [a,b]){
   const q=t+(t===a?1:-1)*.134/length
   panel(reveal,point(t,base,.05),point(t,base,depth),point(t,y1,depth),point(t,y1,.05))
   panel(trim,point(t,base,.5),point(q,base,.5),point(q,y1,.5),point(t,y1,.5))
  }
  panel(reveal,left,right,point(b,base,.05),point(a,base,.05))
  panel(stone,tl,tr,point(b,y1,.05),point(a,y1,.05))
  // Fold the head flashing and undersill around the projecting window.
  const peak=y1+.14
  panel(stone,point(a,peak,.04),point(b,peak,.04),point(b,peak,.57),point(a,peak,.57))
  panel(trim,point(a,y1,.57),point(b,y1,.57),point(b,peak,.57),point(a,peak,.57))
  const rail='#52616a'
  for(let j=0;j<Math.min(6,rows);j+=2){
   const h=base+(y1-base)*j/rows+.84
   if(h+.15>=y1)break
   panel(rail,point(a,h,.59),point(b,h,.59),point(b,h+.065,.59),point(a,h+.065,.59))
   for(const t of [a,b])panel(rail,point(t,h,.48),point(t,h,.59),point(t,h+.065,.59),point(t,h+.065,.48))
  }
  for(let j=0;j<=rows;j++){
   const h=base+(y1-base)*j/rows
   panel(j%4===0?trim:stone,point(a,h,.52),point(b,h,.52),point(b,h+.12,.52),point(a,h+.12,.52))
  }
 }
 if(!entry||base<2.65)return
 const half=1.45/length,l=core-half,r=core+half,y=Math.min(base-.19,3.06)
 const face=(c,a,b,lo,hi,d)=>panel(c,point(a,lo,d),point(b,lo,d),point(b,hi,d),point(a,hi,d))
 face('#48545c',l,r,.05,y,.22)
 for(const t of [l,core,r]){
  const a=t-.046/length,b=t+.046/length
  face('#bbbcb8',a,b,.08,y,.34)
 }
 for(const t of [l,core]){
  const a=t+.055/length,b=t+half-.055/length
  face('#446271',a,b,.16,y-.18,.28)
  face('#8dabb0',a,b,y-.57,y-.2,.29)
  face('#cdc8b5',a,b,.86,.93,.32)
  light?.('#ffe1a2',.37,3,point(a,.15,.3),point(b,.15,.3),point(b,y-.18,.3),point(a,y-.18,.3))
 }
 panel('#9eabad',point(l,y,.07),point(r,y,.07),point(r,y,.88),point(l,y,.88))
 face('#536369',l,r,y-.08,y+.12,.88)
 face('#fff0cd',l,r,y-.08,y-.036,.89)
 light?.('#ffeca9',.89,3,point(l,y-.08,.895),point(r,y-.08,.895),point(r,y-.036,.895),point(l,y-.036,.895))
 light?.('#ffdfa7',.26,4,point(l,.305,.35),point(r,.305,.35),point(r,.305,2.2),point(l,.305,2.2))
}
