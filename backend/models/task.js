import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: String,
    description : String,
    regex: String,
    points: Number
});

const Task = mongoose.model("Task", taskSchema);
const seedTasks= async()=>{
    const count = await Task.countDocuments();
    if(count==0){
        await Task.insertMany([
            {
                title: "Fix the missing alt attribute",
                description: "Add alt text to the image: <img src='cat.png'>",
                regex: "alt",
                points: 10
            },
            {
                title: "Add a heading",
                description: "Write a <h1> with text 'Hello World'",
                regex: "<h1>.*Hello World.*</h1>",
                points: 15
            }
        ]);
    }
}

export{ Task, seedTasks};
