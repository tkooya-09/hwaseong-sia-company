// Local metres in the illustrative plaza, independent of the drive graph.
import {civic} from './civic-places.js?v=school196'
export const centers=new Set(civic.filter(p=>p.name.endsWith(' 행정복지센터')).map(p=>p.id))
const span=56,near=21,far=33,crossings=[-span,0,span]
export const loop=[[0,17],[0,near],[0,far],[span,far],[span,near],[-span,near],[-span,far],[0,far],[0,near]]
export function plazaFloor(x,z){
 const a=Math.abs(x)
 if(a>span+2||z<5||z>34.4)return null
 if(z<19.65)return a<=6.7?.08:null
 if(z<=22.15||z>=31.45)return .08
 return crossings.some(cx=>Math.abs(cx-x)<=1.94)?.15:null
}
export function frontage({box,cyl,ball}){
 const extent=205
 box('#49525c',0,.028,26.8,extent*2,.154,8.56)
 for(const side of [-1,1]){
  const curb=26.8+side*4.21
  box('#fcfcf3',0,.116,26.8+side*3.78,extent*2,.021,.134)
  for(const [a,b] of [[-extent,-59],[-53,-3],[3,53],[59,extent]]){
   box('#ffca53',(a+b)/2,.114,26.8+side*.109,b-a,.016,.113)
   box('#c9cac6',(a+b)/2,.147,curb,b-a,.19,.34)
  }
  // Keep the tactile route clear of the planters on the entrance side.
  for(let i=-50;i<=50;i++){
   const x=i*4,z=side<0?20.9:33.1
   box(i%2?'#c5c4bc':'#ceccc4',x,.01,z,3.99,.14,side<0?3.2:3.94)
   if(!crossings.some(c=>Math.abs(c-x)<3))box('#efbe50',x,.089,z,3.97,.016,.31)
   if(i%3===0&&Math.abs(x)<135&&(side>0||Math.abs(x)>19)){
    const pz=side<0?18:36.2
    cyl('#61442e',x,1.76,pz,.29,3.6,.29)
    ball('#507747',x,4.22,pz,3.8,4.7,3.8)
    ball('#678c50',x+.7,5.25,pz,2.9,3.4,3.1)
   }
  }
  for(let i=-10;i<=10;i++){
   const x=14*i+6,h=6+Math.abs(i*7+side)%11
   if(side<0&&Math.abs(x)<42)continue
   const z=side<0?8:46
   box(i%2?'#b9b9ae':'#b6c3c8',x,h/2,z,12,h,12)
   for(let y=2;y<h;y+=3)box('#4b6676',x,y,z-side*6.03,10.8,1.52,.1)
   box('#738c90',x,3,z-side*6.4,11,.18,.9)
  }
  // Indicate a turn onto the crossing at the end of the local walk.
  for(const z of [21,33]){
   for(const x of [58.6,59.7])cyl('#52666d',side*x,.6,z,.11,1.18,.11)
   box('#f2c459',side*59.15,1,z,1.22,.15,.16)
  }
 }
 for(const x of crossings){
  for(let i=0;i<10;i++)box('#f7f5eb',x,.135,23.21+i*.79,4.53,.023,.415)
  for(const s of [-1,1]){
   box('#f7f5eb',x+3.45*s,.13,26.8-1.95*s,.36,.02,3.42)
   for(let i=-4;i<=4;i++)box('#f3bb48',x+i*.46,.095,s<0?22.15:31.5,.43,.03,.39)
   for(let i=0;i<10;i++)box('#263a42',x+s*4.2+.061*i,.125,22.88,.036,.02,.224)
  }
 }
 for(let j=0;j<8;j++)box('#f3bb48',0,.1,21.74-j*.46,.42,.034,.43)
}
