import { useState } from 'react'
import { ArrowDownWideNarrow, Compass, Search } from 'lucide-react'
import { hackathons } from '../../data/mockData'
import { useAppStore } from '../../store/useAppStore'
import { getMatch } from '../../utils/matching'
import { HackathonCard } from '../hackathons/components/HackathonCard'
import { HackathonFilters } from '../hackathons/components/HackathonFilters'
import { emptyHackathonFilters, type HackathonFilterState } from '../hackathons/filterModel'
import { RecommendedCarousel } from './components/RecommendedCarousel'
import { SectionHeading, StickyNote } from '../../components/notebook'

export function HomePage() {
  const profile = useAppStore((state) => state.profile)
  const [filters, setFilters] = useState<HackathonFilterState>(emptyHackathonFilters)
  const [sort, setSort] = useState('match')
  const [visibleCount, setVisibleCount] = useState(4)
  const matchProfile = {
    skills: profile.skills,
    interests: profile.interests,
    preferredMode: profile.preferredMode,
    previousHackathons: profile.previousHackathons,
    education: `${profile.course} ${profile.branch}`,
  }
  const recommendations = hackathons
    .map((hackathon) => ({ hackathon, match: getMatch(hackathon, matchProfile) }))
    .sort((a, b) => b.match.score - a.match.score)
    .slice(0, 5)
    .map(({ hackathon }) => hackathon)

  const results = (() => {
    const filtered = hackathons.filter((item) => {
      const search = filters.search.trim().toLowerCase()
      return (!search || item.name.toLowerCase().includes(search))
        && (!filters.domain || item.domain === filters.domain)
        && (!filters.skill || item.skills.includes(filters.skill))
        && (!filters.mode || item.mode === filters.mode)
        && (!filters.participation || item.participation === filters.participation)
        && (!filters.fee || (filters.fee === 'free' ? item.fee === 0 : item.fee > 0))
        && (!filters.minPrize || item.prize >= Number(filters.minPrize))
        && (!filters.deadline || item.deadline <= filters.deadline)
        && (!filters.difficulty || item.difficulty === filters.difficulty)
        && (!filters.status || item.status === filters.status)
    })
    return filtered.sort((a, b) => {
      if (sort === 'deadline') return a.deadline.localeCompare(b.deadline)
      if (sort === 'prize') return b.prize - a.prize
      if (sort === 'recent') return (b.addedAt ?? '').localeCompare(a.addedAt ?? '')
      return getMatch(b, matchProfile).score - getMatch(a, matchProfile).score
    })
  })()

  return <div className="home-page">
    <header className="home-intro"><div><span className="eyebrow">YOUR STUDENT BUILDING DESK</span><h1>Find your next big build.</h1><p className="muted">Explore hackathons that fit your skills, schedule and ambitions.</p></div><StickyNote tilt={2}><span className="nb-hand" style={{fontSize:17,color:'inherit'}}>Reminder:</span> {recommendations[0] ? `${recommendations[0].name} closes ${recommendations[0].deadline}` : 'Keep your profile up to date'}</StickyNote></header>
    <SectionHeading number="01" label="RECOMMENDED"/>
    <RecommendedCarousel hackathons={recommendations} profile={matchProfile}/>
    <SectionHeading number="02" label="EXPLORE"/>
    <HackathonFilters filters={filters} onChange={(next) => { setFilters(next); setVisibleCount(4) }} hackathons={hackathons}/>
    <section className="explore-section">
      <div className="section-heading explore-heading"><div><span className="eyebrow">THE OPPORTUNITY BOARD</span><h2><Compass size={21}/> Explore hackathons</h2><p className="muted">{results.length} {results.length === 1 ? 'opportunity' : 'opportunities'} match the current filters.</p></div><div className="explore-tools"><label className="explore-search"><Search size={16}/><input aria-label="Search hackathons" value={filters.search} onChange={(event) => { setFilters({ ...filters, search: event.target.value }); setVisibleCount(4) }} placeholder="Search opportunities"/></label><label className="sort-select"><ArrowDownWideNarrow size={16}/><select aria-label="Sort hackathons" value={sort} onChange={(event) => setSort(event.target.value)}><option value="match">Best match</option><option value="deadline">Nearest deadline</option><option value="prize">Highest prize pool</option><option value="recent">Recently added</option></select></label></div></div>
      {results.length ? <div className="hack-grid">{results.slice(0, visibleCount).map((item) => <HackathonCard key={item.id} hackathon={item}/>)}</div> : <div className="card empty-state"><span className="notebook-check">○</span><strong>No hackathons found</strong><p className="muted">Try removing a filter or using a broader search.</p><button className="btn" onClick={() => setFilters(emptyHackathonFilters)}>Clear filters</button></div>}
      {results.length > visibleCount && <button className="btn load-more" onClick={() => setVisibleCount((count) => count + 4)}>Load more opportunities</button>}
    </section>
  </div>
}
