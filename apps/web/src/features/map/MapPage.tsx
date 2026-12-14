import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function MapPage() {
  return (
    <section className="space-y-4">
      <RetroCard title="/map">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="retro-badge retro-badge--open">LIVE PINS</span>
          <span className="retro-badge retro-badge--xp">JHALWA SECTOR</span>
        </div>
        <h2 className="retro-heading mt-3 text-sm sm:text-base" style={{ color: 'var(--cq-text)' }}>
          Interactive Campus Map
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
          Pin-drop navigation for IIIT Allahabad hostels, gates, ATMs, and Jhalwa spots.
        </p>
      </RetroCard>

      <RetroCard variant="rounded" className="text-center">
        <div className="py-6">
          <p className="retro-heading text-xs" style={{ color: 'var(--cq-text)' }}>
            Map Canvas Ready
          </p>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
            Week 2 map pins, walking routes, and layer filters will mount here.
          </p>
          <div className="mt-3">
            <RetroButton variant="success" size="sm">
              Center GPS
            </RetroButton>
          </div>
        </div>
      </RetroCard>
    </section>
  );
}
