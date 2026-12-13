// sRGB input. Assign physically based finishes before GLB export.
export function finish(c,k){
 const glass=['427588','76a7b8','86bdca','53809a','254875'].includes(c)
 const metal=['a2afb8','a8bec5','233849','b6c8cb'].includes(c)
 const eye=k>=40&&k<65&&c==='202d42'
 const car=k>=20&&k<40&&c!=='252830'
 const [rough,metallic]=glass?[.16,.32]:metal?[.32,.56]:eye?[.14,.04]:car?[.26,.29]:k>=65&&k<90?[.56,0]:[.73,0]
 const rgb=c.match(/../g).map(x=>+(parseInt(x,16)/255).toFixed(5))
 return ' | mat("m'+c+'",color=('+rgb+'),roughness='+rough+',metallic='+metallic+')'
}
export function chamfer(w,h,d,type){
 const radius=Math.min(w,h,d)*.16
 if(radius<.004||type<10&&h>2.5)return ''
 return ' | bevel(all,'+Math.min(type<20?.045:.075,radius).toFixed(5)+',segs=2)'
}
