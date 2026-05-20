export default function CommunityPage() {
  return (
    <div className="p-8">
      <h1 className="font-heading text-2xl font-bold mb-8">Community</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-surface border border-border p-5 rounded-lg">
          <h2 className="font-heading font-semibold mb-4">Leaderboard</h2>
          <div className="text-muted text-sm">Top listeners...</div>
        </div>
        <div className="lg:col-span-2 bg-surface border border-border p-5 rounded-lg">
          <h2 className="font-heading font-semibold mb-4">Feed</h2>
          <div className="mb-6 border-b border-border pb-4">
            <textarea className="w-full bg-black border border-border rounded-md p-3 text-sm resize-none focus:outline-none focus:border-accent" placeholder="Share a thought..."></textarea>
          </div>
          <div className="text-muted text-sm">Community posts...</div>
        </div>
      </div>
    </div>
  )
}
