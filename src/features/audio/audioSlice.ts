import {
//   createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { PlaybackState } from "../../shared/playbackTypes";
// import { sendPlaybackCommand } from "../../popup/audio";
// import songList from "./../../assets/data/songList.json";

const initialState: PlaybackState = {
  currentTime: 0,
  duration: 0,
  ended: false,
  isPlaying: false,
  muted: false,
  volume: 0.6,
  source: null,
  error: null,
};

// export const requestPlay = createAsyncThunk(
//   "playback/requestPlay",
//   async () => {
//     await chrome.runtime.sendMessage({
//       type: "PLAY",
//       src: getSrc(songList[0].title, ),
//   }
// )

const audioSlice = createSlice({
  name: "audio",
  initialState,
  reducers: {
    setAudioState: (state, action: PayloadAction<Partial<PlaybackState>>) => {
      Object.assign(state, action.payload);
    },
    resetAudioState: () => initialState,
  },
});

export const {setAudioState, resetAudioState} = audioSlice.actions;
export default audioSlice.reducer;