import '../../styles/retro-states.css';

export type RetroStateView = 'map' | 'eats' | 'profile' | 'leaderboard';

export function RetroSkeleton({
  shape = 'line',
  className,
}: {
  shape?: 'line' | 'badge' | 'avatar' | 'block';
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={['retro-placeholder', className].filter(Boolean).join(' ')}
      data-shape={shape}
    />
  );
}

const LABELS: Record<RetroStateView, string> = {
  map: 'Loading campus map',
  eats: 'Loading food spots',
  profile: 'Loading explorer profile',
  leaderboard: 'Loading leaderboard',
};

function CardList({ ranked }: { ranked?: boolean }) {
  return (
    <div className="retro-state-stack">
      {[1, 2, 3].map((id) => (
        <div key={id} className="retro-state-row">
          <RetroSkeleton shape={ranked ? 'badge' : 'avatar'} />
          <div className="retro-state-copy">
            <RetroSkeleton />
            <RetroSkeleton shape="badge" />
          </div>
          <RetroSkeleton shape="badge" />
        </div>
      ))}
    </div>
  );
}

export function RetroViewSkeleton({ view }: { view: RetroStateView }) {
  return (
    <div className="nes-container retro-card retro-state-frame">
      <div role="status" className="retro-state-status">
        {LABELS[view]}
      </div>
      <div role="group" aria-label={`${view} content`} aria-busy="true">
        <div aria-hidden="true">
          {view === 'map' ? (
            <>
              <div className="retro-state-map">
                <RetroSkeleton shape="block" />
                <RetroSkeleton shape="badge" />
                <RetroSkeleton shape="badge" />
              </div>
              <div className="retro-state-map-tools">
                <RetroSkeleton shape="badge" />
                <RetroSkeleton shape="badge" />
                <RetroSkeleton shape="badge" />
              </div>
            </>
          ) : view === 'profile' ? (
            <div className="retro-state-stack">
              <div className="retro-state-row">
                <RetroSkeleton shape="avatar" />
                <div className="retro-state-copy">
                  <RetroSkeleton />
                  <RetroSkeleton shape="badge" />
                </div>
                <RetroSkeleton shape="badge" />
              </div>
              <RetroSkeleton className="retro-state-xp" />
              <div className="retro-state-quests">
                {[1, 2, 3, 4].map((id) => (
                  <div key={id} className="retro-state-row">
                    <RetroSkeleton shape="badge" />
                    <RetroSkeleton />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <CardList ranked={view === 'leaderboard'} />
          )}
        </div>
      </div>
    </div>
  );
}
