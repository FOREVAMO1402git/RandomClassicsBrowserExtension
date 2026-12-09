export type PlaybackCommand =
  | { type: "PLAY"; src: string }
  | { type: "PAUSE" }
  | { type: "RESUME" }
  | { type: "SEEK"; time: number }
  | { type: "SET_VOLUME"; volume: number }
  | { type: "REPEAT_ONCE" }
  | { type: "REPEAT" }
  // | {type: 'SKIP_BACK'}
  // | {type: 'SKIP_FORWARD'}
  | { type: "STOP" }
  | { type: "GET_STATE" };

  
  export type PlaybackState = {
    isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  ended: boolean;
  source: string | null;
  error: string | null;
};
// todo there is no type for playback rate. this might be needed in the future.

export type PlaybackEvent =
  | { type: "PLAYBACK_STATE_UPDATE"; payload: Partial<PlaybackState> }
  | { type: "PLAYBACK_STATE_RESPONSE"; payload: PlaybackState };

export type PlaybackResponse =
  | { status: "success"; audioState?: PlaybackState }
  | { status: "error"; error: string };
