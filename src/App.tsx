import { useState, useEffect } from 'react'
import { loadDashboardData } from '@/data/loader'
import type { DashboardData } from '@/data/types'
import { theme } from '@/lib/theme'
import PersonalTab from '@/components/personal/PersonalTab'
import TeachingTab from '@/components/teaching/TeachingTab'

type Tab = 'personal' | 'teaching'

export default function App() {
  const [tab, setTab] = useState<Tab>('personal')
  const [data, setData] = useState<DashboardData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadDashboardData()
      .then(setData)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Failed to load'))
  }, [])

  return (
    <div style={{ background: theme.bg, minHeight: '100svh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 32px 0',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <span style={{ fontSize: '15px', fontWeight: 400, color: theme.textSecondary }}>
          marvin-dash
        </span>
        <span style={{ fontSize: '13px', color: theme.textSecondary }}>
          Siobhán · Chiang Mai
        </span>
      </header>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '4px',
        padding: '16px 32px',
        borderBottom: `1px solid ${theme.border}`,
      }}>
        {(['personal', 'teaching'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: tab === t ? 500 : 400,
              background: tab === t ? theme.textPrimary : 'transparent',
              color: tab === t ? '#FFFFFF' : theme.textSecondary,
              transition: 'all 0.15s ease',
              fontFamily: 'inherit',
            }}
          >
            {t === 'personal' ? 'Personal' : 'Teaching'}
          </button>
        ))}
      </div>

      <main style={{ flex: 1, padding: '24px 32px 40px' }}>
        {error && (
          <p style={{ color: theme.warn, textAlign: 'center' }}>{error}</p>
        )}
        {!data && !error && (
          <p style={{ textAlign: 'center', color: theme.textSecondary, marginTop: '60px' }}>
            Loading…
          </p>
        )}
        {data && tab === 'personal' && <PersonalTab data={data.personal} />}
        {data && tab === 'teaching' && <TeachingTab data={data.teaching} />}
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '16px',
        fontSize: '12px',
        color: theme.textSecondary,
        borderTop: `1px solid ${theme.border}`,
      }}>
        marvin-dash · coderclint.github.io/marvin-dash
      </footer>
    </div>
  )
}
