import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Slika1 from '../../assets/ap1.jpg';
import Slika2 from '../../assets/ap2.jpg';
import Slika3 from '../../assets/ap3.jpg';
import Slika4 from '../../assets/ap4.jpg';
import Slika5 from '../../assets/ap5.jpg';
import Slika6 from '../../assets/ap6.jpg';
import Slika7 from '../../assets/ap7.jpg';
import Slika8 from '../../assets/ap8.jpg';
import Slika9 from '../../assets/ap9.jpg';
import Slika from '../../assets/vv.jpg';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function Traka() {
  const nekretnine = [
    { slika: Slika1, naziv: 'Stan u centru' },
    { slika: Slika2, naziv: 'Luksuzni apartman' },
    { slika: Slika3, naziv: 'Porodična kuća' },
    { slika: Slika4, naziv: 'Jednosoban stan' },
    { slika: Slika5, naziv: 'Penthouse' },
    { slika: Slika6, naziv: 'Studio apartman' },
    { slika: Slika7, naziv: 'Stan u centru grada' },
    { slika: Slika8, naziv: 'Garsonjera' },
    { slika: Slika9, naziv: 'Dvosoban stan' },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visible = 3;

  const next = () => {
    setStartIndex((prev) =>
      prev + visible >= nekretnine.length ? 0 : prev + visible
    );
  };

  const prev = () => {
    setStartIndex((prev) =>
      prev - visible < 0 ? nekretnine.length - visible : prev - visible
    );
  };

  return (
    <div
      className="w-full h-[50vh] relative py-12 flex justify-center items-center text-[#221306]"
      style={{
        backgroundImage: `url(${Slika})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* NASLOV */}
      <h1
        className="absolute top-1 left-10 text-5xl" // pomereno malo više gore (pre top-5)
        style={{ fontFamily: 'sacramento' }}
      >
        Izdvojene nekretnine
      </h1>

      {/* STRELICE */}
      <button
        onClick={prev}
        className="absolute left-5 bg-white/70 hover:bg-white p-2 rounded-full shadow-lg"
      >
        <ChevronLeft size={32} />
      </button>

      <button
        onClick={next}
        className="absolute right-5 bg-white/70 hover:bg-white p-2 rounded-full shadow-lg"
      >
        <ChevronRight size={32} />
      </button>

      {/* KARTICE */}
      <div className="grid grid-cols-3 gap-8 w-[75vw]">
        {nekretnine
          .slice(startIndex, startIndex + visible)
          .map((item, index) => (
            <div key={index} className="group">
              <Link to="/galerija">
                <img
                  src={item.slika}
                  alt={item.naziv}
                  className="w-full h-[30vh] object-cover rounded-xl shadow-xl transition-transform group-hover:scale-105"
                />
              </Link>
              <p className="text-center mt-2 font-medium">{item.naziv}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Traka;
