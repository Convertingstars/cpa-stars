import ContactPageForm from '@/components/forms/ContactPageForm';
import Hero from '@/components/sections/Hero';
import { pageMetadata } from '@/lib/seo';
import s from './contact.module.scss';

export const metadata = pageMetadata('/contact-us/');

const EMAIL = 'info@cpa-stars.com';

export default function ContactPage() {
  return (
    <>
      <Hero title="Contact Cpa Stars" size="lg" center backdrop="contact" />

      <section className={s.request}>
        <div className="container">
          <h2 className={s.heading}>Send your request</h2>
          <ContactPageForm />
        </div>
      </section>

      <section className={s.direct}>
        <div className={`container ${s.directGrid}`}>
          <div className={s.block}>
            <h2 className={s.heading}>Contact us directly</h2>
            <a href={`mailto:${EMAIL}`} className={`${s.pill} ${s.mail}`}>
              <svg className={s.icon} viewBox="0 0 50 50" width="50" height="50" aria-hidden="true">
                <circle cx="25" cy="25" r="23.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="17" width="22" height="16" rx="3" fill="currentColor" />
                <path d="M15.5 19.5 25 26l9.5-6.5" fill="none" stroke="#ad5fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{EMAIL}</span>
            </a>
          </div>
          <div className={s.block}>
            <h2 className={s.heading}>Our address</h2>
            <address className={`${s.pill} ${s.address}`}>71 Aldwych, London, WC2B 4HN, United Kingdom</address>
          </div>
        </div>
      </section>
    </>
  );
}
