import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Already hashed on frontend
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true },
    country: { type: String, required: true },

    // Optional extras (can be removed or used later)
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "tbl_user_detail" } // Optional but consistent
);

export default mongoose.model("tbl_user_detail", userSchema);
