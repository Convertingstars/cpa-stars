import Image from 'next/image';

import RegistrationForm from '@/components/forms/RegistrationForm';
import Hero from '@/components/sections/Hero';
import { pageMetadata } from '@/lib/seo';
import s from './registration.module.scss';

export const metadata = pageMetadata('/registration/');

export default function RegistrationPage() {
  return (
    <>
      <Hero
        title={
          <>
            <span className={s.nowrap}>Register Your</span>
            <span>Account</span>
          </>
        }
        lead="with CPA Stars"
        leadStyle="italic"
        image={{ src: '/images/2025/02/Group-80322-scaled.webp', width: 2560, height: 2560 }}
      >
        <Image src="/images/2025/01/Arrow-26.svg" alt="" width={8} height={141} className={s.arrow} />
      </Hero>

      <section className={s.register}>
        <div className="container">
          <h2 className={s.heading}>Get Started with CPA Stars</h2>
          <RegistrationForm />
        </div>
      </section>
    </>
  );
}
