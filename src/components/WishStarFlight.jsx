import { Sparkles } from 'lucide-react';

export default function WishStarFlight({ onDone }) {
  return (
    <div className="wish-flight-overlay" aria-hidden="true">
      <div className="wish-meteor" onAnimationEnd={(event) => { if (event.target === event.currentTarget) onDone(); }}>
        <span className="wish-meteor-trail" />
        <Sparkles className="relative z-10 h-8 w-8 text-amber-100" />
      </div>
    </div>
  );
}
