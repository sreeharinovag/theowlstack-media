import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Interactive} from 'remotion';
import {FilmGrain} from './components/FilmGrain';
import {Ignition} from './scenes/Ignition';
import {Reveal} from './scenes/Reveal';
import {Silhouette} from './scenes/Silhouette';
import {Velocity} from './scenes/Velocity';

// 90 + 90 + 90 + 75 - 3 x 15 (fades) = 300 frames = 10 s at 30 fps
export const NoctisAd = () => {
  return (
    <>
      <TransitionSeries name="Scenes" style={{backgroundColor: '#030407'}}>
        <TransitionSeries.Sequence name="Ignition" durationInFrames={90}>
          <Ignition name="Ignition scene" style={{backgroundColor: '#030407'}} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
        <TransitionSeries.Sequence name="Silhouette" durationInFrames={90}>
          <Silhouette
            name="Silhouette scene"
            style={{background: 'linear-gradient(180deg, #05070c 0%, #0a0f18 70%, #030407 100%)'}}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
        <TransitionSeries.Sequence name="Velocity" durationInFrames={90}>
          <Velocity
            name="Velocity scene"
            style={{background: 'linear-gradient(180deg, #04060b 0%, #08101a 75%, #030407 100%)'}}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
        <TransitionSeries.Sequence name="Reveal" durationInFrames={75}>
          <Reveal name="Reveal scene" style={{backgroundColor: '#030407'}} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Interactive.Div
        name="Vignette"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75) 100%)',
        }}
      />
      <FilmGrain name="Film grain" style={{opacity: 0.07}} />
      <Interactive.Div
        name="Letterbox top"
        style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 138, backgroundColor: '#000000'}}
      />
      <Interactive.Div
        name="Letterbox bottom"
        style={{position: 'absolute', left: 0, bottom: 0, width: 1920, height: 138, backgroundColor: '#000000'}}
      />
    </>
  );
};
