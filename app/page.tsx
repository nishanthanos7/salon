import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Transform from "./components/Transform";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import MobileFloatingCTA from "./components/MobileFloatingCTA";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-ink">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <WhyChooseUs />
      <Transform />
      <Gallery />
      <Reviews />
      <Booking />
      <Footer />
      <MobileFloatingCTA />
    </div>
  );
}
