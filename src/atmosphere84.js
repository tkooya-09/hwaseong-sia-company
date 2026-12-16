import * as T from './game/three.module.js'
export const reflectedSky={
 siaSun:{value:new T.Vector3(.3,.8,-.52).normalize()},
 siaSky:{value:new T.Color(0x9bc6e5)},
 siaWeather:{value:new T.Vector3()}
}
export function syncSky(u,phase,weather){
 reflectedSky.siaSun.value.copy(u.body.value)
 reflectedSky.siaSky.value.copy(u.lowSky.value).convertSRGBToLinear()
 reflectedSky.siaWeather.value.set(phase===2?1:phase===0?.56:0,weather==='rain'?1:0,
 weather==='fog'?.95:weather==='cloud'?.55:weather==='clear'?0:.82)
}
