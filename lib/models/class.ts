import mongoose, { Schema, type Document } from "mongoose"

export interface IClass extends Document {
  name: string
  classCode: string
  academicYearId: mongoose.Types.ObjectId
  sections: string[]
  totalStrength: number
  createdAt: Date
  updatedAt: Date
}

const classSchema = new Schema<IClass>(
  {
    name: {
      type: String,
      required: [true, "Class name is required"],
    },
    classCode: {
      type: String,
      unique: true,
      required: true,
    },
    academicYearId: {
      type: Schema.Types.ObjectId,
      ref: "AcademicYear",
      required: true,
    },
    sections: [String],
    totalStrength: Number,
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.Class || mongoose.model<IClass>("Class", classSchema)
