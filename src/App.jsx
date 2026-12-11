import BarrierSection from "./components/BarrierSection";
import ComingSoon from "./components/ComingSoon";
import GlobalScience from "./components/GlobalScience";
import Hero from "./components/Hero";
import LaunchSection from "./components/LaunchSection";
import PurposeSection from "./components/PurposeSection";
import QuoteSection from "./components/QuoteSection";
import ShapeHero from "./components/ShapeHero";

function App() {
	return (
		<div>
			<Hero />
			<ComingSoon />
			<QuoteSection />
			<GlobalScience />
			<BarrierSection />
			<PurposeSection />
			<ShapeHero />
			<LaunchSection />
		</div>
	);
}

export default App;
