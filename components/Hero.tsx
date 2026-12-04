import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, MapPin, Play, X } from 'lucide-react';

const slides = [
  { key: 'couple', title: 'Couples', alt: 'A couple in wedding attire on a hillside at sunset' },
  { key: 'wedding', title: 'Weddings', alt: 'A bride and groom exchanging garlands beneath a floral canopy' },
  { key: 'portrait', title: 'Portraits', alt: 'Family portrait in a sunlit garden' }
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const reel = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const slide = slides[index];
  const move = (step: number) => setIndex(i => (i + step + slides.length) % slides.length);

  return (
    <section id="home" className="sc-hero">
      <div className="sc-intro">
        <div className="sc-label"><MapPin size={15} /> Hosur, Tamil Nadu</div>
        <h1>A love story,<br /><em>in every frame.</em></h1>
        <p>Wedding photography, films and family portraits by SkyCam, from the first ceremony to the quiet moments in between.</p>
        <div className="sc-actions">
          <a className="sc-button" href="#portfolio">Explore portfolio <ArrowUpRight size={19} /></a>
          <button className="sc-play" onClick={() => {
            reel.current?.showModal();
            video.current?.play().catch(() => {});
          }}><Play size={36} /> Watch film</button>
        </div>
        <a className="sc-scroll sc-label" href="#portfolio"><ArrowDown size={18} /> Scroll to explore</a>
      </div>
      <div className="sc-cover" aria-label="Featured collections">
        <img key={slide.key} src={'/Instapage/' + slide.key + '_hero.png'} alt={slide.alt} />
        <div className="sc-controls">
          <div aria-live="polite" className="sc-caption">
            <span>0{index + 1} <i /> 0{slides.length}</span>
            <Link to={'/portfolio/' + slide.key}>{slide.title} <ArrowUpRight size={20} /></Link>
          </div>
          <button aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
          <button aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
      <dialog className="sc-film" aria-label="Wedding film" ref={reel} onClose={() => video.current?.pause()}>
        <button aria-label="Close film" onClick={() => reel.current?.close()}><X /></button>
        {failed ? <p>The film is unavailable. <a href="https://www.instagram.com/skycamphotography01/">Visit SkyCam on Instagram ↗</a></p> :
          <video ref={video} preload="none" playsInline controls onError={() => setFailed(true)}
            src="https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-walk-around-a-fountain-in-a-park-on-42407-large.mp4" />}
      </dialog>
    </section>
  );
}
