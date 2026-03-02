import "./app.css";

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Footer from "./components/footer";
import Contact from "./components/Contact";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";

export default function Home() {
   return (
  <>
  <Navbar />
  <Hero />
  <div className="w-full bg-[#DCC478] bg-[radial-gradient(circle_at_center,_#FDF8E7_0%,_#EFD996_40%,_#DCC478_75%,_#CDB469_100%)]">
  <Testimonials />
  <WhyChooseUs />
  <Contact />
</div>
  <Footer />
  </>
  );
}