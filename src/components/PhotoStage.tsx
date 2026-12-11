import { useEffect } from "react";
import { drinkImage } from "../lib/catalog";
import type { Drink } from "../types";

interface PhotoStageProps {
  drink: Drink;
  shot: 1 | 2;
  onToggle: () => void;
  shaking?: boolean;
  priority?: boolean;
}

export function PhotoStage({ drink, shot, onToggle, shaking = false, priority = false }: PhotoStageProps) {
  useEffect(() => {
    [1, 2].forEach((frame) => {
      const image = new Image();
      image.src = drinkImage(drink, frame as 1 | 2);
    });
  }, [drink]);

  const alt =
    shot === 1
      ? `${drink.name}. ${drink.appearance}`
      : `${drink.name} in a bar setting. ${drink.appearance}`;

  return (
    <div className={`photo-stage${shaking ? " is-shaking" : ""}`}>
      <img
        src={drinkImage(drink, shot)}
        alt={alt}
        width={1024}
        height={1024}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
      <button type="button" className="photo-toggle" onClick={onToggle}>
        {shot === 1 ? "Bar scene" : "Studio shot"}
      </button>
    </div>
  );
}
