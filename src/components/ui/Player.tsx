import AudioSlider from "./AudioSlider";
import ComposerPicture from "./ComposerPicture";
import PlayerControls from "./PlayerControls";
import SongTitle from "./SongTitle";

const Player = () => {
  return (
    <div className="flex gap-6 px-4 py-4">
      <ComposerPicture />
      <div className="flex flex-col justify-evenly gap-6">
          <SongTitle />
        <div className="flex flex-col justify-between gap-4">
          <AudioSlider />
          <PlayerControls />
        </div>
      </div>
    </div>
  );
};

export default Player;
