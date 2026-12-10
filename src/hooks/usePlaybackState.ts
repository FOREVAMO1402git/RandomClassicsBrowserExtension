import { useEffect, useState } from "react";
import type { PlaybackState } from "../shared/oldMessages";
// import { sendPlaybackCommand } from "../popup/oldAudio";

export function usePlaybackState(intervalMs = 500) {
  const [audioState, setAudioState] = useState<PlaybackState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
  });

  useEffect(() => {
    const poll = async () => {
      // const res = await sendPlaybackCommand({ type: "GET_STATE" });
      // if (res.status === "success" && res.state) {
      //   setAudioState(res.state);
      // }
      setAudioState({
        currentTime: 0,
        duration: 0,
        isPlaying: false,
        volume: 0.6,
      });
    };

    poll();
    const id = setInterval(poll, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return audioState;
}
