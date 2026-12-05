import type { Hackathon } from '../types'

export type MatchProfile = {
  skills: string[]
  interests: string[]
  preferredMode?: Hackathon['mode']
  previousHackathons?: number
  education?: string
}

export type MatchResult = {
  score: number
  eligible: boolean
  reason?: string
}

export function getMatch(hackathon: Hackathon, profile: MatchProfile): MatchResult {
  const educationEligible = !hackathon.educationFields?.length
    || hackathon.educationFields.some((field) => `${profile.education ?? ''}`.toLowerCase().includes(field.toLowerCase()))
  if (hackathon.ineligible || !educationEligible) {
    return { score: 0, eligible: false, reason: hackathon.ineligible ? 'Organizer eligibility requirements are not met.' : 'Your education does not match the listed eligibility.' }
  }

  const normalizedSkills = profile.skills.map((skill) => skill.toLowerCase())
  const matchedSkills = hackathon.skills.filter((required) =>
    normalizedSkills.some((skill) => skill.includes(required.toLowerCase()) || required.toLowerCase().includes(skill)),
  ).length
  const skills = hackathon.skills.length ? (matchedSkills / hackathon.skills.length) * 35 : 35
  const interestMatches = profile.interests.filter((interest) =>
    `${hackathon.domain} ${hackathon.theme}`.toLowerCase().includes(interest.toLowerCase())
      || interest.toLowerCase().includes(hackathon.domain.toLowerCase()),
  ).length
  const interests = profile.interests.length ? Math.min(20, (interestMatches / profile.interests.length) * 20) : 0
  const experienceRequired = hackathon.experienceRequired ?? 0
  const experience = experienceRequired === 0
    ? 10
    : Math.min(10, ((profile.previousHackathons ?? 0) / experienceRequired) * 10)
  const preferredMode = profile.preferredMode ? (hackathon.mode === profile.preferredMode ? 10 : 4) : 7
  const education = hackathon.educationFields?.length ? 5 : 3

  return {
    score: Math.round(skills + interests + 20 + experience + preferredMode + education),
    eligible: true,
  }
}

export function calculateMatch(
  hackathon: Hackathon,
  skills: string[],
  interests: string[],
  options: Omit<MatchProfile, 'skills' | 'interests'> = {},
) {
  return getMatch(hackathon, { skills, interests, ...options }).score
}
