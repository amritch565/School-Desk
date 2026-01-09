import mongoose, { Schema, type Document } from "mongoose"

export interface IFees extends Document {
  studentId: mongoose.Types.ObjectId
  classId: mongoose.Types.ObjectId
  academicYearId: mongoose.Types.ObjectId
  feeType: string
  amount: number
  dueDate: Date
  paidDate?: Date
  status: "pending" | "paid" | "partial"
  paidAmount: number
  receiptNumber?: string
  paymentMethod?: string
  remarks?: string
  createdAt: Date
  updatedAt: Date
}

const feesSchema = new Schema<IFees>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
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
    feeType: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    dueDate: Date,
    paidDate: Date,
    status: {
      type: String,
      enum: ["pending", "paid", "partial"],
      default: "pending",
    },
    paidAmount: {
      type: Number,
      default: 0,
    },
    receiptNumber: String,
    paymentMethod: String,
    remarks: String,
  },
  {
    timestamps: true,
  },
)

feesSchema.index({ studentId: 1, academicYearId: 1 })

export default mongoose.models.Fees || mongoose.model<IFees>("Fees", feesSchema)
