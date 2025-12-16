import { useNavigate } from 'react-router-dom';
import heroImage from "../../assets/grad.jpg"; // Obavezno stavi tačnu putanju do slike

function Casovi() {
  const navigate = useNavigate();

  const idiNaAbout = () => {
    navigate('/about');
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Skroluje na vrh
  };

  return (
    <div
  className="w-full h-[80vh] bg-cover bg-center flex items-center justify-end text-[#221306]"
  style={{ backgroundImage: `url(${heroImage})` }}
>
  <div className="text-white max-w-2xl mr-[5vw] text-[#EEEEEE]">
    <h1
      className="text-6xl md:text-8xl font-medium mb-6 text-[#EEEEEE]"
      style={{ fontFamily: 'Sacramento' }}
    >
      Kompletna usluga u prodaji i izdavanju nekretnina
    </h1>
    <p
      className="text-lg md:text-xl text-[#EEEEEE]"
      style={{ fontFamily: 'Gayathri' }}
    >
      Sa više od 15 godina iskustva u industriji nekretnina, [Ime tvoje firme] pruža kompletnu podršku u procesu kupovine, prodaje ili izdavanja vaše nekretnine. Od procene i promocije, preko pregovaranja i ugovorne dokumentacije, pa do završetka transakcije – brinemo o svakom koraku kako bi vaše iskustvo bilo jednostavno i sigurno.
    </p>
       
      </div>
    </div>
  );
}



export default Casovi;
