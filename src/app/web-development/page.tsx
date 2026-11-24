import Image from 'next/image';

import ContactForm from '@/components/forms/ContactForm';
import Hero from '@/components/sections/Hero';
import Orbit from '@/components/sections/Orbit';
import Portfolio from '@/components/sections/Portfolio';
import { Arrow } from '@/components/ui/ArrowList';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { pageMetadata } from '@/lib/seo';
import s from './web-development.module.scss';

export const metadata = pageMetadata('/web-development/');

const SERVICES = [
  {
    title: 'Creation and design of UX / UI interfaces',
    text: 'With the help of creative concepts and website design, we give our clients a powerful tool for sustainable competitive advantage.',
  },
  {
    title: 'Concept creation and web development',
    text: 'We will research your business sphere to develop and create a website that strengthens your brand and attracts customers.',
  },
  {
    title: 'Technical support for web projects',
    text: 'We support all projects during and after delivery at all stages of work. We want to keep clients’ websites running efficiently and help your business grow even after the project is completed.',
  },
];

const WHY_US = [
  {
    title: 'Complex website creation',
    text: 'From the development of technical specifications to the full completion of the website.',
  },
  {
    title: 'We study your business',
    text: 'No template solutions - we have only an individual approach to each business.',
  },
  {
    title: 'We guarantee quality',
    text: 'Our consistency and professionalism will ensure the stability of your website.',
  },
  {
    title: 'We are experienced professionals',
    text: 'Our specialists have extensive experience and always strive to deploy new technologies and unique ideas in each project.',
  },
];

// Same order as the old carousel
const PORTFOLIO = [4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 5].map((n) => ({
  src: `/images/2022/01/portfolio${n}.png`,
  width: 1920,
  height: 937,
  alt: `Website made by CPA Stars, example ${n - 1}`,
}));

export default function WebDevelopmentPage() {
  return (
    <>
      <Hero
        backdrop="web"
        mobileCenter
        seoTitle="Professional web development CPA Stars"
        title={
          <>
            <span>Web</span>
            <span className={s.heroSub}>Development</span>
          </>
        }
        image={{ src: '/images/2025/02/Group-80318-scaled.webp', width: 2560, height: 2342 }}
      />

      <section className={s.intro}>
        <div className={`container ${s.introGrid}`}>
          <Reveal animation="fadeInLeft" className={s.introMedia}>
            <Image
              src="/images/2025/02/3d_rocket_flying_with_handphone_illustration_icon_high_quality.webp"
              alt=""
              width={848}
              height={704}
              sizes="(max-width: 767px) 290px, 312px"
              className={s.introImg}
            />
          </Reveal>
          <Reveal animation="fadeInRight">
            <h2 className={s.introText}>
              Cpa Stars does not just develop websites - we create effective tools for growing your business.
            </h2>
          </Reveal>
        </div>
      </section>

      <Orbit
        eyebrow="Web development"
        title="What do we offer:"
        image={{ src: '/images/2025/02/Group-80317-scaled.webp', width: 2560, height: 1564 }}
        pull={10.75}
        overhang={0.261}
        bubbles="offer"
      />

      <section className={s.services}>
        <div className={`container ${s.servicesGrid}`}>
          <Reveal animation="fadeInLeft" className={s.laptopMedia}>
            <Image
              src="/images/2025/02/3d_rocket_laptop_aset_icon_object_presentation_illustration.webp"
              alt=""
              width={1900}
              height={2220}
              sizes="(max-width: 767px) 50vw, 497px"
              className={s.laptopImg}
            />
          </Reveal>
          <ul className={s.serviceList}>
            {SERVICES.map((item) => (
              <Reveal as="li" animation="fadeInRight" key={item.title}>
                <Arrow className={s.serviceArrow} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Orbit
        eyebrow="Web development"
        title="Why us?"
        image={{ src: '/images/2022/01/why-us-bg.png', width: 2880, height: 1218 }}
        mobileImage={{ src: '/images/2022/01/why-us-bg-mob.png', width: 928, height: 244 }}
        items={WHY_US}
        pull={14.8}
        full
        bubbles="why"
      />

      <Portfolio title="Portfolio" images={PORTFOLIO} />

      <section className={s.contact} id="contact">
        <div className="container">
          <SectionHeading title="Do you want to grow your business?" align="center" className={s.contactHeading} />
          <p className={s.contactLead}>Tell us about your business goals, and we will help you achieve them.</p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
