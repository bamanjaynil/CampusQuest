import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function EatsPage() {
  return (
    <section className="space-y-4">
      <RetroCard title="/eats">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="retro-badge retro-badge--open">OPEN NOW</span>
          <span className="retro-badge retro-badge--closed">2 CLOSED</span>
        </div>
        <h2 className="retro-heading mt-3 text-sm sm:text-base" style={{ color: 'var(--cq-text)' }}>
          Campus &amp; Jhalwa Eats
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
          Canteens, late-night maggi points, and budget-friendly spots rated by students.
        </p>
      </RetroCard>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { name: 'Night Canteen', tag: 'Open Late • On Campus', status: 'OPEN' },
          { name: 'Jhalwa Food Lane', tag: 'Budget Picks • 5 min walk', status: 'OPEN' },
        ].map((spot) => (
          <RetroCard key={spot.name} variant="rounded">
            <div className="flex items-center justify-between gap-2">
              <h3 className="retro-heading text-[11px]" style={{ color: 'var(--cq-text)' }}>
                {spot.name}
              </h3>
              <span className="retro-badge retro-badge--open">{spot.status}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
              {spot.tag}
            </p>
            <div className="mt-3">
              <RetroButton variant="warning" size="sm">
                View Menu
              </RetroButton>
            </div>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
