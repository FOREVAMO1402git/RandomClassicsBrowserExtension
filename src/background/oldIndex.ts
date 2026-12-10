import type {
  PlaybackCommand,
  PlaybackResponse,
} from "../shared/playbackTypes";

const OFFSCREEN_URL = "src/offscreen/audio.html";

let creating: Promise<void> | null = null;

const checkForOffscreenDocument = async () => {
  const contexts = await chrome.runtime.getContexts({
    contextTypes: ["OFFSCREEN_DOCUMENT"],
  });

  if (contexts.length > 0) return;
  if (creating) return creating;

  creating = chrome.offscreen
    .createDocument({
      url: OFFSCREEN_URL,
      reasons: ["AUDIO_PLAYBACK"],
      justification:
        "Keep audio playing in the background after the popup closes.",
    })
    .finally(() => (creating = null));

  return creating;
};

chrome.runtime.onMessage.addListener(
  (message: PlaybackCommand & { _target?: string }, _sender, sendResponse) => {
    if (message._target === "RANDOM_CLASSICS_OFFSCREEN_DOCUMENT") return false;

    const handleMessages = async (): Promise<PlaybackResponse> => {
      try {
        await checkForOffscreenDocument();
        return await chrome.runtime.sendMessage({
          ...message,
        });
      } catch (error) {
        return {
          status: "error",
          error:
            error instanceof Error
              ? error.message
              : "Playback request failed with an unknown error.",
        };
      }
    };

    handleMessages().then(sendResponse);

    return true;
  }
);
