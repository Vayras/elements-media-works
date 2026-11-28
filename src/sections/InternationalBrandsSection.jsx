import { useRef } from "react";
import { launchBrands, partnerBrands } from "../data/brands.js";
import { useInView } from "../hooks/useViewport.js";

function LogoMarquee({ logos, direction = "left", duration, label, tone, paused }) {
  const containerRef = useRef(null);
  const isVisible = useInView(containerRef, "200px 0px");
  const isPaused = paused || !isVisible;

  return (
    <div
      ref={containerRef}
      className={`ds-marquee ds-marquee--${direction} ds-marquee--${tone}${isPaused ? " is-paused" : ""}`}
      style={{ "--ds-marquee-duration": `${duration}s` }}
    >
      <div className="ds-marquee__track">
        {[0, 1].map((copy) => (
          <ul
            className="ds-marquee__group"
            aria-label={copy === 0 ? label : undefined}
            aria-hidden={copy === 1 ? true : undefined}
            key={copy}
          >
            {logos.map((logo) => (
              <li className="ds-marquee__item" key={`${logo.name}-${copy}`}>
                <img
                  className={logo.isWhite ? "is-white" : undefined}
                  src={logo.src}
                  alt={copy === 0 ? logo.name : ""}
                  decoding="async"
                  fetchPriority="low"
                  style={{
                    "--logo-k": (1 / Math.sqrt(logo.ratio || 1)).toFixed(3),
                    aspectRatio: logo.ratio || undefined,
                  }}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function InternationalBrandsSection({ paused = false }) {
  return (
    <section className="ds-clients" id="international-brands" aria-labelledby="clientsTitle">
      <div className="ds-wrap ds-grid ds-clients__head">
        <div className="ds-clients__intro">
          <p className="ds-label ds-clients__label">
            <span>03</span>
            <span>Clients</span>
          </p>
          <h2 className="ds-h2" id="clientsTitle">
            We help international brands launch in India.
          </h2>
        </div>
        <p className="ds-lede ds-clients__lede">
          Strategy, content, creators, events and cultural moments that make global names feel native to Indian audiences.
        </p>
      </div>

      <div className="ds-wrap ds-clients__row-head">
        <h3>Global launches</h3>
      </div>
      <LogoMarquee
        logos={launchBrands}
        direction="left"
        duration={60}
        label="International brands launched in India"
        tone="light"
        paused={paused}
      />

      <div className="ds-clients__band">
        <div className="ds-wrap ds-clients__row-head ds-clients__row-head--dark">
          <h3>And won the trust of many…</h3>
        </div>
        <LogoMarquee
          logos={partnerBrands}
          direction="right"
          duration={220}
          label="Brands we have worked with"
          tone="dark"
          paused={paused}
        />
      </div>
    </section>
  );
}

export default InternationalBrandsSection;
