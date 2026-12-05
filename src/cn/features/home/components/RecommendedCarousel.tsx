import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { NavLink } from '@/cn/router'
import type { Hackathon } from '../../../types'
import type { MatchProfile } from '../../../utils/matching'
import { getMatch } from '../../../utils/matching'
import { PushPin } from '../../../components/notebook'

export function RecommendedCarousel({ hackathons, profile }: { hackathons: Hackathon[], profile: MatchProfile }) {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [manualPause, setManualPause] = useState(false)
  const reducedMotion = useReducedMotion()
  const resumeTimeout = useRef<number | null>(null)
  const pointerStart = useRef<number | null>(null)
  const pause = hovered || manualPause || reducedMotion

  useEffect(() => {
    if (pause || hackathons.length < 2) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % hackathons.length), 7000)
    return () => window.clearInterval(timer)
  }, [hackathons.length, pause])

  useEffect(() => () => {
    if (resumeTimeout.current) window.clearTimeout(resumeTimeout.current)
  }, [])

  const interact = (direction: number) => {
    setActive((current) => (current + direction + hackathons.length) % hackathons.length)
    setManualPause(true)
    if (resumeTimeout.current) window.clearTimeout(resumeTimeout.current)
    resumeTimeout.current = window.setTimeout(() => setManualPause(false), 7000)
  }

  if (hackathons.length === 0) return <div className="card card-pad muted">Add skills and interests to your profile to receive recommendations.</div>
  const shift = typeof window !== 'undefined' && window.innerWidth < 700 ? 108 : 210

  return <section className="recommendation-section" aria-label="Recommended hackathons">
    <div className="section-heading"><div><span className="eyebrow">PICKED FOR YOUR PROFILE</span><h2>Five challenges worth your time</h2><p className="muted">A compatibility guide based on skills, interests, eligibility and experience—not a prediction of winning.</p></div><div className="carousel-controls"><button className="btn icon-btn" aria-label="Previous recommendation" onClick={() => interact(-1)}><ArrowLeft size={17}/></button><button className="btn icon-btn" aria-label="Next recommendation" onClick={() => interact(1)}><ArrowRight size={17}/></button><button className="btn icon-btn" aria-label={reducedMotion ? 'Rotation disabled by reduced motion preference' : manualPause ? 'Resume rotation' : 'Pause rotation'} title={reducedMotion ? 'Automatic rotation follows your reduced-motion setting' : undefined} disabled={Boolean(reducedMotion)} onClick={() => setManualPause((value) => !value)}>{manualPause || reducedMotion ? <Play size={16}/> : <Pause size={16}/>}</button></div></div>
    <div className="carousel-stage" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setHovered(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovered(false) }} onPointerDown={(event) => { pointerStart.current = event.clientX }} onPointerUp={(event) => { if (pointerStart.current === null) return; const delta = event.clientX - pointerStart.current; if (Math.abs(delta) > 55) interact(delta < 0 ? 1 : -1); pointerStart.current = null }}>
      {hackathons.map((item, index) => {
        const rawOffset = (index - active + hackathons.length) % hackathons.length
        const offset = rawOffset > hackathons.length / 2 ? rawOffset - hackathons.length : rawOffset
        const match = getMatch(item, profile)
        const isVisible = Math.abs(offset) <= 2
        return <motion.article key={item.id} className={`recommend-card nb-pinned ${offset === 0 ? 'is-active' : ''}`} initial={false} animate={{ x: offset * shift, y: Math.abs(offset) * 15, scale: offset === 0 ? 1 : Math.abs(offset) === 1 ? .84 : .69, rotate: offset * 2, opacity: isVisible ? (offset === 0 ? 1 : .68) : 0, zIndex: 5 - Math.abs(offset), pointerEvents: offset === 0 ? 'auto' : 'none' }} transition={{ duration: reducedMotion ? 0 : .65, ease: [0.22, 1, 0.36, 1] }} aria-hidden={offset !== 0} inert={offset !== 0}>
          {offset === 0 && <PushPin color={index % 2 ? 'yellow' : 'blue'}/>}<div className="recommend-banner" style={{ background: item.banner }}><span className="tag">{item.domain}</span><span className="match-pill">{match.eligible ? `${match.score}% match` : 'Not eligible'}</span></div>
          <div className="recommend-content"><div className="eyebrow">{item.organizer}</div><h3>{item.name}</h3><div className="recommend-facts"><span>Prize pool <strong>₹{item.prize.toLocaleString('en-IN')}</strong></span><span>Deadline <strong>{item.deadline}</strong></span><span>Format <strong>{item.participation} · {item.mode}</strong></span></div><NavLink className="btn btn-primary" to={`/hackathons/${item.id}`}>View details <ArrowRight size={15}/></NavLink></div>
        </motion.article>
      })}
    </div>
    <div className="carousel-footer"><span className="muted">{active + 1} / {hackathons.length} recommendations</span><span className="carousel-pause">{reducedMotion ? 'Automatic rotation off · reduced motion' : pause ? 'Rotation paused' : 'Rotates every 7 seconds'}</span></div>
  </section>
}
