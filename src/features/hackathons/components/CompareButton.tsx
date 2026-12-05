import { useState } from 'react'
import { BarChart3, Check } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAppStore } from '../../../store/useAppStore'
import type { Hackathon } from '../../../types'

export function CompareButton({ hackathon }: { hackathon: Hackathon }) {
  const addCompared = useAppStore((state) => state.addCompared)
  const compared = useAppStore((state) => state.compared)
  const isSelected = compared.includes(hackathon.id)
  const [notice, setNotice] = useState('')

  const add = () => {
    const result = addCompared(hackathon.id)
    setNotice(result === 'added' ? 'Added to comparison.' : result === 'already-selected' ? 'Already in comparison.' : 'Comparison is limited to four hackathons.')
  }

  return <div className="compare-action">
    <button className={`btn ${isSelected ? 'tag-blue' : ''}`} onClick={add} aria-label={`Compare ${hackathon.name}`}>
      {isSelected ? <Check size={15}/> : <BarChart3 size={15}/>} {isSelected ? 'Compared' : 'Compare'}
    </button>
    {notice && <span className="compare-notice" role="status">{notice}</span>}
    {isSelected && <NavLink className="compare-open" to="/compare">Open comparison ({compared.length})</NavLink>}
  </div>
}
