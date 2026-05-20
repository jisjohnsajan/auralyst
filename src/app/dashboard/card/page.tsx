import PersonalityCard from '@/components/PersonalityCard'

export default function CardPage() {
  return (
    <div className="p-8 flex justify-center">
      <div className="w-full max-w-xl">
        <h1 className="font-heading text-2xl font-bold mb-8 text-center">Personality Card</h1>
        <PersonalityCard data={{ type: 'The Sonic Wanderer', desc: 'Exploring sounds without borders.' }} />
      </div>
    </div>
  )
}
