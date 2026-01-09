import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Marks from "@/lib/models/marks"
import { withRole } from "@/lib/middleware/auth"

export async function GET(req: any, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const marks = await Marks.findById(id).populate("studentId examId subjectId")
    if (!marks) {
      return NextResponse.json({ error: "Marks record not found" }, { status: 404 })
    }
    return NextResponse.json(marks)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

const PUT = withRole(
  "super_admin",
  "admin",
  "teacher",
)(async (req: any, { params }: { params: Promise<{ id: string }> }) => {
  try {
    await connectDB()
    const { id } = await params
    const data = await req.json()

    // Recalculate grade if marks changed
    if (data.marksObtained || data.totalMarks) {
      const marksPercentage = (data.marksObtained / data.totalMarks) * 100
      let grade = "F"
      if (marksPercentage >= 90) grade = "A"
      else if (marksPercentage >= 80) grade = "B"
      else if (marksPercentage >= 70) grade = "C"
      else if (marksPercentage >= 60) grade = "D"
      else if (marksPercentage >= 40) grade = "E"
      data.grade = grade
    }

    const marks = await Marks.findByIdAndUpdate(id, data, { new: true }).populate("studentId examId subjectId")
    if (!marks) {
      return NextResponse.json({ error: "Marks record not found" }, { status: 404 })
    }
    return NextResponse.json(marks)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { PUT }
