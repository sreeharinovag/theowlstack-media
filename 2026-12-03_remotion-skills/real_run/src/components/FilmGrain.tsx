import type React from 'react';
import {Interactive, useCurrentFrame} from 'remotion';

// Grain seed changes every frame, so the noise itself is computed, not editable.
const FilmGrainInner = ({style}: {readonly style?: React.CSSProperties}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', ...style}}>
      <filter id="noctis-grain">
        <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={frame % 24} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width={1920} height={1080} filter="url(#noctis-grain)" />
    </svg>
  );
};

export const FilmGrain = Interactive.create({
  Component: FilmGrainInner,
  layout: 'none',
});
