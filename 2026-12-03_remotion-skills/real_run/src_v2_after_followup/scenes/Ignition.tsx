import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import '../fonts';

const IgnitionInner = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 360,
          top: 380,
          width: 1200,
          height: 320,
          background: 'radial-gradient(ellipse at center, rgba(143,227,255,0.22), rgba(143,227,255,0) 70%)',
          opacity: interpolate(frame, [14, 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      />
      <Interactive.Div
        name="Headlight bar"
        style={{
          position: 'absolute',
          left: 410,
          top: 537,
          width: 1100,
          height: 6,
          borderRadius: 3,
          background: 'linear-gradient(90deg, rgba(232,251,255,0), #e8fbff 30%, #ffffff 50%, #e8fbff 70%, rgba(232,251,255,0))',
          boxShadow: '0 0 24px 6px rgba(143,227,255,0.65)',
          opacity: interpolate(frame, [8, 10, 12, 14, 16], [0, 1, 0.25, 1, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: interpolate(frame, [8, 40], ['0.02 1', '1 1'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      />
      <Interactive.Div
        name="Ignition line"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 620,
          textAlign: 'center',
          fontFamily: 'Inter',
          fontWeight: 300,
          fontSize: 84,
          letterSpacing: '0.06em',
          color: '#dfe9f2',
          opacity: interpolate(frame, [40, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [40, 70], ['0px 30px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Born after midnight.
      </Interactive.Div>
    </>
  );
};

export const Ignition = Interactive.create({
  Component: IgnitionInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
