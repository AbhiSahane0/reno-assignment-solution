// app/addSchool/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import useAddSchool from "./hooks/useAddSchool";

type FormData = {
  schoolName: string;
  email: string;
  phone: string;
  address: string;
  state: string;
  image: FileList;
};

// Custom Dropdown Component
const CustomStateDropdown = ({
  value,
  onChange,
  error,
  disabled,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // States array for dropdown
  const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ];

  const handleSelect = (state: string) => {
    onChange(state);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="w-full mt-2 px-4 py-2 bg-white/20 text-white border border-white/30 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition text-left flex justify-between items-center disabled:opacity-50"
      >
        <span className={value ? "text-white" : "text-gray-200"}>
          {value || "Select State"}
        </span>
        <svg
          className={`w-5 h-5 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute z-20 w-full mt-1 bg-gradient-to-br from-indigo-600/95 via-purple-600/95 to-pink-600/95 backdrop-blur-md border border-white/30 rounded-lg shadow-2xl max-h-60 overflow-y-auto">
            {states.map((state) => (
              <button
                key={state}
                type="button"
                onClick={() => handleSelect(state)}
                className="w-full px-4 py-3 text-left text-white hover:bg-white/20 transition-colors first:rounded-t-lg last:rounded-b-lg border-b border-white/10 last:border-b-0"
              >
                {state}
              </button>
            ))}
          </div>
        </>
      )}

      {error && <p className="text-red-300 text-sm mt-1">{error}</p>}
    </div>
  );
};

// Loading Spinner Component
function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
      <span>Adding School...</span>
    </div>
  );
}

// Add school function
export default function AddSchoolPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<FormData>();

  const [preview, setPreview] = useState<string | null>(null);
  const { addSchool, loading, error, success } = useAddSchool();

  const stateValue = watch("state");

  // Handle success state
  useEffect(() => {
    if (success) {
      toast.success("School added successfully! 🎉");
      reset();
      setPreview(null);
    }
  }, [success, reset]);

  // Handle error state
  useEffect(() => {
    if (error) {
      toast.error(`Error: ${error}`);
    }
  }, [error]);

  const onSubmit = async (data: FormData) => {
    try {
      await addSchool(data);
    } catch (err) {
      // Error is already handled in the hook
      console.error("Submit error:", err);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl rounded-2xl p-8">
        <h1 className="text-3xl font-extrabold text-center mb-8 bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-500 bg-clip-text text-transparent">
          Add a New School
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* School Name */}
          <div>
            <label className="block font-medium text-white/90">
              School Name
            </label>
            <input
              type="text"
              {...register("schoolName", {
                required: "School name is required",
                minLength: {
                  value: 2,
                  message: "School name must be at least 2 characters",
                },
              })}
              className="w-full mt-2 px-4 py-2 bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
              placeholder="Enter school name"
              disabled={loading}
            />
            {errors.schoolName && (
              <p className="text-red-300 text-sm mt-1">
                {errors.schoolName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block font-medium text-white/90">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
              className="w-full mt-2 px-4 py-2 bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              placeholder="Enter contact email"
              disabled={loading}
            />
            {errors.email && (
              <p className="text-red-300 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block font-medium text-white/90">
              Phone Number
            </label>
            <input
              type="tel"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit number",
                },
              })}
              className="w-full mt-2 px-4 py-2 bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              placeholder="Enter phone number"
              disabled={loading}
            />
            {errors.phone && (
              <p className="text-red-300 text-sm mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* State - Custom Dropdown */}
          <div>
            <label className="block font-medium text-white/90">State</label>
            <CustomStateDropdown
              value={stateValue}
              onChange={(value) => setValue("state", value)}
              error={errors.state?.message}
              disabled={loading}
            />
            <input
              type="hidden"
              {...register("state", { required: "State is required" })}
            />
          </div>

          {/* Address */}
          <div>
            <label className="block font-medium text-white/90">Address</label>
            <textarea
              {...register("address", {
                required: "Address is required",
                minLength: {
                  value: 10,
                  message: "Address must be at least 10 characters",
                },
              })}
              className="w-full mt-2 px-4 py-2 bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition resize-none"
              placeholder="Enter school address"
              rows={3}
              disabled={loading}
            ></textarea>
            {errors.address && (
              <p className="text-red-300 text-sm mt-1">
                {errors.address.message}
              </p>
            )}
          </div>

          {/* School Image */}
          <div>
            <label className="block font-medium text-white/90">
              School Image
            </label>
            <input
              type="file"
              accept="image/*"
              {...register("image", { required: "School image is required" })}
              onChange={handleImageChange}
              className="w-full mt-2 cursor-pointer border border-white/30 rounded-lg p-2 bg-white/10 text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gradient-to-r file:from-pink-500 file:to-purple-600 file:text-white hover:file:opacity-90 transition"
              disabled={loading}
            />
            {errors.image && (
              <p className="text-red-300 text-sm mt-1">
                {errors.image.message}
              </p>
            )}
            {preview && (
              <div className="mt-4">
                <img
                  src={preview}
                  alt="Preview"
                  className="h-44 w-full rounded-lg object-cover border border-white/30 shadow-md"
                />
              </div>
            )}
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-500/20 border border-red-400 rounded-lg p-4">
              <p className="text-red-200 text-sm">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? <LoadingSpinner /> : "Add School"}
          </button>
        </form>
      </div>
    </div>
  );
}
