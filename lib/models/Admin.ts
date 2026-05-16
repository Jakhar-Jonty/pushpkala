import mongoose from "mongoose"

const AdminSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Please provide an email for the admin."],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password for the admin."],
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Admin || mongoose.model("Admin", AdminSchema)
