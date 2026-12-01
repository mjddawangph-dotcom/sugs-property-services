import {Composition} from 'remotion';
import {REEL_DURATION, Reel} from './Reel';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SugsReel30"
      component={Reel}
      durationInFrames={REEL_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
