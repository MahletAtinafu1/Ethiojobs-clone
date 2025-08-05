 'use client';

import React from 'react';
import Image from 'next/image';
import Marquee from 'react-fast-marquee';

const logos = [
  { id: 1, src: '/images/image3.png', alt: 'company1' },
  { id: 2, src: '/images/image4.png', alt: 'company2' },
  { id: 3, src: '/images/image5.png', alt: 'company3' },
  { id: 4, src: '/images/image6.png', alt: 'company4' },
  { id: 5, src: '/images/image7.png', alt: 'company5' },
  { id: 6, src: '/images/image8.png', alt: 'company6' },
];

export default function TrustedCompanies() {
  return (
    <div className="bg-white py-8">
      <Marquee
        gradient={false}
        speed={50}
        className="overflow-hidden"
      >
        {logos.map((logo) => (
          <div
            key={logo.id}
            className="flex items-center justify-center mx-8 w-40 h-20 bg-white rounded-lg"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={120}
              height={60}
              objectFit="contain"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
}
