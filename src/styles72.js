// Stable IDs keep the original two saves and the mascot valid.
export const heroes=[
 ['jun','하준'],['rin','하린'],['do','도윤'],['yuna','유나'],
 ['ji','지호'],['seo','서아'],['si','시우'],['chae','채원'],
 ['min','민준'],['nari','나리'],['tae','태오'],['bom','새봄'],
 ['yeon','연우'],['su','수아'],['ian','이안'],['jiu','지유'],
 ['hyun','현우'],['ara','아라'],['gun','건우'],['sol','다솔']
].map(([id,name],i)=>({id,name,i,girl:!!(i%2)}))
export const cast=Object.fromEntries([...heroes.map(p=>[p.id,p.name]),['koriyo','코리요']])
const cuts=['가르마 댄디,볼륨 펌,센터 파트,리젠트,시스루 뱅,내추럴 웨이브,스포츠 컷,애즈 펌,버섯 컷,윈드 스파이크','데이지 단발,양 갈래 번,긴 생머리,높은 포니테일,앞머리 단발,굵은 웨이브,한쪽 땋기,올림머리,양 갈래,픽시 컷'].map(s=>s.split(','))
const suits=['후드','럭비 셔츠','멜빵','세일러','야구 점퍼','스카프','정장','아웃도어','보타이','스트라이프']
export const hairNames=girl=>Array.from({length:30},(_,i)=>['','반전 가르마 · ','웨이브 뱅 · '][Math.floor(i/10)]+cuts[+girl][i%10])
export const outfitNames=girl=>Array.from({length:30},(_,i)=>suits[i%10]+' · '+(girl?['클래식','퍼프 소매','플레어 코트']:['클래식','반소매','롱 재킷'])[Math.floor(i/10)])
const hair='222139 582c32 6a3d30 292133 322130 34233b 25263c 873f32 503836 342438 b6602d 673852 372d51 322530 c38447 723d2c 273842 493042 673c32 282542'.split(' ')
const dyes='58332d 272541 a66233 703350 273f45 603e34 624232 342953 87522a 343040'.split(' ')
const colors='087880 df4751 d78225 8365b6 2662ae 258e75 b64136 3960a0 21436f ce6680 49824d e37a38 304665 664a84 c7682e 2a868d 6a519c d84b40 246775 435eb2'.split(' ')
const eyes=['234556','84412a','774028','335950','484579','603856','2f557b','704024','6d4734','2c5b66']
export function style(i=0,h=Math.floor(i/2),o=Math.floor(i/2)){
 const girl=!!(i%2),face=(i>>1)%10
 return {i,face,girl,h,o,hair:'#'+(h<10?hair[h*2+ +girl]:dyes[(h+3*~~(h/10)+ +girl)%10]),coat:'#'+colors[(o*2+ +girl+~~(o/10)*7)%20],
  iris:'#'+eyes[(i+face*2)%10],skin:['#ffcca9','#ffdabd','#e7a576','#f7bf90','#edb28e','#ffcf9d','#c48862','#ffd5af','#f7bd98','#f1b78d'][face]}
}
const key=id=>'sia-look-72-'+id
export function valid(n){return Number.isInteger(n)&&n>=0&&n<30}
export function readLook(id){
 const p=heroes.find(v=>v.id===id)
 if(!p)return null
 try{
  const pair=JSON.parse(localStorage.getItem(key(id)))
  if(Array.isArray(pair)&&pair.length===2&&pair.every(valid))return style(p.i,...pair)
 }catch{}
 return style(p.i)
}
export function saveLook(id,h,o){
 if(!heroes.some(p=>p.id===id)||!valid(h)||!valid(o))return false
 try{localStorage.setItem(key(id),JSON.stringify([h,o]));return true}catch{return false}
}
