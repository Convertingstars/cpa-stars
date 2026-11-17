'use client';

import Image from 'next/image';
import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

import styles from './Portfolio.module.scss';

export type PortfolioImage = { src: string; width: number; height: number; alt: string };

// Centered looping carousel of site screenshots: the active slide is big, its neighbours are small.
export default function Portfolio({ title, images }: { title: string; images: PortfolioImage[] }) {
  return (
    <section className={styles.portfolio}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        <Swiper
          className={styles.swiper}
          modules={[Autoplay, A11y]}
          loop
          centeredSlides
          slidesPerView={1}
          speed={300}
          autoplay={{ delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: false }}
          breakpoints={{ 768: { slidesPerView: 3 } }}
        >
          {images.map((img) => (
            <SwiperSlide key={img.src} className={styles.slide}>
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(max-width: 767px) 90vw, 450px"
                className={styles.image}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
