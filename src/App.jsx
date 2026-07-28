import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Biography from "./components/Biography/Biography";
import Filmography from "./components/Filmography/Filmography";
import Legacy from "./components/Legacy/Legacy";
import Gallery from "./components/Gallery/Gallery";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Biography />
      <Filmography />
      <Legacy />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
