import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Meni from './delovi/Meni/page';
import Hero from './delovi/Hero/page';
import Kolekcija from './delovi/Traka/page';
import Cas from './delovi/Casovi_traka/page';
import Ocjene from './delovi/ocjene/page';
import Futer from './delovi/futer/page';
import Login from './delovi/login/pagee';
import Signup from './delovi/sign/page';
import Home from './pages/Home/page';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Praćenje Firebase auth stanja
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <Router>
      {/* Prikaz Meni samo ako je korisnik ulogovan */}
      {user && <Meni />}

      <Routes>
        {/* Početna ruta - uvek Signup */}
        <Route path="/" element={!user ? <Signup /> : <Navigate to="/home" />} />

        {/* Login ruta */}
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/home" />} />

        {/* Home ruta - samo za ulogovane */}
        <Route path="/home" element={user ? (
          <>
            <Hero />
            <Kolekcija />
            <Cas />
            <Ocjene />
            <Futer />
          </>
        ) : (
          <Navigate to="/" />
        )} />

        {/* Ostale rute mogu se dodati ovde sa zaštitom */}
        {/* npr. /galerija, /kontakt, /korpa itd. */}
      </Routes>
    </Router>
  );
}

export default App;

