import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../delovi/Casovi_Hero/page';
import Video from '../../assets/Video2.mp4'
import Slika3 from '../../assets/kolekcija.jpg'
import Slika1 from '../../assets/kkkk.png'
import Slika2 from '../../assets/c.jpg'
import Footer from '../../delovi/futer/page';
const CasVajarstva = () => {
  return (
   
    <div className="bg-[#7e7f78]">
    <Hero/>
    <div> 
<Link to="/kontakt">
  <button className="mt-8 text-white px-15 py-3 rounded-lg transition duration-300 bg-[#5e300f]">
    Za vise informacija pogledajte
  </button>
</Link>

     </div>
      
     <Footer/>
   
   </div>
  );
};

export default CasVajarstva;
