const express=require("express");
const app=express();
const port=3030;
const mongoose=require("mongoose");
const path=require("path");
const ejsMate=require("ejs-mate");
const methodOverride=require("method-override");
const passport=require("passport");
const localStrategy=require("passport-local");
const Course=require("./models/courses.js");
const User=require("./models/users.js");
const session=require("express-session");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);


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

app.use(session({
  secret: "yourSecret",
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    //res.locals.success=req.flash("success");
    //res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
});

app.get("/",(req,res)=>{
    res.send("Root is working!");
});

app.get("/courses",async (req,res)=>{
    let courses=await Course.find({}).populate("instructor");
    res.render("courses/index.ejs", {courses});
});

app.get("/courses/new",async(req,res)=>{
    res.render("courses/new.ejs");
});

app.post("/courses",async(req,res)=>{
    const course=req.body.course;
     if(course.images){
        course.images=course.images.filter((img)=>img.trim()!=="");
    }
    course.instructor=req.user._id;
    let newCourse=new Course(course);
    await newCourse.save();
    const instructorObj=await User.findByIdAndUpdate(course.instructor,{$push: {teachingCourses:newCourse._id}});
    res.redirect("/courses");
});

app.get("/courses/:id",async (req,res)=>{
    const {id}=req.params;
    let course=await Course.findById(id);
    res.render("courses/show.ejs",{course});
});

app.put("/courses/:id", async (req,res)=>{
    const {id}=req.params;
    let updatedCourse=req.body.course;
    if(updatedCourse.images){
        updatedCourse.images=updatedCourse.images.filter((img)=>img.trim()!=="");
    }
    await Course.findByIdAndUpdate(id,{...updatedCourse});
    res.redirect(`/courses/${id}`);
});

app.delete("/courses/:id", async(req, res)=>{
    const {id}=req.params;
    await Course.findByIdAndDelete(id);
    res.redirect("/courses");
});

app.get("/courses/:id/edit",async(req,res)=>{
    const {id}=req.params;
    let course=await Course.findById(id);
    res.render("courses/edit.ejs",{course});
});

//user related routes
app.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
});

app.get('/check-username', async (req, res) => {
  const user = await User.findOne({ username: req.query.username });
  res.json({ exists: !!user });
});


app.post("/signup", async(req,res)=>{
    try{
        let {username,name,email,role,bio,socialLinks,password}=req.body;
        const newUser= new User({username,name,email,role,bio,socialLinks});
        const registeredUser=await User.register(newUser,password);
        req.login(registeredUser,(err)=>{
            if(err){
                //return next(err);
                console.log(err);
            }
            //req.flash("success","Welcome to WanderLust!");
            res.redirect("/courses");
        });
    }catch(e){
        //req.flash("error",e.message);
        //res.redirect("/listings");
        console.log(e);
    }
});

app.get("/login",(req,res)=>{
    res.render("users/login.ejs");
});

app.post("/login", /*saveRedirectUrl,*/ passport.authenticate("local",{
    failureRedirect:"/login",
    //failureFlash:true
    }), async(req, res)=>{
       // req.flash("success","Welcome Back to TutorTrail!");
        //let redirectUrl=res.locals.redirectUrl || "/courses";
        //res.redirect(redirectUrl);
        console.log("Login successful!");
        res.redirect("/courses");
});

app.get("/logout",async (req,res)=>{
    req.logout((err)=>{
        if(err){
            console.log(err);
            //return next(err);
        }
        //req.flash("success","You are logged out!");
        res.redirect("/courses");
    });
});

app.listen(port, ()=>{
    console.log(`Server is listening to port ${port}`);
});