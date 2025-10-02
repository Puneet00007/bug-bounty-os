import { useEffect, useState } from 'react';
import { Howl } from 'howler';

const sounds = {
	wind: new Howl({ src: ['/assets/audio/wind.mp3'], loop: true, volume: 0.25 }),
	growl1: new Howl({ src: ['/assets/audio/growl1.mp3'], volume: 0.45 }),
	growl2: new Howl({ src: ['/assets/audio/growl2.mp3'], volume: 0.45 }),
	gunshot: new Howl({ src: ['/assets/audio/gunshot.mp3'], volume: 0.35 })
};

export function AudioController() {
	const [enabled, setEnabled] = useState<boolean>(() => localStorage.getItem('audio') !== 'off');

	useEffect(() => {
		if (enabled) {
			sounds.wind.play();
			localStorage.setItem('audio', 'on');
		} else {
			sounds.wind.stop();
			localStorage.setItem('audio', 'off');
		}
	}, [enabled]);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key.toLowerCase() === 'z' && enabled) {
				const pick = Math.random() > 0.5 ? sounds.growl1 : sounds.growl2;
				pick.play();
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [enabled]);

	return (
		<button
			className="audio-toggle"
			aria-label="Toggle ambient sounds"
			onClick={() => setEnabled(!enabled)}
		>
			{enabled ? 'Sound: ON' : 'Sound: OFF'}
			<style>{`
			.audio-toggle { position: fixed; left: 12px; bottom: 12px; z-index: 60; padding: 8px 12px; border-radius: 8px; background: rgba(10,10,10,0.6); color: var(--apoc-fg); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; }
			.audio-toggle:hover { background: rgba(139,0,0,0.25); border-color: rgba(139,0,0,0.5); }
			`}</style>
		</button>
	);
}
