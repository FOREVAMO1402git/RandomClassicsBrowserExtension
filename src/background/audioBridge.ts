import type { PlaybackCommand, PlaybackResponse } from "../shared/playbackTypes";

export const sendToOffscreenDocument = (
  message: PlaybackCommand
): Promise<PlaybackResponse> => {
  if (!chrome?.runtime?.sendMessage) {
    return Promise.resolve({
      status: "error",
      error:
        "Not in extension context. Function must be called within the extension context.",
    } as PlaybackResponse);
  }
  return chrome.runtime.sendMessage({
    ...message,
    _target: "RANDOM_CLASSICS_OFFSCREEN_DOCUMENT",
  });
};
