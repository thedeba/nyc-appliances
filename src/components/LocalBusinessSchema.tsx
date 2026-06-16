import React from 'react';
import businessRaw from '@data/business.json';
import { BusinessSettings } from '@/types';

interface SchemaProps {
  url: string;
  title: string;
  description: string;
  serviceName?: string;
  boroughName?: string;
  brandName?: string;
  faqs?: { question: string; answer: string; }[];
  business?: BusinessSettings;
}

export default function LocalBusinessSchema({
  url,
  description,
  serviceName,
  boroughName,
  brandName,
  faqs,
  business: businessProp,
}: SchemaProps) {
  const business = businessProp || (businessRaw as BusinessSettings);
  const businessName = business.name;
  const telephone = business.phone;
  const logo = 'https://emergencyappliancerepairnyc.com/logo.png'; // Mock URL for schema completeness
  const absoluteUrl = `https://emergencyappliancerepairnyc.com${url}`;

  // 1. Core LocalBusiness Schema
  const localBusinessSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': 'https://emergencyappliancerepairnyc.com/#localbusiness',
    'name': businessName,
    'alternateName': 'Emergency Appliance Repair New York City',
    'url': 'https://emergencyappliancerepairnyc.com',
    'logo': logo,
    'image': 'https://emergencyappliancerepairnyc.com/hero-bg.jpg',
    'telephone': telephone,
    'priceRange': '$$',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': business.streetAddress,
      'addressLocality': business.addressLocality,
      'addressRegion': business.addressRegion,
      'postalCode': business.postalCode,
      'addressCountry': 'US',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': business.latitude,
      'longitude': business.longitude,
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        'opens': '00:00',
        'closes': '23:59',
      }
    ],
    'areaServed': [
      {
        '@type': 'AdministrativeArea',
        'name': 'Manhattan',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Brooklyn',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Queens',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Bronx',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Staten Island',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'New York City',
      }
    ]
  };

  // 2. Specific Service Schema
  let serviceSchema = null;
  if (serviceName) {
    serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': `${serviceName} Repair Service`,
      'serviceType': `${serviceName} Repair`,
      'provider': {
        '@type': 'LocalBusiness',
        'name': businessName,
        'telephone': telephone,
      },
      'areaServed': boroughName ? {
        '@type': 'AdministrativeArea',
        'name': `${boroughName}, NY`,
      } : {
        '@type': 'AdministrativeArea',
        'name': 'New York City, NY',
      },
      'description': description,
    };
  }

  // 3. BreadcrumbList Schema
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      'position': 1,
      'name': 'Home',
      'item': 'https://emergencyappliancerepairnyc.com',
    }
  ];

  if (serviceName && !boroughName && !brandName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      'position': 2,
      'name': serviceName,
      'item': absoluteUrl,
    });
  } else if (boroughName && !serviceName && !brandName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      'position': 2,
      'name': boroughName,
      'item': absoluteUrl,
    });
  } else if (brandName && !serviceName && !boroughName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      'position': 2,
      'name': brandName,
      'item': absoluteUrl,
    });
  } else if (serviceName && boroughName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      'position': 2,
      'name': serviceName,
      'item': `https://emergencyappliancerepairnyc.com/services/${serviceName.toLowerCase().replace(/\s+/g, '-')}`,
    });
    breadcrumbItems.push({
      '@type': 'ListItem',
      'position': 3,
      'name': `${serviceName} in ${boroughName}`,
      'item': absoluteUrl,
    });
  }

  const breadcrumbListSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': breadcrumbItems,
  };

  // 4. FAQ Schema
  let faqSchema = null;
  if (faqs && faqs.length > 0) {
    faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faqs.map(faq => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': faq.answer,
        }
      }))
    };
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {serviceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
export type { SchemaProps };
