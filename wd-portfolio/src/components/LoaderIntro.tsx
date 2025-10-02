import { motion } from 'framer-motion';

export function LoaderIntro() {
	return (
		<div className="loader-intro" role="status" aria-label="Loading">
			<motion.div
				className="scratch"
				initial={{ x: '-120%' }}
				animate={{ x: '120%' }}
				transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
			/>
			<h1 className="blood-text cinematic-title">Welcome to the Survivor’s Portfolio</h1>
			<p className="cinematic-subtitle">Loading...</p>
			<style>{`
			.loader-intro { position: fixed; inset: 0; display: grid; place-items: center; background: radial-gradient(80% 100% at 50% 50%, rgba(139,0,0,0.1), rgba(0,0,0,0.95)), url('/assets/bg/abandoned-city.jpg') center/cover no-repeat; z-index: 100; }
			.scratch { position: absolute; top: 0; left: 0; height: 100%; width: 40%; background: linear-gradient(90deg, transparent 45%, rgba(139,0,0,0.6) 50%, transparent 55%); mix-blend-mode: screen; }
			`}</style>
		</div>
	);
}
