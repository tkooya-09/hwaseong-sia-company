// Project two shallow window stacks in the facade's own coordinate frame.
// One textured sheet per stack, with batched returns instead of separate meshes.
export function windowStacks({length,floors,base,top,point,columns,seed,core,sign},panel,windows){
 if(length<13||floors<3||top-base<5||floors>100)return
 const palette=['#90837a','#727e86','#526a70','#937661','#727d72']
 const trim=palette[seed%palette.length],reveal='#697679',stone='#deddd3'
 const r=Math.min(.132,4.3/length),depth=.48
 for(const center of [.18,.82]){
  const grid=columns>=4?columns:0
  const a=grid?Math.max(.016,Math.round((center-r)*grid)/grid):center-r
  const b=grid?Math.min(.984,Math.round((center+r)*grid)/grid):center+r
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
  for(let j=0;j<=rows;j++){
   const h=base+(y1-base)*j/rows
   panel(j%4===0?trim:stone,point(a,h,.52),point(b,h,.52),point(b,h+.12,.52),point(a,h+.12,.52))
  }
 }
}
