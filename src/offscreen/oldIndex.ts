import type {
  PlaybackCommand,
  PlaybackResponse,
  PlaybackState,
} from "../shared/oldMessages";

const audio = document.querySelector<HTMLAudioElement>("#audio")!;

function getState(): PlaybackState {
  return {
    isPlaying: !audio?.paused,
    currentTime: audio?.currentTime,
    duration: Number.isFinite(audio?.duration) ? audio?.duration : 0,
    volume: audio?.volume,
  };
}

chrome.runtime.onMessage.addListener(
  (message: PlaybackCommand & { _target?: string }, _sender, sendResponse) => {
    if (message._target !== "offscreen") return false;
    async function handleCommand(): Promise<PlaybackResponse> {
      try {
        switch (message.type) {
          case "PLAY":
            audio.src = message.src;
            await audio.play();
            break;
          case "PAUSE":
            audio.pause();
            break;
          case "RESUME":
            await audio.play();
            break;
          case "SEEK":
            audio.currentTime = message.time;
            break;
          case "SET_VOLUME":
            audio.volume = Math.max(0, Math.min(1, message.volume));
            break;
          case "STOP":
            audio.pause();
            audio.currentTime = 0;
            break;
          case "GET_STATE":
            return { status: "success", state: getState() };
        }

        return { status: "success", state: getState() };
      } catch (error) {
        return {
          status: "error",
          error:
            error instanceof Error
              ? error.message
              : "Audio operation failed with an unknown error.",
        };
      }
    }

    handleCommand().then(sendResponse);

    return true;
  }
);
