import React from 'react';
import Hero from './Hero';
import Portfolio from './Portfolio';
import About from './About';
import Services from './Services';
import Testimonials from './Testimonials';
import Contact from './Contact';

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <Portfolio />
            <About />
            <Services />
            <Testimonials />
            <Contact />
        </>
    );
};

export default Home;
