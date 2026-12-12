import { useEffect } from "react";
import { drinkImage, drinkPhotoCount } from "../lib/catalog";
import type { Drink } from "../types";

interface PhotoStageProps {
  drink: Drink;
  shot: 1 | 2;
  onToggle: () => void;
  shaking?: boolean;
  priority?: boolean;
}

export function PhotoStage({ drink, shot, onToggle, shaking = false, priority = false }: PhotoStageProps) {
  const frames = drinkPhotoCount(drink);
  const shown: 1 | 2 = frames === 1 ? 1 : shot;

  useEffect(() => {
    for (let frame = 1; frame <= frames; frame += 1) {
      const image = new Image();
      image.src = drinkImage(drink, frame as 1 | 2);
    }
  }, [drink, frames]);

  const alt =
    shown === 1
      ? `${drink.name}. ${drink.appearance}`
      : `${drink.name} in a bar setting. ${drink.appearance}`;

  return (
    <div className={`photo-stage${shaking ? " is-shaking" : ""}`}>
      <img
        src={drinkImage(drink, shown)}
        alt={alt}
        width={1024}
        height={1024}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
      {frames > 1 && (
        <button type="button" className="photo-toggle" onClick={onToggle}>
          {shown === 1 ? "Bar scene" : "Studio shot"}
        </button>
      )}
    </div>
  );
}
