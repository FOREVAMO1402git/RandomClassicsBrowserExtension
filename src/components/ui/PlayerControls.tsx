import {
  // HeartPlus,
  // Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
} from "lucide-react";
// import { useState } from "react";
import { sendCommand } from "../../popup/audio";

const PlayerControls = () => {
  // const [isPlaying, setIsPlaying] = useState(false)

// const handlePlay = () => {
//   setIsPlaying(!isPlaying)
// }

const sendPlayCommand = () => {
  // handlePlay()
  sendCommand({type: 'PLAY', src: 'songs/103.mp3'})
}

  return (
    <div className="flex justify-center gap-8">
      <button type="button" aria-label="Repeat song">
        <Repeat
          className="text-neutral-500 transition-all duration-300 hover:text-neutral-400"
          aria-hidden="true"
          focusable="false"
        />
      </button>
      <div className="flex gap-8">
        <button type="button" aria-label="Skip back">
          <SkipBack
            aria-hidden="true"
            focusable="false"
            className="text-gray-300 transition-all duration-300 hover:scale-106 hover:text-white"
          />
        </button>
        <button
          type="button"
          aria-label="Play/Pause"
          className="from-accent text-background has-focus-visible:bg-accent rounded-full bg-linear-to-br from-65% to-yellow-700 p-4 transition-all duration-300 hover:scale-105 has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
          onClick={sendPlayCommand}
        >
          <Play aria-hidden="true" focusable="false" fill="#171817" />
          {/* {isPlaying ? (
            <Play aria-hidden="true" focusable="false" fill="#171817" />
          ) : (
            <Pause aria-hidden="true" focusable="false" fill="#171817" />
          )} */}
        </button>
        <button type="button" aria-label="Skip forward">
          <SkipForward
            aria-hidden="true"
            focusable="false"
            className="text-gray-300 transition-all duration-300 hover:scale-106 hover:text-white"
          />
        </button>
      </div>
      {/* <button type="button" aria-label="Add to favourites">
        <HeartPlus
          className="text-neutral-500 transition-all duration-300 hover:text-neutral-400"
          aria-hidden="true"
          focusable="false"
        />
      </button> */}
    </div>
  );
};

export default PlayerControls;
