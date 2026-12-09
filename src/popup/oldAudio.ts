import type { PlaybackCommand, PlaybackResponse } from "../shared/oldMessages";

export function sendPlaybackCommand(
  command: PlaybackCommand
): Promise<PlaybackResponse> {
  if (!chrome?.runtime?.sendMessage)
    return Promise.resolve({
      status: "error",
      error: "Not in extension context",
    } as PlaybackResponse);
  return chrome.runtime.sendMessage(command);
}
