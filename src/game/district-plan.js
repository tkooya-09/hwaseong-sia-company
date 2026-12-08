// Preserve the station, bank and playable facilities; reduce duplicate decorative blocks.
export const DONGTAN_TOWERS=[[1284,214,32,5.2,6],[1270,550,25,5.5,6]];
export const DONGTAN_LAWNS=[[1042,214,36,44],[1114,465,78,36],[1050,560,34,45],[1242,550,27,43]];
export const inDistrictLawn=(x,y,pad=0)=>DONGTAN_LAWNS.some(([cx,cy,w,h])=>Math.abs(x-cx)<w/2+pad&&Math.abs(y-cy)<h/2+pad);
