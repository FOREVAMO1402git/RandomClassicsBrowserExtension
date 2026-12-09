import { Slider } from "@base-ui/react";
import { Volume2, VolumeOff } from "lucide-react";
import { useState } from "react";
const VolumeSlider = () => {
  const [isMuted, setIsMuted] = useState(false);
  const handleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="flex w-2/6 items-center gap-4 py-3 pr-4">
      <button
        type="button"
        onClick={handleMute}
        className="cursor-pointer"
        aria-label="Mute sound"
      >
        {!isMuted ? (
          <Volume2
            aria-hidden="true"
            focusable="false"
            className="text-gray-300"
          />
        ) : (
          <VolumeOff
            aria-hidden="true"
            focusable="false"
            className="text-gray-300"
          />
        )}
      </button>
      <Slider.Root
        thumbAlignment="edge"
        defaultValue={0}
        className="grow"
        min={0}
        max={100}
      >
        <Slider.Label className="sr-only">Volume</Slider.Label>
        <Slider.Control className="flex h-4 items-center select-none">
          <Slider.Track className="h-1.5 w-full rounded-full bg-orange-300/20 select-none">
            <Slider.Indicator className="from-light-accent via-accent rounded-full bg-linear-to-br to-orange-300 select-none" />
            <Slider.Thumb className="has-focus-visible:bg-accent size-4 rounded-full bg-orange-300 select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </div>
  );
};

export default VolumeSlider;
