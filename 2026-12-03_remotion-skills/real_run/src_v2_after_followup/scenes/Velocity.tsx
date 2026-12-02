import {Interactive, interpolate, random, useCurrentFrame} from 'remotion';
import {Car} from '../components/Car';
import {Stat} from '../components/Stat';
import '../fonts';

// Speed streaks are generated per frame (one template), so they are not individually editable.
const Streaks = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(28).fill(true).map((_, i) => {
        const y = 160 + random(`y-${i}`) * 760;
        const len = 200 + random(`l-${i}`) * 500;
        const speed = 55 + random(`s-${i}`) * 60;
        const x = 2200 - ((random(`x-${i}`) * 2600 + frame * speed) % 2800);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: len,
              height: 2,
              background: 'linear-gradient(90deg, rgba(143,227,255,0), rgba(143,227,255,0.55))',
              opacity: 0.25 + random(`o-${i}`) * 0.5,
            }}
          />
        );
      })}
    </>
  );
};

const VelocityInner = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Streaks />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 905,
          height: 2,
          background: 'repeating-linear-gradient(90deg, rgba(143,227,255,0.5) 0 80px, rgba(0,0,0,0) 80px 200px)',
          backgroundPositionX: -frame * 70,
        }}
      />
      <Car
        name="Noctis Ø1 at speed"
        drawIn={false}
        wheelSpeed={38}
        bodyColor="#1a1f2b"
        lineColor="#8fe3ff"
        tailColor="#ff2a4d"
        style={{
          position: 'absolute',
          left: 360,
          top: 470,
          width: 1200,
          height: 375,
          translate: interpolate(frame, [0, 90], ['-60px 0px', '60px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />
      <Stat
        name="Acceleration stat"
        from={6}
        value="1.9"
        unit="s"
        label="0–100 km/h"
        style={{left: 60, top: 190}}
      />
      <Stat
        name="Power stat"
        from={18}
        value="1,500"
        unit="kW"
        label="Peak output"
        style={{left: 660, top: 190}}
      />
      <Stat
        name="Range stat"
        from={30}
        value="640"
        unit="km"
        label="Range"
        style={{left: 1260, top: 190}}
      />
    </>
  );
};

export const Velocity = Interactive.create({
  Component: VelocityInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
