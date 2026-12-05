import { useState } from 'react'
import { Filter, X } from 'lucide-react'
import type { Hackathon } from '../../../types'
import { emptyHackathonFilters, type HackathonFilterState } from '../filterModel'

type Props = {
  filters: HackathonFilterState
  onChange: (filters: HackathonFilterState) => void
  hackathons: Hackathon[]
}

export function HackathonFilters({ filters, onChange, hackathons }: Props) {
  const [expanded, setExpanded] = useState(false)
  const values: Array<[keyof HackathonFilterState, string]> = [
    ['search', 'Search'], ['domain', 'Domain'], ['skill', 'Skill'], ['mode', 'Mode'], ['participation', 'Participation'],
    ['fee', 'Fee'], ['minPrize', 'Minimum prize'], ['deadline', 'Deadline before'],
    ['difficulty', 'Difficulty'], ['status', 'Registration'],
  ]
  const activeFilters = values.filter(([key]) => filters[key]).map(([key, label]) => ({ key, label, value: filters[key] }))
  const update = (key: keyof HackathonFilterState, value: string) => onChange({ ...filters, [key]: value })

  return <section className="card card-pad filter-panel" aria-label="Hackathon filters">
    <div className="filter-heading-row">
      <div><div className="filter-title"><Filter size={16}/> Find your next challenge</div><div className="muted filter-help">Combine filters to narrow down opportunities.</div></div>
      <button className="btn mobile-filter-toggle" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? 'Hide filters' : 'Filters'}</button>
      <button className="btn clear-filter" onClick={() => onChange(emptyHackathonFilters)}>Clear all</button>
    </div>
    <div className={`filter-controls ${expanded ? 'expanded' : ''}`}>
      <label className="search-wrap filter-search"><span className="sr-only">Search by hackathon name</span><input value={filters.search} onChange={(event) => update('search', event.target.value)} placeholder="Search hackathons by name"/></label>
      <select aria-label="Technical domain" value={filters.domain} onChange={(event) => update('domain', event.target.value)}><option value="">All domains</option>{[...new Set(hackathons.map((item) => item.domain))].map((domain) => <option key={domain}>{domain}</option>)}</select>
      <select aria-label="Required skill" value={filters.skill} onChange={(event) => update('skill', event.target.value)}><option value="">Any required skill</option>{[...new Set(hackathons.flatMap((item) => item.skills))].sort().map((skill) => <option key={skill}>{skill}</option>)}</select>
      <select aria-label="Event mode" value={filters.mode} onChange={(event) => update('mode', event.target.value)}><option value="">Any event mode</option>{['Online', 'Offline', 'Hybrid'].map((mode) => <option key={mode}>{mode}</option>)}</select>
      <select aria-label="Participation type" value={filters.participation} onChange={(event) => update('participation', event.target.value)}><option value="">Individual or team</option>{['Individual', 'Team'].map((type) => <option key={type}>{type}</option>)}</select>
      <select aria-label="Registration fee" value={filters.fee} onChange={(event) => update('fee', event.target.value)}><option value="">Free or paid</option><option value="free">Free</option><option value="paid">Paid</option></select>
      <input aria-label="Minimum prize pool" type="number" min="0" placeholder="Min prize ₹" value={filters.minPrize} onChange={(event) => update('minPrize', event.target.value)}/>
      <input aria-label="Registration deadline before" type="date" value={filters.deadline} onChange={(event) => update('deadline', event.target.value)}/>
      <select aria-label="Difficulty" value={filters.difficulty} onChange={(event) => update('difficulty', event.target.value)}><option value="">Any difficulty</option>{['Beginner', 'Intermediate', 'Advanced'].map((level) => <option key={level}>{level}</option>)}</select>
      <select aria-label="Registration status" value={filters.status} onChange={(event) => update('status', event.target.value)}><option value="">Any registration status</option>{['Open', 'Closed'].map((status) => <option key={status}>{status}</option>)}</select>
    </div>
    {activeFilters.length > 0 && <div className="active-filter-chips" aria-label="Active filters">{activeFilters.map(({ key, label, value }) => <button key={key} className="filter-chip" onClick={() => update(key, '')}>{label}: {value}<X size={12}/></button>)}</div>}
  </section>
}
