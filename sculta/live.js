// Studio, drive, exports and the worker resolve exactly the same generator modules.
import {current} from './revision.js'
const [models,cars,shapes,catalogue,files,photos,parts]=await Promise.all(
 ['models','coupe','sculpt','catalog','car-files','photo','collection'].map(name=>import(current('./'+name+'.js')))
)
export const {types,read,design,paints}=models
export const {buildCar,roadCar,vehicle}=cars
export const {sculpt,sculpted}=shapes
export const {families,limit,catalog}=catalogue
export const {glb,stl,legAngles}=files
export const {textured,gameMap}=photos
export const {collection,extra}=parts

const ids=category=>Object.values(families[category]||{}).flat().filter(k=>types[k]).sort((a,b)=>a-b)
export const people=ids('사람').filter(sculpted)
const carsHD=new Set(ids('자동차').filter(vehicle))
const fixtures=new Set([...ids('거리시설물'),...ids('교통시설물')].filter(k=>k>=120&&k<220&&sculpted(k)))
const trees=new Set(ids('식물').filter(k=>['은행나무','느티나무'].includes(types[k])&&sculpted(k)))
export function driveRole(k){
 if(carsHD.has(k))return 'vehicle'
 if(people.includes(k))return 'person'
 if(trees.has(k))return 'tree'
 if(fixtures.has(k))return 'fixture'
}
export function driveModel(k,options={}){
 const role=driveRole(k)
 if(!role)throw Error('No compatible detailed studio model: '+k)
 const n=role==='tree'?1:role==='fixture'?45:1+(k%10)*10
 const opt={n:Math.min(n,limit(k)),...options,k,hd:true}
 return role==='vehicle'?buildCar({...opt,rolling:true}):sculpt(opt)
}
