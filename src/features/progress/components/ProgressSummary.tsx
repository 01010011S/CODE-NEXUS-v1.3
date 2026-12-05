import type { Participation, Task } from '../../../types'

export function ProgressSummary({ participations, tasks }: { participations: Participation[], tasks: Task[] }) {
  const completedTasks = tasks.filter((task) => task.status === 'ready').length
  const overall = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0
  const completedProjects = participations.filter((item) => item.status === 'completed').length
  const stats: Array<[string, number | string, string]> = [
    ['Active hackathons', participations.length - completedProjects, 'Projects in progress'],
    ['Completed hackathons', completedProjects, 'Participation history'],
    ['Total tasks', tasks.length, 'Across all boards'],
    ['Completed tasks', completedTasks, `${overall}% overall completion`],
  ]

  return <div className="progress-summary">{stats.map(([label, value, note]) => <div className="card progress-stat" key={label}><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="muted progress-stat-note">{note}</div></div>)}</div>
}
