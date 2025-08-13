import React from 'react'
import heroSvg from './assets/hero.svg'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h2>Contentful CMS</h2>
          <p>
            I'm baby hot chicken mustache everyday carry, poutine asymmetrical
            DSA DIY PBR&B cronut tilde sus semiotics. Man braid four loko chia
            selfies yr. Lumbersexual pok pok small batch cronut literally vinyl
            leggings hella. Marxism taiyaki truffaut XOXO health goth, small
            batch pop-up unicorn umami dreamcatcher cliche forage praxis. Seitan
            vinyl health goth venmo yes plz four loko palo santo direct trade
            scenester affogato mustache street art iceland banjo.
          </p>
        </div>
        <div className="img-container">
          <img src={heroSvg} alt="woman with the browser" />
        </div>
      </div>
    </section>
  )
}

export default Hero
