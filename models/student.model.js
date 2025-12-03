const mongoose = require("mongoose")

const StudentSchema = new mongoose.Schema({

    stuRegNumber:Number,
    stuID : String,
    stuName : String,
    fatherGuardianName : String ,
    class : String ,
    emergencyContact : Number,
    studentProfileInageUrl: String
})

const Student = mongoose.model("Student", StudentSchema)

module.exports = Student;

