import mongoose, { Schema, type Document } from "mongoose"

export interface IAttendance extends Document {
  studentId: mongoose.Types.ObjectId
  classId: mongoose.Types.ObjectId
  date: Date
  status: "present" | "absent" | "late" | "leave"
  remarkedBy: mongoose.Types.ObjectId
  remarks?: string
  createdAt: Date
  updatedAt: Date
}

const attendanceSchema = new Schema<IAttendance>(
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
    date: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["present", "absent", "late", "leave"],
      default: "present",
    },
    remarkedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    remarks: String,
  },
  {
    timestamps: true,
  },
)

// Index for quick queries
attendanceSchema.index({ studentId: 1, date: 1 })
attendanceSchema.index({ classId: 1, date: 1 })

export default mongoose.models.Attendance || mongoose.model<IAttendance>("Attendance", attendanceSchema)
