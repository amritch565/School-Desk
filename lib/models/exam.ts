import mongoose, { Schema, type Document } from "mongoose"

export interface IExam extends Document {
  name: string
  classId: mongoose.Types.ObjectId
  academicYearId: mongoose.Types.ObjectId
  startDate: Date
  endDate: Date
  subjects: mongoose.Types.ObjectId[]
  totalMarks: number
  createdAt: Date
  updatedAt: Date
}

const examSchema = new Schema<IExam>(
  {
    name: {
      type: String,
      required: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    academicYearId: {
      type: Schema.Types.ObjectId,
      ref: "AcademicYear",
      required: true,
    },
    startDate: Date,
    endDate: Date,
    subjects: [
      {
        type: Schema.Types.ObjectId,
        ref: "Subject",
      },
    ],
    totalMarks: Number,
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.Exam || mongoose.model<IExam>("Exam", examSchema)
