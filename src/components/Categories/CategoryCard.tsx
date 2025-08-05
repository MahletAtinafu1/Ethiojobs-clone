import Image from "next/image";

interface CategoryCardProps {
  title: string;
  vacancies: number;
  isLast?: boolean;
  image?: string;
}

export default function CategoryCard({ title, vacancies, isLast = false, image }: CategoryCardProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center border rounded-[21px] transition-colors
        ${isLast
          ? "bg-gradient-to-b from-[#47B192] to-[#387DC5] border-transparent text-white"
          : "border-gray-200 hover:border-[#4BBC88] text-gray-900"
      }`}
      style={{
        width: "225.47px",
        height: "276.76px",
        fontFamily: "'Inter', sans-serif",
        opacity: 1,
        padding: "20px",
      }}
    >
      
      <div
        className={`absolute top-4 right-4 rounded-full ${
          isLast ? "bg-white bg-opacity-30" : "bg-gray-300"
        }`}
        style={{ width: "30px", height: "30px" }}
      ></div>
      {image && (
        <div className="mb-4">
          <Image
            src={image}
            alt={title}
            width={60}
            height={60}
            className="object-contain"
            priority
          />
        </div>
      )}

      <h3
        className="mb-2"
        style={{
          fontWeight: 600,
          fontSize: "21px",
          lineHeight: "100%",
          letterSpacing: 0,
          textAlign: "center",
          width: "80%",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "100%",
          letterSpacing: 0,
          textAlign: "center",
          width: "80%",
          margin: "0 auto",
          color: isLast ? "white" : "#6B7280",
        }}
      >
        {vacancies} vacancies
      </p>
    </div>
  );
}
