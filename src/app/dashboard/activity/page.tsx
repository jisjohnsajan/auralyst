import Heatmap from '@/components/Heatmap'

const mockHeatmap = Array.from({ length: 7 }, () => 
  Array.from({ length: 24 }, () => Math.floor(Math.random() * 100))
)

export default function ActivityPage() {
  return (
    <div className="p-8">
      <h1 className="font-heading text-2xl font-bold mb-8">Listening Activity</h1>
      <div className="bg-surface border border-border p-5 rounded-lg">
        <h2 className="font-heading font-semibold mb-4">Heatmap</h2>
        <p className="text-muted text-xs mb-6">Intensity based on playback history. Data accumulates over sessions.</p>
        <Heatmap data={mockHeatmap} />
      </div>
    </div>
  )
}
