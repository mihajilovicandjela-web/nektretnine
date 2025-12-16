import React from 'react';
import Slika from '../../assets/fut.jpg'; // možeš zameniti pozadinsku sliku za nekretnine

const Footer = () => {
  return (
    <footer
      className="text-white py-12"
      style={{
        backgroundImage: `url(${Slika})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-[60vw] mx-auto px-6">

        {/* Opis brenda */}
        <div className="text-center mb-10">
          <h2 className="text-3xl mb-3" style={{ fontFamily: "sacramento" }}>
            [Ime tvoje firme]
          </h2>
          <p className="text-gray-200 text-sm">
            Pomažemo vam da pronađete i prodate nekretnine sa lakoćom i poverenjem.  
            Vaš dom, vaša investicija – naš profesionalni pristup i podrška.
          </p>
        </div>

        {/* Linkovi */}
        <div className="grid grid-cols-3 gap-10 text-gray-300 text-sm text-center">

          {/* Nekretnine */}
          <div>
            <h3 className="text-white font-semibold mb-3">Nekretnine</h3>
            <ul>
              <li><a href="/ponuda" className="hover:text-white transition">Naša ponuda</a></li>
              <li><a href="/izdavanje" className="hover:text-white transition">Izdavanje</a></li>
              <li><a href="/prodaja" className="hover:text-white transition">Prodaja</a></li>
              <li><a href="/novogradnja" className="hover:text-white transition">Novogradnja</a></li>
            </ul>
          </div>

          {/* Usluge */}
          <div>
            <h3 className="text-white font-semibold mb-3">Usluge</h3>
            <ul>
              <li><a href="/procena" className="hover:text-white transition">Procena nekretnina</a></li>
              <li><a href="/saveti" className="hover:text-white transition">Saveti za kupce</a></li>
              <li><a href="/investicije" className="hover:text-white transition">Investicije</a></li>
            </ul>
          </div>

          {/* Podrška */}
          <div>
            <h3 className="text-white font-semibold mb-3">Korisnička podrška</h3>
            <ul>
              <li><a href="/faq" className="hover:text-white transition">Najčešća pitanja</a></li>
              <li><a href="/kontakt" className="hover:text-white transition">Kontakt</a></li>
              <li><a href="/uslovi" className="hover:text-white transition">Uslovi korišćenja</a></li>
              <li><a href="/politika-privatnosti" className="hover:text-white transition">Politika privatnosti</a></li>
            </ul>
          </div>
        </div>

        {/* Donji deo */}
        <div className="text-center text-gray-300 text-xs mt-10">
          <p>
            © {new Date().getFullYear()} [Ime tvoje firme] — Prodaja i izdavanje nekretnina.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

