import logo from '../../assets/logic123.png';
import trolley from '../../assets/trolley.png'; // ✅ import tvojeg trolley.png
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

//#C19A6B

function Meni() {
  const { cart } = useCart(); // uzimamo broj proizvoda iz korpe

  return (
    <nav
      className="h-[10vh] w-full flex items-center justify-between px-40 shadow-lg bg-[#332009]

"
      style={{ fontFamily: "Gayathri" }}
    >
      {/* Leva strana - Logo */}
      <div>
         <Link to="/home" className="cursor-pointer">
        <img src={logo} alt="Logo" className="h-12 w-auto" />
        </Link>
      </div>

      {/* Desna strana - Navigacione opcije */}
      <ul className="flex space-x-12 text-[#EEEEEE] font-semibold text-xl pt-3 items-center">
        <Link to="/home" className="cursor-pointer">Home</Link>
        <Link to="/galerija" className="cursor-pointer">Nekretnine</Link>
        <Link to="/about" className="cursor-pointer">O nama</Link>
        <Link to="/kontakt" className="cursor-pointer">Kontakt</Link>

        
      </ul>
    </nav>
  );
}

export default Meni;
