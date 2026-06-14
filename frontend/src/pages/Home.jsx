import Navbar    from "../components/Navbar/Navbar";
import Hero      from "../components/Hero/Hero";
import Features  from "../components/Features/Features";
import TodayMenu from "../components/TodayMenu/TodayMenu";
import MealCards from "../components/MealCards/MealCards";
import Footer    from "../components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <TodayMenu />
      <MealCards />
      <Footer />
    </>
  );
}
