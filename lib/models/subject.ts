import mongoose, { Schema, type Document } from "mongoose"

export interface ISubject extends Document {
  name: string
  code: string
  classId: mongoose.Types.ObjectId
  credits?: number
  passMarks: number
  totalMarks: number
  createdAt: Date
  updatedAt: Date
}

const subjectSchema = new Schema<ISubject>(
  {
    name: {
      type: String,
      required: [true, "Subject name is required"],
    },
    code: {
      type: String,
      unique: true,
      required: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    credits: Number,
    passMarks: {
      type: Number,
      default: 30,
    },
    totalMarks: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.Subject || mongoose.model<ISubject>("Subject", subjectSchema)
