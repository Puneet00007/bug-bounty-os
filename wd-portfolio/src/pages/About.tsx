export default function About() {
	return (
		<section className="page-section">
			<div className="container">
				<h2 className="blood-text cinematic-title">Journal Entry</h2>
				<p className="cinematic-subtitle">From the days after the fall.</p>
				<div className="journal">
					<p>Day 482. Supplies are running thin. Code keeps the camp alive. Deployments at dusk, refactors by dawn. If you found this, you found me.</p>
					<figure className="guides">
						<img src="/assets/characters/rick.jpg" alt="Rick Grimes" />
						<figcaption>Rick: "We survive by pulling together. Don't look back."</figcaption>
					</figure>
				</div>
				<style>{`
				.journal { background: url('/assets/textures/journal-paper.jpg') center/cover no-repeat, rgba(255,255,240,0.88); color: #261b16; border: 1px solid rgba(0,0,0,0.12); padding: 18px; border-radius: 10px; }
				.guides { display: grid; grid-template-columns: 96px 1fr; gap: 12px; align-items: center; margin: 12px 0 0; }
				.guides img { width: 96px; height: 96px; object-fit: cover; border-radius: 8px; border: 2px solid #5a3c33; }
				`}</style>
			</div>
		</section>
	);
}
