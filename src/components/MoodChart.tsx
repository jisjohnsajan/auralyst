import { MoodScores } from '@/lib/processor'

export default function MoodChart({ moods }: { moods: MoodScores }) {
  return (
    <div className="space-y-4">
      {Object.entries(moods).map(([key, value]) => (
        <div key={key}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-t2">{key}</span>
            <span className="text-sm font-heading font-medium text-t1">{value}</span>
          </div>
          <div className="h-2 rounded-full bg-s3 overflow-hidden border border-b1">
            <div 
              className="h-full rounded-full bg-accent-red/30 transition-all duration-700"
              style={{ width: `${value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}