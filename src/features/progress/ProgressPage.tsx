import { Link } from 'react-router-dom'
import { hackathons } from '../../data/mockData'
import { useAppStore } from '../../store/useAppStore'
import { ProgressCharts } from './components/ProgressCharts'
import { ProgressSummary } from './components/ProgressSummary'
import { ProjectProgressCard } from './components/ProjectProgressCard'

export function ProgressPage() {
  const participations = useAppStore((state) => state.participations)
  const tasks = useAppStore((state) => state.tasks)
  const teams = useAppStore((state) => state.teams)
  return <div className="progress-page">
    <header className="feature-page-heading"><div><span className="eyebrow">YOUR PROJECT NOTEBOOK</span><h1>My Progress</h1><p className="muted">Keep every hackathon project moving, one task at a time.</p></div></header>
    <ProgressSummary participations={participations} tasks={tasks}/>
    {participations.length ? <><section className="project-list-section"><div className="section-heading"><div><h2>Project workspaces</h2><p className="muted">Each project has its own task board and progress.</p></div></div><div className="project-card-grid">{participations.map((participation) => {
      const hackathon = hackathons.find((item) => item.id === participation.hackathonId)
      if (!hackathon) return null
      const team = teams.find((item) => item.id === participation.teamId) ?? teams.find((item) => item.hackathonId === hackathon.id)
      return <ProjectProgressCard key={participation.id} participation={participation} hackathon={hackathon} team={team} tasks={tasks.filter((task) => task.projectId === participation.hackathonId)}/>
    })}</div></section><ProgressCharts participations={participations} tasks={tasks} hackathons={hackathons} teams={teams}/></> : <div className="card empty-state"><span className="notebook-check">○</span><strong>No active projects yet</strong><p className="muted">Join a team or start an individual project to see your progress here.</p><Link className="btn btn-primary" to="/home">Explore opportunities</Link></div>}
  </div>
}
