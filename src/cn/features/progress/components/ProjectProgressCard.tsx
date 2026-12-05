import { ArrowUpRight, CalendarDays, CheckCircle2 } from 'lucide-react'
import { NavLink } from '@/cn/router'
import type { Hackathon, Participation, Task, Team } from '../../../types'

export function ProjectProgressCard({ participation, hackathon, team, tasks }: { participation: Participation, hackathon: Hackathon, team?: Team | undefined, tasks: Task[] }) {
  const completed = tasks.filter((task) => task.status === 'ready').length
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0
  return <article className="card project-progress-card">
    <div className="project-card-top"><div><span className="eyebrow">{participation.type} PROJECT</span><h3>{hackathon.name}</h3><div className="muted">{team?.name ?? 'Personal build'}</div></div><span className={`tag ${participation.status === 'active' ? 'tag-green' : ''}`}>{participation.status}</span></div>
    <div className="project-meta"><span>Lead · {team?.leader ?? 'You'}</span><span>{team?.members.length ?? 1} {team?.members.length === 1 ? 'member' : 'members'}</span><span><CalendarDays size={14}/> Deadline · {hackathon.deadline}</span></div>
    {team && <div className="member-list">{team.members.map((member) => <span className="tag" key={member}>{member}</span>)}</div>}
    <div className="project-progress-label"><strong>Project progress</strong><strong>{progress}%</strong></div><div className="progress-track"><div style={{ width: `${progress}%` }}/></div>
    <div className="project-task-count"><span><CheckCircle2 size={15}/> {completed} completed</span><span>{tasks.length} total tasks</span></div>
    <NavLink className="btn btn-primary project-open" to={`/tasks/${hackathon.id}`}>Open task board <ArrowUpRight size={15}/></NavLink>
  </article>
}
