// utils/addressUtils.ts

/**
 * Extract city from address string
 * This function looks for common patterns in Indian addresses
 */
export function extractCityFromAddress(address: string): string {
  if (!address) return "";

  // Clean the address
  const cleanAddress = address.trim();

  // Common patterns for Indian addresses
  const patterns = [
    // Pattern: "123 Street Name, City Name, State"
    /,\s*([^,]+),\s*[^,]+$/,
    // Pattern: "123 Street Name, City Name - Pincode"
    /,\s*([^,\-]+)\s*-?\s*\d{6}?/,
    // Pattern: "City Name - Pincode" at the end
    /([^,\-]+)\s*-\s*\d{6}/,
    // Pattern: Last part after comma (assuming it's city)
    /,\s*([^,]+)$/,
  ];

  for (const pattern of patterns) {
    const match = cleanAddress.match(pattern);
    if (match && match[1]) {
      let city = match[1].trim();
      // Remove pincode if present
      city = city.replace(/\s*-?\s*\d{6}.*$/, "");
      // Remove state names if present
      city = city.replace(
        /\s*(Maharashtra|Delhi|Karnataka|Tamil Nadu|Gujarat|Rajasthan|Uttar Pradesh|West Bengal|Haryana|Punjab|Telangana|Andhra Pradesh|Kerala|Odisha|Madhya Pradesh|Bihar|Jharkhand|Assam|Chhattisgarh|Himachal Pradesh|Uttarakhand|Goa|Tripura|Meghalaya|Manipur|Nagaland|Mizoram|Sikkim|Arunachal Pradesh).*$/i,
        ""
      );

      if (city.length > 1) {
        return city.trim();
      }
    }
  }

  // Fallback: take the first word after removing common prefixes
  const words = cleanAddress
    .split(/[,\-\s]+/)
    .filter((word) => word.length > 2);

  // Skip common address prefixes
  const skipWords = [
    "plot",
    "flat",
    "apartment",
    "house",
    "building",
    "block",
    "sector",
    "phase",
    "near",
    "opp",
    "opposite",
  ];

  for (const word of words) {
    if (!skipWords.includes(word.toLowerCase()) && !/^\d+$/.test(word)) {
      return word;
    }
  }

  return "";
}

/**
 * Extract major cities from common address patterns
 */
export function getCityFromCommonPatterns(address: string): string {
  const cityKeywords = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Bengaluru",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Surat",
    "Jaipur",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Visakhapatnam",
    "Indore",
    "Thane",
    "Bhopal",
    "Patna",
    "Vadodara",
    "Ghaziabad",
    "Ludhiana",
    "Agra",
    "Nashik",
    "Faridabad",
    "Meerut",
    "Rajkot",
    "Kalyan",
    "Vasai",
    "Varanasi",
    "Srinagar",
    "Aurangabad",
    "Dhanbad",
    "Amritsar",
    "Navi Mumbai",
    "Allahabad",
    "Prayagraj",
    "Ranchi",
  ];

  const lowerAddress = address.toLowerCase();

  for (const city of cityKeywords) {
    if (lowerAddress.includes(city.toLowerCase())) {
      return city;
    }
  }

  return extractCityFromAddress(address);
}
