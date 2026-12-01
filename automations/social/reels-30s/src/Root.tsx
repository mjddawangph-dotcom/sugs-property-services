import {Composition} from 'remotion';
import {APP_SPLASH_FRAMES, AppSplash} from './AppSplash';
import {REEL_DURATION, Reel} from './Reel';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SugsReel30"
        component={Reel}
        durationInFrames={REEL_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SugsAppSplash"
        component={AppSplash}
        durationInFrames={APP_SPLASH_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
