import type { FluentRx } from '@/data/types'
import { theme } from '@/lib/theme'
import { Check, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react'

interface Props {
  data: FluentRx
}

function SectionHeader({ label }: { label: string }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '16px',
    }}>
      <div style={{ width: '3px', height: '18px', background: theme.accent, borderRadius: '2px', flexShrink: 0 }} />
      <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: theme.accent, fontWeight: 600 }}>
        {label}
      </span>
    </div>
  )
}

export default function FluentRxSection({ data }: Props) {
  const trend = data.sessions_this_month - data.sessions_last_month
  const TrendIcon = trend >= 0 ? TrendingUp : TrendingDown
  const trendColor = trend >= 0 ? theme.accent : theme.warn

  return (
    <div style={{
      background: theme.surface,
      borderRadius: '16px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      padding: '24px',
      border: `1px solid ${theme.border}`,
    }}>
      <SectionHeader label="FluentRx" />

      {/* Session count */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <span style={{ fontSize: '28px', fontWeight: 600, color: theme.textPrimary, fontFamily: 'ui-monospace, monospace' }}>
          {data.sessions_this_month}
        </span>
        <div>
          <span style={{ fontSize: '12px', color: theme.textSecondary }}>sessions this month</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendIcon size={12} color={trendColor} />
            <span style={{ fontSize: '12px', color: trendColor }}>
              {Math.abs(trend)} vs last month
            </span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Upcoming sessions */}
        <div>
          <p style={{ margin: '0 0 8px', fontSize: '12px', color: theme.textSecondary, fontWeight: 500 }}>Upcoming</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {data.upcoming.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: theme.textSecondary, fontFamily: 'ui-monospace, monospace', minWidth: '80px' }}>
                  {s.day} {s.time}
                </span>
                <span style={{ fontSize: '13px', color: theme.textPrimary }}>{s.student}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Report status */}
        <div>
          <p style={{ margin: '0 0 8px', fontSize: '12px', color: theme.textSecondary, fontWeight: 500 }}>Reports</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {data.report_status.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {r.filed
                  ? <Check size={14} color={theme.accent} />
                  : <AlertTriangle size={14} color={theme.warn} />
                }
                <span style={{ fontSize: '13px', color: theme.textPrimary }}>{r.student}</span>
                <span style={{ fontSize: '11px', color: r.filed ? theme.accent : theme.warn }}>
                  {r.filed ? 'Filed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
