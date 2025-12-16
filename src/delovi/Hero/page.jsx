import React from 'react'; 
import heroImage from '../../assets/pozadina.jpg';  
import { Link } from 'react-router-dom';

function Hero() {
  return (
    // SPOLJAŠNJI OKVIR – boja #cfcbc2
    <nav className="w-full min-h-[90vh] flex items-center justify-center bg-[#dddbd6] p-8">
      
      {/* UNUTRAŠNJI DIO SA SLIKOM */}
      <div 
        className="w-[95vw] h-[80vh] flex items-center justify-center  shadow-xl"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="text-white font-medium p-6 text-left">
          <h1
            className="text-9xl scale-110 text-white"
            style={{ fontFamily: 'sacramento' }}
          >
            Vaš dom iz snova
          </h1>

          

          
        </div>
      </div>

    </nav>
  );
}

export default Hero;
