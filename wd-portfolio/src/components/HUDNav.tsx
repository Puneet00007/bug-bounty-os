import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import cls from 'classnames';

export function HUDNav() {
	return (
		<nav className="hud-nav" aria-label="Survival HUD">
			<motion.ul
				className="hud-list"
				initial={{ opacity: 0, y: -10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
			>
				<li><NavLink to="/" className={({ isActive }) => cls('hud-link', { active: isActive })}>Home</NavLink></li>
				<li><NavLink to="/projects" className={({ isActive }) => cls('hud-link', { active: isActive })}>Missions</NavLink></li>
				<li><NavLink to="/certificates" className={({ isActive }) => cls('hud-link', { active: isActive })}>Certificates</NavLink></li>
				<li><NavLink to="/skills" className={({ isActive }) => cls('hud-link', { active: isActive })}>Loadout</NavLink></li>
				<li><NavLink to="/about" className={({ isActive }) => cls('hud-link', { active: isActive })}>Journal</NavLink></li>
			</motion.ul>
			<style>{`
			.hud-nav { position: fixed; top: 12px; left: 50%; transform: translateX(-50%); z-index: 50; }
			.hud-list { list-style: none; display: flex; gap: 16px; margin: 0; padding: 8px 14px; backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.07); background: rgba(10,10,10,0.45); border-radius: 8px; }
			.hud-link { text-decoration: none; color: var(--apoc-fg); padding: 6px 10px; border-radius: 6px; border: 1px solid transparent; transition: all .2s ease; }
			.hud-link:hover { color: #fff; background: rgba(139,0,0,0.15); border-color: rgba(139,0,0,0.45); box-shadow: 0 0 0 2px rgba(139,0,0,0.25) inset; }
			.hud-link.active { background: rgba(139,0,0,0.25); border-color: rgba(139,0,0,0.55); }
			`}</style>
		</nav>
	);
}
