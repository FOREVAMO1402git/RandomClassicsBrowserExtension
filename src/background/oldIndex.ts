import type { PlaybackCommand, PlaybackResponse } from "../shared/oldMessages";

const OFFSCREEN_URL = "src/offscreen/audio.html";

let creating: Promise<void> | null = null;

async function checkOffscreenDocument() {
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
}

chrome.runtime.onMessage.addListener(
  (message: PlaybackCommand & { _target?: string }, _sender, response) => {
    if (message._target === "offscreen") return false;

    async function handleMessage(): Promise<PlaybackResponse> {
      // this try block may not be necessary, but it is here to catch any unexpected errors and return a proper response
      try {
        await checkOffscreenDocument();
        return await chrome.runtime.sendMessage({
          ...message,
          _target: "offscreen",
        });

        // const response = await chrome.runtime.sendMessage(message);
        // return response as PlaybackResponse;
      } catch (error) {
        return {
          status: "error",
          error:
            error instanceof Error
              ? error.message
              : "Playback request failed with an unknown error.",
        };
      }
    }

    handleMessage().then(response);

    return true; // indicates that the response will be sent asynchronously
  }
);
