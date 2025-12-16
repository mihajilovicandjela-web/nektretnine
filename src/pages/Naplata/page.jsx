import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

function Naplata() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const [ime, setIme] = useState("");
  const [email, setEmail] = useState("");
  const [adresa, setAdresa] = useState("");
  const [grad, setGrad] = useState("");
  const [postanskiKod, setPostanskiKod] = useState("");
  const [napomena, setNapomena] = useState("");
  const [nacinPlacanja, setNacinPlacanja] = useState("kartica");
  const [brojKartice, setBrojKartice] = useState("");
  const [datumIsteka, setDatumIsteka] = useState("");
  const [cvv, setCvv] = useState("");
  const [zahvalnostModal, setZahvalnostModal] = useState(false);

  const total = cart.reduce(
    (sum, item) =>
      sum +
      parseFloat(item.cena.replace("€", "").replace("KM", "")) *
        (item.kolicina || 1),
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    // Očisti korpu
    cart.forEach((_, i) => removeFromCart(0));

    setZahvalnostModal(true);
  };

  const zatvoriModal = () => {
    setZahvalnostModal(false);
    navigate("/home");
  };

  const odustani = () => {
    navigate("/korpa"); // vraća korisnika u korpu
  };

  return (
    <div className="min-h-screen bg-[#f8f8f8] px-8 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Naplata</h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
       {/* Pregled korpe */}
<div className="bg-white p-6 rounded-xl shadow space-y-4">
  <h2 className="text-xl font-semibold mb-4">Pregled korpe</h2>
  {cart.length === 0 ? (
    <p className="text-gray-500">Korpa je prazna.</p>
  ) : (
    <div className="space-y-4 max-h-[400px] overflow-y-auto">
      {cart.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center border-b pb-2"
        >
          <div className="flex items-center gap-4">
            <img
              src={item.slika}
              alt={item.naziv}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div>
              <p>{item.naziv}</p>
              {item.kolicina && item.kolicina > 1 && (
                <p className="text-gray-500 text-sm">
                  Količina: {item.kolicina}
                </p>
              )}
            </div>
          </div>
          <p className="font-semibold">{item.cena}</p>
        </div>
      ))}
    </div>
  )}

  {cart.length > 0 && (
    <div className="mt-4 flex justify-between items-center font-semibold text-lg">
      <p>Ukupno:</p>
      <p>{total.toFixed(2)} KM</p>
    </div>
  )}

  {/* Dugme za vraćanje u korpu */}
  <button
    type="button"
    onClick={() => navigate("/korpa")}
    className="mt-4 w-full bg-gray-400 text-white py-3 px-6 rounded-lg hover:opacity-90 transition"
  >
    Vrati se u korpu
  </button>
</div>


        {/* Podaci korisnika */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-xl font-semibold mb-4">Podaci za naplatu</h2>
          <input
            type="text"
            placeholder="Ime i prezime"
            value={ime}
            onChange={(e) => setIme(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="text"
            placeholder="Adresa"
            value={adresa}
            onChange={(e) => setAdresa(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="text"
            placeholder="Grad"
            value={grad}
            onChange={(e) => setGrad(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="text"
            placeholder="Poštanski kod"
            value={postanskiKod}
            onChange={(e) => setPostanskiKod(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-lg"
          />
          <textarea
            placeholder="Napomena (opciono)"
            value={napomena}
            onChange={(e) => setNapomena(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
            rows={3}
          />
        </div>

        {/* Način plaćanja + dugme Odustani */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-xl font-semibold mb-4">Način plaćanja</h2>
          <select
            value={nacinPlacanja}
            onChange={(e) => setNacinPlacanja(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          >
            <option value="kartica">Kartica</option>
            <option value="pouzecem">Pouzećem</option>
          </select>

          {nacinPlacanja === "kartica" && (
            <div className="space-y-3 mt-4">
              <input
                type="text"
                placeholder="Broj kartice"
                value={brojKartice}
                onChange={(e) => setBrojKartice(e.target.value)}
                required
                className="w-full border px-3 py-2 rounded-lg"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={datumIsteka}
                  onChange={(e) => setDatumIsteka(e.target.value)}
                  required
                  className="w-1/2 border px-3 py-2 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  required
                  className="w-1/2 border px-3 py-2 rounded-lg"
                />
              </div>
            </div>
          )}

          {nacinPlacanja === "pouzecem" && (
            <p className="text-gray-500 mt-4">
              Plaćanje pouzećem prilikom dostave.
            </p>
          )}

          <div className="flex gap-4 mt-4">
            <button
              type="submit"
              className="bg-black text-white py-3 px-6 rounded-lg hover:opacity-90 transition flex-1"
            >
              Završite kupovinu
            </button>
            <button
              type="button"
              onClick={odustani}
              className="bg-gray-400 text-white py-3 px-6 rounded-lg hover:opacity-90 transition flex-1"
            >
              Odustani
            </button>
          </div>
        </div>
      </form>

      {/* Modal zahvalnosti */}
      {zahvalnostModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={zatvoriModal}
        >
          <div className="bg-white rounded-2xl p-12 text-center shadow-xl cursor-pointer">
            <h2 className="text-2xl font-bold mb-4">Hvala na kupovini!</h2>
            <p className="text-gray-600">
              Vaša porudžbina je uspešno primljena.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Naplata;
