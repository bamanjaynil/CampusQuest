import { useId, type ReactNode } from 'react';
import PixelIcon from '../PixelIcon';
import RetroButton from '../RetroButton';
import type { RetroStateView } from './RetroSkeleton';
import '../../styles/retro-states.css';

type EmptyAction = { label: string; onClick: () => void };

export function EmptyStateCard({
  title,
  description,
  icon,
  action,
}: {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: EmptyAction;
}) {
  const titleId = useId();

  return (
    <section className="nes-container retro-card retro-state-empty" aria-labelledby={titleId}>
      {icon && (
        <div className="retro-state-icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 id={titleId}>{title}</h3>
      <p>{description}</p>
      {action && (
        <RetroButton variant="primary" onClick={action.onClick}>
          {action.label}
        </RetroButton>
      )}
    </section>
  );
}

const EMPTY = {
  map: {
    icon: 'pin',
    title: 'No pins in sight',
    description: 'No campus places match your map filters.',
    action: 'Reset filters',
  },
  eats: {
    icon: 'eats',
    title: 'No food spots found',
    description: 'Try a different search or clear your filters to see more of campus.',
    action: 'Clear filters',
  },
  profile: {
    icon: 'profile',
    title: 'Your quest log is empty',
    description: 'Find a campus quest to earn your first badge and XP.',
    action: 'Explore quests',
  },
  leaderboard: {
    icon: 'explore',
    title: 'No rankings yet',
    description: 'The leaderboard will update once explorers earn XP this week.',
    action: 'Explore campus',
  },
} as const;

export function RetroViewEmpty({
  view,
  onAction,
}: {
  view: RetroStateView;
  onAction?: () => void;
}) {
  const copy = EMPTY[view];
  return (
    <EmptyStateCard
      title={copy.title}
      description={copy.description}
      icon={<PixelIcon name={copy.icon} />}
      action={onAction && { label: copy.action, onClick: onAction }}
    />
  );
}
