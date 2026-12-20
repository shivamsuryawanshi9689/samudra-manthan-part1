import { Composition } from "remotion";
import { App } from "./App";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Part1"
      component={App}
      durationInFrames={3300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
