import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import '../fonts';

const RevealInner = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Interactive.Div
        name="Wordmark"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 330,
          textAlign: 'center',
          fontFamily: 'Michroma',
          fontSize: 150,
          color: '#ffffff',
          whiteSpace: 'nowrap',
          letterSpacing: interpolate(frame, [0, 45], ['0.5em', '0.18em'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          opacity: interpolate(frame, [0, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        NOCTIS <span style={{color: '#dc143c'}}>Ø1</span>
      </Interactive.Div>
      <Interactive.Div
        name="Signature light"
        style={{
          position: 'absolute',
          left: 560,
          top: 560,
          width: 800,
          height: 5,
          borderRadius: 3,
          background: 'linear-gradient(90deg, rgba(232,251,255,0), #ffffff 50%, rgba(232,251,255,0))',
          boxShadow: '0 0 22px 5px rgba(143,227,255,0.6)',
          scale: interpolate(frame, [10, 40], ['0 1', '1 1'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      />
      <Interactive.Div
        name="Tagline"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 615,
          textAlign: 'center',
          fontFamily: 'Inter',
          fontWeight: 300,
          fontSize: 84,
          color: '#dfe9f2',
          opacity: interpolate(frame, [24, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        Midnight, electrified.
      </Interactive.Div>
      <Interactive.Div
        name="Call to action"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 760,
          textAlign: 'center',
          fontFamily: 'Inter',
          fontWeight: 600,
          fontSize: 44,
          letterSpacing: '0.3em',
          color: '#8fe3ff',
          opacity: interpolate(frame, [40, 56], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        RESERVATIONS OPEN 2027
      </Interactive.Div>
    </>
  );
};

export const Reveal = Interactive.create({
  Component: RevealInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
