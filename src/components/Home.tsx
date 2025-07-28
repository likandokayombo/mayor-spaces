import Hero from './Hero';
import BecomeASupporter from './BecomeASupporter';
import Partners from './Partners';

const Home = () => {
  return (
    <div>
      <Hero title={''} subtitle={''} imageSrc={''} />
      <BecomeASupporter />
      <Partners partners={[]} />
    </div>
  );
};

export default Home;