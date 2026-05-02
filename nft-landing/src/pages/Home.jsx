import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Auction from '../components/Auction';
import Trending from '../components/Trending';
import Artists from '../components/Artists';
import Community from '../components/Community';

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <Auction />
      <Trending />
      <Artists />
      <Community />
    </>
  );
};

export default Home;
