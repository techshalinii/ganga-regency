import Navbar from "./components/navbar";
import Hero from "./components/hero";
import "./app.css";
import Service from "./components/service/service";
import RestaurantsPage from "./components/Restaurants/page";
import FeaturesPage from "./components/features/page";

export default function Home() {
   return (
  <>
  <Navbar />
  <Hero />
  <Service />
  <RestaurantsPage />
  <FeaturesPage />
  </>
  );
}