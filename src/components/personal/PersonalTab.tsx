import type { Personal } from '@/data/types'
import MoodCard from './MoodCard'
import HealthCard from './HealthCard'
import AgendaCard from './AgendaCard'
import WinsCard from './WinsCard'

interface Props {
  data: Personal
}

export default function PersonalTab({ data }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1100px', margin: '0 auto' }}>
      <MoodCard mood={data.mood} />
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
      }}>
        <HealthCard health={data.health} />
        <AgendaCard agenda={data.agenda} />
        <WinsCard wins={data.wins} />
      </div>
    </div>
  )
}
