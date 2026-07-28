import { useState } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Biography from "./components/Biography/Biography";
import Filmography from "./components/Filmography/Filmography";
import Legacy from "./components/Legacy/Legacy";
import Gallery from "./components/Gallery/Gallery";
import Footer from "./components/Footer/Footer";
import Preloader from "./components/Preloader/Preloader";
import MusicPlayer from "./components/MusicPlayer/MusicPlayer";
import Reveal from "./components/Reveal/Reveal";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      <div className={`app ${loading ? "" : "app--visible"}`}>
        <Header />
        <Hero />
        <Reveal>
          <Biography />
        </Reveal>
        <Reveal>
          <Filmography />
        </Reveal>
        <Reveal>
          <Legacy />
        </Reveal>
        <Reveal>
          <Gallery />
        </Reveal>
        <Footer />
        <MusicPlayer />
      </div>
    </>
  );
}

export default App;
