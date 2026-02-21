"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import GridItem from "@/components/GridItem";
import SectionHeader from "@/components/SectionHeader";
import WebCard from "@/components/WebCard";
import Modal from "@/components/Modal";
import { FocusCard } from "@/components/ui/focus-cards";
import { galleries } from "@/data/photos";
import { motionData } from "@/data/motion";
import { interfaceData } from "@/data/interface";
import { identityData } from "@/data/identity";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState<{
    type: 'video' | 'image';
    src: string;
    title: string;
    desc?: string; // Optional description
    slides?: string[];
  }>({
    type: 'video',
    src: '',
    title: '',
    desc: '',
    slides: []
  });

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const openModal = (
    type: 'video' | 'image',
    src: string,
    title: string,
    desc: string = "",
    slides: string[] = []
  ) => {
    setModalData({ type, src, title, desc, slides });
    setModalOpen(true);
  };

  return (
    <main className="min-h-screen font-sans selection:bg-black/20 text-black relative">
      <Navbar />
      <Hero />

      {/* Content wrapper - transparent to let wavy background show through */}
      <div className="relative z-10">
        {/* --- Section 01: Motion --- */}
        <section id="motion" className="container-custom section-spacer scroll-mt-24">
          <Reveal>
            <SectionHeader
              number="01 / Motion"
              title="Brand Film & Social Content"
              description="Campaign spots, corporate storytelling, interviews, podcasts, event recaps, and UGC ads. Delivered in platform-ready formats."
            />
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-[var(--grid-gap)] auto-rows-[200px] md:auto-rows-[280px]">
            {motionData.map((item) => (
              <GridItem
                key={item.id}
                className={item.className}
                imgSrc={item.imgSrc}
                title={item.title}
                meta={item.meta}
                icon={item.icon}
                onClick={() => openModal('video', item.youtubeUrl, item.youtubeTitle)}
              />
            ))}
          </div>
        </section>

        {/* --- Section 02: Stills --- */}
        <section id="stills" className="container-custom section-spacer scroll-mt-24">
          <Reveal>
            <SectionHeader
              number="02 / Stills"
              title="Commercial Photography"
              description="Portraits, spaces, products, and event coverage—shot with a consistent look. Fast turnaround for web, social, and print."
            />
          </Reveal>
          {/* Grid of gallery cards */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-6 relative z-10 auto-rows-[280px]" style={{ animation: 'fadeIn 0.6s ease-out' }}>
            {/* Tall: span 3 cols, 2 rows */}
            <FocusCard
              index={0}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-2"
              card={{ title: galleries.portrait.title, src: galleries.portrait.cover, meta: galleries.portrait.meta }}
              onClick={() => openModal('image', galleries.portrait.cover, galleries.portrait.title, galleries.portrait.meta, galleries.portrait.slides)}
            />
            {/* Square Large: span 6 cols, 2 rows */}
            <FocusCard
              index={1}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-6 md:row-span-2"
              card={{ title: galleries.event.title, src: galleries.event.cover, meta: galleries.event.meta }}
              onClick={() => openModal('image', galleries.event.cover, galleries.event.title, galleries.event.meta, galleries.event.slides)}
            />
            {/* Square Medium 1 */}
            <FocusCard
              index={2}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-1"
              card={{ title: galleries.architecture.title, src: galleries.architecture.cover, meta: galleries.architecture.meta }}
              onClick={() => openModal('image', galleries.architecture.cover, galleries.architecture.title, galleries.architecture.meta, galleries.architecture.slides)}
            />
            {/* Square Medium 2 */}
            <FocusCard
              index={3}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-1"
              card={{ title: galleries.product.title, src: galleries.product.cover, meta: galleries.product.meta }}
              onClick={() => openModal('image', galleries.product.cover, galleries.product.title, galleries.product.meta, galleries.product.slides)}
            />

            {/* Wide: span 6 cols, 1 row. Mobile: span 2 (full) to maintain presence */}
            <FocusCard
              index={4}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="col-span-2 md:col-span-6 md:row-span-1"
              card={{ title: galleries.team.title, src: galleries.team.cover, meta: galleries.team.meta }}
              onClick={() => openModal('image', galleries.team.cover, galleries.team.title, galleries.team.meta, galleries.team.slides)}
            />

            {/* Square Medium 3 */}
            <FocusCard
              index={5}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-1"
              card={{ title: galleries.abstract.title, src: galleries.abstract.cover, meta: galleries.abstract.meta }}
              onClick={() => openModal('image', galleries.abstract.cover, galleries.abstract.title, galleries.abstract.meta, galleries.abstract.slides)}
            />
            {/* Square Medium 4 */}
            <FocusCard
              index={6}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-1"
              card={{ title: galleries.light.title, src: galleries.light.cover, meta: galleries.light.meta }}
              onClick={() => openModal('image', galleries.light.cover, galleries.light.title, galleries.light.meta, galleries.light.slides)}
            />
            {/* New Row: 4 Rectangles */}
            <FocusCard
              index={7}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-1"
              card={{ title: galleries.gallery1.title, src: galleries.gallery1.cover, meta: galleries.gallery1.meta }}
              onClick={() => openModal('image', galleries.gallery1.cover, galleries.gallery1.title, galleries.gallery1.meta, galleries.gallery1.slides)}
            />
            <FocusCard
              index={8}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-1"
              card={{ title: galleries.gallery2.title, src: galleries.gallery2.cover, meta: galleries.gallery2.meta }}
              onClick={() => openModal('image', galleries.gallery2.cover, galleries.gallery2.title, galleries.gallery2.meta, galleries.gallery2.slides)}
            />
            <FocusCard
              index={9}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-1"
              card={{ title: galleries.gallery3.title, src: galleries.gallery3.cover, meta: galleries.gallery3.meta }}
              onClick={() => openModal('image', galleries.gallery3.cover, galleries.gallery3.title, galleries.gallery3.meta, galleries.gallery3.slides)}
            />
            <FocusCard
              index={10}
              hovered={hoveredIndex}
              setHovered={setHoveredIndex}
              className="md:col-span-3 md:row-span-1"
              card={{ title: galleries.gallery4.title, src: galleries.gallery4.cover, meta: galleries.gallery4.meta }}
              onClick={() => openModal('image', galleries.gallery4.cover, galleries.gallery4.title, galleries.gallery4.meta, galleries.gallery4.slides)}
            />
          </div>
        </section>


        {/* --- Section 03: Interface --- */}
        <section id="interface" className="section-spacer scroll-mt-24 overflow-hidden">
          <Reveal>
            <div className="container-custom">
              <SectionHeader
                number="03 / Interface"
                title="Web & UX Design"
                description="Figma-first UX and responsive UI, built for clarity and conversion. WordPress, Shopify, or custom builds—designed to scale."
              />
            </div>
          </Reveal>

          {/* Infinite Scroll Container */}
          <div className="relative w-full overflow-hidden mask-gradient-x">
            <div className="flex gap-[var(--grid-gap)] w-max animate-scroll px-10">
              {/* Original Items */}
              {interfaceData.map((item, i) => (
                <div key={`web-original-${i}`} className="w-[85vw] max-w-[400px] md:w-[500px] shrink-0">
                  <WebCard
                    title={item.title}
                    sub={item.sub}
                    mainUrl={item.url}
                    thumbs={item.thumbs}
                  />
                </div>
              ))}

              {/* Duplicate for Loop */}
              {interfaceData.map((item, i) => (
                <div key={`web-duplicate-${i}`} className="w-[85vw] max-w-[400px] md:w-[500px] shrink-0">
                  <WebCard
                    title={item.title}
                    sub={item.sub}
                    mainUrl={item.url}
                    thumbs={item.thumbs}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Section 04: Identity --- */}
        <section id="identity" className="container-custom section-spacer scroll-mt-24">
          <Reveal>
            <SectionHeader
              number="04 / Identity"
              title="Brand Identity Systems"
              description="Logos, guidelines, and collateral that stay consistent across every touchpoint. Templates and production-ready files for real-world teams."
            />
          </Reveal>

          <Reveal className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--grid-gap)]">
            {identityData.map((item, i) => (
              <WebCard
                key={`identity-${i}`}
                title={item.title}
                aspectRatio={item.aspectRatio}
                thumbs={item.thumbs}
              />
            ))}
          </Reveal>
        </section>

        <Footer />
      </div>{/* End content wrapper */}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalData.title}
        desc={modalData.desc || ""}
        type={modalData.type}
        src={modalData.src}
        slides={modalData.slides}
      />
    </main>
  );
}
