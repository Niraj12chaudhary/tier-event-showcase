// Create a test file: lib/test-db.ts
import { supabase } from "./supabase";

export async function testDatabaseConnection() {
  try {
    const { data, error } = await supabase.from("events").select("count(*)");

    if (error) {
      console.error("Database connection failed:", error);
      return false;
    }

    console.log("Database connected successfully. Events count:", data);
    return true;
  } catch (err) {
    console.error("Connection error:", err);
    return false;
  }
}
