import { Link } from "react-router-dom";
import { useAppState } from "../context/AppState";
import { drinksThisWeek, streakLength } from "../lib/activity";
import { getDrink } from "../lib/catalog";
import { formatMadeDate } from "../lib/format";
import { BADGES, badgeProgress, earnedBadgeIds, levelFor, madeDrinks, totalXp } from "../lib/progress";
import { usePageTitle } from "../lib/title";

export function ProgressPage() {
  const { made, favorites, cabinet, activity } = useAppState();
  usePageTitle("Progress");
  const xp = totalXp(made);
  const level = levelFor(xp);
  const earned = new Set(earnedBadgeIds(made, favorites, cabinet));
  const progress = badgeProgress(made, favorites, cabinet);
  const streak = streakLength(activity.dates);
  const weekCount = drinksThisWeek(activity);
  const madeList = madeDrinks(made).sort((a, b) => {
    const aTime = made[a.slug]?.lastMadeAt ?? "";
    const bTime = made[b.slug]?.lastMadeAt ?? "";
    return bTime.localeCompare(aTime);
  });
  const favoriteDrinks = favorites
    .map((slug) => getDrink(slug))
    .filter((drink): drink is NonNullable<typeof drink> => Boolean(drink));

  return (
    <div className="page progress-page">
      <header className="page-intro">
        <p className="eyebrow">Your shift</p>
        <h1>{level.current.name}</h1>
        <p>
          {xp.toLocaleString()} XP
          {level.next
            ? ` · ${(level.next.min - xp).toLocaleString()} XP to ${level.next.name}`
            : " · the top of the board"}
        </p>
        <div className="xp-track" aria-hidden="true">
          <span style={{ width: `${Math.round(level.progress * 100)}%` }} />
        </div>
      </header>

      <div className="stat-row streak-row" aria-label="Streak and this week">
        <div>
          <strong>{streak}</strong>
          <span>Daily streak</span>
        </div>
        <div>
          <strong>{weekCount}</strong>
          <span>Drinks made this week</span>
        </div>
      </div>

      <div className="stat-row">
        <div>
          <strong>{madeList.length}</strong>
          <span>Drinks made</span>
        </div>
        <div>
          <strong>{favoriteDrinks.length}</strong>
          <span>Favorites</span>
        </div>
        <div>
          <strong>
            {earned.size}
            <small>/{BADGES.length}</small>
          </strong>
          <span>Badges</span>
        </div>
      </div>

      <section>
        <h2>Badges</h2>
        <ul className="badge-grid">
          {BADGES.map((badge) => {
            const on = earned.has(badge.id);
            const item = progress[badge.id] ?? { current: 0, target: 1 };
            const shown = Math.min(item.current, item.target);
            const ratio = item.target <= 0 ? 0 : Math.min(1, item.current / item.target);
            return (
              <li key={badge.id} className={on ? "is-on" : ""}>
                <strong>{badge.name}</strong>
                <span>{badge.description}</span>
                <em>{on ? "Unlocked" : `${shown}/${item.target}`}</em>
                {!on && (
                  <span
                    className="badge-progress"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={item.target}
                    aria-valuenow={shown}
                    aria-label={`${badge.name}: ${shown} of ${item.target}`}
                  >
                    <i style={{ width: `${Math.round(ratio * 100)}%` }} />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2>Favorites</h2>
        {favoriteDrinks.length === 0 ? (
          <p className="empty-inline">
            Tap the heart on a drink to keep it here. <Link to="/">Start with tonight's pour.</Link>
          </p>
        ) : (
          <ul className="simple-list">
            {favoriteDrinks.map((drink) => (
              <li key={drink.slug}>
                <Link to={`/drink/${drink.slug}`}>{drink.name}</Link>
                <span>{drink.style}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Drinks made</h2>
        {madeList.length === 0 ? (
          <p className="empty-inline">
            Finish a drink in Make It Now and it lands in the log.{" "}
            <Link to="/">Find something to pour.</Link>
          </p>
        ) : (
          <ul className="simple-list">
            {madeList.map((drink) => (
              <li key={drink.slug}>
                <Link to={`/drink/${drink.slug}`}>{drink.name}</Link>
                <span>
                  {made[drink.slug].count}× · {formatMadeDate(made[drink.slug].lastMadeAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
