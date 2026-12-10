import type { PlaybackCommand } from "../shared/playbackTypes";

export const sendCommand = (message: PlaybackCommand) => {
    if (!chrome?.runtime?.sendMessage) {
        console.error("Error: chrome.runtime.sendMessage is not available");
        return;
    }

    return chrome.runtime.sendMessage(message)
}