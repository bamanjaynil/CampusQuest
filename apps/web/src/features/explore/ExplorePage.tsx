import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function ExplorePage() {
  return (
    <section className="space-y-4">
      <RetroCard title="/explore">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="retro-badge retro-badge--open">OPEN QUESTS</span>
          <span className="retro-badge retro-badge--xp">+120 XP</span>
        </div>
        <h2 className="retro-heading mt-3 text-sm sm:text-base" style={{ color: 'var(--cq-text)' }}>
          Explore Jhalwa &amp; IIITA
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
          Discover campus quests, hidden study corners, and verified local guides.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <RetroButton variant="primary" size="sm">
            Start Quest
          </RetroButton>
          <RetroButton size="sm">Field Guide</RetroButton>
        </div>
      </RetroCard>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { title: 'Campus Landmarks', desc: 'CC3, Library, SAC, and academic blocks.' },
          { title: 'Active Quests', desc: 'Weekly scavenger challenges for freshers & seniors.' },
          { title: 'Student Tips', desc: 'Shortcut routes, Wi-Fi zones, and hostel essentials.' },
        ].map((card) => (
          <RetroCard key={card.title} variant="rounded">
            <h3 className="retro-heading text-[11px]" style={{ color: 'var(--cq-text)' }}>
              {card.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
              {card.desc}
            </p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
