import { Suspense, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Certificates from './pages/Certificates';
import Skills from './pages/Skills';
import About from './pages/About';
import { HUDNav } from './components/HUDNav';
import { AudioController } from './components/AudioController';
import { ThemeToggle } from './components/ThemeToggle';
import { LoaderIntro } from './components/LoaderIntro';
import { IntroOverlay } from './components/IntroOverlay';

export default function App() {
	const location = useLocation();
  const [showIntro, setShowIntro] = useState<boolean>(() => sessionStorage.getItem('intro') !== 'done');

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}, [location.pathname]);

  useEffect(() => {
    if (!showIntro) sessionStorage.setItem('intro', 'done');
  }, [showIntro]);

	return (
		<div className="app-root">
			<AudioController />
			<ThemeToggle />
			<HUDNav />
      <IntroOverlay show={showIntro} onClose={() => setShowIntro(false)} />
			<Suspense fallback={<LoaderIntro />}> 
				<AnimatePresence mode="wait">
					<Routes location={location}>
						<Route path="/" element={<Home />} />
						<Route path="/projects" element={<Projects />} />
						<Route path="/certificates" element={<Certificates />} />
						<Route path="/skills" element={<Skills />} />
						<Route path="/about" element={<About />} />
					</Routes>
				</AnimatePresence>
			</Suspense>
		</div>
	);
}
