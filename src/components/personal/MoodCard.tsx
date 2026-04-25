import type { Mood } from '@/data/types'
import { theme } from '@/lib/theme'

const cardStyle: React.CSSProperties = {
  background: theme.surface,
  borderRadius: '16px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  padding: '24px',
  border: `1px solid ${theme.border}`,
}

function formatDate(now: Date): string {
  return now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

interface Props {
  mood: Mood
}

export default function MoodCard({ mood }: Props) {
  const today = formatDate(new Date())
  const pct = Math.max(0, Math.min(100, ((mood.today_score - 1) / 9) * 100))

  return (
    <div style={{ ...cardStyle, minHeight: '180px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '16px' }}>
        <span style={{ fontSize: '14px', color: theme.textSecondary }}>{today}</span>
        {mood.mood_streak >= 3 && (
          <span style={{ fontSize: '12px', color: theme.accent, fontWeight: 500 }}>
            {mood.mood_streak} days logged ✦
          </span>
        )}
      </div>

      {mood.logged_today ? (
        <>
          {/* Gradient mood bar */}
          <div style={{ position: 'relative', height: '28px', borderRadius: '14px', overflow: 'visible', marginBottom: '16px' }}>
            <svg width="100%" height="28" style={{ display: 'block', borderRadius: '14px', overflow: 'hidden' }}>
              <defs>
                <linearGradient id="moodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={theme.warn} />
                  <stop offset="100%" stopColor={theme.accent} />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="100%" height="28" fill="url(#moodGrad)" rx="14" />
            </svg>
            {/* White dot indicator */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: `${pct}%`,
              transform: 'translate(-50%, -50%)',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: '#FFFFFF',
              boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
            }} />
          </div>

          {/* Journal snippet */}
          {mood.last_journal_snippet && (
            <p style={{
              fontSize: '14px',
              color: theme.textSecondary,
              lineHeight: '1.5',
              margin: 0,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}>
              {mood.last_journal_snippet.slice(0, 120)}{mood.last_journal_snippet.length > 120 ? '…' : ''}
            </p>
          )}
        </>
      ) : (
        <p style={{ fontSize: '14px', color: theme.textSecondary, fontStyle: 'italic', margin: 0, marginTop: '24px' }}>
          Nothing logged yet today
        </p>
      )}
    </div>
  )
}
