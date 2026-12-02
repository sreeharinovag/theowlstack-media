import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Car} from '../components/Car';
import '../fonts';

const SilhouetteInner = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 520,
          width: 1600,
          height: 420,
          background: 'radial-gradient(ellipse at center, rgba(143,227,255,0.12), rgba(143,227,255,0) 65%)',
        }}
      />
      <Car
        name="Noctis Ø1 profile"
        drawIn
        wheelSpeed={0}
        bodyColor="#1a1f2b"
        lineColor="#8fe3ff"
        tailColor="#ff2a4d"
        style={{
          position: 'absolute',
          left: 240,
          top: 360,
          width: 1440,
          height: 450,
          scale: interpolate(frame, [0, 90], [0.94, 1.02], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            output: 'perceptual-scale',
          }),
        }}
      />
      <Interactive.Div
        name="Silhouette line"
        style={{
          position: 'absolute',
          left: 160,
          top: 200,
          fontFamily: 'Inter',
          fontWeight: 300,
          fontSize: 84,
          letterSpacing: '0.04em',
          color: '#dfe9f2',
          opacity: interpolate(frame, [20, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [20, 50], ['-30px 0px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Sculpted by the wind.
      </Interactive.Div>
    </>
  );
};

export const Silhouette = Interactive.create({
  Component: SilhouetteInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
