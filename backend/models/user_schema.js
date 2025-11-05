//or
/*
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true    
    },
    password: {
        type: String,
        required: true,
    },
    points: {type: Number,default:0},
    completedTasks:[
        {
            taskId: {type: mongoose.Schema.Types.ObjectId,ref: "Task"},
            pointsEarned: Number,
            completedAt:{ type:Date,default:Date.now},
            userAnswer: String
        }
    ]
},
{timestamps: true})

const UserModel=mongoose.model("users", UserSchema)

export default UserModel
*/
// backend/models/user_schema.js
//ultra ultr wo
/*

import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: function() {
      // Username is only required if a githubId is not present
      return !this.githubId;
    },
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: function() {
      // Password is only required if a githubId is not present
      return !this.githubId;
    },
  },
  githubId: String,
  githubUsername: String,
  githubAccessToken: String,
  points: {
    type: Number,
    default: 0,
  },
  completedTasks: [
    {
      taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
      pointsEarned: Number,
      completedAt: { type: Date, default: Date.now },
    },
  ],
  assignedIssues: [
    {
      title: String,
      description: String,
      repoName: String,
      status: {
        type: String,
        enum: ['Assigned', 'In Progress', 'Completed'],
        default: 'Assigned',
      },
    },
  ],
});

const UserModel = mongoose.model('User', userSchema);

export default UserModel;
*/
// models/user_schema.js
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: function() {
      return !this.githubId;
    },
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: function() {
      return !this.githubId;
    },
  },
  githubId: String,
  githubUsername: String,
  githubAccessToken: String,
  points: {
    type: Number,
    default: 0,
  },
  completedTasks: [
    {
      taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
      pointsEarned: Number,
      completedAt: { type: Date, default: Date.now },
    },
  ],
  assignedIssues: [
    {
      title: String,
      description: String,
      repoName: String,
      status: {
        type: String,
        enum: ['Assigned', 'In Progress', 'completed'], // Changed 'Completed' to 'completed'
        default: 'Assigned',
      },
    },
  ],
});

const UserModel = mongoose.model('User', userSchema);

export default UserModel;