import type React from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import '../fonts';

type StatProps = {
  readonly style?: React.CSSProperties;
  readonly value: string;
  readonly unit: string;
  readonly label: string;
};

const StatInner = ({style, value, unit, label}: StatProps) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        width: 600,
        whiteSpace: 'nowrap',
        textAlign: 'center',
        opacity: interpolate(frame, [0, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        translate: interpolate(frame, [0, 20], ['0px 40px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        ...style,
      }}
    >
      <div style={{fontFamily: 'Michroma', fontSize: 96, color: '#ffffff', lineHeight: 1.1}}>
        {value}
        <span style={{fontSize: 44, marginLeft: 14, color: '#dfe9f2'}}>{unit}</span>
      </div>
      <div
        style={{
          fontFamily: 'Inter',
          fontWeight: 600,
          fontSize: 44,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#8fe3ff',
          marginTop: 14,
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const Stat = Interactive.create({
  Component: StatInner,
  layout: 'none',
  schema: {
    value: {type: 'string', default: '1.9', description: 'Value'},
    unit: {type: 'string', default: 's', description: 'Unit'},
    label: {type: 'string', default: '0–100 km/h', description: 'Label'},
  },
});
