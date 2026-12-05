import type { Hackathon } from '../types'
export function calculateMatch(h:Hackathon,skills:string[],interests:string[]){
 if(h.ineligible)return 0
 const skillMatches=skills.filter((s)=>h.skills.some((r)=>r.toLowerCase().includes(s.toLowerCase())||s.toLowerCase().includes(r.toLowerCase()))).length
 const skillScore=h.skills.length?skillMatches/h.skills.length*35:18
 const interestMatch=interests.some((i)=>`${h.domain} ${h.theme}`.toLowerCase().includes(i.toLowerCase()))?20:10
 return Math.min(95,Math.round(skillScore+interestMatch+20+7+(h.mode==='Online'?10:6)+5))
}
