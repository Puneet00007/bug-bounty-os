import content from '../site-content.json';

export default function Skills() {
	return (
		<section className="page-section">
			<div className="container">
				<h2 className="blood-text cinematic-title">Technology Loadout</h2>
				<div className="negan-intro">
					<img src="/assets/characters/negan.jpg" alt="Negan with Lucille" />
					<p>Negan: "That... is some next‑level code. Lucille approves."</p>
				</div>
				<p className="cinematic-subtitle">Choose your weapons wisely.</p>
				<div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
					{content.skills.map((s) => (
						<div key={s.id} className="weapon-card">
							<div className="name">{s.name}</div>
							<div className="alias">{s.weapon}</div>
							<div className="level">{s.level}</div>
						</div>
					))}
				</div>
				<style>{`
				.weapon-card { padding: 14px; border: 1px solid rgba(255,255,255,0.1); background: linear-gradient(180deg, rgba(20,20,20,0.8), rgba(10,10,10,0.7)); border-radius: 10px; }
				.weapon-card .name { font-weight: 700; margin-bottom: 4px; }
				.weapon-card .alias { color: var(--blood); margin-bottom: 10px; }
				.weapon-card .level { color: var(--ash); }
				.negan-intro { display: grid; grid-template-columns: 96px 1fr; gap: 12px; align-items: center; margin: 8px 0 16px; }
				.negan-intro img { width: 96px; height: 96px; object-fit: cover; border-radius: 8px; border: 2px solid rgba(139,0,0,0.6); }
				`}</style>
			</div>
		</section>
	);
}
