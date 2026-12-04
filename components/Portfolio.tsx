import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCmsPhotos } from '../hooks/useCmsPhotos';

const collections = [
  ['wedding', 'Weddings'], ['couple', 'Couples'], ['portrait', 'Portraits'],
  ['baby', 'Baby & kids'], ['maternity', 'Maternity'], ['puberty', 'Coming of age']
];

export default function Portfolio() {
  const { photos } = useCmsPhotos();
  return (
    <section id="portfolio" className="sc-section">
      <div className="sc-heading">
        <h2>Selected <em>work</em></h2>
        <Link className="sc-link" to="/portfolio/all">View all photos <ArrowUpRight size={18} /></Link>
      </div>
      <div className="sc-grid">
        {collections.map(([key, title]) => {
          const cover = photos.find(photo => photo.category === key);
          if (!cover && key === 'puberty') return <Link key={key} className="sc-all" to="/portfolio/all">Full gallery <ArrowUpRight /></Link>;
          return <Link key={key} to={'/portfolio/' + key}>
            <div><img loading="lazy" src={cover?.url || '/Instapage/' + (key === 'puberty' ? 'portrait' : key) + '_hero.png'} alt={cover?.title || title} /></div>
            <h3>{title}<ArrowUpRight size={22} /></h3>
          </Link>;
        })}
      </div>
    </section>
  );
}
