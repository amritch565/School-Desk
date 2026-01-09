import mongoose, { Schema, type Document } from "mongoose"

export interface ISchool extends Document {
  name: string
  shortName: string
  email: string
  phoneNumber: string
  address: string
  city: string
  state: string
  pincode: string
  registrationNumber: string
  affiliationNumber?: string
  principalName: string
  principalEmail: string
  logo?: string
  website?: string
  createdAt: Date
  updatedAt: Date
}

const schoolSchema = new Schema<ISchool>(
  {
    name: {
      type: String,
      required: [true, "School name is required"],
    },
    shortName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phoneNumber: String,
    address: String,
    city: String,
    state: String,
    pincode: String,
    registrationNumber: {
      type: String,
      unique: true,
      required: true,
    },
    affiliationNumber: String,
    principalName: String,
    principalEmail: String,
    logo: String,
    website: String,
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.School || mongoose.model<ISchool>("School", schoolSchema)
