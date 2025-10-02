import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import content from '../site-content.json';

type Mission = typeof content.projects[number];

export default function Projects() {
	const [active, setActive] = useState<Mission | null>(null);

	return (
		<section className="page-section">
			<div className="container">
				<h2 className="blood-text cinematic-title">Missions</h2>
				<p className="cinematic-subtitle">Choose your next objective.</p>
				<div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
					{content.projects.map((m) => (
						<button key={m.id} className="mission-card" onClick={() => setActive(m)}>
							<div className="title">{m.title}</div>
							<div className="desc">{m.summary}</div>
						</button>
					))}
				</div>
			</div>

			<AnimatePresence>
				{active && (
					<motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
						<motion.div className="modal-dialog" initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }}>
							<header className="modal-header">
								<h3 className="blood-text">{active.title}</h3>
								<button onClick={() => setActive(null)} aria-label="Close">✕</button>
							</header>
							<div className="modal-body">
								<p>{active.details}</p>
								<div className="shots">
									{active.images?.map((src, i) => (
										<img key={i} src={src} alt="screenshot" style={{ width: '100%', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)' }} />
									))}
								</div>
								<div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
									{active.links?.map((l, i) => (
										<a key={i} href={l.href} target="_blank" rel="noreferrer" className="hud-link">{l.label}</a>
									))}
								</div>
							</div>
						</motion.div>
						<style>{`
						.modal { position: fixed; inset: 0; display: grid; place-items: center; background: rgba(0,0,0,0.6); z-index: 80; }
						.modal-dialog { width: min(900px, 92vw); background: radial-gradient(120% 120% at 50% 0%, rgba(139,0,0,0.12), rgba(10,10,10,0.95)); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; overflow: hidden; }
						.modal-header { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.08); }
						.modal-body { padding: 16px; display: grid; gap: 16px; }
						.mission-card { text-align: left; padding: 14px; background: rgba(10,10,10,0.6); border: 1px solid rgba(255,255,255,0.1); color: var(--apoc-fg); border-radius: 10px; cursor: pointer; }
						.mission-card:hover { border-color: rgba(139,0,0,0.5); box-shadow: 0 0 0 2px rgba(139,0,0,0.25) inset; }
						.mission-card .title { font-weight: 700; margin-bottom: 6px; }
						.mission-card .desc { color: var(--ash); }
						`}</style>
					</motion.div>
				)}
			</AnimatePresence>
		</section>
	);
}
