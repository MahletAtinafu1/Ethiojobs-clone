import FeaturedCompanies from "../components/FeaturedCompanies/FeaturedCompanies";
import TrustedCompanies from "../components/TrustedCompanies";
import Categories from "../components/Categories/Categories";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ThreeSteps from "@components/ThreeSteps";


export default function HomePage(): JSX.Element {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <Categories />
      <FeaturedCompanies />
      <ThreeSteps/>
      <Footer />

    </>
  );
}