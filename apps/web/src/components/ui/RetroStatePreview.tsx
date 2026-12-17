import { useLayoutEffect, useState } from 'react';
import RetroButton from '../RetroButton';
import { RetroViewEmpty } from './EmptyStateCard';
import { RetroViewSkeleton, type RetroStateView } from './RetroSkeleton';

const VIEWS: { key: RetroStateView; title: string }[] = [
  { key: 'map', title: 'Map' },
  { key: 'eats', title: 'Eats' },
  { key: 'profile', title: 'Profile' },
  { key: 'leaderboard', title: 'Leaderboard' },
];

export default function RetroStatePreview() {
  const [night, setNight] = useState(false);
  const [action, setAction] = useState('');
  useLayoutEffect(() => {
    const html = document.documentElement;
    const previous = html.getAttribute('data-theme');
    html.dataset.theme = night ? 'night' : 'day';
    return () => {
      if (previous === null) delete html.dataset.theme;
      else html.dataset.theme = previous;
    };
  }, [night]);

  return (
    <main className="retro-state-preview">
      <header>
        <h1>CampusQuest loading and empty states</h1>
        <RetroButton onClick={() => setNight((value) => !value)} aria-pressed={night}>
          Night mode
        </RetroButton>
      </header>
      {action && <p role="status">{action}</p>}
      <div className="retro-state-preview-grid">
        {VIEWS.map(({ key, title }) => (
          <div key={key}>
            <h2>{title}</h2>
            <RetroViewSkeleton view={key} />
            <RetroViewEmpty
              view={key}
              onAction={() => setAction(`${title} action selected in preview.`)}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
