import React from 'react';
import heroImage from '../../assets/kolekcija7.png';  // Importuj sliku
function Hero() {
  return (
    <nav
    className="w-full h-[90vh] flex items-center justify-center text-center"
    style={{
      backgroundImage: `url(${heroImage})`, // Postavljanje slike kao pozadine
      backgroundSize: 'cover',  // Da slika prekriva celu sekciju
      backgroundPosition: 'center', // Centriranje slike
    }}
    >
      <div className=" w-full h-full flex items-center justify-center pb-24">
        <div className="text-white p-6">
        <h1 className="text-8xl font-bold mb-4 text-white"
 

          >Dobro dosli u moj studio!</h1>
          <p className="text-2xl mb-6 text-white"
          
          >Otkrijte svet oblikovan rukama i dušom.</p>
        
        </div>
      </div>
    </nav>
  );
}

export default Hero;
