import { useState } from "react";
import axiosClient from "@/lib/axiosClient";
import { supabase } from "@/services/supabase";
import { getCityFromCommonPatterns } from "../../../utils/ExtraxtCity";
import toast from "react-hot-toast";

//Types

type AddSchoolData = {
  schoolName: string;
  email: string;
  phone: string;
  address: string;
  state: string;
  image: FileList;
};

type UseAddSchoolReturn = {
  addSchool: (data: AddSchoolData) => Promise<void>;
  loading: boolean;
  error: string | null;
  success: boolean;
};

export default function useAddSchool(): UseAddSchoolReturn {
  //States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // function to add school
  const addSchool = async (data: AddSchoolData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Handle image upload first
      let imageUrl = "";

      if (data.image && data.image.length > 0) {
        const imageFile = data.image[0];
        const fileName = Date.now() + "_" + imageFile.name;

        console.log("Uploading image:", fileName);

        // Upload image using Supabase client (this handles authentication properly)
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("schoolImages")
          .upload(fileName, imageFile, {
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) {
          console.error("Upload error:", uploadError);
          throw new Error(`Image upload failed: ${uploadError.message}`);
        }

        console.log("Upload successful:", uploadData);

        const { data: urlData } = supabase.storage
          .from("schoolImages")
          .getPublicUrl(fileName);

        imageUrl = urlData.publicUrl;
        console.log("Public URL:", imageUrl);
      }

      // Extract city from address
      const city = getCityFromCommonPatterns(data.address);

      // Prepare school data for database
      const schoolData = {
        name: data.schoolName,
        email: data.email,
        contact: data.phone,
        address: data.address,
        state: data.state,
        city: city,
        image: imageUrl,
        created_at: new Date().toISOString(),
      };

      // Insert school data into database
      const response = await axiosClient.post("/schools", schoolData);

      toast.success("School added successfully:", { position: "top-right" });
      setSuccess(true);
    } catch (err: any) {
      console.error("Error adding school:", err);
      setError(
        err.response?.data?.message || err.message || "Failed to add school"
      );
      toast.error("Failed to add shchool :", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  };

  return {
    addSchool,
    loading,
    error,
    success,
  };
}
