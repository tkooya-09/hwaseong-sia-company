// Names from the game's Dongtan retail catalog at 동탄대로 181 and mapped storefronts.
// This is a representative layout, not a survey of individual tenant bays.
export const lakeStores=[
 ['컴포즈커피','#f5c43d','#292419'],['콩카페','#355a41','#f6e7b9'],
 ['디저트39','#f9ebdd','#422d28'],['라본테이블','#7c4034','#fff0d4'],
 ['올리브영','#b8d637','#24372c'],['버거킹','#a93824','#fff0cd'],
 ['KFC','#b91e32','#fff9ee'],['인생네컷','#f6d7dc','#533743'],
 ['포트캔커피','#263747','#faf1d4'],['봉추찜닭','#714b38','#fff1cf']
];
export function lakeFrontage(buildings){
 const mall=buildings[8072];if(mall?.[3]?.[1]!=='레이크꼬모'||mall[0].length<47)return;
 // The retail podium has its own footprint. Keep the tall apartment blocks behind it.
 mall[1]=15.6;mall[6]=null;mall[5]='glass';
 mall.streetShops=lakeStores.map(([text,background,ink],i)=>({
  text,background,ink,trim:'#f7f5eb',style:i%2?'awning':'timber',floor:1,
  edge:i<6?23:[0,1,15,47][i-6],widthFraction:i<6?.153:.86,centerFraction:i<6?(i+.5)/6:.5
 }));
 for(const [name] of lakeStores)mall.businessNames?.delete(name);
}
