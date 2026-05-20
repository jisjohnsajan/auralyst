'use client'

import { useState } from 'react'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const hours = Array.from({ length: 24 }, (_, i) => i)

export default function Heatmap({ data }: { data: number[][] }) {
  const [tooltip, setTooltip] = useState<{text: string, x: number, y: number} | null>(null)

  return (
    <div className="relative overflow-x-auto">
      <div className="min-w-[600px]">
        <div className="flex items-end mb-2 pl-10">
          {hours.filter(h => h % 3 === 0).map(h => (
            <div key={h} className="flex-1 text-center text-xs text-t3 font-heading">{h}</div>
          ))}
        </div>
        {days.map((day, di) => (
          <div key={day} className="flex items-center gap-1 mb-1">
            <span className="text-xs text-t3 font-heading w-8 text-right">{day}</span>
            <div className="flex gap-0.5 flex-1">
              {data[di].map((val, hi) => {
                const opacity = val < 3 ? 0.03 : 0.15 + (val / 100) * 0.6
                return (
                  <div 
                    key={hi} 
                    className="flex-1 h-6 rounded-sm cursor-pointer transition-transform hover:scale-150 hover:z-10"
                    style={{ backgroundColor: `rgba(239, 68, 68, ${opacity})`, minWidth: '24px' }}
                    onMouseEnter={(e) => setTooltip({ text: `${day} ${hi}:00 — ${val}%`, x: e.clientX, y: e.clientY })}
                    onMouseLeave={() => setTooltip(null)}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
      {tooltip && (
        <div className="fixed bg-s2 border border-b2 text-t1 text-xs px-2 py-1 rounded pointer-events-none z-50" style={{ left: tooltip.x + 10, top: tooltip.y - 30 }}>
          {tooltip.text}
        </div>
      )}
    </div>
  )
}