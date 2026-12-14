import type { UserRole } from '../../components/Navbar';
import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

interface ProfilePageProps {
  role: UserRole;
}

export default function ProfilePage({ role }: ProfilePageProps) {
  return (
    <section className="space-y-4">
      <RetroCard title="/profile">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="retro-badge retro-badge--xp">LVL 4 • 420 XP</span>
          <span className="retro-badge retro-badge--open capitalize">{role}</span>
        </div>
        <h2 className="retro-heading mt-3 text-sm sm:text-base" style={{ color: 'var(--cq-text)' }}>
          Explorer Profile
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--cq-muted)' }}>
          Track earned XP, discovered campus pins, and saved food spots.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium" style={{ color: 'var(--cq-muted)' }}>
            Active Role:
          </span>
          <span className="retro-badge retro-badge--xp capitalize">{role}</span>
          <RetroButton variant="primary" size="sm">
            View Badges
          </RetroButton>
        </div>
      </RetroCard>
    </section>
  );
}
