import type { Teaching } from '@/data/types'
import FluentRxSection from './FluentRxSection'
import CMISSection from './CMISSection'

interface Props {
  data: Teaching
}

export default function TeachingTab({ data }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1100px', margin: '0 auto' }}>
      <FluentRxSection data={data.fluent_rx} />
      <CMISSection data={data.cmis} />
    </div>
  )
}
