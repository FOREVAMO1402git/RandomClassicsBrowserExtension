import type {
  PlaybackCommand,
  PlaybackResponse,
  PlaybackState,
} from "../shared/playbackTypes";

const audio = document.querySelector<HTMLAudioElement>("#audio")!;

const getAudioState = (): PlaybackState => {
  return {
    isPlaying: !audio.paused && !audio?.ended,
    currentTime: audio?.currentTime,
    duration: Number.isFinite(audio?.duration) ? audio?.duration : 0,
    volume: audio?.volume,
    muted: audio?.muted,
    ended: audio?.ended,
    source: audio.currentSrc || audio.src || null,
    error: audio?.error?.message ?? null,
  };
};

const reportAudioState = () => {
  chrome.runtime.sendMessage({
    type: "AUDIO_STATE_UPDATE",
    payload: getAudioState(),
  });
};

audio.addEventListener("play", reportAudioState);
audio.addEventListener("pause", reportAudioState);
audio.addEventListener("ended", reportAudioState);

audio.addEventListener("loadedmetadata", reportAudioState);
audio.addEventListener('durationchange', reportAudioState);
audio.addEventListener("timeupdate", reportAudioState);

audio.addEventListener("volumechange", reportAudioState);

audio.addEventListener('waiting', reportAudioState);
audio.addEventListener('playing', reportAudioState);
audio.addEventListener("error", reportAudioState);

chrome.runtime.onMessage.addListener(
  (message: PlaybackCommand & { _target: string }, _sender, sendResponse) => {
    if (message._target !== "RANDOM_CLASSICS_OFFSCREEN_DOCUMENT") return;
    const handleMessages = async (): Promise<PlaybackResponse> => {
      let playCount = 0;
      const repeatOnceMaxPlay = 2;
      const handleRepeatOnce = () => {
        playCount++;
        if (playCount < repeatOnceMaxPlay) {
          audio.currentTime = 0;
          audio.play();
        }
      };

      const handleRepeat = () => {
        audio.currentTime = 0;
        audio.play();
      };
      try {
        switch (message.type) {
          case "PLAY":
            audio.src = message.src;
            await audio
              .play()
              .then(() => ({ status: "success" }))
              .catch(error => ({ status: "error", error: error.message }));
            break;
          case "PAUSE":
            audio.pause();
            return {status: 'success'}
        
          case "RESUME":
            await audio.play();
            return {status: 'success'};
          case "SEEK":
            audio.currentTime = message.time;
            return { status: "success" };
          case "SET_VOLUME":
            audio.volume = Math.max(0, Math.min(1, message.volume));
            return { status: "success" };
          case "REPEAT_ONCE":
            audio.addEventListener("ended", handleRepeatOnce);
            audio.removeEventListener("ended", handleRepeatOnce);
            return { status: "success" };
          case "REPEAT":
            audio.addEventListener("ended", handleRepeat);
            audio.removeEventListener("ended", handleRepeat);
            return { status: "success" };
          case "STOP":
            audio.pause();
            audio.currentTime = 0;
            return { status: "success" };
          case "GET_STATE":
            return { status: "success", audioState: getAudioState() };
        }

        return { status: "success", audioState: getAudioState() };
      } catch (error) {
        return {
          status: "error",
          error:
            error instanceof Error
              ? error.message
              : "Audio operation failed with an unknown error.",
        };
      }
    };
    handleMessages().then(sendResponse);
    return true;
  }
);
