import {types} from '../sculta/live.js'
export const shops=types.slice(220,320)
export const groups=['생활소매','카페·제과','한식·분식','세계음식','차량서비스','생활서비스','쇼핑·문화','의료·건강','운동·여가','업무·교육']
const rules=[
 [83,'당구'],[84,'볼링'],[85,'탁구'],[86,'골프'],[87,'키즈카페|놀이터'],[88,'만화'],[89,'노래'],[93,'스터디'],[97,'독서실'],[72,'한의'],[73,'동물병원|동물의료'],[71,'치과|덴탈'],[74,'내과'],[75,'소아'],[76,'안과'],[77,'재활'],[78,'검진'],[79,'의료기'],[70,'약국'],[0,'세븐일레븐|이마트24|미니스톱|지에스25|씨유|^CU|GS25|편의점'],[1,'마트|슈퍼|수퍼'],[2,'과일|청과'],[3,'축산|정육'],[4,'수산|생선'],[5,'채소|야채'],[6,'반찬'],[7,'쌀집|미곡'],[8,'홍삼|건강식품'],[9,'유기농|자연드림|한살림'],
 [40,'주유소|오일뱅크'],[41,'세차|디테일링'],[43,'타이어'],[44,'자동차판매|모터쇼'],[45,'렌터카|렌트카'],[46,'오토바이|바이크샵'],[47,'자전거'],[48,'경정비|카센터'],[49,'수소충전'],[42,'공업사|모터스|정비|오토큐|블루핸즈|자동차서비스'],[50,'세탁|크린토피아'],[51,'헤어|미용|살롱'],[52,'이발|바버|이용원'],[53,'안경|렌즈'],[54,'사진|포토'],[55,'중개|부동산'],[56,'여행|투어'],[57,'열쇠'],[58,'수선'],[59,'플라워|꽃집|화원'],
 [60,'서점|서적|문고'],[61,'문구|문방구'],[62,'완구|장난감'],[63,'패션|의류|옷가게|의상'],[64,'신발|구두'],[65,'잡화|다이소'],[66,'가구|침대|소파'],[67,'전자|하이마트'],[68,'악기사'],[69,'화장품|코스메틱|올리브영'],[80,'헬스|피트니스|짐$'],[81,'요가|필라테스'],[82,'태권도'],[90,'은행|새마을금고|신협'],[91,'우체국|우편취급'],[92,'공유오피스|공유사무'],[94,'미술|화실'],[95,'음악|피아노'],[96,'영어|어학'],[98,'인쇄|복사'],[99,'공방'],
 [11,'베이커리|브레드|제과|빵|파리바게|뚜레쥬르'],[12,'디저트|마카롱|케이크'],[13,'아이스크림|배스킨|빙수'],[14,'도넛|던킨'],[15,'떡집|떡방|방앗간'],[16,'찻집|전통차'],[17,'주스|쥬스'],[18,'초콜릿|초콜렛'],[19,'로스터|로스팅'],[10,'카페|커피|투썸|이디야|스타벅스|빽다방|커피빈|CAFE|COFFEE'],
 [22,'분식|떡볶이'],[23,'국밥|해장국|순대'],[24,'김밥'],[25,'칼국수'],[26,'두부'],[27,'냉면'],[28,'삼겹|갈비|고기|한우|곱창|막창'],[29,'본죽|죽집'],[30,'중화|중식|짬뽕|짜장|마라탕'],[32,'스시|초밥'],[31,'일식|우동|라멘|돈까스|돈가스'],[33,'피자'],[34,'버거|맥도날드|롯데리아'],[35,'파스타|이탈리'],[36,'치킨|통닭|교촌|비비큐|BBQ'],[37,'쌀국수'],[38,'카레|커리집'],[39,'샌드위치|써브웨이'],[21,'한식|백반|비빔밥|한정식'],[20,'식당|음식점|포차|곱도리|부대찌개|닭갈비|찜닭|감자탕|보쌈|족발|숯불|횟집|국수|도시락']
].map(([id,pattern])=>[id,new RegExp(pattern,'i')])
export function shopType(name){
 const s=name.replace(/\s/g,'')
 const exact=shops.indexOf(s)
 if(exact>=0)return exact
 return rules.find(([,re])=>re.test(s))?.[0]??-1
}
export const palette=['#176953','#8b4d31','#a33327','#ae4037','#146796','#27618a','#ad6735','#11796e','#514794','#205881']
export function assignShops(buildings,region,stores){
 const entries=[]
 stores.forEach(([name,address,index],row)=>{
  if(index<0||!buildings[index])return
  const b=buildings[index],id=shopType(name)
  const [x,z]=b[0][0]
  const record={name,address,row,region,index,id,x,z}
  ;(b.tenants??=[]).push(record)
  entries.push(record)
 })
 return entries
}
// Adapt the frontage to the mapped footprint. Preserve surveyed facades and tenant directories.
export function shopFront(b,draw,signs,block,clear){
 if(!b.tenants||b.streetShops?.length||b[1]<3.2)return
 const [ring,h]=b
 const tenants=b.tenants.filter(t=>t.id>=0)
 if(!tenants.length)return
 let best=0,a,u
 for(let j=0;j<ring.length;j++){
  const p=ring[j],q=ring[(j+1)%ring.length],len=Math.hypot(p[0]-q[0],p[1]-q[1])
  if(len>best){best=len;a=p;u=q}
 }
 if(best<3.6)return
 b.shopEdge=a
 const side=Math.sign(ring.reduce((n,[x,z],j)=>n+x*ring[(j+1)%ring.length][1]-z*ring[(j+1)%ring.length][0],0))
 const dx=(u[0]-a[0])/best,dz=(u[1]-a[1])/best
 const at=(t,y,o)=>[a[0]+dx*t+side*dz*o,y,a[1]+dz*t-side*dx*o]
 const count=Math.min(tenants.length,Math.floor(best/3.6),6),span=best/count
 for(let j=0;j<count;j++){
  const entry=tenants[j],kind=Math.floor(entry.id/10),color=palette[kind]
  const mid=(j+.5)*span,w=Math.min(6.4,span*.465),H=Math.min(3.48,h-.12)
  const rect=(c,l,r,y,t,o)=>draw(c,at(mid+l,y,o),at(mid+r,y,o),at(mid+r,t,o),at(mid+l,t,o))
  if(block&&clear&&span>=4.4){
   const [x,,z]=at(mid,0,0),nx=side*dz,nz=-side*dx
   const route={x,z,nx,nz,dx,dz,seed:entry.row}
   if([0,1,2].every(i=>clear(x+nx*1.48-dx*i,z+nz*1.48-dz*i,.34)))
    (block.userData.shopDoors??=[]).push(route)
  }
  rect('#213745',-w,w,.15,H,.34)
  for(const s of [-1,1]){
   rect('#527c90',s*.76,s*(w-.12),.39,H-.98,.37)
   rect('#89acbb',s*.76,s*(w-.12),H-1.36,H-1.32,.38)
   rect('#365f73',s*.035,s*.658,.24,H-.93,.39)
   rect('#edead9',s*.13,s*.16,1.03,1.52,.41)
  }
  rect(color,-w,w,H-.87,H,.45)
  const left=at(mid-w,0,0),right=at(mid+w,0,0)
  signs.push({front:[left[0],left[2],right[0],right[2]],ring,h,name:entry.name,boardY:H-.837,boardH:.797,outset:.469,retail:{background:color,ink:'#ffffff'}})
  const stripes=kind>=1&&kind<=3?11:1
  for(let n=0;n<stripes;n++){
   const l=mid-w+2*w*n/stripes,r=l+2*w/stripes
   draw(n%2?'#f2ddba':color,at(l,H-.87,.38),at(r,H-.87,.38),at(r,H-1.13,1.02),at(l,H-1.13,1.02))
  }
 }
}
