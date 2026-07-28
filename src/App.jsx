import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Biography from "./components/Biography/Biography";
import Filmography from "./components/Filmography/Filmography";
import Legacy from "./components/Legacy/Legacy";

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Biography />
      <Filmography />
      <Legacy />
    </div>
  );
}

export default App;
