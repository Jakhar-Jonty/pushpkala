import mongoose from "mongoose"

export interface ICommission {
  _id?: string
  clientName: string
  email: string
  phone?: string
  type: string
  description: string
  budget?: string
  size?: string
  medium?: string
  deadline?: Date
  status: "pending" | "in-progress" | "completed" | "cancelled"
  createdAt: Date
  updatedAt: Date
}

const CommissionSchema = new mongoose.Schema<ICommission>(
  {
    clientName: {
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
    phone: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["portrait", "landscape", "pet-portrait", "family-portrait", "abstract", "custom"],
    },
    description: {
      type: String,
      required: true,
    },
    budget: {
      type: String,
    },
    size: {
      type: String,
    },
    medium: {
      type: String,
    },
    deadline: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed", "cancelled"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
)

// Create index for better query performance
CommissionSchema.index({ status: 1, createdAt: -1 })
CommissionSchema.index({ email: 1 })

export default mongoose.models.Commission || mongoose.model<ICommission>("Commission", CommissionSchema)
