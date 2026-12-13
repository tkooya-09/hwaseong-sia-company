// A fresh model module graph per navigation. The HD worker inherits the same key.
// Relative paths are fixed by the application, never taken from viewer input.
const inWorker=typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope
export const revision=inWorker?new URL(self.location.href).searchParams.get('studioRev'):
 typeof document!=='undefined'?String(Math.floor(performance.timeOrigin||Date.now())):''
export function current(path,base=import.meta.url){
 const url=new URL(path,base)
 if(revision)url.searchParams.set('studioRev',revision)
 return url
}
