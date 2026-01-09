import mongoose, { Schema, type Document } from "mongoose"

export interface INotice extends Document {
  title: string
  description: string
  content: string
  visibility: ("super_admin" | "admin" | "teacher" | "student" | "parent")[]
  attachments?: string[]
  createdBy: mongoose.Types.ObjectId
  scheduledFor?: Date
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}

const noticeSchema = new Schema<INotice>(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    content: {
      type: String,
      required: true,
    },
    visibility: [
      {
        type: String,
        enum: ["super_admin", "admin", "teacher", "student", "parent"],
      },
    ],
    attachments: [String],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    scheduledFor: Date,
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.Notice || mongoose.model<INotice>("Notice", noticeSchema)
