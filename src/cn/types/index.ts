export type Hackathon = {
  id: string
  name: string
  organizer: string
  banner: string
  domain: string
  mode: 'Online' | 'Offline' | 'Hybrid'
  participation: 'Individual' | 'Team'
  fee: number
  prize: number
  deadline: string
  start: string
  end: string
  duration: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  scope: 'National' | 'International'
  status: 'Open' | 'Closed'
  teamSize: string
  skills: string[]
  accounts: string[]
  documents: string[]
  eligibility: string
  description: string
  theme: string
  registrationUrl: string
  sourceUrl: string
  verified: string
  addedAt?: string
  educationFields?: string[]
  experienceRequired?: number
  ineligible?: boolean
}

export type Task = {
  id: string
  projectId: string
  title: string
  description: string
  status: 'todo' | 'progress' | 'ready'
  priority: 'Low' | 'Medium' | 'High'
  assignee: string
  deadline: string
  comments: string[]
  completedAt?: string | undefined
}

export type Participation = {
  id: string
  hackathonId: string
  teamId?: string
  type: 'Individual' | 'Team'
  status: 'active' | 'completed'
}

export type PrivacySettings = {
  phone: boolean
  whatsapp: boolean
  email: boolean
  age: boolean
  education: boolean
  participationHistory: boolean
  xp: boolean
  socialLinks: boolean
}

export type Profile = {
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
  specializations: string[]
  bio: string
  github: string
  linkedin: string
  instagram: string
  xp: number
  preferredMode: 'Online' | 'Offline' | 'Hybrid'
  previousHackathons: number
  pastHackathons: string[]
  projects: string[]
  privacy: PrivacySettings
  proficiency: Record<string, number>
}

export type Team = {
  id: string
  name: string
  hackathonId: string
  leader: string
  members: string[]
  skills: string[]
  openPositions: number
  description: string
  status: 'Recruiting' | 'Full'
}

export type TeamRequest = {
  id: string
  teamId: string
  applicant: string
  status: 'pending' | 'accepted' | 'rejected'
}

export type NotificationItem = {
  id: string
  title: string
  body: string
  read: boolean
  type: 'team' | 'task' | 'deadline' | 'hackathon'
  link: string
  time: string
}
