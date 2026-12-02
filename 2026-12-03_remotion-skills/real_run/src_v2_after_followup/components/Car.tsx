import type React from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';

type CarProps = {
  readonly style?: React.CSSProperties;
  readonly bodyColor: string;
  readonly lineColor: string;
  readonly tailColor: string;
  readonly drawIn: boolean;
  readonly wheelSpeed: number;
};

// Side profile of the Noctis Ø1, drawn in an 1600x500 viewBox (nose to the right).
const CarInner = ({style, bodyColor, lineColor, tailColor, drawIn, wheelSpeed}: CarProps) => {
  const frame = useCurrentFrame();
  const dash = drawIn
    ? interpolate(frame, [0, 45], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.65, 0, 0.35, 1),
      })
    : 0;
  const fill = drawIn
    ? interpolate(frame, [30, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : 1;
  const lights = drawIn
    ? interpolate(frame, [42, 46, 48, 52], [0, 1, 0.4, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;
  const wheelRotation = frame * wheelSpeed;
  const sweep = interpolate(frame, [40, 85], [-0.4, 1.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy={360} r={86} fill="#050608" stroke="#1b2028" strokeWidth={6} />
      <circle cx={cx} cy={360} r={62} fill="#0b0e13" stroke={lineColor} strokeOpacity={0.35} strokeWidth={2} />
      <g style={{transformOrigin: `${cx}px 360px`, rotate: `${wheelRotation}deg`}}>
        {[0, 72, 144, 216, 288].map((a) => (
          <rect
            key={a}
            x={cx - 4}
            y={300}
            width={8}
            height={58}
            rx={4}
            fill="#2a313c"
            style={{transformOrigin: `${cx}px 360px`, rotate: `${a}deg`}}
          />
        ))}
      </g>
      <circle cx={cx} cy={360} r={12} fill={lineColor} fillOpacity={0.6} />
    </g>
  );

  const body =
    'M 150 376 L 138 300 L 210 262 L 470 240 C 600 196 700 166 800 164 C 880 162 950 180 1040 222 L 1430 288 C 1468 296 1488 322 1484 346 L 1452 386 L 1317 386 A 100 100 0 1 0 1123 386 L 477 386 A 100 100 0 1 0 283 386 Z';

  return (
    <svg viewBox="0 0 1600 500" style={{overflow: 'visible', ...style}}>
      <defs>
        <linearGradient id="noctis-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={bodyColor} stopOpacity={1} />
          <stop offset="1" stopColor="#020304" stopOpacity={1} />
        </linearGradient>
        <linearGradient id="noctis-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset={Math.max(0, sweep - 0.12)} stopColor={lineColor} stopOpacity={0} />
          <stop offset={Math.min(1, Math.max(0, sweep))} stopColor="#ffffff" stopOpacity={1} />
          <stop offset={Math.min(1, sweep + 0.12)} stopColor={lineColor} stopOpacity={0} />
        </linearGradient>
        <filter id="noctis-glow" x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx={800} cy={455} rx={720} ry={22} fill="#000000" opacity={0.85} />
      <path d={body} fill="url(#noctis-body)" fillOpacity={fill} />
      <path
        d="M 520 236 C 620 198 700 180 800 178 C 870 178 920 192 990 226 Z"
        fill="#0d1a22"
        fillOpacity={fill * 0.9}
        stroke={lineColor}
        strokeOpacity={0.5}
        strokeWidth={2}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={dash}
      />
      <path
        d={body}
        fill="none"
        stroke={lineColor}
        strokeWidth={3}
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={dash}
      />
      <path
        d="M 300 300 C 600 276 1000 274 1390 304"
        fill="none"
        stroke={lineColor}
        strokeOpacity={0.45}
        strokeWidth={2}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={dash}
      />
      <path d={body} fill="none" stroke="url(#noctis-sweep)" strokeWidth={5} opacity={fill} />
      <g filter="url(#noctis-glow)" opacity={lights}>
        <path d="M 1300 284 L 1452 312" stroke="#e8fbff" strokeWidth={7} strokeLinecap="round" />
        <path d="M 142 296 L 210 262" stroke={tailColor} strokeWidth={7} strokeLinecap="round" />
      </g>
      {wheel(380)}
      {wheel(1220)}
    </svg>
  );
};

export const Car = Interactive.create({
  Component: CarInner,
  layout: 'none',
  schema: {
    bodyColor: {type: 'color', default: '#1a1f2b', description: 'Body color'},
    lineColor: {type: 'color', default: '#8fe3ff', description: 'Line / rim light color'},
    tailColor: {type: 'color', default: '#ff2a4d', description: 'Tail light color'},
    drawIn: {type: 'boolean', default: false, description: 'Draw-on entrance', keyframable: false},
    wheelSpeed: {type: 'number', default: 0, min: 0, max: 60, step: 1, description: 'Wheel spin (deg/frame)', hiddenFromList: false},
  },
});
