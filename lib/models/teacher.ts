import mongoose, { Schema, type Document } from "mongoose"

export interface ITeacher extends Document {
  userId: mongoose.Types.ObjectId
  employeeId: string
  dateOfJoining: Date
  qualifications: string[]
  subjects: mongoose.Types.ObjectId[]
  classes: mongoose.Types.ObjectId[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const teacherSchema = new Schema<ITeacher>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    employeeId: {
      type: String,
      unique: true,
      required: true,
    },
    dateOfJoining: Date,
    qualifications: [String],
    subjects: [
      {
        type: Schema.Types.ObjectId,
        ref: "Subject",
      },
    ],
    classes: [
      {
        type: Schema.Types.ObjectId,
        ref: "Class",
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.Teacher || mongoose.model<ITeacher>("Teacher", teacherSchema)
