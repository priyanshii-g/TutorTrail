const mongoose=require("mongoose");
let data=require("./data.js");
const Course=require("../models/courses.js");
const User=require("../models/users.js");

const main = async ()=>{
    await mongoose.connect("mongodb://127.0.0.1:27017/TutorTrail");
}

main()
    .then(()=>{
        console.log("Connected to database!");
    })
    .catch((err)=>{
        console.log("Error connecting to database!");
    });

async function initDB(){
    await Course.deleteMany({});
    data=data.map((course)=>{
        if(course.fees<=5000){
            course.instructor='689b3b5d7208093a34c02efe';
        } else if(course.fees<=10000){
            course.instructor='689b3b247208093a34c02ef4';
        } else{
            course.instructor='689b3b907208093a34c02f08';
        }
        return course;
    });
    await Course.insertMany(data);
}

async function updatingUsers(){
    const courses=await Course.find({});
    for(let course of courses){
        let instructor=course.instructor;
        await User.findByIdAndUpdate(instructor,{$push:{teachingCourses:course._id}});
    }
}

async function initialize(){
    await initDB();
    await updatingUsers();
    console.log("data successfully initialised!");
}
initialize();

