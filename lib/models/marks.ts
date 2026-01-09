import mongoose, { Schema, type Document } from "mongoose"

export interface IMarks extends Document {
  studentId: mongoose.Types.ObjectId
  examId: mongoose.Types.ObjectId
  subjectId: mongoose.Types.ObjectId
  marksObtained: number
  totalMarks: number
  grade?: string
  remarks?: string
  createdAt: Date
  updatedAt: Date
}

const marksSchema = new Schema<IMarks>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    examId: {
      type: Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
    },
    marksObtained: {
      type: Number,
      required: true,
    },
    totalMarks: {
      type: Number,
      required: true,
    },
    grade: String,
    remarks: String,
  },
  {
    timestamps: true,
  },
)

marksSchema.index({ studentId: 1, examId: 1 })

export default mongoose.models.Marks || mongoose.model<IMarks>("Marks", marksSchema)
