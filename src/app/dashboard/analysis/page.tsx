import MoodChart from '@/components/MoodChart'
import GenreDonut from '@/components/GenreDonut'
import { MoodScores } from '@/lib/processor'

const mockMoods: MoodScores = {
  Energetic: 78, Calm: 42, Happy: 65, Melancholic: 35,
  Danceable: 71, Acoustic: 28, Intense: 56, Atmospheric: 48,
}
const mockGenres = [
  { name: 'Indie Rock', pct: 22 }, { name: 'Pop', pct: 18 }, 
  { name: 'Alternative', pct: 15 }, { name: 'Electronic', pct: 12 }
]

export default function AnalysisPage() {
  return (
    <div className="p-8">
      <h1 className="font-heading text-2xl font-bold mb-8">Analysis</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border p-6 rounded-lg">
          <h2 className="font-heading font-semibold mb-6">Genre Diversity</h2>
          <GenreDonut genres={mockGenres} />
        </div>
        <div className="bg-surface border border-border p-6 rounded-lg">
          <h2 className="font-heading font-semibold mb-2">Mood Scores</h2>
          <p className="text-muted text-xs mb-6">Calculated from Spotify's audio features API.</p>
          <MoodChart moods={mockMoods} />
        </div>
      </div>
    </div>
  )
}
