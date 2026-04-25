import type { Health } from '@/data/types'
import { theme } from '@/lib/theme'
import { Check, Minus } from 'lucide-react'

const cardStyle: React.CSSProperties = {
  background: theme.surface,
  borderRadius: '16px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  padding: '24px',
  border: `1px solid ${theme.border}`,
}

const SIZE = 72
const STROKE = 7
const R = (SIZE - STROKE) / 2
const CIRC = 2 * Math.PI * R

interface RingProps {
  label: string
  current: number
  goal: number
  color: string
}

function Ring({ label, current, goal, color }: RingProps) {
  const pct = goal > 0 ? Math.min(1, current / goal) : 0
  const dash = pct * CIRC
  const empty = goal === 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
      <svg width={SIZE} height={SIZE} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={SIZE / 2} cy={SIZE / 2} r={R}
          fill="none" stroke={theme.surfaceMuted} strokeWidth={STROKE}
        />
        {!empty && (
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none" stroke={color} strokeWidth={STROKE}
            strokeDasharray={`${dash} ${CIRC}`}
            strokeLinecap="round"
          />
        )}
      </svg>
      <span style={{ fontSize: '11px', color: theme.textSecondary, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {label}
      </span>
    </div>
  )
}

interface Props {
  health: Health
}

export default function HealthCard({ health }: Props) {
  const { activity_rings: rings } = health
  const hasRings = rings.move.goal > 0 || rings.exercise.goal > 0 || rings.stand.goal > 0
  const sleepColor = health.sleep_hours >= 7 ? theme.accent : health.sleep_hours < 6 ? theme.warn : theme.textSecondary
  const drinkColor = health.drinks_today >= 3 ? theme.warn : theme.textSecondary

  const row = (label: string, value: React.ReactNode) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
      <span style={{ fontSize: '12px', color: theme.textSecondary }}>{label}</span>
      <span style={{ fontSize: '13px', color: theme.textPrimary, fontWeight: 500 }}>{value}</span>
    </div>
  )

  const sleepLabel = `${Math.floor(health.sleep_hours)}h ${Math.round((health.sleep_hours % 1) * 60)}m`

  return (
    <div style={cardStyle}>
      <p style={{ margin: '0 0 16px', fontSize: '13px', fontWeight: 500, color: theme.textPrimary }}>Health</p>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        {/* Rings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
          {hasRings ? (
            <>
              <Ring label="Move" current={rings.move.current} goal={rings.move.goal} color={theme.accent} />
              <Ring label="Exer" current={rings.exercise.current} goal={rings.exercise.goal} color={theme.warn} />
              <Ring label="Stand" current={rings.stand.current} goal={rings.stand.goal} color={theme.accentLight} />
            </>
          ) : (
            <div style={{ fontSize: '11px', color: theme.textSecondary, fontStyle: 'italic', width: '80px', textAlign: 'center' }}>
              sync pending
            </div>
          )}
        </div>

        {/* Stats */}
        <div style={{ flex: 1, borderTop: `1px solid ${theme.border}`, paddingTop: '4px' }}>
          {row('Sleep', <span style={{ color: sleepColor }}>{sleepLabel}</span>)}
          {row('Drinks', <span style={{ color: drinkColor }}>{health.drinks_today} today</span>)}
          {row('Last meal', `${health.last_meal} · ${health.fasting_hours}h fast`)}
          {row('Workout', health.workout_done
            ? <Check size={14} color={theme.accent} />
            : <Minus size={14} color={theme.textSecondary} />
          )}
        </div>
      </div>
    </div>
  )
}
