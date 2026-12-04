import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section className="sc-about sc-section" id="about">
      <img loading="lazy" src="/Instapage/photographer_at_work.png" alt="Photographer at work" />
      <div>
        <h2>The <em>studio</em></h2>
        <p>We’re SkyCam, a photography and filmmaking studio in Hosur. We photograph weddings, family celebrations and portraits, combining candid coverage with time set aside for a portrait together.</p>
        <a className="sc-link" href="#contact">Meet us in Hosur <ArrowUpRight size={18} /></a>
      </div>
    </section>
  );
}
