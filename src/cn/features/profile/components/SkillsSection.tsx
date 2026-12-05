import { Code2, Database, Palette, Shield, Sparkles, Terminal, Workflow, Cloud } from 'lucide-react'
import type { Profile } from '../../../types'

const categories = [
  { title:'Programming', icon:Code2, matches:['python','typescript','javascript','java','c++'] },
  { title:'Frontend', icon:Palette, matches:['react','html','css','vue','angular'] },
  { title:'Backend', icon:Terminal, matches:['node','express','django','fastapi','spring'] },
  { title:'Database', icon:Database, matches:['sql','postgres','mongodb','redis'] },
  { title:'AI / ML', icon:Sparkles, matches:['machine learning','ai','pytorch','tensorflow','data'] },
  { title:'Cloud', icon:Cloud, matches:['aws','azure','docker','cloud','kubernetes'] },
  { title:'Cybersecurity', icon:Shield, matches:['cyber','security','linux','network'] },
  { title:'Automation & UI/UX', icon:Workflow, matches:['automation','ui/ux','figma','agentic'] },
]

export function SkillsSection({ profile }: { profile: Profile }) {
  const sections = categories.map((category) => ({
    ...category,
    skills: profile.skills.filter((skill) => category.matches.some((match) => skill.toLowerCase().includes(match))),
  })).filter((category) => category.skills.length > 0)

  return <section className="profile-section card card-pad"><div className="section-heading"><div><h3>Technical toolkit</h3><p className="muted">Skills grouped by the kind of work you enjoy.</p></div></div><div className="skill-category-grid">{sections.map((category) => {
    const Icon = category.icon
    return <article className="skill-category" key={category.title}><div className="skill-category-heading"><Icon size={16}/><strong>{category.title}</strong></div>{category.skills.map((skill) => {
      const level = Math.max(1, Math.min(5, profile.proficiency[skill] ?? 3))
      return <div className="skill-level" key={skill}><div><span>{skill}</span><span className="muted">{['','Learning','Familiar','Working','Proficient','Advanced'][level]}</span></div><div className="skill-level-track" aria-label={`${skill} proficiency ${level} of 5`}>{Array.from({ length:5 }, (_, index) => <i className={index < level ? 'filled' : ''} key={index}/>)}</div></div>
    })}</article>
  })}</div></section>
}
