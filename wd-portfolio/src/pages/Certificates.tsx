import content from '../site-content.json';

export default function Certificates() {
	return (
		<section className="page-section">
			<div className="container">
				<h2 className="blood-text cinematic-title">Certificates</h2>
				<p className="cinematic-subtitle">Pinned on the survivor board.</p>
				<div className="board" aria-label="Wooden board with notes">
					{content.certificates.map((c) => (
						<article key={c.id} className="note">
							<h3>{c.title}</h3>
							<p>{c.issuer}</p>
							<a href={c.link} target="_blank" rel="noreferrer" className="hud-link">View</a>
						</article>
					))}
				</div>
				<style>{`
				.board { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); background: url('/assets/bg/wood-board.jpg') center/cover no-repeat; padding: 24px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08); }
				.note { background: url('/assets/textures/parchment.jpg') center/cover no-repeat, rgba(255,255,240,0.88); color: #261b16; border: 1px solid rgba(0,0,0,0.12); padding: 12px; border-radius: 6px; box-shadow: 0 8px 16px rgba(0,0,0,0.35); transform: rotate(calc((-2 + (var(--r, 0))) * 1deg)); }
				.note h3 { margin: 0 0 6px; }
				.note p { margin: 0 0 10px; opacity: 0.8; }
				`}</style>
			</div>
		</section>
	);
}
