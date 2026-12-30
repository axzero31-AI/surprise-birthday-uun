export default function MemoryArt({ memory, className = '' }) {
  return (
    <div className={`memory-art relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${memory.bg} ${className}`}>
      {memory.image ? (
        <img src={memory.image} alt={memory.caption} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <span aria-hidden="true" className="relative z-10 text-7xl drop-shadow-sm">{memory.emoji}</span>
      )}
      <span className="memory-art-glow" aria-hidden="true" />
    </div>
  );
}
