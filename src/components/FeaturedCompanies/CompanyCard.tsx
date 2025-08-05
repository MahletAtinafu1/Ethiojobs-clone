'use client';

import Image from 'next/image';
import { FC } from 'react';

interface CompanyCardProps {
  id: number;
  name: string;
  logo: string;
  jobs: number;
  location: string;
  description?: string;
}

const CompanyCard: FC<CompanyCardProps> = ({
  id,
  name,
  logo,
  jobs,
  location,
  description,
}) => {
  const isOxfam = name.toLowerCase() === 'oxfam';

  return (
    <div
      className="bg-white shadow-md p-5 rounded-[16px] flex flex-col items-center justify-between"
      style={{ width: '280px', height: '340px' }} 
    >
      <div
        className="relative mb-3"
        style={{ width: '180px', height: '180px' }}  
      >
        <Image
          src={logo}
          alt={`${name} logo`}
          fill
          className="object-contain"
        />
      </div>
      <div className="text-center">
        <h3 className="font-semibold mb-1 text-xl">{name}</h3>
        <p className="text-gray-600 text-xs flex items-center justify-center gap-1 mb-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3 h-3 text-gray-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
          </svg>
          {location}
        </p>

        {isOxfam && description && (
          <p
            className="text-gray-600 text-xs mt-1"
            style={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '12px',
              lineHeight: '1.1rem',
              textAlign: 'center',
            }}
          >
            {description}
          </p>
        )}
      </div>
      <div className="mt-3">
        <button
          style={{ backgroundColor: '#4BBC88' }}
          className="text-white text-xs px-4 py-1.5 rounded-full hover:bg-[#3aa073] transition"
        >
          View Jobs ({jobs})
        </button>
      </div>
    </div>
  );
};

export default CompanyCard;
