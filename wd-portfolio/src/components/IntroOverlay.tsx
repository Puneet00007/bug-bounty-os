import { motion, AnimatePresence } from 'framer-motion';

type Props = {
	show: boolean;
	onClose: () => void;
};

export function IntroOverlay({ show, onClose }: Props) {
	return (
		<AnimatePresence>
			{show && (
				<motion.div
					className="intro-overlay"
					initial={{ opacity: 1 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.6 }}
					onClick={onClose}
					role="dialog"
					aria-label="Cinematic intro"
				>
					<div className="intro-content">
						<h1 className="blood-text cinematic-title">Welcome to the Survivor’s Portfolio</h1>
						<p className="cinematic-subtitle">Click anywhere to enter</p>
					</div>
					<div className="scratch fx" />
					<style>{`
				.intro-overlay { position: fixed; inset: 0; z-index: 120; display: grid; place-items: center; cursor: pointer; background: radial-gradient(80% 100% at 50% 50%, rgba(139,0,0,0.1), rgba(0,0,0,0.95)), url('/assets/bg/abandoned-city.jpg') center/cover no-repeat; }
				.intro-content { text-align: center; padding: 24px; backdrop-filter: blur(2px); }
				.scratch.fx { position: absolute; inset: 0; background: linear-gradient(100deg, transparent 40%, rgba(139,0,0,0.12) 45%, transparent 50%, rgba(139,0,0,0.12) 55%, transparent 60%); animation: sweep 2.4s ease-in-out infinite; mix-blend-mode: screen; }
				@keyframes sweep { 0% { transform: translateX(-120%);} 50% { transform: translateX(0%);} 100% { transform: translateX(120%);} }
				`}</style>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
