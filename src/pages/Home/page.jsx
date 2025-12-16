import Hero from '../../delovi/Hero/page';
import Kolekcija from '../../delovi/Traka/page';
import Casovi from '../../delovi/Casovi_traka/page';
import Ocjene from '../../delovi/ocjene/page';
import Futer from '../../delovi/futer/page';

function Home() {
  return (
    <>
      <Hero />
      <Kolekcija />
      <Casovi/>
      <Ocjene/>
      <Futer />

    </>
  );
}

export default Home;
