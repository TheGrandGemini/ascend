import NavBar from './components/navigation/NavBar';
import Hero from './components/sections/Hero';
import TrustBar from './components/sections/TrustBar';
import Differenciator from './components/sections/Differenciator';
import Program from './components/sections/Program';
import Space from './components/sections/Space';
import Coaching from './components/sections/Coaching';
import Community from './components/sections/Community';
import Testimonial from './components/sections/Testimonial';
import Membership from './components/sections/Membership';
import FAQ from './components/sections/FAQ';
import CTA from './components/sections/CTA';
import Footer from './components/sections/Footer';

function App() {
	return (
		<main className='bg-background'>
			<NavBar />
			<Hero />
			<TrustBar />
			<Differenciator />
			<Program />
			<Space />
			<Coaching />
			<Community />
			<Testimonial />
			<Membership />
			<FAQ />
			<CTA />
			<Footer />
		</main>
	);
}

export default App;
