// Original procedural furniture palettes; a five-storey exploration model, not surveyed BIM.
export const FLOOR_STYLES=[
 {name:'웰컴 세이지',accent:'#50766b',wall:'#e8eee5',floor:'#e3dbca',fabric:'#78998c'},
 {name:'포커스 블루',accent:'#547d98',wall:'#e8edf0',floor:'#dce3e5',fabric:'#7c9bb0'},
 {name:'크리에이티브 샌드',accent:'#a27b50',wall:'#f1eadf',floor:'#e6d9c5',fabric:'#b59d77'},
 {name:'커넥트 라벤더',accent:'#7d7398',wall:'#ece9f0',floor:'#dddce7',fabric:'#9b91b0'},
 {name:'그린 라운지',accent:'#6c8359',wall:'#e8eddf',floor:'#dadfcf',fabric:'#91a17b'}
];
export const floorStyle=f=>FLOOR_STYLES[f%FLOOR_STYLES.length];
export function roomUse(room){
 if(['server','control'].includes(room.id))return 'technology';
 if(['meeting','council'].includes(room.id))return 'meeting';
 if(['haida','personal'].includes(room.id))return 'collaboration';
 if(room.id==='challenge'||room.id==='ai-lab')return 'studio';
 return 'office';
}
