import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Meni from './delovi/Meni/page';

import Hero from './delovi/Hero/page';
import Galerija from '../src/pages/Galerija/page';
import Kolekcija from './delovi/Traka/page';
import Futer from './delovi/futer/page';
import Omeni from '../src/pages/Omeni/page';
import Home from '../src/pages/Home/page';
import Ocjene from './delovi/ocjene/page';
import Kontakt from './pages/kontakt/page';
import Cas from './delovi/Casovi_traka/page';
import Korpa from "./pages/Korpa/page"; // ✅ DODATO
import Naplata from './pages/Naplata/page';

import './App.css';

function App() {
  return (
    <Router>
      <Meni />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Kolekcija />
            <Cas/>
            <Ocjene/>
            <Futer />
          </>
        } />
        <Route path="/about" element={<Omeni />} />
        <Route path="/galerija" element={<Galerija />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/home" element={<Home />} />

        {/* ✅ NOVA RUTA ZA KORPU */}
        <Route path="/korpa" element={<Korpa />} />
<Route path="/naplata" element={<Naplata />} />

      </Routes>
    </Router>
  );
}

export default App;
