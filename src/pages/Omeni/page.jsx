import React from 'react';
import Tim from '../../assets/timm.jpg'; // Slika tima
import Radnik1 from '../../assets/tad.jpg';
import Radnik2 from '../../assets/boj.jpg';
import Radnik3 from '../../assets/o3.jpg';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  const idiNaKontakt = () => {
    navigate('/kontakt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#f3eee5] text-[#4b3f36]">
      {/* Sekcija: Slika tima + tekst */}
      <div className="w-full relative h-[75vh] md:h-[90vh]">
        <img src={Tim} alt="Tim" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#4b3f36]/30 flex items-center justify-center p-6">
          <div className="text-center text-white max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'sacramento' }}>
              Naš Tim
            </h1>
            <p className="text-lg md:text-xl" style={{ fontFamily: 'alice' }}>
              Dobrodošli u naš svet! Naš tim je posvećen kvalitetu, stilu i održivosti. Svaki član tima donosi svoju ekspertizu i strast kako bi vaša iskustva sa nama bila nezaboravna.
            </p>
          </div>
        </div>
      </div>

      {/* Sekcija: Radnici */}
      <div className="max-w-6xl mx-auto py-16 px-6 space-y-16">
        {/* Radnik 1 - slika desno */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="md:w-1/2 md:order-2">
            <img src={Radnik1} alt="Radnik 1" className="rounded-lg shadow-lg w-2/3 md:w-3/4 max-w-sm object-cover mx-auto" />
          </div>
          <div className="md:w-1/2 md:pr-10 md:order-1 mt-4 md:mt-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Ime Radnika 1</h2>
            <p>
              Radnik 1 je stručnjak u svom polju sa višegodišnjim iskustvom i posvećenim pristupom. Njegova stručnost doprinosi svakom projektu.
            </p>
          </div>
        </div>

        {/* Radnik 2 - slika levo */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="md:w-1/2 md:pr-10">
            <img src={Radnik2} alt="Radnik 2" className="rounded-lg shadow-lg w-2/3 md:w-3/4 max-w-sm object-cover mx-auto" />
          </div>
          <div className="md:w-1/2 mt-4 md:mt-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Ime Radnika 2</h2>
            <p>
              Radnik 2 unosi kreativnost i energiju u svaki projekat, pomažući timu da razvija inovativna i kvalitetna rešenja.
            </p>
          </div>
        </div>

        {/* Radnik 3 - slika desno (proširena horizontalno, kraća vertikalno) */}
        {/* Radnik 3 - slika desno (proširena horizontalno, fokus na gornjem delu) */}
<div className="flex flex-col md:flex-row md:items-center md:justify-between">
  <div className="md:w-1/2 md:order-2">
    <img 
      src={Radnik3} 
      alt="Radnik 3" 
      className="rounded-lg shadow-lg w-4/5 md:w-full h-130 md:h-110 object-cover object-top mx-auto" 
    />
  </div>
  <div className="md:w-1/2 md:pr-10 md:order-1 mt-4 md:mt-0">
    <h2 className="text-2xl md:text-3xl font-bold mb-2">Ime Radnika 3</h2>
    <p>
      Radnik 3 je ekspert za logistiku i organizaciju. Njegova preciznost osigurava da projekti teku glatko i efikasno.
    </p>
  </div>
</div>

      </div>

      {/* Sekcija: Zašto nam klijenti veruju */}
      <div className="bg-[#4b3f36] text-white py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'sacramento' }}>
          Zašto nam klijenti veruju
        </h2>
        <p className="max-w-3xl mx-auto text-lg mb-6" style={{ fontFamily: 'alice' }}>
          Naši klijenti znaju da je svaka odluka, svaki komad i svaki projekat pažljivo osmišljen. Posvećeni smo kvalitetu, transparentnosti i pouzdanosti u svemu što radimo.
        </p>
        <button
          onClick={idiNaKontakt}
          className="bg-white text-[#4b3f36] px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Kontaktirajte nas
        </button>
      </div>
    </div>
  );
}

export default About;
