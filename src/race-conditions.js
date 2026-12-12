export const conditions={
 day:{label:'주간',hint:'맑은 날의 기본 노면',traction:1},
 night:{label:'야간',hint:'전조등과 야간 조명으로 달리는 밤길',traction:1},
 rain:{label:'빗길',hint:'젖은 노면 · 커브 전에 미리 제동하세요',traction:.77},
 snow:{label:'눈길',hint:'낮은 접지력 · 조향을 작게, 제동은 일찍',traction:.56},
 tunnel:{label:'터널',hint:'게임 전용 터널 · 조명과 유도선을 따라 달리세요',traction:1}
};
export function condition(search){
 const v=new URLSearchParams(search).get('mode');
 return Object.hasOwn(conditions,v)?v:'day';
}
export const recordKey=(id,final,mode)=>(final?'sia.race.cityBest':'sia.race.'+id)+(mode==='day'?'':'.'+mode);
