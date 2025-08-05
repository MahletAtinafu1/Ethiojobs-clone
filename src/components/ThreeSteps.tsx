'use client';

import React from 'react';
import Image from 'next/image';
interface Step {
  title: string;
  description: string;
  icon: string;
}

const steps: Step[] = [
  {
    title: 'REGISTER WITH US',
    description: 'Apply for Jobs From Anywhere',
    icon: '/icons/icon1.ico',
  },
  {
    title: 'ADD YOUR CV',
    description:
      'Create CV Using Our CV Builder\nCreate Your Profile and Be Discovered',
    icon: '/icons/icon2.ico',
  },
  {
    title: 'CREATE EMAIL ALERT',
    description:
      'Set Up Job Alerts, Get Right\nJobs. Create Alert For Your Job Searches',
    icon: '/icons/icon3.ico',
  },
];

const ThreeSteps: React.FC = (): JSX.Element => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 w-full overflow-hidden">
          <h2
            className="text-[27px] font-[600] uppercase whitespace-nowrap overflow-hidden text-ellipsis px-4 inline-block max-w-full"
            style={{
              fontFamily: 'Inter, sans-serif',
              lineHeight: '113%',
              color: 'hsla(228, 40%, 22%, 1)', 
            }}
          >
            Be Discovered in 3 simple steps
          </h2>
        </div>
        <div className="relative flex flex-col md:flex-row items-center justify-center">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center text-center z-10 bg-white px-4">
                <div className="w-20 h-20 mb-6 flex items-center justify-center">
                  <Image
                    src={step.icon}
                    alt={step.title}
                    width={80}
                    height={80}
                    className="object-contain w-full h-full"
                  />
                </div>
                <div className="max-w-[280px]">
                  <h3 className="font-sans text-lg font-semibold leading-none mb-4 text-black uppercase whitespace-nowrap overflow-hidden text-ellipsis">
                    {step.title}
                  </h3>
                  <p className="font-sans text-lg font-light leading-[100%] text-black whitespace-pre-line">
                    {step.description}
                  </p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div
                  className="hidden md:flex items-center mx-2"
                  style={{
                    width: '274.95px',
                    height: '45.98px',
                    opacity: 0.6,
                  }}
                >
                  <Image
                    src="/icons/image.png"
                    alt="arrow"
                    width={275}
                    height={46}
                    className="object-contain w-full h-full"
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreeSteps;
