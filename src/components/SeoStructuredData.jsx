import { useEffect } from 'react';
import { contact } from '../data/siteData';
import { useLang } from '../context/LanguageContext';

const SITE_URL = 'https://gazitur.com';
const LOGO_URL = `${SITE_URL}/images/logo/logo.webp`;

const SEO_TEXT = {
  tr: {
    orgDescription:
      "GAZİ TUR, Bursa'da işletmeler için personel taşımacılığı; okullar ve aileler için öğrenci servisi hizmeti sunar.",
    serviceType: 'Personel ve Öğrenci Taşımacılığı',
    serviceDescription:
      "Bursa'da personel servisi ve öğrenci taşımacılığı için güzergâh ve servis planlaması.",
  },
  en: {
    orgDescription:
      'GAZİ TUR provides employee transportation for businesses and student shuttle services for schools and families in Bursa.',
    serviceType: 'Personnel and Student Transportation',
    serviceDescription:
      'Route and shuttle planning for employee and student transportation in Bursa.',
  },
};

/**
 * Google yapılandırılmış veri (JSON-LD) enjeksiyonu.
 * Organization, LocalBusiness ve Service şemalarını ekler.
 */
export default function SeoStructuredData() {
  const { lang } = useLang();
  const txt = SEO_TEXT[lang] || SEO_TEXT.tr;

  useEffect(() => {
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'GAZİ TUR',
      alternateName: 'Gazi Tur',
      url: SITE_URL,
      logo: LOGO_URL,
      description: txt.orgDescription,
      email: contact.email,
      telephone: contact.officePhoneHref.replace('tel:', ''),
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: contact.phoneHref.replace('tel:', ''),
        contactType: 'customer service',
        areaServed: 'TR',
        availableLanguage: ['Turkish', 'English'],
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: contact.addressShort,
        addressLocality: 'Osmangazi',
        addressRegion: 'Bursa',
        postalCode: '16160',
        addressCountry: 'TR',
      },
      sameAs: ['https://www.facebook.com/gaziturbursa/'],
    };

    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}#localbusiness`,
      name: 'GAZİ TUR',
      image: LOGO_URL,
      url: SITE_URL,
      telephone: contact.officePhoneHref.replace('tel:', ''),
      email: contact.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: contact.addressShort,
        addressLocality: 'Osmangazi',
        addressRegion: 'Bursa',
        postalCode: '16160',
        addressCountry: 'TR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 40.239819,
        longitude: 28.973942,
      },
      areaServed: {
        '@type': 'City',
        name: 'Bursa',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    };

    const serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: txt.serviceType,
      provider: {
        '@type': 'Organization',
        name: 'GAZİ TUR',
      },
      areaServed: {
        '@type': 'City',
        name: 'Bursa',
      },
      description: txt.serviceDescription,
      url: `${SITE_URL}/hizmetlerimiz`,
    };

    const injectSchema = (id, data) => {
      let script = document.getElementById(id);
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(data);
    };

    injectSchema('jsonld-organization', orgSchema);
    injectSchema('jsonld-localbusiness', localBusinessSchema);
    injectSchema('jsonld-service', serviceSchema);
  }, [txt]);

  return null;
}
