// Render finishes within the footprint envelope. These palettes and architectural
// details are game interpretations of the recorded use, not surveyed materials.
export const finishes={
 tower:{wall:'#e6dfce',roof:'#a9abad',base:'#918777',trim:'#eee9da',glass:'#71909a'},
 glass:{wall:'#b6cad0',roof:'#8a959b',base:'#515d65',trim:'#b5c5c8',glass:'#4c717e'},
 metal:{wall:'#bcc6c3',roof:'#8e9d9e',base:'#777e7e',trim:'#ccd4d1',glass:'#526571'},
 campus:{wall:'#dac6b2',roof:'#9c9993',base:'#ad816e',trim:'#e0d2bc',glass:'#76949a'},
 masonry:{wall:'#dbd2c5',roof:'#aaa09a',base:'#8e8379',trim:'#d9cfc0',glass:'#788d94'}
};
export const streetFinishes={arterial:'#9ca3a4',local:'#b1aba2',access:'#bab3a5'};

export function facadeEdge(style,length,height,main,emit){
 const f=finishes[style];
 // Stone plinths and roof caps meet at polygon corners.
 emit(f.base,0,length,.08,Math.min(.68,height*.14),.055);
 emit(f.trim,0,length,height-.30,height,.09);
 if(!main||length<7||height<4)return;
 const bottom=Math.min(4.2,height*.42),top=height-.48;
 if(style==='tower'){
  const bay=Math.min(3,length*.16);
  for(const t of [length*.16,length*.84-bay]){
   emit(f.glass,t,t+bay,bottom,top,.095);
   emit(f.trim,t,t+.16,bottom,top,.15);
   for(let y=bottom+3.1;y<top-.12;y+=3.1)emit(f.trim,t,t+bay,y,y+.12,.15);
  }
 }else if(style==='glass'||style==='campus'){
  const count=Math.max(2,Math.min(18,Math.round(length/4.8)));
  for(let i=1;i<count;i++){
   const t=length*i/count;
   emit(f.trim,t-.11,t+.11,bottom,top,.19);
  }
  for(let y=bottom;y<top-.23;y+=3.4)emit(f.base,0,length,y,y+.23,.16);
 }else if(style==='metal'){
  const pitch=length/Math.max(2,Math.min(32,Math.round(length/1.8)));
  for(let t=pitch;t<length-.2;t+=pitch)emit(f.trim,t,t+.09,.75,top,.13);
  emit(f.glass,length*.1,length*.9,height*.61,height*.75,.16);
 }else{
  const margin=Math.min(1,length*.06);
  for(const t of [margin,length-margin-.28])emit(f.trim,t,t+.28,.7,top,.10);
  emit(f.base,margin,length-margin,top-.32,top,.14);
 }
}
