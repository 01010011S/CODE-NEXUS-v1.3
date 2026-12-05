import type { Hackathon, NotificationItem, Task, Team, TeamRequest } from '../types'

export const hackathons: Hackathon[] = [
  { id:'ai-sprint', name:'AI Sprint 2026', organizer:'Nexus Labs', banner:'linear-gradient(135deg,#dbeafe,#eff6ff)', domain:'AI/ML', mode:'Online', participation:'Team', fee:0, prize:250000, deadline:'2026-12-18', start:'2027-01-08', end:'2027-01-10', duration:'48 hours', difficulty:'Intermediate', scope:'National', status:'Open', teamSize:'2-4', skills:['Python','React','Machine Learning'], accounts:['GitHub','College email'], documents:['College ID','Resume'], eligibility:'Indian college students aged 18+', description:'Build useful AI applications for real campus and community problems.', theme:'AI for everyday impact', registrationUrl:'https://devpost.com', sourceUrl:'https://devpost.com', verified:'2026-12-01' },
  { id:'cyber-grid', name:'Cyber Grid Challenge', organizer:'SecureTech Foundation', banner:'linear-gradient(135deg,#e2e8f0,#f8fafc)', domain:'Cybersecurity', mode:'Hybrid', participation:'Team', fee:499, prize:180000, difficulty:'Advanced', scope:'National', status:'Open', teamSize:'3-5', skills:['Cybersecurity','Python','Linux'], accounts:['GitHub','LinkedIn'], documents:['College ID','Resume'], eligibility:'Undergraduate and graduate students', description:'Solve defensive security challenges and demonstrate a safer digital future.', theme:'Defend, detect and respond', deadline:'2026-12-12', start:'2027-01-15', end:'2027-01-17', duration:'72 hours', registrationUrl:'https://unstop.com', sourceUrl:'https://unstop.com', verified:'2026-11-28' },
  { id:'cloud-build', name:'Cloud Build Weekend', organizer:'Cloud Native Circle', banner:'linear-gradient(135deg,#dbeafe,#f1f5f9)', domain:'Cloud Computing', mode:'Online', participation:'Individual', fee:0, prize:120000, difficulty:'Beginner', scope:'International', status:'Open', teamSize:'1', skills:['JavaScript','Docker','AWS'], accounts:['GitHub','Google account'], documents:['Student verification'], eligibility:'Students worldwide', description:'Create a scalable cloud-native product from idea to deployed prototype.', theme:'Ship your first cloud-native project', deadline:'2026-12-22', start:'2027-01-20', end:'2027-01-21', duration:'36 hours', registrationUrl:'https://mlh.io', sourceUrl:'https://mlh.io', verified:'2026-12-03' },
  { id:'data-for-good', name:'Data for Good Hack', organizer:'Urban Analytics Lab', banner:'linear-gradient(135deg,#e0e7ff,#f8fafc)', domain:'Data Science', mode:'Offline', participation:'Team', fee:199, prize:90000, difficulty:'Intermediate', scope:'National', status:'Closed', teamSize:'2-4', skills:['Python','SQL','Data Visualization'], accounts:['College email'], documents:['College ID','Project proposal'], eligibility:'Indian undergraduate students', description:'Turn open urban data into decisions that improve public life.', theme:'Better cities through data', deadline:'2026-11-30', start:'2026-12-11', end:'2026-12-13', duration:'48 hours', registrationUrl:'https://devfolio.co', sourceUrl:'https://devfolio.co', verified:'2026-11-20', ineligible:true },
  { id:'iot-nova', name:'IoT Nova Challenge', organizer:'Maker Institute', banner:'linear-gradient(135deg,#e5e7eb,#f8fafc)', domain:'IoT', mode:'Hybrid', participation:'Team', fee:299, prize:150000, difficulty:'Intermediate', scope:'National', status:'Open', teamSize:'3-6', skills:['IoT','Python','Arduino'], accounts:['GitHub','College email'], documents:['College ID'], eligibility:'Students in engineering or science', description:'Prototype connected solutions for sustainability and smart cities.', theme:'Connected systems for tomorrow', deadline:'2027-01-05', start:'2027-02-02', end:'2027-02-04', duration:'60 hours', registrationUrl:'https://hack2skill.com', sourceUrl:'https://hack2skill.com', verified:'2026-12-02' },
]

export const initialTeams: Team[] = [
  { id:'team-alpha', name:'Alpha Agents', hackathonId:'ai-sprint', leader:'Arjun Mehta', members:['Arjun Mehta','Maya Rao'], skills:['Python','ML','UI/UX'], openPositions:2, description:'Building an assistive AI agent for student study planning.', status:'Recruiting' },
  { id:'team-cipher', name:'Cipher Squad', hackathonId:'cyber-grid', leader:'Zoya Khan', members:['Zoya Khan','Ishaan Roy'], skills:['Linux','Python','Networking'], openPositions:1, description:'Creating a lightweight incident triage dashboard.', status:'Recruiting' },
]

export const initialRequests: TeamRequest[] = [
  { id:'req-1', teamId:'team-alpha', applicant:'Neha Verma', status:'pending' },
]

export const initialTasks: Task[] = [
  { id:'task-1', projectId:'ai-sprint', title:'Finalize problem statement', description:'Define scope, assumptions and target users.', status:'ready', priority:'High', assignee:'Arjun Mehta', deadline:'2026-12-10', comments:['Aligned with judging rubric'] },
  { id:'task-2', projectId:'ai-sprint', title:'Build recommendation prototype', description:'Create a working mockup for the core flow.', status:'progress', priority:'High', assignee:'You', deadline:'2026-12-14', comments:[] },
  { id:'task-3', projectId:'ai-sprint', title:'Prepare demo dataset', description:'Collect and clean representative sample data.', status:'todo', priority:'Medium', assignee:'Maya Rao', deadline:'2026-12-16', comments:[] },
  { id:'task-4', projectId:'cloud-build', title:'Create architecture sketch', description:'Document services and deployment flow.', status:'ready', priority:'Low', assignee:'You', deadline:'2026-12-20', comments:[] },
]

export const initialNotifications: NotificationItem[] = [
  { id:'n1', title:'New join request', body:'Neha Verma wants to join Alpha Agents.', read:false, type:'team', link:'/teams', time:'12 min ago' },
  { id:'n2', title:'Task assigned', body:'Build recommendation prototype is assigned to you.', read:false, type:'task', link:'/tasks/ai-sprint', time:'1 hour ago' },
  { id:'n3', title:'Deadline approaching', body:'AI Sprint 2026 registration closes in 13 days.', read:true, type:'deadline', link:'/hackathons/ai-sprint', time:'Yesterday' },
]
