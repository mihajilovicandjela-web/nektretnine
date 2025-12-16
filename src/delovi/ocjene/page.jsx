import React from 'react';

function Ocjene() {
  const statistike = [
    { id: 1, broj: "5,500+", naslov: "Nekretnine" },
    { id: 2, broj: "400+", naslov: "Prodate nekretnine" },
    { id: 3, broj: "82+", naslov: "Korisnici" }
  ];

  const kolone = [
    {
      id: 1,
      naslov: "DOSLEDNOST NA KOJU MOŽETE RAČUNATI",
      tekst: "Svaka nekretnina u našoj ponudi pažljivo je odabrana da zadovolji stroge standarde kvaliteta. Uvek znate šta možete očekivati: premium kvalitet, elegantan dizajn i neprekidnu udobnost."
    },
    {
      id: 2,
      naslov: "LOKALNI DOMAĆINI, GLOBALNI STANDARDI",
      tekst: "Gradimo čvrste veze sa domaćinima na licu mesta kako bismo osigurali da svaki boravak odražava naše vrednosti – pažnju, gostoprimstvo i ličnu povezanost. Nijedan detalj nije zanemaren."
    },
    {
      id: 3,
      naslov: "PODRŠKA 24/7, GDE GOD DA STE",
      tekst: "Bilo da stižete kasno ili vam je potrebna pomoć tokom boravka, naš tim je dostupan danonoćno kako bi vam pružio trenutnu pomoć i osigurao mir od rezervacije do odjave."
    }
  ];

  return (
    <div className="w-full bg-[#f8f8f8] py-16" style={{ fontFamily: "Alice, sans-serif" }}>
      {/* Statistika */}
      <div className="flex justify-center space-x-10 mb-16">
        {statistike.map((stat) => (
          <div key={stat.id} className="text-center">
            <p className="text-5xl font-bold text-[#221306]">{stat.broj}</p>
            <p className="text-xl mt-2">{stat.naslov}</p>
          </div>
        ))}
      </div>

      {/* Tri kolone teksta */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-5">
        {kolone.map((kol) => (
          <div key={kol.id} className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-semibold mb-4">{kol.naslov}</h3>
            <p className="text-gray-700">{kol.tekst}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Ocjene;

