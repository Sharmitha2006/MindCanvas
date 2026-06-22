import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Features from "../components/Features";
import Quote from "../components/Quote";
import Reflection from "../components/Reflection";
import CTA from "../components/CTA";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features/>
      <Quote/>
      <Reflection/>
      <CTA/>
      <Footer />
    </>
  );
}

export default Home;