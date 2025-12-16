import React, { useState } from 'react';

// RUČNI IMPORT SVIH SLIKA (CRA + VITE SIGURNO)
import ap1 from '../../assets/ap1.jpg';
import ap2 from '../../assets/ap2.jpg';
import ap3 from '../../assets/ap3.jpg';
import ap4 from '../../assets/ap4.jpg';
import ap5 from '../../assets/ap5.jpg';
import ap6 from '../../assets/ap6.jpg';
import ap7 from '../../assets/ap7.jpg';
import ap8 from '../../assets/ap8.jpg';
import ap9 from '../../assets/ap9.jpg';
import ap10 from '../../assets/ap10.jpg';
import ap11 from '../../assets/ap11.jpg';
import ap12 from '../../assets/ap12.jpg';
import ap13 from '../../assets/ap13.jpg';
import ap14 from '../../assets/ap14.jpg';
import ap15 from '../../assets/ap15.jpg';
import ap16 from '../../assets/ap16.jpg';
import ap17 from '../../assets/ap17.jpg';
import ap18 from '../../assets/ap18.jpg';
import ap19 from '../../assets/ap19.jpg';
import ap20 from '../../assets/ap20.jpg';

const slike = [
  ap1, ap2, ap3, ap4, ap5,
  ap6, ap7, ap8, ap9, ap10,
  ap11, ap12, ap13, ap14, ap15,
  ap16, ap17, ap18, ap19, ap20,
];

// PODACI O NEKRETNINAMA
const nekretnine = [
  { id: 1, tipOglasa: 'Izdavanje', vrsta: 'Stan', sobe: 'Jednosoban', cena: '600 € / mjesec', lokacija: 'Centar', kvadratura: '35 m²', opis: 'Jednosoban stan u centru.', slikaId: 1 },
  { id: 2, tipOglasa: 'Izdavanje', vrsta: 'Stan', sobe: 'Dvosoban', cena: '850 € / mjesec', lokacija: 'Centar', kvadratura: '55 m²', opis: 'Dvosoban stan, moderno uređen.', slikaId: 2 },
  { id: 3, tipOglasa: 'Izdavanje', vrsta: 'Stan', sobe: 'Trosoban', cena: '1100 € / mjesec', lokacija: 'Nova zona', kvadratura: '75 m²', opis: 'Prostran trosoban stan.', slikaId: 3 },
  { id: 4, tipOglasa: 'Izdavanje', vrsta: 'Stan', sobe: 'Cetvorosoban', cena: '1400 € / mjesec', lokacija: 'Luks naselje', kvadratura: '95 m²', opis: 'Luksuzan četvorosoban stan.', slikaId: 4 },

  { id: 5, tipOglasa: 'Prodaja', vrsta: 'Stan', sobe: 'Jednosoban', cena: '95.000 €', lokacija: 'Centar', kvadratura: '38 m²', opis: 'Jednosoban stan – idealan za investiciju.', slikaId: 5 },
  { id: 6, tipOglasa: 'Prodaja', vrsta: 'Stan', sobe: 'Dvosoban', cena: '135.000 €', lokacija: 'Mirno naselje', kvadratura: '58 m²', opis: 'Dvosoban stan sa balkonom.', slikaId: 6 },
  { id: 7, tipOglasa: 'Prodaja', vrsta: 'Stan', sobe: 'Trosoban', cena: '175.000 €', lokacija: 'Nova gradnja', kvadratura: '78 m²', opis: 'Trosoban stan u novoj zgradi.', slikaId: 7 },
  { id: 8, tipOglasa: 'Prodaja', vrsta: 'Stan', sobe: 'Cetvorosoban', cena: '220.000 €', lokacija: 'Elite zona', kvadratura: '102 m²', opis: 'Četvorosoban luksuzni stan.', slikaId: 8 },

  { id: 9, tipOglasa: 'Izdavanje', vrsta: 'Kuća', sobe: 'Jednosoban', cena: '700 € / mjesec', lokacija: 'Predgrađe', kvadratura: '45 m²', opis: 'Manja kuća sa dvorištem.', slikaId: 9 },
  { id: 10, tipOglasa: 'Izdavanje', vrsta: 'Kuća', sobe: 'Dvosoban', cena: '950 € / mjesec', lokacija: 'Predgrađe', kvadratura: '65 m²', opis: 'Dvosobna kuća sa parkingom.', slikaId: 10 },
  { id: 11, tipOglasa: 'Izdavanje', vrsta: 'Kuća', sobe: 'Trosoban', cena: '1200 € / mjesec', lokacija: 'Mirna zona', kvadratura: '90 m²', opis: 'Porodična kuća.', slikaId: 11 },
  { id: 12, tipOglasa: 'Izdavanje', vrsta: 'Kuća', sobe: 'Cetvorosoban', cena: '1600 € / mjesec', lokacija: 'Luks zona', kvadratura: '130 m²', opis: 'Luksuzna kuća sa dvorištem.', slikaId: 12 },

  { id: 13, tipOglasa: 'Prodaja', vrsta: 'Kuća', sobe: 'Jednosoban', cena: '85.000 €', lokacija: 'Manje mjesto', kvadratura: '50 m²', opis: 'Manja kuća, povoljna cijena.', slikaId: 13 },
  { id: 14, tipOglasa: 'Prodaja', vrsta: 'Kuća', sobe: 'Dvosoban', cena: '125.000 €', lokacija: 'Mirno naselje', kvadratura: '80 m²', opis: 'Kuća sa garažom.', slikaId: 14 },
  { id: 15, tipOglasa: 'Prodaja', vrsta: 'Kuća', sobe: 'Trosoban', cena: '165.000 €', lokacija: 'Porodična zona', kvadratura: '110 m²', opis: 'Idealna porodična kuća.', slikaId: 15 },
  { id: 16, tipOglasa: 'Prodaja', vrsta: 'Kuća', sobe: 'Cetvorosoban', cena: '215.000 €', lokacija: 'Ekskluzivna zona', kvadratura: '150 m²', opis: 'Velika kuća sa dvorištem.', slikaId: 16 },

  { id: 17, tipOglasa: 'Izdavanje', vrsta: 'Stan', sobe: 'Jednosoban', cena: '650 € / mjesec', lokacija: 'Blizu fakulteta', kvadratura: '37 m²', opis: 'Idealan za studente.', slikaId: 17 },
  { id: 18, tipOglasa: 'Izdavanje', vrsta: 'Stan', sobe: 'Dvosoban', cena: '900 € / mjesec', lokacija: 'Širi centar', kvadratura: '60 m²', opis: 'Komforan dvosoban stan.', slikaId: 18 },
  { id: 19, tipOglasa: 'Prodaja', vrsta: 'Stan', sobe: 'Trosoban', cena: '180.000 €', lokacija: 'Nova gradnja', kvadratura: '82 m²', opis: 'Trosoban stan sa terasom.', slikaId: 19 },
  { id: 20, tipOglasa: 'Prodaja', vrsta: 'Stan', sobe: 'Cetvorosoban', cena: '240.000 €', lokacija: 'Centar', kvadratura: '105 m²', opis: 'Premium stan u centru.', slikaId: 20 },
];

export default function Nekretnine() {
  const [tipOglasa, setTipOglasa] = useState('');
  const [vrsta, setVrsta] = useState('');
  const [sobe, setSobe] = useState('');
  const [odabrana, setOdabrana] = useState(null);

  const filtrirane = nekretnine.filter(n =>
    (!tipOglasa || n.tipOglasa === tipOglasa) &&
    (!vrsta || n.vrsta === vrsta) &&
    (!sobe || n.sobe === sobe)
  );

  return (
    <div className="bg-[#e6e1db] min-h-screen p-8">
      <h1 className="text-5xl text-center mb-10 text-[#3B2F2F]" style={{ fontFamily: 'sacramento' }}>
        Nekretnine
      </h1>

      {/* SELECT FILTERI */}
      <div className="flex flex-wrap justify-center gap-6 mb-12">
        <select value={tipOglasa} onChange={e => setTipOglasa(e.target.value)} className="px-4 py-3 rounded-lg">
          <option value="">Tip oglasa</option>
          <option value="Izdavanje">Izdavanje</option>
          <option value="Prodaja">Prodaja</option>
        </select>

        <select value={vrsta} onChange={e => setVrsta(e.target.value)} className="px-4 py-3 rounded-lg">
          <option value="">Vrsta nekretnine</option>
          <option value="Stan">Stan</option>
          <option value="Kuća">Kuća</option>
        </select>

        <select value={sobe} onChange={e => setSobe(e.target.value)} className="px-4 py-3 rounded-lg">
          <option value="">Broj soba</option>
          <option value="Jednosoban">Jednosoban</option>
          <option value="Dvosoban">Dvosoban</option>
          <option value="Trosoban">Trosoban</option>
          <option value="Cetvorosoban">Četvorosoban</option>
        </select>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtrirane.map(n => (
          <div key={n.id} className="bg-white rounded-xl shadow hover:shadow-2xl overflow-hidden cursor-pointer" onClick={() => setOdabrana(n)}>
            <img src={slike[n.slikaId - 1]} className="h-56 w-full object-cover" />
            <div className="p-4">
              <h2 className="font-bold text-lg text-[#3B2F2F]">{n.vrsta} – {n.sobe}</h2>
              <p className="text-sm text-gray-600">{n.lokacija}</p>
              <p className="font-semibold mt-2">{n.cena}</p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {odabrana && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setOdabrana(null)}>
          <div className="bg-white rounded-xl max-w-4xl w-[90%] flex overflow-hidden" onClick={e => e.stopPropagation()}>
            <img src={slike[odabrana.slikaId - 1]} className="w-1/2 object-cover" />
            <div className="p-6 w-1/2">
              <h2 className="text-3xl font-bold text-[#3B2F2F] mb-2">{odabrana.vrsta} – {odabrana.sobe}</h2>
              <p><strong>Tip oglasa:</strong> {odabrana.tipOglasa}</p>
              <p><strong>Lokacija:</strong> {odabrana.lokacija}</p>
              <p><strong>Kvadratura:</strong> {odabrana.kvadratura}</p>
              <p><strong>Cijena:</strong> {odabrana.cena}</p>
              <p className="mt-4 text-gray-700">{odabrana.opis}</p>
              <button className="mt-6 bg-[#3B2F2F] text-white px-6 py-3 rounded-lg" onClick={() => setOdabrana(null)}>
                Zatvori
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
