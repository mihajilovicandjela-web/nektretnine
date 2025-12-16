import React, { useState } from 'react';
import Slika from '../../assets/pozadinica.png';
import Futer from '../../delovi/futer/page';
import Imejl from '../../assets/mail.png';
import InstagramIcon from '../../assets/instagram.png';
import TikTokIcon from '../../assets/tik-tok.png';
import Swal from 'sweetalert2';

const Kontakt = () => {
  const [forma, setForma] = useState({ ime: '', email: '', poruka: '' });

  const handleChange = (e) => {
    setForma({ ...forma, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!forma.ime || !forma.email || !forma.poruka) {
      Swal.fire({
        icon: 'error',
        title: 'Greška',
        text: 'Molimo popunite sva polja.',
      });
      return;
    }

    Swal.fire({
      icon: 'success',
      title: 'Uspešno!',
      text: 'Hvala na poruci! Bićemo u kontaktu.',
    });

    setForma({ ime: '', email: '', poruka: '' });
  };

  return (
    <div className="">
      <div
        className="w-full h-[90vh] flex items-center justify-center"
        style={{
          backgroundImage: `url(${Slika})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="w-[80vw] h-[80vh] bg-white shadow-xl flex flex-col items-center justify-center p-20">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-[#131416]">
              Za više informacija kontaktirajte nas
            </h1>
            <p className="text-lg text-[#131416] mt-2 italic">
              Javite nam se i saznajte kako možemo pomoći.
            </p>
          </div>

          <div className="flex w-full h-full justify-between space-x-2">
            <div className="w-1/2 h-full space-y-2 pl-20">
              <div className="text-lg text-gray-700">Racanska 17, Bijeljina, BiH</div>
              <div className="text-lg text-gray-700">+123 456 789</div>
              <br />
              <div className="flex space-x-6">
                <a href="https://sr.wikipedia.org/wiki/Instagram" target="_blank" rel="noopener noreferrer">
                  <img src={InstagramIcon} alt="Instagram" className="w-10 h-10" />
                </a>
                <a href="https://sr.wikipedia.org/wiki/TikTok" target="_blank" rel="noopener noreferrer">
                  <img src={TikTokIcon} alt="TikTok" className="w-10 h-10" />
                </a>
                <a href="https://en.wikipedia.org/wiki/Email" target="_blank" rel="noopener noreferrer">
                  <img src={Imejl} alt="Email" className="w-10 h-10" />
                </a>
              </div>
              <div className="w-[25vw] h-[30vh] mt-6">
              <iframe 
src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3775.364288813435!2d19.222577771470302!3d44.770581174955446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475be91145ddfea3%3A0xbb8e65409a4a1ed9!2z0KLQtdGF0L3QuNGH0LrQsCDRiNC60L7Qu9CwICLQnNC40YXQsNGY0LvQviDQn9GD0L_QuNC9IiDQkdC40ZjQtdGZ0LjQvdCw!5e1!3m2!1ssr!2sba!4v1745231430274!5m2!1ssr!2sba" 
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
></iframe>

              </div>
            </div>

            <div className="w-1/2 h-full pr-20">
              <form
                className="bg-[#f7f5f2] p-8 rounded-lg shadow-lg space-y-4 w-full h-full flex flex-col justify-center"
                onSubmit={handleSubmit}
              >
                <div>
                  <label className="block text-[#221c17] font-semibold mb-1">Ime</label>
                  <input
                    type="text"
                    name="ime"
                    value={forma.ime}
                    onChange={handleChange}
                    placeholder="Vaše ime"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#402f22]"
                  />
                </div>
                <div>
                  <label className="block text-[#221c17] font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={forma.email}
                    onChange={handleChange}
                    placeholder="Vaš email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#402f22]"
                  />
                </div>
                <div>
                  <label className="block text-[#221c17] font-semibold mb-1">Poruka</label>
                  <textarea
                    name="poruka"
                    value={forma.poruka}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Vaša poruka"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-[#402f22]"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-[#131416] text-white px-6 py-2 rounded-md hover:bg-[#1f2129] transition"
                >
                  Pošalji poruku
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Futer />
    </div>
  );
};

export default Kontakt;
