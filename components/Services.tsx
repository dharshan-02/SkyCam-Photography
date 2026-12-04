import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { premiumPackages, standaloneServices } from '../data/packages';

function quote(name: string) {
  return 'https://wa.me/918667518859?text=' + encodeURIComponent('Hello SkyCam, could I get a quote for ' + name + '?');
}

export default function Services() {
  return (
    <section id="services" className="sc-section">
      <h2>Wedding <em>packages</em></h2>
      <div className="sc-grid sc-tiers">
        {premiumPackages.map(pkg =>
          <article key={pkg.id}>
            <span className="sc-label">{pkg.name}</span>
            <h3>{pkg.subtitle}</h3>
            <p>{pkg.description}</p>
            <ul>{pkg.features.map(item => <li key={item}>{item}</li>)}</ul>
            <Link className="sc-link" to={'/service/' + pkg.id}>Package details <ArrowUpRight size={17} /></Link>
            <a className="sc-button" href={quote(pkg.name + ' package')}>Request a quote <ArrowUpRight size={17} /></a>
          </article>
        )}
      </div>
      <h3>Individual services</h3>
      {standaloneServices.map(service =>
        <details key={service.id}>
          <summary>{service.title}<Plus size={20} /></summary>
          <p>{service.description}</p>
          {service.startingPrice && <p>From {service.startingPrice}</p>}
          <ul>{service.features.map(item => <li key={item}>{item}</li>)}</ul>
          {service.id === 'drone-videography' &&
            <Link className="sc-link" to="/drone-videography">Explore drone films <ArrowUpRight size={17} /></Link>}
          <a className="sc-link" href={quote(service.title)}>Ask on WhatsApp <ArrowUpRight size={17} /></a>
        </details>
      )}
    </section>
  );
}
