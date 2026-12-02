import {Composition, Folder} from 'remotion';
import {Car} from './components/Car';
import {Stat} from './components/Stat';
import {NoctisAd} from './NoctisAd';
import {Ignition} from './scenes/Ignition';
import {Reveal} from './scenes/Reveal';
import {Silhouette} from './scenes/Silhouette';
import {Velocity} from './scenes/Velocity';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NoctisLaunchAd"
        component={NoctisAd}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Folder name="Scenes">
        <Composition
          id="Ignition"
          component={Ignition}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#030407'}}}
        />
        <Composition
          id="Silhouette"
          component={Silhouette}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {background: 'linear-gradient(180deg, #05070c 0%, #0a0f18 70%, #030407 100%)'}}}
        />
        <Composition
          id="Velocity"
          component={Velocity}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {background: 'linear-gradient(180deg, #04060b 0%, #08101a 75%, #030407 100%)'}}}
        />
        <Composition
          id="Reveal"
          component={Reveal}
          durationInFrames={75}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#030407'}}}
        />
      </Folder>
      <Folder name="Elements">
        <Composition
          id="Car"
          component={Car}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            bodyColor: '#1a1f2b',
            lineColor: '#8fe3ff',
            tailColor: '#ff2a4d',
            drawIn: true,
            wheelSpeed: 0,
            style: {position: 'absolute', left: 240, top: 315, width: 1440, height: 450},
          }}
        />
        <Composition
          id="Stat"
          component={Stat}
          durationInFrames={60}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{value: '1.9', unit: 's', label: '0–100 km/h', style: {left: 660, top: 400}}}
        />
      </Folder>
    </>
  );
};
