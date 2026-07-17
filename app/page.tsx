"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { assets, lifecycle, metrics, productFeatures, useCases } from "./content";

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.35 }, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } };

function SceneImage({ src, alt, priority = false, className = "" }: { src: string; alt: string; priority?: boolean; className?: string }) {
  return <Image className={`scene-image ${className}`} src={src} alt={alt} fill priority={priority} sizes="(max-width: 900px) 100vw, 100vw" />;
}

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p>; }

function Chapter({ index, title, children, className = "" }: { index: string; title?: string; children: React.ReactNode; className?: string }) {
  return <section className={`chapter ${className}`} aria-labelledby={title ? `chapter-${index}` : undefined}>
    <div className="chapter-index">{index}</div>{title && <h2 className="sr-only" id={`chapter-${index}`}>{title}</h2>}{children}
  </section>;
}

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".parallax").forEach((element) => {
        gsap.to(element, { yPercent: -10, ease: "none", scrollTrigger: { trigger: element.parentElement, scrub: 1.2 } });
      });
      gsap.utils.toArray<HTMLElement>(".zoom-stage").forEach((element) => {
        gsap.fromTo(element, { scale: 1.04 }, { scale: 1.36, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
      gsap.utils.toArray<HTMLElement>(".metric-grid article").forEach((element) => {
        gsap.fromTo(element, { scale: 0.82, opacity: 0.25 }, { scale: 1, opacity: 1, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", end: "top 42%", scrub: 0.65 } });
      });
      const count = document.querySelector<HTMLElement>(".count");
      if (count) gsap.fromTo(count, { letterSpacing: "0.18em", opacity: 0.18, x: -40 }, { letterSpacing: "-0.05em", opacity: 1, x: 0, ease: "power3.out", scrollTrigger: { trigger: ".journey", start: "top 65%", end: "center center", scrub: 0.8 } });
      const statement = document.querySelector<HTMLElement>(".statement h2");
      if (statement) gsap.fromTo(statement, { y: 48, filter: "blur(12px)" }, { y: 0, filter: "blur(0px)", ease: "power3.out", scrollTrigger: { trigger: ".statement", start: "top 72%", end: "center center", scrub: 0.65 } });
      const rail = document.querySelector<HTMLElement>(".lifestyle-rail");
      if (rail && window.innerWidth > 900) gsap.to(rail, { x: () => -(rail.scrollWidth - window.innerWidth + 80), ease: "none", scrollTrigger: { trigger: ".lifestyle", start: "top top", end: () => `+=${rail.scrollWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
    }, root);
    return () => { ctx.revert(); lenis.destroy(); };
  }, [reduceMotion]);

  return <main ref={root}>
    <div className="progress" aria-hidden="true"><i /></div>
    <header className="site-mark"><span className="mark-dot" />CanTux<sup>™</sup></header>

    <Chapter index="01" title="The ordinary can" className="hero chapter-light">
      <motion.div className="hero-copy" {...reveal}><Eyebrow>An ordinary object</Eyebrow><h1>Every year, billions of people drink from this.</h1></motion.div>
      <div className="hero-product parallax"><SceneImage src={assets.everyYear} alt="A standard beverage can among billions" priority /></div>
      <span className="scroll-cue">Scroll to enter</span>
    </Chapter>

    <Chapter index="02" title="A surface with a journey" className="lifecycle chapter-dark">
      <div className="lifecycle-visual zoom-stage"><SceneImage src={assets.oneSurface} alt="The journey of a can from manufacturing to the refrigerator" /></div>
      <div className="lifecycle-copy"><Eyebrow>The journey</Eyebrow><h2>One surface.<br />Many moments.</h2><ol>{lifecycle.map((item) => <li key={item}>{item}<span>↓</span></li>)}</ol></div>
    </Chapter>

    <Chapter index="03" title="A moment to consider" className="question chapter-light"><motion.h2 {...reveal}>What touched it<br />before you did?</motion.h2><p>—</p></Chapter>

    <Chapter index="04" title="A signal in the data" className="evidence chapter-dark">
      <motion.div {...reveal}><Eyebrow>Illustrative signals</Eyebrow><h2>A changing expectation.</h2></motion.div>
      <div className="metric-grid">{metrics.map((metric, index) => <motion.article key={metric.value} {...reveal} transition={{ ...reveal.transition, delay: index * 0.08 }}><strong>{metric.value}</strong><p>{metric.label}</p></motion.article>)}</div>
    </Chapter>

    <Chapter index="05" title="The missed evolution" className="statement chapter-light"><motion.h2 {...reveal}>The can evolved.<br /><em>The drinking experience didn’t.</em></motion.h2></Chapter>

    <Chapter index="06" title="CanTux revealed" className="reveal-product chapter-dark">
      <div className="reveal-image parallax"><SceneImage src={assets.cantuxReveal} alt="CanTux protected can" /></div>
      <motion.div className="reveal-word" {...reveal}>CanTux<sup>™</sup></motion.div><span className="reflection" />
    </Chapter>

    <Chapter index="07" title="Made for the small details" className="materials chapter-light">
      <div className="materials-image zoom-stage"><SceneImage src={assets.heroMacro} alt="CanTux cap in material detail" /></div>
      <div className="materials-copy"><Eyebrow>Quiet engineering</Eyebrow><h2>Designed to disappear.<br />Built to perform.</h2>{productFeatures.map((feature) => <article key={feature.number}><span>{feature.number}</span><div><h3>{feature.title}</h3><p>{feature.text}</p></div></article>)}</div>
    </Chapter>

    <Chapter index="08" title="The difference is simple" className="compare chapter-dark">
      <motion.div {...reveal}><Eyebrow>A better surface</Eyebrow><h2>The difference<br />is simple.</h2></motion.div>
      <div className="compare-card"><article className="compare-side"><SceneImage src={assets.withoutCanTux} alt="Open can without CanTux protection" /><div><p>Without CanTux</p><strong>An exposed surface.<br />No barrier from dust,<br />touch, or the day.</strong></div></article><article className="compare-side compare-side-protected"><SceneImage src={assets.withCanTux} alt="Protected can with CanTux" /><div><p>With CanTux</p><strong>A protected surface.<br />A clean close.<br />Ready to move.</strong></div></article></div>
    </Chapter>

    <Chapter index="09" title="The opening sequence" className="sequence chapter-light"><Eyebrow>A new ritual</Eyebrow><h2>Open. Sip.<br />Close the loop.</h2><div className="sequence-image zoom-stage"><SceneImage src={assets.openSipClose} alt="CanTux opening, sipping, and resealing sequence" /></div><div className="sequence-track">{["Factory sealed", "Cap removed", "Can opened", "Drink", "Resealed"].map((step, index) => <motion.div {...reveal} transition={{ ...reveal.transition, delay: index * .1 }} key={step}><span>0{index + 1}</span><b>{step}</b></motion.div>)}</div></Chapter>

    <Chapter index="10" title="Where life takes it" className="lifestyle chapter-dark"><div className="lifestyle-intro"><Eyebrow>Designed for movement</Eyebrow><h2>Wherever the day goes.</h2></div><div className="lifestyle-rail">{useCases.map((item) => <article key={item.label}><div><SceneImage src={item.image} alt={`CanTux in ${item.label.toLowerCase()}`} /></div><span>{item.label}</span></article>)}</div></Chapter>

    <Chapter index="11" title="Engineering from the edge in" className="engineering chapter-light"><div className="blueprint"><span className="component cap">01 / Protective shell</span><span className="component seal">02 / Flexible seal</span><span className="component rim">03 / Pressure rim</span><div className="exploded-cap">CanTux</div><div className="exploded-ring" /><div className="exploded-can" /></div><div className="engineering-copy"><Eyebrow>Engineering</Eyebrow><h2>A considered fit.</h2><p>Every layer has one job: protect the moment between open and sip.</p></div></Chapter>

    <Chapter index="12" title="The industrial design journey" className="journey chapter-dark"><div><Eyebrow>Industrial design journey</Eyebrow><h2>Twenty ideas.<br />One answer.</h2><p>A focused exploration of proportion, grip, edge, and closure.</p></div><div className="concept-board"><SceneImage src={assets.designSheet} alt="CanTux design exploration board" /><span className="count">20 <i>→</i> 15 <i>→</i> 10 <i>→</i> 5 <i>→</i> <b>1</b></span></div></Chapter>

    <Chapter index="13" title="Why now" className="why-now chapter-light"><Eyebrow>Why now</Eyebrow><h2>The world<br />changed.</h2><div className="why-image"><SceneImage src={assets.worldChanged} alt="A timeline of changing consumer expectations" /></div><div className="timeline">{["Pre-2020", "COVID", "Post-COVID", "2030"].map((label, index) => <div key={label}><span>0{index + 1}</span><b>{label}</b><p>{["Convenience", "Awareness", "Wellness", "Expectation"][index]}</p></div>)}</div></Chapter>

    <Chapter index="14" title="The wider effect" className="impact chapter-dark"><Eyebrow>Business impact</Eyebrow><h2>Small on a can.<br />Meaningful across a system.</h2><div className="impact-image"><SceneImage src={assets.businessImpact} alt="CanTux impact across manufacturers, retailers, consumers, and brands" /></div><div className="impact-grid">{["Manufacturers", "Retailers", "Consumers", "Brands"].map((item, index) => <motion.article key={item} {...reveal} transition={{ ...reveal.transition, delay: index * .1 }}><span>0{index + 1}</span><h3>{item}</h3><p>{["A differentiated packaging moment.", "A cleaner shelf-level signal.", "More control after opening.", "A more considered experience."][index]}</p></motion.article>)}</div></Chapter>

    <Chapter index="15" title="The next prototype" className="vision chapter-light"><div className="vision-image"><SceneImage src={assets.retail} alt="CanTux imagined in retail" /></div><div className="vision-copy"><Eyebrow>Round two</Eyebrow><h2>Proof comes<br />next.</h2>{["Manufacturing study", "Consumer testing", "Pilot launch", "Learning loop"].map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}</div></Chapter>

    <Chapter index="16" title="Behind the AI" className="ai chapter-dark"><Eyebrow>Behind the AI</Eyebrow><h2>A collaborator<br />in the process.</h2><div className="ai-image"><SceneImage src={assets.aiCollaborator} alt="The CanTux AI design collaboration process" /></div><div className="journal"><article><span>01</span><b>Original prompt</b><p>Explore an ultra-thin protective can cap.</p></article><article><span>02</span><b>AI output</b><p>Hundreds of directions, quickly made visible.</p></article><article><span>03</span><b>Iteration</b><p>Human judgement narrows what matters.</p></article><article><span>04</span><b>Final design</b><p>A clear idea, refined into CanTux.</p></article></div></Chapter>

    <Chapter index="17" title="The cleanest sip" className="final chapter-light"><div className="final-product parallax"><SceneImage src={assets.blueCap} alt="CanTux final product" /></div><motion.div {...reveal}><Eyebrow>CanTux™</Eyebrow><h2>The smallest change.<br />The cleanest sip.</h2></motion.div><p className="final-note">A packaging thought experiment, 2026.</p></Chapter>
  </main>;
}
