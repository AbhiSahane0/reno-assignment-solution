// app/showSchools/page.tsx
"use client";

import { useState, useEffect } from "react";
import Card from "@/components/Card";
import useGetSchools from "./hooks/useGetSchools";

interface schoolData {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  image: string;
  email_id: string;
}

// Loading Spinner Component
function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="relative">
        {/* Spinning circle */}
        <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
        {/* Pulsing background */}
        <div className="absolute inset-0 w-16 h-16 border-4 border-purple-300/30 rounded-full animate-pulse"></div>
      </div>
      <p className="ml-4 text-white text-lg font-medium">Loading schools...</p>
    </div>
  );
}

// Error Component
function ErrorMessage({ error }: { error: string }) {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="bg-red-500/20 border border-red-400 rounded-lg p-6 max-w-md">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3">
            <span className="text-white font-bold">!</span>
          </div>
          <div>
            <h3 className="text-red-100 font-semibold">
              Error Loading Schools
            </h3>
            <p className="text-red-200 text-sm mt-1">{error}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShowSchoolsPage() {
  const { schools: schoolData, loading, error } = useGetSchools();

  // Show loading spinner while fetching data
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-extrabold text-center mb-12 bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-600 bg-clip-text text-transparent">
            Explore Schools
          </h1>
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  // Show error message if there's an error
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-extrabold text-center mb-12 bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-600 bg-clip-text text-transparent">
            Explore Schools
          </h1>
          <ErrorMessage error={error} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-center mb-12 bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-600 bg-clip-text text-transparent">
          Explore Schools
        </h1>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {schoolData.map((school: schoolData) => (
            <Card key={school.id} school={school} />
          ))}
        </div>

        {schoolData.length === 0 && (
          <div className="text-center mt-10">
            <div className="bg-white/10 rounded-lg p-8 max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-600 text-2xl">🏫</span>
              </div>
              <p className="text-white text-lg font-medium">No schools found</p>
              <p className="text-white/70 text-sm mt-2">
                Try checking your database or adding some schools first.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
