import { Pencil, Eye } from 'lucide-react'
import type { Profile } from '../../../types'

export function ProfileHeader({ profile, onEdit, onPreview }: { profile: Profile, onEdit: () => void, onPreview: () => void }) {
  const initials = profile.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
  return <section className="card profile-header-card">
    <div className="profile-avatar">{initials}</div>
    <div className="profile-header-copy"><span className="eyebrow">STUDENT DEVELOPER</span><h2>{profile.name}</h2><p>{profile.college} · {profile.branch} · Semester {profile.semester}</p><p className="profile-bio">{profile.bio}</p><div className="profile-achievement-line"><span className="tag tag-blue">✦ {profile.xp} XP</span><span className="tag">{profile.previousHackathons} hackathons</span>{profile.specializations.slice(0, 2).map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>
    <div className="profile-header-actions"><button className="btn" onClick={onPreview}><Eye size={15}/> Preview profile</button><button className="btn btn-primary" onClick={onEdit}><Pencil size={15}/> Edit profile</button></div>
  </section>
}
