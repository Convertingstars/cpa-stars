import Image from 'next/image';

import CtaBand from '@/components/sections/CtaBand';
import Hero from '@/components/sections/Hero';
import Orbit from '@/components/sections/Orbit';
import Steps from '@/components/sections/Steps';
import ArrowList from '@/components/ui/ArrowList';
import LogoRow from '@/components/ui/LogoRow';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { pageMetadata } from '@/lib/seo';
import s from './services.module.scss';

export const metadata = pageMetadata('/services/');

const HOW = [
  'We have many advertisers and are constantly looking for new ones who post their offers to us, including a description of the product, the desired target action, the amount of payment and a summary of the advertising campaign that should bring them leads.',
  'We have many reliable affiliate webmasters and are constantly looking for new ones who use various channels and sources to attract traffic.',
  'We have Track Box software that helps us fulfil advertisers’ needs depending on their requirements, make clear reports, control the conversion rate, and create conditions to make the leads/traffic flow for both parties.',
  'We conduct constant analytics of the work of all webmasters, find the most effective ways of cooperation for everyone, calculate the optimal payment conditions and determine the most profitable partnership schemes for advertisers.',
];

const TOOLS = [
  { src: '/images/2025/01/Outbrain_logo-1.svg', width: 244, height: 46, alt: 'Outbrain' },
  { src: '/images/2025/01/Meta_Platforms_Inc._logo-1.svg', width: 234, height: 47, alt: 'Meta' },
  { src: '/images/2025/01/Google.svg', width: 307, height: 63, alt: 'Google Ads' },
  { src: '/images/2025/01/Taboola_logo-1.svg', width: 192, height: 47, alt: 'Taboola' },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        seoTitle="Affiliate network for webmasters and advertisers"
        title="Services"
        mobileCenter
        image={{ src: '/images/2025/02/Group-80311-1-1.webp', width: 2412, height: 2356 }}
      />

      <section className={s.financial}>
        {/* on phones the text comes first, then the picture */}
        <div className={`container ${s.split} ${s.reverse}`}>
          <Reveal animation="fadeInLeft">
            <Image
              src="/images/2025/02/Group-80312.webp"
              alt=""
              width={1520}
              height={1644}
              sizes="(max-width: 767px) 90vw, 380px"
              className={s.financialImg}
            />
          </Reveal>
          <Reveal animation="fadeInRight">
            <SectionHeading title="We work with financial services such as:" className={`${s.heading} ${s.narrow}`} />
            <ArrowList
              size="sm"
              items={['Crypto exchanges', 'Financial services providers', 'Financial education', 'EMI/EMD/Banks', 'PSP']}
            />
            <p className={s.note}>
              CPA Stars is a platform that unites webmasters and advertisers to achieve mutually beneficial results for all parties.
            </p>
          </Reveal>
        </div>
      </section>

      <Steps eyebrow="Use cases" title="How Cpa Stars works" items={HOW} />

      <section className={s.tools}>
        <div className="container">
          <SectionHeading title="Tools we use" align="center" className={s.toolsHeading} />
          <LogoRow logos={TOOLS} />
        </div>
      </section>

      <section className={s.advantages} aria-label="Advantages">
        <div className={`container ${s.split}`}>
          <Reveal animation="fadeInLeft">
            <Image
              src="/images/2025/02/Group-80313.webp"
              alt=""
              width={1475}
              height={2012}
              sizes="(max-width: 767px) 90vw, 394px"
              className={s.advImg}
            />
          </Reveal>
          <Reveal animation="fadeInRight">
            <SectionHeading title="Advantages of working with Cpa Stars for Advertisers:" className={s.heading} />
            <ArrowList
              size="sm"
              items={[
                'We provide all the necessary functionality from the technical side.',
                'We provide the required number of leads to develop the advertiser’s business.',
                'We carry out traffic quality control constantly.',
                'We use the top anti-fraud systems.',
                'We can also develop promotional materials, landing pages, websites, and creatives for the advertiser’s projects.',
              ]}
            />
          </Reveal>
        </div>
        <div className={`container ${s.split} ${s.reverse}`}>
          <Reveal animation="fadeInLeft">
            <SectionHeading title="Advantages of working with Cpa Stars for Webmasters:" className={s.heading} />
            <ArrowList
              size="sm"
              items={[
                'We have many offers for different traffic sources and audiences.',
                'We provide tools for advertising campaigns, creatives, landing pages, websites.',
                'You can select multiple offers according to your needs for any time frame and budget.',
                'An integrated tracking system for the business that has just started its way in marketing.',
                'Timely payments, different payment models: RevShare, CPL, CPA, Hybrid.',
                'Referral program with an individual approach.',
              ]}
            />
          </Reveal>
          <Reveal animation="fadeInRight">
            <Image
              src="/images/2025/02/Group-80314.webp"
              alt=""
              width={1475}
              height={2004}
              sizes="(max-width: 767px) 90vw, 394px"
              className={`${s.advImg} ${s.advImgRight}`}
            />
          </Reveal>
        </div>
      </section>

      <Orbit
        eyebrow="Use cases"
        title="Supported traffic sources for webmasters:"
        image={{ src: '/images/2025/02/Group-80316-scaled.webp', width: 2560, height: 1202 }}
        pull={10.6}
        bubbles="traffic"
      />

      <CtaBand
        title="The best traffic for advertisers and the best offers for webmasters!"
        button="Start now"
        popup="use-cases"
      />
    </>
  );
}
