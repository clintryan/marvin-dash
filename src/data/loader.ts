import type { DashboardData } from './types'

export async function loadDashboardData(): Promise<DashboardData> {
  const base = import.meta.env.BASE_URL
  const res = await fetch(`${base}data.json`)
  if (!res.ok) throw new Error(`Failed to load data.json: ${res.status}`)
  return res.json() as Promise<DashboardData>
}
