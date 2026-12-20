// Each 4 x 4 atlas contains exactly one framed window or paving block per cell.
// UV repeats reproduce the per-face/per-path layout from the audit manifest.
export function makeSurfaceAtlas(T,renderer,type){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const g=canvas.getContext('2d'),unit=128;
 let seed=type==='paver'?3181:9214;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 function rect(color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h);}
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  g.save();g.translate(i*unit,j*unit);
  if(type==='paver'){
   const v=Math.floor(153+rand()*23);
   rect('#827e73',0,0,128,128);
   rect('rgb('+v+','+(v-5)+','+(v-14)+')',2,3,124,122);
   rect('#d6cfc1',3,3,120,2);rect('#a3988b',124,4,2,120);rect('#988f83',4,123,120,2);
   for(let k=0;k<780;k++){
    const n=rand()>.5?255:40;
    rect('rgba('+n+','+n+','+n+',.12)',3+rand()*120,5+rand()*116,1.5,1.5);
   }
  }else{
   const office=type==='office',v=Math.round(195+rand()*10);
   rect(office?'#a2b0b2':'rgb('+v+','+(v-2)+','+(v-9)+')',0,0,128,128);
   // Panel seams, drainage rebates and a recessed window surround.
   rect(office?'#687f88':'#a8a9a4',0,0,2,128)
   rect('#ffffff54',2,0,1,128)
   rect('#3e535434',0,119,128,4)
   rect('#fffdf4aa',0,123,128,2)
   const x=office?5:15,y=office?5:16,w=128-2*x,h=office?109:84;
   rect('#7f8583',x-2,y-2,w+4,h+6);
   rect('#dbdfd8',x,y,w,h);
   const pane=g.createLinearGradient(0,y,25,y+h);
   pane.addColorStop(0,'#a8c2cd');pane.addColorStop(.48,'#819eaa');pane.addColorStop(1,'#455f6a');
   rect(pane,x+3,y+3,w-6,h-6);
   g.save();g.beginPath();g.rect(x+3,y+3,w-6,h-6);g.clip();
   for(let k=0;k<8;k++){
    const ww=8+rand()*18,hh=14+rand()*26;
    rect('rgba(45,61,67,.13)',x+k*14,y+h-hh,ww,hh);
   }
   g.fillStyle=office?'#d3efff31':'#c9e9ff25'
   g.beginPath();g.moveTo(x,y+h*.74);g.lineTo(x+w,y+h*.12)
   g.lineTo(x+w,y+h*.34);g.lineTo(x,y+h*.96);g.fill()
   if(!office&&(i+j)%3===1){
    for(let k=0;k<6;k++)rect(k%2?'#e8d7b881':'#fff3d8ad',x+w-23+k*3,y+3,3,h-6)
    rect('#9c7860',x+w-36,y+h-17,11,12)
    for(let k=-1;k<=1;k++){
     g.fillStyle='#315d49';g.beginPath();g.ellipse(x+w-31+k*5,y+h-21,3,8,k*.65,0,2*Math.PI);g.fill()
    }
   }
   if(rand()<.60){
    const blind=8+Math.floor(rand()*45);
    rect('rgba(222,219,199,.76)',x+4,y+3,w*.46,blind);
    for(let k=5;k<blind;k+=4)rect('rgba(110,115,108,.37)',x+4,y+k,w*.46,1);
   }
   // Recess shadow, double glazing and thin side reflection.
   const shadow=g.createLinearGradient(x,y,x+4,y+21)
   shadow.addColorStop(0,'#10212c94');shadow.addColorStop(1,'#12283600')
   rect(shadow,x+3,y+3,w-6,22)
   rect('#273f4e75',x+3,y+3,3,h-6)
   rect('#eaf6f96e',x+w-6,y+3,2,h-6)
   if(!office){
    const split=i%2?36:90
    rect('#273b446e',split-1,y+3,4,h-6)
    rect('#eee9dd',split,y+3,1.5,h-6)
    rect('#dfe3de',x+3,y+h*.68,w-6,2)
    rect('#38505d',x+3,y+h*.68+2,w-6,1)
   }
   g.restore();
   rect('#d4d8d2',62,y+2,3,h-4);
   if(office){
    rect('#c3cdcb',x+2,y+h*.68,w-4,2)
    rect('#5c7580',x+2,y+h*.68+2,w-4,2)
    rect('#d9e2e3',x+2,y+4,w-4,1)
   }else if((i+j)%3===0){
    for(let k=0;k<10;k++)rect('#425661',x+4+k*10,y+h-19,2,21)
    rect('#344753',x-2,y+h-21,w+4,4)
    rect('#e2e7df',x-2,y+h-22,w+4,1)
   }
   rect('#eee9dc',x-3,y+h+1,w+6,3);
   rect('rgba(57,60,55,.25)',x-2,y+h+4,w+4,3);
   rect('rgba(100,105,99,.22)',0,125,128,2);
  }
  g.restore();
 }
 const tex=new T.CanvasTexture(canvas);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;
 tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 return tex;
}
