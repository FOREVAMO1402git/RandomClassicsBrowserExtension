import { PauseCircle, PlayCircle, SkipBack, SkipForward } from "lucide-react";
import { sendPlaybackCommand } from "../../popup/oldAudio";
import AudioSeek from "./AudioSeek";

const PlaybackControls = ({
  audioSource,
  isPlaying,
  setIsPlaying,
  handleNextSong,
  handlePreviousSong,
  setError,
  currentTime,
  duration,
}: {
  audioSource: string | undefined;
  isPlaying: boolean;
  setIsPlaying: (isPlaying: boolean) => void;
  handleNextSong: () => void;
  handlePreviousSong: () => void;
  setError: (error: string | null) => void;
  currentTime: number;
  duration: number;
}) => {
  const handlePlay = async () => {
    const hasEnded = duration > 0 && currentTime >= duration;
    const response = await sendPlaybackCommand(
      currentTime > 0 && hasEnded
        ? { type: "RESUME" }
        : { type: "PLAY", src: audioSource ?? "" }
    );

    if (response.status !== "success") {
      setError(response.error);
      return;
    }

    setIsPlaying(true);
    setError(null);
  };

  const handlePause = async () => {
    const response = await sendPlaybackCommand({ type: "PAUSE" });

    if (response.status !== "success") {
      setError(response.error);
      return;
    }

    setIsPlaying(false);
  };

  const handleTogglePlayback = async () => {
    if (isPlaying) {
      handlePause();
    } else {
      handlePlay();
    }
  };

  return (
    <div className="">
      {/* TIME SLIDER */}
      <AudioSeek currentTime={currentTime} duration={duration} />
      {/* BUTTONS */}
      <div className="mt-auto flex w-full items-center justify-evenly">
        <button
          type="button"
          className="h-6 w-6 text-indigo-300 transition-all duration-200 ease-in-out hover:scale-105"
          onClick={handlePreviousSong}
          aria-label="Previous song button"
        >
          <SkipBack />
        </button>
        <button
          type="button"
          onClick={handleTogglePlayback}
          aria-label="Play and pause button"
        >
          {isPlaying ? (
            <PauseCircle className="h-10 w-10 text-indigo-300 transition-all duration-200 ease-in-out hover:scale-105" />
          ) : (
            <PlayCircle className="h-10 w-10 text-indigo-300 transition-all duration-200 ease-in-out hover:scale-105" />
          )}
        </button>
        <button
          type="button"
          className="h-6 w-6 text-indigo-300 transition-all duration-200 ease-in-out hover:scale-105"
          onClick={handleNextSong}
          aria-label="Next song button"
        >
          <SkipForward />
        </button>
      </div>
    </div>
  );
};

export default PlaybackControls;

// todo: make the buttons more accessible by adding aria-labels and keyboard navigation support/
