import { useCallback, useEffect, useRef, useState } from 'react';
import PlaybackControls from './PlaybackControls';
import SongInfo from './SongInfo';
import songList from '../../assets/data/songList.json';
import { sendPlaybackCommand } from "../../popup/oldAudio";
import { usePlaybackState } from '../../hooks/usePlaybackState';

const OldPlayer = () => {
	const [isPlaying, setIsPlaying] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [currentIndex, setCurrentIndex] = useState(0);
	const { currentTime, duration } = usePlaybackState();
	const hasAdvanced = useRef(false);

	const getSrc = (index: number) =>
		chrome.runtime.getURL(songList[index].title.replace('./', ''));

	const changeSong = useCallback(
		async (newIndex: number) => {
			setCurrentIndex(newIndex);
			if (isPlaying) {
				const response = await sendPlaybackCommand({
					type: 'PLAY',
					src: getSrc(newIndex),
				});
				if (response.status === 'error') {
					setError(response.error);
					setIsPlaying(false);
				}
			}
		},
		[isPlaying]
	);

	const handleNextSong = useCallback(() => {
		changeSong((currentIndex + 1) % songList.length);
	}, [currentIndex, changeSong]);

	const handlePreviousSong = useCallback(() => {
		changeSong((currentIndex - 1 + songList.length) % songList.length);
	}, [currentIndex, changeSong]);

	useEffect(() => {
		if (isPlaying && duration > 0 && currentTime >= duration) {
			if (!hasAdvanced.current) {
				hasAdvanced.current = true;
				handleNextSong();
			}
		} else {
			hasAdvanced.current = false;
		}
	}, [duration, currentTime, handleNextSong, isPlaying]);

	return (
		<div className='w-full h-full flex flex-col items-center'>
			{/* COMPOSER/SONG INFO */}
			<SongInfo />
			{/* PLAYBACK CONTROLS*/}
			<PlaybackControls
				audioSource={getSrc(currentIndex)}
				isPlaying={isPlaying}
				setIsPlaying={setIsPlaying}
				handleNextSong={handleNextSong}
				handlePreviousSong={handlePreviousSong}
				setError={setError}
				currentTime={currentTime}
				duration={duration}
			/>
			{error && <p>{error}</p>}
		</div>
	);
};

export default OldPlayer;
