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
