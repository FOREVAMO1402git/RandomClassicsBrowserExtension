export type PlaybackCommand =
	| { type: 'PLAY'; src: string }
	| { type: 'PAUSE' }
	| { type: 'RESUME' }
	| { type: 'SEEK'; time: number }
	| { type: 'SET_VOLUME'; volume: number }
	| { type: 'STOP' }
	| { type: 'GET_STATE' };

export type PlaybackState = {
	isPlaying: boolean;
	currentTime: number;
	duration: number;
	volume: number;
};

export type PlaybackResponse =
	| { status: 'success'; state?: PlaybackState }
	| { status: 'error'; error: string };
