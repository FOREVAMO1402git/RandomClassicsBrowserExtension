import { Slider } from "@base-ui/react";

const AudioSlider = () => {
  return (
    <div className="text-accent flex items-center justify-between gap-4 text-xs">
      <span>1:24</span>

      <Slider.Root
        thumbAlignment="edge"
        defaultValue={0}
        className="grow"
        min={0}
        max={100}
      >
        <Slider.Label className="sr-only">Seek audio position</Slider.Label>
        <Slider.Control className="flex h-4 w-full items-center select-none">
          <Slider.Track className="h-1 w-full rounded-full bg-orange-300/20 select-none">
            <Slider.Indicator className="from-light-accent via-accent rounded-full bg-linear-to-br to-orange-300 select-none" />
            <Slider.Thumb className="has-focus-visible:bg-accent size-4 rounded-full bg-orange-300 select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <span>5:32</span>
    </div>
  );
};

export default AudioSlider;
