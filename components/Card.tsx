// components/SchoolInfoCard.tsx
"use client";

type School = {
  id: number;
  name: string;
  address: string;
  city: string;
  image: string;
};

export default function SchoolInfoCard({ school }: { school: School }) {
  console.log(school);
  return (
    <div className="relative rounded-2xl overflow-hidden bg-white/20 backdrop-blur-lg shadow-xl transition transform hover:-translate-y-2 hover:shadow-2xl">
      {/* Background Image */}
      <div className="h-48 w-full overflow-hidden relative">
        <img
          src={school.image}
          alt={school.name}
          className="h-full w-full object-cover scale-100 hover:scale-110 transition duration-500"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="text-2xl font-bold text-white drop-shadow-sm mb-2">
          {school.name}
        </h2>
        <p className="text-gray-200 text-sm flex items-center gap-1">
          📍 {school.address}
        </p>
        <p className="mt-2 text-yellow-300 font-medium">{school.city}</p>
      </div>
    </div>
  );
}
