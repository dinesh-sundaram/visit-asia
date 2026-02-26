import About from "./Components/About/About";
import Destination from "./Components/Destinations/Destination";
import CallToAction from "./Components/Footer/CallToAction";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import Memories from "./Components/Memories/Memories";
import Nav from "./Components/Nav/Nav";
import ReqProposal from "./Components/RequestProposal/ReqProposal";
import Testimonial from "./Components/Testimonial/Testimonial";

function App() {
	return (
		<>
			<div className="main">
				<Nav />
				<Header />
				<Memories />
			</div>
			<div className="main">
				<About />
			</div>
			<div className="main">
				<ReqProposal />
			</div>
			<Testimonial />
			<Destination />
			<div className="main">
				<CallToAction />
			</div>
			<Footer />
		</>
	);
}

export default App;
