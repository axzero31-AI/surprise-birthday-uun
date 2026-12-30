import { useEffect, useState } from 'react';

export default function useMusicLevel(musicRef, musicOn) {
  const [level, setLevel] = useState(0);

  useEffect(() => {
    if (!musicOn) {
      setLevel(0);
      return undefined;
    }

    let timerId;
    const sample = () => {
      const nextLevel = musicRef.current?.getLevel() ?? 0;
      setLevel((currentLevel) => Math.abs(currentLevel - nextLevel) > .055 ? nextLevel : currentLevel);
      timerId = window.setTimeout(sample, 110);
    };

    sample();
    return () => window.clearTimeout(timerId);
  }, [musicOn, musicRef]);

  return level;
}
