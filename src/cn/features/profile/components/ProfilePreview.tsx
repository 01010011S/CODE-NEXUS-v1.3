import { ExternalLink, X } from 'lucide-react'
import type { Profile } from '../../../types'

export function ProfilePreview({ profile, onClose, participationNames }: { profile: Profile, onClose: () => void, participationNames: string[] }) {
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="modal profile-preview-modal" role="dialog" aria-modal="true" aria-labelledby="preview-title">
    <div className="preview-modal-heading"><div><span className="eyebrow">PUBLIC PROFILE PREVIEW</span><h2 id="preview-title">How others see you</h2></div><button className="btn icon-btn" aria-label="Close preview" onClick={onClose}><X size={16}/></button></div>
    <div className="preview-profile"><div className="profile-avatar small">{profile.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</div><div><h3>{profile.name}</h3><p>{profile.bio}</p></div></div>
    {profile.privacy.education && <div className="preview-section"><strong>Education</strong><p>{profile.course} · {profile.branch}, Semester {profile.semester}<br/>{profile.college}</p></div>}
    {(profile.privacy.email || profile.privacy.phone || profile.privacy.whatsapp || profile.privacy.age) && <div className="preview-section"><strong>Shared contact details</strong><p>{[profile.privacy.email && profile.email, profile.privacy.phone && profile.phone, profile.privacy.whatsapp && `WhatsApp ${profile.whatsapp}`, profile.privacy.age && `Age ${profile.age}`].filter(Boolean).join(' · ')}</p></div>}
    <div className="preview-section"><strong>Skills & interests</strong><div className="profile-tags">{profile.skills.map((skill) => <span className="tag tag-blue" key={skill}>{skill}</span>)}{profile.interests.map((interest) => <span className="tag" key={interest}>{interest}</span>)}</div></div>
    {profile.privacy.participationHistory && <div className="preview-section"><strong>Hackathon history</strong><p>{participationNames.length ? participationNames.join(' · ') : 'No hackathon history shared yet.'}</p></div>}
    {profile.privacy.xp && <div className="preview-section"><strong>XP & achievements</strong><p>{profile.xp} XP · Student builder</p></div>}
    {profile.privacy.socialLinks && <div className="preview-section"><strong>Social links</strong><div className="profile-tags">{[profile.github, profile.linkedin, profile.instagram].filter(Boolean).map((link) => <a className="btn" href={link.startsWith('http') ? link : `https://${link}`} target="_blank" rel="noreferrer" key={link}>{link}<ExternalLink size={13}/></a>)}</div></div>}
    <p className="preview-private-note">Contact details remain hidden unless you explicitly change their privacy setting.</p>
  </section></div>
}
