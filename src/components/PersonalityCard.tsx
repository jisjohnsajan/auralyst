'use client'

import { useRef } from 'react'

export default function PersonalityCard({ data }: { data: any }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    alert("Capturing card to PNG...")
  }

  return (
    <div className="max-w-md mx-auto">
      <div ref={cardRef} className="bg-s1 border border-b1 rounded-xl overflow-hidden">
        <div className="p-6 bg-gradient-to-b from-s0 to-s1">
          <h2 className="font-heading text-2xl font-bold text-center mb-2 text-t1">{data.type || 'The Sonic Wanderer'}</h2>
          <p className="text-t3 text-sm text-center">{data.desc || 'Exploring sounds without borders.'}</p>
        </div>
        <div className="p-6">
          <div className="flex justify-center gap-2 mb-6">
            {['Eclectic', 'Adventurous', 'Emotional', 'Rhythmic'].map(t => (
              <span key={t} className="px-3 py-1 rounded-full bg-accent-red/10 border border-accent-red/20 text-accent-red text-xs font-heading">{t}</span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-3 rounded-lg bg-s0 border border-b1">
              <div className="font-heading text-xl font-bold text-t1">787</div>
              <div className="text-t3 text-xs">Hours</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-s0 border border-b1">
              <div className="font-heading text-xl font-bold text-t1">24</div>
              <div className="text-t3 text-xs">Genres</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-s0 border border-b1">
              <div className="font-heading text-xl font-bold text-t1">82%</div>
              <div className="text-t3 text-xs">Diversity</div>
            </div>
          </div>
        </div>
        <div className="px-6 py-3 border-t border-b1 flex justify-between items-center">
          <span className="font-heading text-xs text-t4">Auralyst</span>
          <span className="text-xs text-t4">{new Date().getFullYear()}</span>
        </div>
      </div>
      <button onClick={handleDownload} className="w-full mt-4 bg-accent-red hover:bg-red-600 text-white py-2.5 rounded-md font-heading font-medium transition-colors">
        Download PNG
      </button>
    </div>
  )
}