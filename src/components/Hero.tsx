"use client";

import Image from "next/image";
import React, { useState } from "react";
import Navbar from "./Navbar";
import { useRouter } from "next/navigation";

export default function Hero(): JSX.Element {
  const [searchInput, setSearchInput] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (!searchInput.trim()) return;
    const encodedQuery = encodeURIComponent(searchInput.trim());
    router.push(`/search?q=${encodedQuery}`);
  };

  const handleGetStarted = () => {
    router.push("/register");
  };

  return (
    <>
      <Navbar />
      <section className="relative w-full bg-white overflow-hidden pt-[80px] pb-[40px]">
        <Image
          src="/images/image.png"
          alt="Vector Background"
          width={1649.57}
          height={362.26}
          className="absolute top-[85px] left-0 z-0"
          priority
        />
        <Image
          src="/images/image1.png"
          alt="Girl"
          width={1420}
          height={1420}
          className="absolute top-[20px] right-[-100px] z-10"
          priority
        />
        <div className="relative z-20 flex flex-col gap-3 max-w-[700px] pl-[110px] mt-[40px]">
          <h1 className="font-inter font-bold text-[53px] leading-[100%] text-[#4BBC88]">
            EthioJobs
          </h1>

          <h2 className="font-inter font-normal text-[39px] leading-[100%] text-[#363636]">
            Find top employers
          </h2>

          <button
            className="w-[216px] h-[58px] bg-[#4BBC88] rounded-[50px] font-inter font-medium text-[18px] text-white cursor-pointer mt-2.5 hover:bg-[#3aa073] transition-colors"
            type="button"
            onClick={handleGetStarted}
          >
            Get Started
          </button>
          <div className="mt-5 w-[600px] h-[60px] bg-white border border-[#4BBC88] rounded-[40px] flex flex-row items-center px-[26px] py-[13px] justify-between box-border">
            <input
              type="text"
              className="font-inter font-normal text-base text-black w-full bg-transparent border-none outline-none"
              placeholder="Job title, company or industry" 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />

            <div
              className="w-[157px] h-[45px] bg-[#3677CB] rounded-[36px] flex items-center justify-center hover:bg-[#2a62b0] transition-colors cursor-pointer"
              onClick={handleSearch}
            >
              <span className="font-inter font-normal text-base text-white">
                Search
              </span>
            </div>
          </div>
          <p className="mt-2 font-inter font-normal text-base text-[#000] max-w-[600px] leading-[1.4]">
            Popular skills: Communications, Sales, Customer service, Management
          </p>
        </div>
      </section>
    </>
  );
}
