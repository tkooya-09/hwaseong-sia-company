// Multipliers for the drive asphalt texture and matching preview colours.
export const finishes=[
 ['base','기본 포장',null,'#ecc861','#f3f0df','#515962'],
 ['fresh','새 아스팔트','#92979f','#ffbf25','#ffffff','#353d48'],
 ['warm','밝은 포장','#d2ccc1','#f9b424','#ffffff','#787771']
]
export const palette=key=>finishes.find(f=>f[0]===key)||finishes[0]
