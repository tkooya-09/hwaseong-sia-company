import {weights,minutes} from './civic-model.js?v=desk2'
export const desks=['등·초본','전입신고','복지 신청']
export const close=9*60
export const stamp=m=>m==null?'—':String(9+Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')

// Relative minutes from 09:00. A job can only start at a slot boundary.
// Distributing arrivals across equal slots keeps the hourly capacity model intact.
export function ticketDay(volumes,team,people=[]){
 const tickets=[]
 for(let desk=0;desk<3;desk++){
  const n=volumes[desk],duration=minutes[desk],slots=60/duration
  let pct=0,issued=0,called=0
  const line=[]
  for(let hour=0;hour<weights.length;hour++){
   pct+=weights[hour]
   const batch=Math.round(n*pct/100)-issued
   const before=issued
   for(let slot=0;slot<slots;slot++){
    const now=hour*60+slot*duration
    const stop=before+Math.ceil((slot+1)*batch/slots)
    while(issued<stop){
     const code='ABC'[desk]+String(++issued).padStart(3,'0')
     line.push({desk,code,issued:now,start:null,finish:null,lane:null})
    }
    for(let lane=1;lane<=team[desk]&&called<issued;lane++){
     const item=line[called++]
     item.start=now
     item.finish=now+duration
     item.lane=lane
    }
   }
  }
  tickets.push(...line)
 }
 tickets.sort((a,b)=>a.issued-b.issued||a.desk-b.desk)
 // Simulated visitors only. One adult may visit once per simulated day.
 const adults=people.filter(p=>p.age>=3).sort((a,b)=>a.taste-b.taste)
 tickets.forEach((ticket,i)=>{
  const person=adults[i]
  ticket.person=person?person.i+1:null
  ticket.seed=person?person.i:i+10001
 })
 return tickets
}
export function stateOf(ticket,time){
 if(time<ticket.issued)return 'before'
 if(ticket.start===null||time<ticket.start)return time>=close?'carry':'wait'
 return time<ticket.finish?'active':'done'
}
export function snapshot(list,time){
 const groups={wait:[],active:[],done:[],carry:[],before:[]}
 for(const ticket of list)groups[stateOf(ticket,time)].push(ticket)
 return groups
}
export function followTicket(list,desk,time){
 const all=list.filter(t=>t.desk===desk)
 return all.find(t=>t.issued>=time)||all.find(t=>stateOf(t,time)==='wait')||all.find(t=>stateOf(t,time)==='active')||all.at(-1)
}
