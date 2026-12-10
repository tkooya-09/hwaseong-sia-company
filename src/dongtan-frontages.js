// Each facade follows the selected footprint edge. Its local depth points towards the road.
export function drawFrontage(style, length, height, panel) {
  const width=Math.min(length*.86,style==='house'?9:36);
  const left=(length-width)/2, right=left+width;
  const top=Math.min(height*.75,style==='workshop'?5.6:4.5);
  function rectangle(x1,x2,y1,y2,depth,color){
    panel(color,[[x1,y1,depth],[x2,y1,depth],[x2,y2,depth],[x1,y2,depth]]);
  }
  function ledge(x1,x2,y,depth,color){
    panel(color,[[x1,y,.12],[x2,y,.12],[x2,y,depth],[x1,y,depth]]);
    rectangle(x1,x2,y-.16,y,depth,color);
  }
  if(style==='residence'){
    const entrance=Math.min(width*.72,6.8), mid=length/2;
    rectangle(mid-entrance/2,mid+entrance/2,.1,top,.22,'#263e46');
    rectangle(mid-.08,mid+.08,.1,top,.28,'#b5c3c1');
    for(const x of [mid-entrance/2,mid+entrance/2-.38])
      rectangle(x,x+.38,.06,top,.35,'#bbb4a3');
    ledge(mid-entrance/2-.3,mid+entrance/2+.3,top,1.5,'#ede5d4');
    for(let y=top+3;y<height-1;y+=3.2){
      for(const x of [left,right-width*.26]){
        rectangle(x,x+width*.26,y-.85,y,.28,'#879fa4');
        ledge(x,x+width*.26,y,.52,'#e2dfd3');
      }
    }
  }else if(style==='shop'){
    const bays=Math.max(2,Math.round(width/4)), pitch=width/bays;
    rectangle(left,right,.18,top,.24,'#496972');
    for(let i=0;i<=bays;i++)rectangle(left+i*pitch-.055,left+i*pitch+.055,.18,top,.31,'#c5cdca');
    rectangle(left,right,top*.74,top*.74+.1,.31,'#b5bfbc');
    ledge(left,right,top,1.25,'#d8ccc0');
  }else if(style==='school'){
    rectangle(left,right,.25,top,.19,'#b78c73');
    const bays=Math.max(2,Math.floor(width/4)), pitch=width/bays;
    for(let i=0;i<bays;i++){
      const x=left+i*pitch;
      rectangle(x+.28,x+pitch-.28,1.05,top-.42,.24,'#526e78');
      rectangle(x+pitch/2-.05,x+pitch/2+.05,1.05,top-.42,.28,'#efe8da');
    }
    ledge(left,right,top,1,'#dac5a9');
  }else if(style==='workshop'){
    const mid=length/2,span=Math.min(4,width*.42);
    rectangle(mid-span,mid+span,.15,top,.22,'#677773');
    for(let y=.4;y<top;y+=.42)rectangle(mid-span,mid+span,y,y+.055,.29,'#acb7b2');
    ledge(mid-span,mid+span,top,1.35,'#5e6c70');
  }else{
    rectangle(left,left+width*.32,.12,top*.88,.21,'#745f4f');
    rectangle(left+width*.46,right,top*.34,top*.83,.23,'#546e76');
    rectangle(left+width*.72,left+width*.72+.09,top*.34,top*.83,.28,'#ddd6c9');
    ledge(left,right,top,.85,'#ab9884');
  }
}
