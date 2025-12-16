import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom"; // dodaj ovo

function Korpa() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + parseFloat(item.cena.replace('€','').replace('KM','')) * (item.kolicina || 1),
    0
  );

  return (
    <div className="min-h-screen p-8 bg-white">
      <h1 className="text-2xl mb-8 font-semibold">Korpa</h1>

      {/* PROIZVODI */}
      <div className="space-y-6">
        {cart.length === 0 && (
          <p className="text-gray-500">Korpa je prazna.</p>
        )}

        {cart.map((item, index) => (
          <div
            key={index}
            className="flex items-center border-b pb-4"
          >
            <img
              src={item.slika}
              alt={item.naziv}
              className="w-24 h-24 object-cover rounded"
            />

            <div className="ml-6 flex-1">
              <p className="text-lg">{item.naziv}</p>
              {item.kolicina && item.kolicina > 1 && (
                <p className="text-gray-500 text-sm">Količina: {item.kolicina}</p>
              )}
            </div>

            <p className="text-lg font-semibold mr-4">
              {item.cena}
            </p>

            <button
              onClick={() => removeFromCart(index)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-800 transition"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* DONJI DEO */}
      {cart.length > 0 && (
        <div className="mt-12 flex justify-between items-center">
          <p className="text-xl font-semibold">
            Ukupno: {total.toFixed(2)} KM
          </p>

          {/* LINK ka stranici naplate */}
          <Link 
            to="/naplata"
            className="bg-black text-white px-8 py-3 rounded hover:opacity-90 transition"
          >
            Nastavi na naplatu
          </Link>
        </div>
      )}
    </div>
  );
}

export default Korpa;
