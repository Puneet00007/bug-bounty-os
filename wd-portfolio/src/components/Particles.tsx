import { Sparkles } from '@react-three/drei';

export function ParticlesEmbers() {
	return (
		<group position={[0, 0, 0]}>
			<Sparkles count={90} speed={0.12} size={2} scale={[12, 6, 6]} color={"#b34727"} />
			<Sparkles count={45} speed={0.08} size={1} scale={[12, 6, 6]} color={"#8b0000"} />
		</group>
	);
}

export function ParticlesAsh() {
	return (
		<group position={[0, 0, -2]}>
			<Sparkles count={140} speed={0.06} size={1.2} opacity={0.4} scale={[14, 8, 6]} color={"#888888"} />
		</group>
	);
}
