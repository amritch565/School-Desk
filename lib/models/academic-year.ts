import mongoose, { Schema, type Document } from "mongoose"

export interface IAcademicYear extends Document {
  year: string
  startDate: Date
  endDate: Date
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const academicYearSchema = new Schema<IAcademicYear>(
  {
    year: {
      type: String,
      required: true,
      unique: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.AcademicYear || mongoose.model<IAcademicYear>("AcademicYear", academicYearSchema)
