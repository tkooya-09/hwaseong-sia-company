// Clear screen area between controls, shared by the 3D and 2D floor overview.
export const FLOOR_PITCH=1.3;
export function floorViewport(width,height){
 const portrait=width<=700&&height>540,landscape=height<=540;
 const left=portrait?16:landscape?110:Math.min(310,width*.25),right=width-(portrait?16:landscape?210:160);
 const top=portrait?160:landscape?104:100,bottom=Math.max(top+100,height-(portrait?218:landscape?116:236));
 return {left,right,top,bottom,width:right-left,height:bottom-top,cx:(left+right)/2,cy:(top+bottom)/2};
}
