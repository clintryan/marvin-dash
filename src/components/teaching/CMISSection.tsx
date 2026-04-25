import type { CMIS } from '@/data/types'
import { theme } from '@/lib/theme'
import { Check } from 'lucide-react'

interface Props {
  data: CMIS
}

function SectionHeader({ label }: { label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
      <div style={{ width: '3px', height: '18px', background: theme.accent, borderRadius: '2px', flexShrink: 0 }} />
      <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: theme.accent, fontWeight: 600 }}>
        {label}
      </span>
    </div>
  )
}

function StressMeter({ level }: { level: number }) {
  return (
    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map(n => (
        <div
          key={n}
          style={{
            width: '28px',
            height: '12px',
            borderRadius: '6px',
            background: n <= level
              ? (level >= 4 ? theme.warn : level >= 3 ? '#D4A068' : theme.accentLight)
              : theme.surfaceMuted,
            transition: 'background 0.2s',
          }}
        />
      ))}
      <span style={{ fontSize: '12px', color: theme.textSecondary, marginLeft: '6px' }}>{level}/5</span>
    </div>
  )
}

export default function CMISSection({ data }: Props) {
  return (
    <div style={{
      background: theme.surface,
      borderRadius: '16px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      padding: '24px',
      border: `1px solid ${theme.border}`,
    }}>
      <SectionHeader label="CMIS" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Left: stress + notes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <p style={{ margin: '0 0 8px', fontSize: '12px', color: theme.textSecondary, fontWeight: 500 }}>Stress level</p>
            <StressMeter level={data.stress_level} />
          </div>

          <div>
            <p style={{ margin: '0 0 8px', fontSize: '12px', color: theme.textSecondary, fontWeight: 500 }}>Class notes</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '160px', overflowY: 'auto' }}>
              {data.class_notes.map((note, i) => (
                <div key={i} style={{ padding: '8px 10px', background: theme.surfaceMuted, borderRadius: '8px' }}>
                  <p style={{ margin: '0 0 3px', fontSize: '11px', color: theme.textSecondary, fontFamily: 'ui-monospace, monospace' }}>
                    {note.date}
                  </p>
                  <p style={{ margin: 0, fontSize: '13px', color: theme.textPrimary, lineHeight: '1.4' }}>
                    {note.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: prep checklist */}
        <div>
          <p style={{ margin: '0 0 8px', fontSize: '12px', color: theme.textSecondary, fontWeight: 500 }}>Prep checklist</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {data.prep_checklist.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <div style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '4px',
                  border: `2px solid ${item.done ? theme.accent : theme.border}`,
                  background: item.done ? theme.accent : 'transparent',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: '1px',
                }}>
                  {item.done && <Check size={11} color="#FFFFFF" strokeWidth={3} />}
                </div>
                <span style={{
                  fontSize: '13px',
                  color: item.done ? theme.textSecondary : theme.textPrimary,
                  textDecoration: item.done ? 'line-through' : 'none',
                  lineHeight: '1.4',
                }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
