import type { Wins } from '@/data/types'
import { theme } from '@/lib/theme'

const cardStyle: React.CSSProperties = {
  background: theme.surface,
  borderRadius: '16px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  padding: '24px',
  border: `1px solid ${theme.border}`,
  display: 'flex',
  flexDirection: 'column',
}

interface Props {
  wins: Wins
}

export default function WinsCard({ wins }: Props) {
  const hasWins = wins.items.length > 0

  return (
    <div style={cardStyle}>
      <p style={{ margin: '0 0 14px', fontSize: '13px', fontWeight: 500, color: theme.textPrimary }}>Wins & Intention</p>

      {!hasWins ? (
        <p style={{ margin: 0, fontSize: '13px', color: theme.textSecondary, fontStyle: 'italic' }}>
          No wins logged yet this week
        </p>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
            {wins.items.slice(0, 3).map((item, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: '10px',
                paddingLeft: '10px',
                borderLeft: `3px solid ${theme.accentLight}`,
              }}>
                <span style={{ fontSize: '13px', color: theme.textPrimary, lineHeight: '1.4' }}>{item}</span>
              </div>
            ))}
          </div>

          {wins.intention && (
            <>
              <hr style={{ border: 'none', borderTop: `1px solid ${theme.border}`, margin: '0 0 12px' }} />
              <p style={{ margin: 0, fontSize: '13px', color: theme.textSecondary, fontStyle: 'italic', lineHeight: '1.5', flex: 1 }}>
                {wins.intention}
              </p>
            </>
          )}
        </>
      )}

      <p style={{ margin: '12px 0 0', fontSize: '11px', color: theme.textSecondary, textAlign: 'right' }}>
        Updated {wins.last_updated}
      </p>
    </div>
  )
}
