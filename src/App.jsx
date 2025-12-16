import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from "react";

import Meni from './delovi/Meni/page';

import Hero from './delovi/Hero/page';
import Galerija from './pages/Galerija/page';
import Kolekcija from './delovi/Traka/page';
import Futer from './delovi/futer/page';
import Omeni from './pages/Omeni/page';
import Home from './pages/Home/page';
import Ocjene from './delovi/ocjene/page';
import Kontakt from './pages/kontakt/page';
import Cas from './delovi/Casovi_traka/page';
import Korpa from './pages/Korpa/page';
import Naplata from './pages/Naplata/page';
import Login from './delovi/Login/pagee';

import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>

      {/* MENI SE PRIKAZUJE SAMO KAD JE ULOGOVANA */}
      {isLoggedIn && <Meni />}

      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* ZAŠTIĆENE RUTE */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <>
                <Hero />
                <Kolekcija />
                <Cas />
                <Ocjene />
                <Futer />
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route path="/about" element={isLoggedIn ? <Omeni /> : <Navigate to="/login" />} />
        <Route path="/galerija" element={isLoggedIn ? <Galerija /> : <Navigate to="/login" />} />
        <Route path="/kontakt" element={isLoggedIn ? <Kontakt /> : <Navigate to="/login" />} />
        <Route path="/home" element={isLoggedIn ? <Home /> : <Navigate to="/login" />} />
        <Route path="/korpa" element={isLoggedIn ? <Korpa /> : <Navigate to="/login" />} />
        <Route path="/naplata" element={isLoggedIn ? <Naplata /> : <Navigate to="/login" />} />
<Route path="/signup" element={<Signup />} />
<Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

      </Routes>
    </Router>
  );
}

export default App;
