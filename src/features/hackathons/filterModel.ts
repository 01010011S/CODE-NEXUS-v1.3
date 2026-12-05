export type HackathonFilterState = {
  search: string
  domain: string
  skill: string
  mode: string
  participation: string
  fee: string
  minPrize: string
  deadline: string
  difficulty: string
  status: string
}

export const emptyHackathonFilters: HackathonFilterState = {
  search: '', domain: '', skill: '', mode: '', participation: '', fee: '',
  minPrize: '', deadline: '', difficulty: '', status: '',
}
