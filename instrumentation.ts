import { connectDB } from "@/utils/db"; 

export async function register() {
  await connectDB();  // Call the connectDB function
}
