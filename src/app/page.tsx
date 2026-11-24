import Image from 'next/image';

import ContactForm from '@/components/forms/ContactForm';
import { PopupButton } from '@/components/popup/PopupProvider';
import Hero from '@/components/sections/Hero';
import ArrowList from '@/components/ui/ArrowList';
import FlipCard from '@/components/ui/FlipCard';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import WordRotator from '@/components/ui/WordRotator';
import { pageMetadata } from '@/lib/seo';
import s from './home.module.scss';

export const metadata = pageMetadata('/');

const FEATURES = [
  { img: 'service-1-img', title: 'Exclusive Offers' },
  { img: 'service-2-img', title: 'Best Conversions' },
  { img: 'service-3-img', title: 'Qualified Support' },
  { img: 'service-4-img', title: 'Real-time Reporting' },
  { img: 'service-5-img-1', title: 'Data Security' },
  { img: 'service-6-img', title: 'Custom Targeting' },
  { img: 'service-7-img', title: 'On-Time Payments' },
  { img: 'service-8-img', title: 'Fraud Prevention' },
];

const HOW = [
  { icon: 'Vector1', w: 16, title: 'Advertiser', text: 'An advertiser is a company that wants to promote its product on the Internet and increase sales.' },
  { icon: 'Vector2', w: 15, title: 'Webmaster', text: 'A webmaster is a company or person who can promote the advertiser’s products to their audience and bring clients to him.' },
  { icon: 'Vector3', w: 20, title: 'Cooperation', text: 'Cpa Stars gathers webmasters and advertisers together on the platform and helps them find each other.' },
];

export default function HomePage() {
  return (
    <>
      <Hero
        seoTitle="Affiliate CPA network CPA Stars"
        title={
          <>
            <span>Affiliate</span>
            <span>Platform</span>
          </>
        }
        lead="Grow your business to a large scale"
        image={{ src: '/images/2025/02/Home-hero.webp', width: 1938, height: 1911 }}
      />

      <section className={s.about}>
        <div className={`container ${s.aboutGrid}`}>
          <Reveal animation="fadeInLeft" className={s.aboutText}>
            <SectionHeading
              eyebrow="Global network"
              title="Cpa Stars is a fast-growing affiliate network for effective marketing."
              className={s.aboutHeading}
            />
            <p className={s.body}>
              Our unique platform brings together professionals with many years of experience in affiliate marketing.
              <br />
              We provide the best working and favourable conditions for both webmasters and advertisers.
            </p>
          </Reveal>
          <Reveal animation="fadeInRight" className={s.aboutMedia}>
            <Image src="/images/2025/02/Group-80302.webp" alt="" width={1261} height={1179} sizes="(max-width: 767px) 90vw, 527px" className={s.aboutImg} />
          </Reveal>
        </div>
      </section>

      <section className={s.features} aria-label="Why CPA Stars">
        <ul className={`container ${s.featureGrid}`}>
          {FEATURES.map((f, i) => (
            <li key={f.title}>
              {/* old site: in each row of 4 the left two slide in from the left, the right two from the right */}
              <Reveal animation={i % 4 < 2 ? 'fadeInLeft' : 'fadeInRight'}>
                <Image src={`/images/features/${f.img}.png`} alt="" width={510} height={416} sizes="255px" />
                <h3>{f.title}</h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.how}>
        <div className="container">
          <Reveal animation="fadeIn">
            <SectionHeading eyebrow="Affiliate platform" title="How does it work?" tone="dark" align="center" className={s.howHeading} />
          </Reveal>
          <ul className={s.howGrid}>
            {HOW.map((h) => (
              <li key={h.title}>
                <Reveal animation="fadeInUp">
                  <h3>
                    <Image src={`/images/2022/01/${h.icon}.svg`} alt="" width={h.w} height={20} />
                    {h.title}
                  </h3>
                  <p>{h.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.rotator}>
        <div className="container">
          <h2>
            <span className={s.rotatorLead}>We provide opportunities for long-term</span>
            <span className={s.rotatorWord}>
              <WordRotator words={['partnership', 'development', 'business']} />
            </span>
          </h2>
        </div>
      </section>

      <section className={s.roles} aria-label="Advertisers and webmasters">
        <div className={`container ${s.rolesGrid}`}>
          <FlipCard
            front={{ src: '/images/2025/02/Group-80307-scaled.webp', width: 2560, height: 2158 }}
            color="#EABC85"
            avatar="/images/avatars/advertiser.png"
            title="You are an advertiser"
            text="We have created an affiliate program that we successfully manage and develop for you. With our platform, you can generate additional sales. We are constantly introducing new technologies to conduct effective advertising campaigns and offer advertisers flexible terms of cooperation. You pay money only for the result."
          >
            <PopupButton popup="join">Join</PopupButton>
          </FlipCard>
          <FlipCard
            front={{ src: '/images/2025/02/Group-80308-scaled.webp', width: 2560, height: 2158 }}
            color="#F7ACDB"
            avatar="/images/avatars/webmaster.png"
            title="You are a webmaster"
            text="Regardless of what kind of business you are developing - we can offer an affiliate program that will allow you to realize your goals. Joining our partner network gives you access to a whole ecosystem of sharing experiences globally, wherever you are. Earn more on our platform."
          >
            <PopupButton popup="join">Join</PopupButton>
          </FlipCard>
        </div>
      </section>

      <section className={s.audience}>
        <div className={`container ${s.audienceRow}`}>
          <Reveal animation="fadeInLeft" className={s.audienceMedia}>
            <Image src="/images/2025/02/Group-80309-2.webp" alt="" width={1475} height={2004} sizes="(max-width: 767px) 100vw, 555px" className={s.audienceImg} />
          </Reveal>
          <Reveal animation="fadeInRight">
            <SectionHeading title="For Webmasters" className={s.audienceHeading} />
            <ArrowList
              items={[
                'Providing quality traffic',
                'Analysis and complete testing of the product',
                'Working only with trusted partners',
                'Fast integration by postbacks',
                'Finding the most converting funnels',
                'Individual selection of traffic types',
              ]}
            />
          </Reveal>
        </div>
        <div className={`container ${s.audienceRow}`}>
          <Reveal animation="fadeInLeft">
            <SectionHeading title="For Partners" className={s.audienceHeading} />
            <ArrowList
              items={[
                'Wide range of segments and verticals',
                'Products with foreign GEOs and cross-platform',
                'The most transparent and fast-tracking system',
                'Individual approach to partners',
                'Additional monetization tools',
                'Exclusive offers and products',
              ]}
            />
          </Reveal>
          <Reveal animation="fadeInRight" className={s.audienceMedia}>
            <Image src="/images/2025/02/Group-80310.webp" alt="" width={1475} height={2012} sizes="(max-width: 767px) 100vw, 605px" className={`${s.audienceImg} ${s.audienceImgWide}`} />
          </Reveal>
        </div>
      </section>

      <section className={s.contact} id="contact">
        <div className={`container ${s.contactInner}`}>
          <SectionHeading title="Get in touch with us" align="center" className={s.contactHeading} />
          <ContactForm />
        </div>
      </section>
    </>
  );
}
