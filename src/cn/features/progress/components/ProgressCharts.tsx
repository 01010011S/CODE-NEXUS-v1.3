import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Hackathon, Participation, Task, Team } from '../../../types'

const palette = ['#2563eb', '#16a34a', '#f59e0b', '#94a3b8']

function buildWeekData(tasks: Task[]) {
  const today = new Date()
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (6 - index))
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    return { day: date.toLocaleDateString(undefined, { weekday:'short' }), completed:tasks.filter((task) => task.status === 'ready' && task.completedAt?.slice(0, 10) === key).length }
  })
}

export function ProgressCharts({ participations, tasks, hackathons, teams }: { participations: Participation[], tasks: Task[], hackathons: Hackathon[], teams: Team[] }) {
  const progressData = participations.map((participation) => {
    const projectTasks = tasks.filter((task) => task.projectId === participation.hackathonId)
    const done = projectTasks.filter((task) => task.status === 'ready').length
    return { name: hackathons.find((item) => item.id === participation.hackathonId)?.name ?? 'Project', progress: projectTasks.length ? Math.round(done / projectTasks.length * 100) : 0 }
  })
  const distribution = [
    { name: 'To Do', value: tasks.filter((task) => task.status === 'todo').length },
    { name: 'In Progress', value: tasks.filter((task) => task.status === 'progress').length },
    { name: 'Ready', value: tasks.filter((task) => task.status === 'ready').length },
  ]
  const weekData = useMemo(() => buildWeekData(tasks), [tasks])
  const memberData = useMemo(() => {
    const names = new Set(teams.flatMap((team) => team.members))
    const assigned = tasks.filter((task) => task.status === 'ready')
    return [...names].map((name) => ({ name: name.split(' ')[0], contributions: assigned.filter((task) => task.assignee === name || (name === 'Arjun Mehta' && task.assignee === 'You')).length })).filter((item) => item.contributions > 0)
  }, [tasks, teams])
  const hasTaskData = tasks.length > 0

  return <section className="progress-analytics">
    <div className="analytics-heading"><div><span className="eyebrow">YOUR WORK, AT A GLANCE</span><h2>Project analytics</h2></div><p className="muted">Calculated from tasks and participation records.</p></div>
    <div className="analytics-grid">
      <article className="card analytics-card"><h3>Progress by hackathon</h3>{progressData.length ? <ResponsiveContainer width="100%" height={220}><BarChart data={progressData} margin={{ top: 8, right: 12, left: -20, bottom: 4 }}><CartesianGrid stroke="var(--nb-border)" strokeDasharray="3 4" vertical={false}/><XAxis dataKey="name" tick={{ fill:'var(--nb-muted)',fontSize:11 }} axisLine={false} tickLine={false}/><YAxis domain={[0,100]} unit="%" tick={{ fill:'var(--nb-muted)',fontSize:11 }} axisLine={false} tickLine={false}/><Tooltip formatter={(value) => [`${value}%`, 'Progress']}/><Bar dataKey="progress" fill="var(--nb-primary)" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer> : <div className="chart-empty">Join a hackathon to see project progress.</div>}</article>
      <article className="card analytics-card"><h3>Task distribution</h3>{hasTaskData ? <div className="chart-with-legend"><ResponsiveContainer width="55%" height={210}><PieChart><Pie data={distribution} dataKey="value" nameKey="name" innerRadius={48} outerRadius={78} paddingAngle={3}>{distribution.map((item, index) => <Cell key={item.name} fill={palette[index] ?? '#293FCB'}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="chart-legend">{distribution.map((item,index)=><div key={item.name}><i style={{background:palette[index]}}/>{item.name}<strong>{item.value}</strong></div>)}</div></div> : <div className="chart-empty">Create a task to begin tracking distribution.</div>}</article>
      <article className="card analytics-card"><h3>Weekly task completion</h3><ResponsiveContainer width="100%" height={210}><BarChart data={weekData} margin={{ top: 8, right: 12, left: -20, bottom: 4 }}><CartesianGrid stroke="var(--nb-border)" strokeDasharray="3 4" vertical={false}/><XAxis dataKey="day" tick={{ fill:'var(--nb-muted)',fontSize:11 }} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{ fill:'var(--nb-muted)',fontSize:11 }} axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="completed" name="Completed" fill="#16a34a" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></article>
      <article className="card analytics-card"><h3>Member contributions</h3>{memberData.length ? <ResponsiveContainer width="100%" height={210}><BarChart data={memberData} layout="vertical" margin={{ top: 4, right: 12, left: 10, bottom: 4 }}><CartesianGrid stroke="var(--nb-border)" strokeDasharray="3 4" horizontal={false}/><XAxis type="number" allowDecimals={false} tick={{ fill:'var(--nb-muted)',fontSize:11 }} axisLine={false} tickLine={false}/><YAxis type="category" dataKey="name" width={60} tick={{ fill:'var(--nb-muted)',fontSize:11 }} axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="contributions" name="Completed tasks" fill="#2563eb" radius={[0,5,5,0]}/></BarChart></ResponsiveContainer> : <div className="chart-empty">Finish an assigned team task to compare contributions.</div>}</article>
    </div>
  </section>
}
