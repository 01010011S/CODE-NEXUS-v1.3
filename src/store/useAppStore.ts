import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { NotificationItem, Participation, Profile, Task, Team, TeamRequest } from '../types'
import { initialNotifications, initialParticipations, initialRequests, initialTasks, initialTeams } from '../data/mockData'

type AppState = {
  authenticated: boolean
  theme: 'light' | 'dark'
  sound: boolean
  saved: string[]
  compared: string[]
  profile: Profile
  participations: Participation[]
  teams: Team[]
  requests: TeamRequest[]
  tasks: Task[]
  notifications: NotificationItem[]
  login: (email: string, password: string) => boolean
  logout: () => void
  resetDemo: () => void
  toggleSaved: (id: string) => void
  toggleCompared: (id: string) => void
  addCompared: (id: string) => 'added' | 'already-selected' | 'limit-reached'
  setTheme: (theme: 'light' | 'dark') => void
  setSound: (enabled: boolean) => void
  updateProfile: (profile: Partial<Profile>) => void
  createTeam: (team: Team) => void
  requestJoin: (teamId: string) => void
  handleRequest: (requestId: string, status: 'accepted' | 'rejected') => void
  addTask: (task: Task) => void
  updateTask: (id: string, patch: Partial<Task>) => void
  deleteTask: (id: string) => void
  markNotification: (id: string, read: boolean) => void
  deleteNotification: (id: string) => void
}

const initialProfile: Profile = {
  name:'Arjun Mehta',
  email:'demo@codenexus.app',
  phone:'+91 98765 43210',
  whatsapp:'+91 98765 43210',
  age:'21',
  college:'National Institute of Technology',
  course:'B.Tech',
  branch:'Computer Science',
  semester:'6',
  skills:['React','TypeScript','Python','Machine Learning','UI/UX'],
  interests:['AI/ML','Web Development','Data Analytics'],
  specializations:['Frontend','UI/UX','Agentic AI'],
  bio:'Frontend developer and ML enthusiast building practical student tools.',
  github:'github.com/arjun',
  linkedin:'linkedin.com/in/arjun',
  instagram:'',
  xp:1240,
  preferredMode:'Online',
  previousHackathons:2,
  pastHackathons:['Campus CodeJam 2025','AI for Good Sprint'],
  projects:['Study Buddy AI','Campus Exchange'],
  privacy:{ phone:false, whatsapp:false, email:false, age:false, education:true, participationHistory:true, xp:true, socialLinks:true },
  proficiency:{ React:4, TypeScript:4, Python:3, 'Machine Learning':3, 'UI/UX':4 },
}

export const useAppStore = create<AppState>()(persist((set) => ({
  authenticated:false,
  theme:'light',
  sound:false,
  saved:['ai-sprint','cloud-build'],
  compared:['ai-sprint','cyber-grid'],
  profile:initialProfile,
  participations:initialParticipations,
  teams:initialTeams,
  requests:initialRequests,
  tasks:initialTasks,
  notifications:initialNotifications,
  login:(email,password) => {
    if (email.trim().toLowerCase() === 'demo@codenexus.app' && password === 'Demo@123') {
      set({ authenticated:true })
      return true
    }
    return false
  },
  logout:() => set({ authenticated:false }),
  resetDemo:() => set({
    authenticated:false, saved:['ai-sprint','cloud-build'], compared:['ai-sprint','cyber-grid'],
    profile:initialProfile, teams:initialTeams, requests:initialRequests,
    tasks:initialTasks, notifications:initialNotifications, participations:initialParticipations,
  }),
  toggleSaved:(id) => set((state) => ({ saved: state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [...state.saved,id] })),
  toggleCompared:(id) => set((state) => {
    if (state.compared.includes(id)) return { compared:state.compared.filter((item) => item !== id) }
    if (state.compared.length >= 4) return state
    return { compared:[...state.compared,id] }
  }),
  addCompared:(id) => {
    let result:'added'|'already-selected'|'limit-reached'='added'
    set((state) => {
      if (state.compared.includes(id)) { result='already-selected'; return state }
      if (state.compared.length >= 4) { result='limit-reached'; return state }
      return { compared:[...state.compared,id] }
    })
    return result
  },
  setTheme:(theme) => set({ theme }),
  setSound:(sound) => set({ sound }),
  updateProfile:(profile) => set((state) => ({ profile:{...state.profile,...profile} })),
  createTeam:(team) => set((state) => ({
    teams:[...state.teams,team],
    participations:state.participations.some((item)=>item.hackathonId===team.hackathonId)
      ? state.participations
      : [...state.participations,{id:team.hackathonId,hackathonId:team.hackathonId,teamId:team.id,type:'Team',status:'active'}],
  })),
  requestJoin:(teamId) => set((state) => ({
    requests:[...state.requests,{ id:`req-${Date.now()}`, teamId, applicant:'Arjun Mehta', status:'pending' }]
  })),
  handleRequest:(requestId,status) => set((state) => {
    const request = state.requests.find((item) => item.id === requestId)
    if (!request) return state
    const acceptedTeam=state.teams.find((team)=>team.id===request.teamId)
    const teams = status === 'accepted'
      ? state.teams.map((team) => team.id === request.teamId ? {...team,members:team.members.includes(request.applicant)?team.members:[...team.members,request.applicant],openPositions:Math.max(0,team.openPositions-1)} : team)
      : state.teams
    const participations=status==='accepted'&&acceptedTeam&&!state.participations.some((item)=>item.hackathonId===acceptedTeam.hackathonId)
      ? [...state.participations,{id:acceptedTeam.hackathonId,hackathonId:acceptedTeam.hackathonId,teamId:acceptedTeam.id,type:'Team' as const,status:'active' as const}]
      : state.participations
    return { requests:state.requests.map((item) => item.id === requestId ? {...item,status} : item), teams, participations }
  }),
  addTask:(task) => set((state) => ({ tasks:[...state.tasks,task] })),
  updateTask:(id,patch) => set((state) => ({ tasks:state.tasks.map((task) => task.id === id ? {...task,...patch,...(patch.status==='ready'?{completedAt:task.completedAt||new Date().toISOString().slice(0,10)}:patch.status?{completedAt:undefined}:{})} : task) })),
  deleteTask:(id) => set((state) => ({ tasks:state.tasks.filter((task) => task.id !== id) })),
  markNotification:(id,read) => set((state) => ({ notifications:state.notifications.map((item) => item.id === id ? {...item,read} : item) })),
  deleteNotification:(id) => set((state) => ({ notifications:state.notifications.filter((item) => item.id !== id) })),
}), {
  name:'code-nexus-demo',
  version:2,
  migrate:(persistedState)=>persistedState as AppState,
  merge:(persistedState,currentState)=>{
    const persisted=persistedState as Partial<AppState>|undefined
    return {
      ...currentState,
      ...persisted,
      profile:{...currentState.profile,...persisted?.profile,privacy:{...currentState.profile.privacy,...persisted?.profile?.privacy},proficiency:{...currentState.profile.proficiency,...persisted?.profile?.proficiency}},
      participations:persisted?.participations??currentState.participations,
    }
  },
}))
