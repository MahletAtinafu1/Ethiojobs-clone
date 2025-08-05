"use client";

import Link from "next/link";
import Image from "next/image";

interface Category {
  name: string;
  vacancies: number;
  image: string;
}
export default function Categories() {
  const categories: Category[] = [
    { name: "Accounting and Finance", vacancies: 90, image: "/images/image10.png" },
    { name: "Management", vacancies: 67, image: "/images/image11.png" },
    { name: "Development and Project Management", vacancies: 100, image: "/images/image12.png" },
    { name: "Social Sciences and Community Service", vacancies: 90, image: "/images/image13.png" },
    { name: "Business and Administration", vacancies: 67, image: "/images/image14.png" },
    { name: "Health care", vacancies: 90, image: "/images/image15.png" },
    { name: "Sales and Marketing", vacancies: 30, image: "/images/image16.png" },
    { name: "Engineering", vacancies: 56, image: "/images/image17.png" },
    { name: "Human Resource and Recruitment", vacancies: 30, image: "/images/image18.png" },
    { name: "insert-metric-card" as any, vacancies: 0, image: "" }, // special card
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-[#212A4D]">
      <div className="flex justify-between items-start mb-8">
        <h2
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: "27px",
            fontStyle: "normal",
            lineHeight: "113%",
            textTransform: "uppercase",
            color: "#212A4D",
          }}
        >
          Search <br />
          All categories
        </h2>
        <Link
          href="/categories"
          className="font-medium hover:text-[#4BBC88]"
          style={{ color: "#212A4D", fontFamily: "Inter, sans-serif" }}
        >
          View all categories →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {categories.map((item, idx) => {
          if (item.name === "insert-metric-card") {
            return (
              <div
                key="metric-card"
                className="relative rounded-[16px] flex flex-col justify-center p-6 text-white col-span-1 overflow-hidden"
                style={{
                  background: "linear-gradient(180deg, #47B192 0%, #387DC5 100%)",
                  boxShadow: "0px 8px 24px rgba(71, 177, 146, 0.4)",
                  width: "210px",
                  height: "250px",
                }}
              >
                <div className="flex flex-col justify-center items-start h-full z-10 relative">
                  <h3 className="text-4xl font-extrabold leading-none mb-2">360+</h3>
                  <p className="text-lg font-semibold leading-snug text-white">
                    Jobs <br />
                    already <br />
                    posted
                  </p>
                </div>

                <div className="absolute left-[-10px] bottom-[-5px] z-0">
                  <Image
                    src="/images/vector3.png"
                    alt="vector"
                    width={215.9}
                    height={107.4}
                    className="object-contain opacity-100"
                    priority
                  />
                </div>
              </div>
            );
          }

          return (
            <div
              key={idx}
              className="bg-[#F7FAFC] rounded-[16px] flex flex-col items-center p-6 shadow-sm text-[#212A4D]"
              style={{ width: "210px", height: "250px" }}
            >
              <div className="bg-white rounded-full p-4 mb-5 flex items-center justify-center w-16 h-16">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={32}
                  height={32}
                  className="object-contain"
                  priority
                />
              </div>
              <h3 className="font-semibold text-center text-base leading-snug mb-1">
                {item.name}
              </h3>
              <p className="text-sm opacity-70">{item.vacancies} vacancies</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
