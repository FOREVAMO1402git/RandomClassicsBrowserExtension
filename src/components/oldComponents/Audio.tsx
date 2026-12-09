const Audio = ({
	audioSource,
	audioRef,
	handleSongEnded,
	setIsPlaying,
    setCurrentTime,
    setDuration
}: {
	audioSource: string | undefined;
	audioRef: React.RefObject<HTMLAudioElement | null>;
	handleSongEnded: () => void;
	setIsPlaying: (isPlaying: boolean) => void;
    setCurrentTime: (time: number) => void;
    setDuration: (duration: number) => void;
}) => {
	return (
		<div className=''>
			<audio
				ref={audioRef}
				src={audioSource}
				controls
				preload='metadata'
				onEnded={handleSongEnded}
				onPlay={() => setIsPlaying(true)}
				onPause={() => setIsPlaying(false)}
				onTimeUpdate={() => {
					setCurrentTime(audioRef.current?.currentTime ?? 0);
				}}
                onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
				// autoPlay
			>
				Your browser does not support the
				<code>audio</code> element.
			</audio>
		</div>
	);
};

export default Audio;
