import type { AgendaItem } from '@/data/types'
import { theme } from '@/lib/theme'

const cardStyle: React.CSSProperties = {
  background: theme.surface,
  borderRadius: '16px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  padding: '24px',
  border: `1px solid ${theme.border}`,
}

interface Props {
  agenda: AgendaItem[]
}

export default function AgendaCard({ agenda }: Props) {
  const cmis = agenda.filter(i => i.type === 'cmis')
  const fluentRx = agenda.filter(i => i.type === 'fluent_rx')

  if (agenda.length === 0) {
    return (
      <div style={cardStyle}>
        <p style={{ margin: '0 0 16px', fontSize: '13px', fontWeight: 500, color: theme.textPrimary }}>Today</p>
        <p style={{ margin: 0, fontSize: '14px', color: theme.textSecondary, fontStyle: 'italic' }}>Free day</p>
      </div>
    )
  }

  const renderGroup = (items: AgendaItem[], label: string) => {
    if (items.length === 0) return null
    return (
      <div>
        <p style={{ margin: '0 0 6px', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.06em', color: theme.textSecondary }}>
          {label}
        </p>
        {items.map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: '10px', padding: '5px 0', borderBottom: i < items.length - 1 ? `1px solid ${theme.border}` : 'none' }}>
            <span style={{ fontSize: '12px', color: theme.textSecondary, fontFamily: 'ui-monospace, monospace', minWidth: '52px', flexShrink: 0 }}>
              {item.time}
            </span>
            <span style={{ fontSize: '13px', color: theme.textPrimary }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div style={cardStyle}>
      <p style={{ margin: '0 0 16px', fontSize: '13px', fontWeight: 500, color: theme.textPrimary }}>Today</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {renderGroup(cmis, 'School')}
        {cmis.length > 0 && fluentRx.length > 0 && (
          <hr style={{ border: 'none', borderTop: `1px solid ${theme.border}`, margin: 0 }} />
        )}
        {renderGroup(fluentRx, 'FluentRx')}
      </div>
    </div>
  )
}
