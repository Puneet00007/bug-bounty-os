import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function ThemeToggle() {
	const [theme, setTheme] = useState<'apocalypse' | 'survival'>(() => {
		const stored = localStorage.getItem('theme');
		return (stored as 'apocalypse' | 'survival') || 'apocalypse';
	});

	useEffect(() => {
		document.body.setAttribute('data-theme', theme);
		localStorage.setItem('theme', theme);
	}, [theme]);

	return (
		<motion.button
			className="theme-toggle"
			aria-label="Toggle theme"
			onClick={() => setTheme(theme === 'apocalypse' ? 'survival' : 'apocalypse')}
			whileTap={{ scale: 0.95 }}
		>
			{theme === 'apocalypse' ? 'Dark Apocalypse' : 'Light Survival'}
			<style>{`
			.theme-toggle { position: fixed; right: 12px; bottom: 12px; z-index: 60; padding: 8px 12px; border-radius: 8px; background: rgba(10,10,10,0.6); color: var(--apoc-fg); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; }
			.theme-toggle:hover { background: rgba(139,0,0,0.25); border-color: rgba(139,0,0,0.5); }
			`}</style>
		</motion.button>
	);
}
