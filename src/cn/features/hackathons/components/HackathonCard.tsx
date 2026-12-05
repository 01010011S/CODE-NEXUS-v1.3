import { PushPin } from '../../../components/notebook'
import { Bookmark, CalendarDays, ExternalLink, Trophy } from 'lucide-react'
import { NavLink } from '@/cn/router'
import { useAppStore } from '../../../store/useAppStore'
import { getMatch } from '../../../utils/matching'
import type { Hackathon } from '../../../types'
import { CompareButton } from './CompareButton'

export function HackathonCard({ hackathon }: { hackathon: Hackathon }) {
  const saved = useAppStore((state) => state.saved.includes(hackathon.id))
  const toggleSaved = useAppStore((state) => state.toggleSaved)
  const profile = useAppStore((state) => state.profile)
  const match = getMatch(hackathon, {
    skills: profile.skills,
    interests: profile.interests,
    preferredMode: profile.preferredMode,
    previousHackathons: profile.previousHackathons,
    education: `${profile.course} ${profile.branch}`,
  })

  return <article className="card hack-card nb-pinned nb-fold">{saved && <PushPin color="yellow" tilt={8}/>}
    <div className="banner" style={{ background: hackathon.banner }}>
      <span className={`tag ${hackathon.status === 'Open' ? 'tag-green' : ''}`}>{hackathon.status} registration</span>
      <span className={`match-ring ${!match.eligible ? 'match-ineligible' : ''}`} title={match.reason ?? 'Profile compatibility'}>{match.eligible ? `${match.score}%` : '0%'}</span>
    </div>
    <div className="hack-body">
      <div className="hack-card-title-row">
        <div><h3 className="hack-title">{hackathon.name}</h3><div className="meta">{hackathon.organizer} · {hackathon.domain}</div></div>
        <button className="btn icon-btn save-button" title={saved ? 'Remove from saved' : 'Save hackathon'} aria-label={saved ? `Unsave ${hackathon.name}` : `Save ${hackathon.name}`} onClick={() => toggleSaved(hackathon.id)}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'}/></button>
      </div>
      {!match.eligible && <div className="eligibility-warning">{match.reason}</div>}
      <div className="hack-card-facts">
        <span><Trophy size={14}/>₹{hackathon.prize.toLocaleString('en-IN')}</span>
        <span><CalendarDays size={14}/>{hackathon.deadline}</span>
        <span>{hackathon.participation} · {hackathon.mode}</span>
      </div>
      <div className="actions hack-card-actions">
        <NavLink className="btn btn-primary" to={`/hackathons/${hackathon.id}`}>View Details</NavLink>
        <CompareButton hackathon={hackathon}/>
        <a className="btn register-link" href={hackathon.registrationUrl} target="_blank" rel="noreferrer" aria-label={`Register for ${hackathon.name} on the official website`} title="Open official registration">Register <ExternalLink size={14}/></a>
      </div>
    </div>
  </article>
}
