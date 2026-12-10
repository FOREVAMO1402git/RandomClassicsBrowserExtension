import { sendPlaybackCommand } from "../../popup/oldAudio";
import { formatTime } from "../../utils/formatTime";

const AudioSeek = ({
  currentTime,
  duration,
}: {
  currentTime: number;
  duration: number;
}) => {
  const handleSliderChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);

    await sendPlaybackCommand({ type: "SEEK", time });
  };
  return (
    <div>
      <div className="flex justify-between text-xs text-gray-300">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
      <label htmlFor="audioSlider" className="sr-only">
        Current Time:
      </label>
      <input
        type="range"
        name="audioSlider"
        id="audioSlider"
        min={0}
        max={duration || 0}
        value={currentTime}
        onChange={handleSliderChange}
      />
    </div>
  );
};

export default AudioSeek;
