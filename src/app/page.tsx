import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Offerings from "./components/offerings";
import "./app.css";
import WhyChooseUs from "./components/whychoose";
import Testimonial from "./components/testimonial";

export default function Home() {
   return (
  <>
  <Navbar />
  <Hero />
  <Offerings />
  <Testimonial />
  <WhyChooseUs />
  </>
  );
}