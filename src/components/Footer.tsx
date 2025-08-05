 'use client';

import React from 'react';
import Link from 'next/link';
import {
  FaTelegram,
  FaLinkedin,
  FaTiktok,
  FaFacebook,
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa';

const Footer: React.FC = (): JSX.Element => {
  return (
    <footer
      className="py-12 relative"
      style={{ backgroundColor: '#4BBC88', fontFamily: 'Inter, sans-serif' }}
    >
      <div className="absolute inset-0 w-full h-full" />

      <div className="relative container mx-auto px-4 z-10">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
            <div>
              <h4 className="mb-4 font-medium text-lg">FAQs</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#">How to Register?</Link></li>
                <li><Link href="#">How to apply For a job?</Link></li>
                <li><Link href="#">How do I reset my password?</Link></li>
                <li><Link href="#">How do I edit my CV in the Ethiojobs Account?</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-medium text-lg">Job - Seekers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#">Find Jobs</Link></li>
                <li><Link href="#">Register</Link></li>
                <li><Link href="#">Post CVs</Link></li>
                <li><Link href="#">Job Alerts</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-medium text-lg">Employers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#">Login</Link></li>
                <li><Link href="#">Register</Link></li>
                <li><Link href="#">Post Jobs</Link></li>
                <li><Link href="#">Services</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-medium text-lg">Contact us</h4>
              <address className="not-italic space-y-2 text-sm">
                <p>Meskel Flower Road, Behind Nazra Hotel.</p>
                <p>Addis Ababa, Ethiopia</p>
                <p>+251-929-93-95-94 | +251-924-91-08-47</p>
                <p>info@ethiojobs.net</p>
              </address>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end w-full md:w-1/3 text-white">
            <h3
              className="text-white mb-4 text-right"
              style={{
                fontFamily: 'Inter',
                fontWeight: 500,
                fontSize: '20px',
                lineHeight: '162%',
                letterSpacing: '0px',
              }}
            >
              Subscribe to updates from ethiojobs
            </h3>
            <label className="w-full flex flex-col gap-3 items-end">
              <input
                type="email"
                placeholder="Your email"
                className="text-sm text-black focus:outline-none w-full"
                style={{
                  backgroundColor: 'white',
                  width: '355.22px',
                  height: '50.93px',
                  borderRadius: '40px',
                  paddingLeft: '20px',
                }}
              />
              <button
                type="button"
                className="text-white font-medium transition hover:opacity-90"
                style={{
                  backgroundColor: '#3677CB',
                  height: '47px',
                  borderRadius: '40px',
                  padding: '0 24px',
                }}
              >
                Subscribe
              </button>
            </label>
            <div className="flex justify-center md:justify-end gap-4 mt-6">
              <Link href="#"><FaTelegram className="text-2xl bg-white rounded-full p-1 text-[#4BBC88]" /></Link>
              <Link href="#"><FaLinkedin className="text-2xl bg-white rounded p-1 text-[#4BBC88]" /></Link>
              <Link href="#"><FaTiktok className="text-2xl bg-white rounded p-1 text-[#4BBC88]" /></Link>
              <Link href="#"><FaFacebook className="text-2xl bg-white rounded p-1 text-[#4BBC88]" /></Link>
              <Link href="#"><FaInstagram className="text-2xl bg-white rounded p-1 text-[#4BBC88]" /></Link>
              <Link href="#"><FaYoutube className="text-2xl bg-white rounded p-1 text-[#4BBC88]" /></Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
