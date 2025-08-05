'use client';

import CompanyCard from './CompanyCard';
import { featuredCompanies } from '../../utils/constants';

export default function FeaturedCompanies() {
  return (
    <section
      className="px-6 py-16 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #47B192 0%, #387DC5 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12 text-white">
          <h2 className="text-3xl font-bold tracking-wide">Featured Companies</h2>
          <a
            href="#"
            className="text-base hover:underline flex items-center gap-1"
          >
            All companies &rarr;
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {featuredCompanies.map((company) => (
            <CompanyCard
              key={company.id}
              id={company.id}
              name={company.name}
              logo={company.logo}
              jobs={company.jobs}
              location={company.location}
              description={company.description}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-10 gap-2">
        <div className="w-[84px] h-[9px] rounded-full bg-[#78CDA6]" />
        <div className="w-[8px] h-[8px] rounded-full bg-[#CDEADD]" />
        <div className="w-[8px] h-[8px] rounded-full bg-[#CDEADD]" />
      </div>
    </section>
  );
}
