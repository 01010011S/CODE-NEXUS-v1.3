import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { NotificationItem, Task, Team, TeamRequest } from '../types'
import { initialNotifications, initialRequests, initialTasks, initialTeams } from '../data/mockData'

type Profile = {
  name: string
  email: string
  phone: string
  whatsapp: string
  age: string
  college: string
  course: string
  branch: string
  semester: string
  skills: string[]
  interests: string[]
  bio: string
  github: string
  linkedin: string
  xp: number
}

type AppState = {
  authenticated: boolean
  theme: 'light' | 'dark'
  sound: boolean
  saved: string[]
  compared: string[]
  profile: Profile
  teams: Team[]
  requests: TeamRequest[]
  tasks: Task[]
  notifications: NotificationItem[]
  login: (email: string, password: string) => boolean
  logout: () => void
  resetDemo: () => void
  toggleSaved: (id: string) => void
  toggleCompared: (id: string) => void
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
  bio:'Frontend developer and ML enthusiast building practical student tools.',
  github:'github.com/arjun',
  linkedin:'linkedin.com/in/arjun',
  xp:1240,
}

export const useAppStore = create<AppState>()(persist((set) => ({
  authenticated:false,
  theme:'light',
  sound:false,
  saved:['ai-sprint','cloud-build'],
  compared:['ai-sprint','cyber-grid'],
  profile:initialProfile,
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
    tasks:initialTasks, notifications:initialNotifications,
  }),
  toggleSaved:(id) => set((state) => ({ saved: state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [...state.saved,id] })),
  toggleCompared:(id) => set((state) => {
    if (state.compared.includes(id)) return { compared:state.compared.filter((item) => item !== id) }
    if (state.compared.length >= 4) return state
    return { compared:[...state.compared,id] }
  }),
  setTheme:(theme) => set({ theme }),
  setSound:(sound) => set({ sound }),
  updateProfile:(profile) => set((state) => ({ profile:{...state.profile,...profile} })),
  createTeam:(team) => set((state) => ({ teams:[...state.teams,team] })),
  requestJoin:(teamId) => set((state) => ({
    requests:[...state.requests,{ id:`req-${Date.now()}`, teamId, applicant:'Arjun Mehta', status:'pending' }]
  })),
  handleRequest:(requestId,status) => set((state) => {
    const request = state.requests.find((item) => item.id === requestId)
    if (!request) return state
    const teams = status === 'accepted'
      ? state.teams.map((team) => team.id === request.teamId ? {...team,members:[...team.members,request.applicant],openPositions:Math.max(0,team.openPositions-1)} : team)
      : state.teams
    return { requests:state.requests.map((item) => item.id === requestId ? {...item,status} : item), teams }
  }),
  addTask:(task) => set((state) => ({ tasks:[...state.tasks,task] })),
  updateTask:(id,patch) => set((state) => ({ tasks:state.tasks.map((task) => task.id === id ? {...task,...patch} : task) })),
  deleteTask:(id) => set((state) => ({ tasks:state.tasks.filter((task) => task.id !== id) })),
  markNotification:(id,read) => set((state) => ({ notifications:state.notifications.map((item) => item.id === id ? {...item,read} : item) })),
  deleteNotification:(id) => set((state) => ({ notifications:state.notifications.filter((item) => item.id !== id) })),
}), { name:'code-nexus-demo' }))
