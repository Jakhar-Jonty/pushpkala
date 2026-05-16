import mongoose from "mongoose"

export interface IContact {
  _id?: string
  firstName: string
  lastName: string
  email: string
  subject: string
  message: string
  status: "new" | "read" | "replied"
  createdAt: Date
  updatedAt: Date
}

const ContactSchema = new mongoose.Schema<IContact>(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["new", "read", "replied"],
      default: "new",
    },
  },
  {
    timestamps: true,
  },
)

// Create index for better query performance
ContactSchema.index({ status: 1, createdAt: -1 })
ContactSchema.index({ email: 1 })

export default mongoose.models.Contact || mongoose.model<IContact>("Contact", ContactSchema)
