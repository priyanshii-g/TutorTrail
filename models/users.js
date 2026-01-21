const mongoose = require("mongoose");
const passportLocalMongoose=require("passport-local-mongoose");
const Course=require("./courses.js");

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ['student', 'teacher'], required: true },
    profilePicture: String,
    createdAt: { type: Date, default: Date.now },
    teachingCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
    bio: {
        type: String,
        validate: {
            validator: function (v) {
                return this.role !== 'teacher' || (v && v.length > 0);
            },
            message: "Teachers must provide a bio."
        },
    },
    socialLinks: {
        linkedin: String,
        instagram: String,
        facebook: String,
        website: String,
        youtube: String,
    },
    phone: {
        type: String,
        validate: {
            validator: function (v) {
                // Only required for teachers
                return this.role !== 'teacher' || (v && /^\d{10}$/.test(v));
            },
            message: "Teachers must provide a valid 10-digit phone number."
        },
    },
});

userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model("User", userSchema);


