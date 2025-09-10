import { Point } from "@/types/maps.types";
import axios from "axios";

export const fetchData = async (
  addresses: Array<string>
): Promise<Array<Point>> => {
  try {
    const res = await axios.post("/api/geocode", {
      addresses,
    });
    return res.data.points;
  } catch (err) {
    console.error("Geocoding failed:", err);
  }

  return [];
};
