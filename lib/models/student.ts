import mongoose, { Schema, type Document } from "mongoose"

export interface IStudent extends Document {
  userId: mongoose.Types.ObjectId
  admissionNumber: string
  dateOfBirth: Date
  gender: string
  fatherName: string
  motherName: string
  parentUserId: mongoose.Types.ObjectId
  classId: mongoose.Types.ObjectId
  section: string
  rollNumber: number
  bloodGroup?: string
  previousSchool?: string
  documents?: string[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const studentSchema = new Schema<IStudent>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    admissionNumber: {
      type: String,
      unique: true,
      required: true,
    },
    dateOfBirth: Date,
    gender: String,
    fatherName: String,
    motherName: String,
    parentUserId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
    },
    section: String,
    rollNumber: Number,
    bloodGroup: String,
    previousSchool: String,
    documents: [String],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.Student || mongoose.model<IStudent>("Student", studentSchema)
