export default function LoadSlider({ id, value, onChange, light = false }) {
  const muted = light ? 'text-[#5C6B73]' : 'text-[#9FB3BF]'
  return (
    <div>
      <div className="flex items-baseline gap-2 mb-3">
        <span
          className={`font-serif text-6xl leading-none ${
            light ? 'text-[#0E1B26]' : 'text-[#E9B77C]'
          }`}
        >
          {value}
        </span>
        <span className={`text-sm ${muted}`}>/ 10</span>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Nivel de carga emocional de 0 a 10"
        className="w-full h-2 cursor-pointer accent-[#E9B77C]"
      />
      <div className={`mt-2 flex justify-between text-[11px] ${muted}`}>
        <span>En calma</span>
        <span>Muy cargado/a</span>
      </div>
    </div>
  )
}
