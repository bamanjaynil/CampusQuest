import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function AdminPage() {
  return (
    <section className="space-y-4">
      <RetroCard title="/admin • Moderator Only">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="retro-badge retro-badge--closed">MOD ACCESS</span>
          <span className="retro-badge retro-badge--xp">QUEUE: 3</span>
        </div>
        <h2 className="retro-heading mt-3 text-sm sm:text-base" style={{ color: 'var(--cq-text)' }}>
          Moderator Console
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
          Review community location submissions, verify campus updates, and manage quests.
        </p>
      </RetroCard>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <RetroCard variant="rounded">
          <h3 className="retro-heading text-[11px]" style={{ color: 'var(--cq-text)' }}>
            Pending Spot Approvals
          </h3>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
            Moderation queue module mounts here.
          </p>
          <div className="mt-3">
            <RetroButton variant="success" size="sm">
              Review Queue
            </RetroButton>
          </div>
        </RetroCard>
        <RetroCard variant="rounded">
          <h3 className="retro-heading text-[11px]" style={{ color: 'var(--cq-text)' }}>
            Quest Management
          </h3>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
            Create and schedule campus challenges.
          </p>
          <div className="mt-3">
            <RetroButton variant="primary" size="sm">
              New Quest
            </RetroButton>
          </div>
        </RetroCard>
      </div>
    </section>
  );
}
