import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { Suspense } from 'react';
import { motion } from 'framer-motion';
import { ParticlesEmbers, ParticlesAsh } from '../components/Particles';

function Embers() {
	return (
		<group>
			{/* Placeholder: we can later add GPU particles; for now a faint fog box */}
			<mesh position={[0, -2, -6]}
				rotation={[0, 0, 0]}> 
				<boxGeometry args={[40, 0.2, 10]} />
				<meshBasicMaterial color={0x330000} transparent opacity={0.25} />
			</mesh>
		</group>
	);
}

export default function Home() {
	return (
		<main className="page-section">
			<div className="container">
				<div style={{ height: 360, borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
					<Canvas camera={{ position: [0, 1.5, 6] }}>
						<color attach="background" args={[0x050505]} />
						<ambientLight intensity={0.4} />
						<directionalLight position={[3, 5, 2]} intensity={1} />
						<Suspense fallback={<Html>Loading Scene...</Html>}>
							<Embers />
							<ParticlesEmbers />
							<ParticlesAsh />
						</Suspense>
						<OrbitControls enablePan={false} />
					</Canvas>
				</div>

				<motion.h1 className="blood-text cinematic-title" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
					Welcome to the Survivor’s Portfolio
				</motion.h1>
				<p className="cinematic-subtitle">Navigate the ruins. Find the missions. Stay alive.</p>
			</div>
		</main>
	);
}
