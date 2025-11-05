
import dotenv from "dotenv";
import express from "express";
import session from "express-session";
import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";
import { Octokit } from "@octokit/core";
import { GoogleGenerativeAI } from "@google/generative-ai";
import cors from 'cors';
import mongoose from 'mongoose';
import UserModel from './models/user_schema.js'
import bcrypt from 'bcrypt'
import { Task, seedTasks } from "./models/task.js"
import Analysis from "./models/analysis.js";
import Taskroutes from "./task_routes.js";
import jwt from "jsonwebtoken";
import { Strategy as LocalStrategy } from "passport-local";

dotenv.config();

const port = process.env.PORT || 5000;
const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
}));
app.use(passport.initialize());
app.use(passport.session());

// Passport Local Strategy for email/password login
passport.use(new LocalStrategy({
  usernameField: 'email'
}, async (email, password, done) => {
  try {
    const user = await UserModel.findOne({ email });
    if (!user) {
      return done(null, false, { message: 'Invalid email or password' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return done(null, false, { message: 'Invalid email or password' });
    }
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

// Passport GitHub Strategy
passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: 'http://localhost:5000/auth/github/callback',
  scope: ['read:user','user:email', 'repo'],
}, async (accessToken, refreshToken, profile, done) => {
  try {
    let email = profile.emails && profile.emails.length > 0 ? profile.emails[0].value : null;
    if (!email) {
      const res = await fetch('https://api.github.com/user/emails', {
        headers: { 'Authorization': `token ${accessToken}` }
      });
      const emails = await res.json();
      const primary = emails.find(e => e.primary && e.verified);
      if (primary) email = primary.email;
    }

    if (!email) {
      email = `${profile.username}@github.com`; 
    }

    // First, try to find user by GitHub ID (in case they already connected GitHub)
    let user = await UserModel.findOne({ githubId: profile.id });
    
    // If not found by GitHub ID, try to find by email
    if (!user) {
      user = await UserModel.findOne({ email });
    }
    
    if (!user) {
      // Create new user
      user = new UserModel({
        githubId: profile.id,
        githubUsername: profile.username,
        email,
        password: 'GITHUB_AUTH_USER',
        githubAccessToken: accessToken,
      });
      await user.save();
    } else {
      // Update existing user with GitHub access
      user.githubAccessToken = accessToken;
      user.githubId = profile.id;
      user.githubUsername = profile.username;
      // Update email if it's more specific from GitHub
      if (email !== `${profile.username}@github.com`) {
        user.email = email;
      }
      await user.save();
    }
    return done(null, user);
  } catch (err) {
    return done(err, null);
  }
}));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await UserModel.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// Middleware to protect routes with session authentication
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Not authenticated" });
};

// JWT middleware to verify tokens
const authenticateJWT = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ message: "Access token required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await UserModel.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });
  }
};

// Hybrid middleware that works with both session and JWT authentication
const authenticateHybrid = async (req, res, next) => {
  // First try JWT authentication
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await UserModel.findById(decoded.userId);
      
      if (user) {
        req.user = user;
        return next();
      }
    } catch (err) {
      // JWT failed, fall back to session auth
    }
  }
  
  // Fall back to session authentication
  if (req.isAuthenticated()) {
    return next();
  }
  
  res.status(401).json({ message: "Authentication required" });
};

// Helper function for API retries
const withRetry = async (fn, retries = 3, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (err.status === 503 && i < retries - 1) {
        console.warn(`Gemini API overloaded, retrying in ${delay}ms... Attempt ${i + 1} of ${retries}`);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
      } else {
        throw err;
      }
    }
  }
};

// Routes
app.get('/auth/github', passport.authenticate('github'));

// New route for linking GitHub to existing account
app.get('/auth/github/link', passport.authenticate('github'));

app.get('/auth/github/callback',
  passport.authenticate('github', { failureRedirect: 'http://localhost:5173/login' }),
  (req, res) => {
    // Generate JWT token for GitHub users too
    const token = jwt.sign({ userId: req.user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    
    // Redirect with token as query parameter
    res.redirect(`http://localhost:5173/github-auth-success?token=${token}`);
  }
);

app.get('/api/github/repos', authenticateHybrid, (req, res) => {
  if (!req.user.githubAccessToken) {
    return res.status(401).json({ 
      error: 'GitHub account not connected. Please connect your GitHub account first.',
      needsGitHubConnection: true
    });
  }
  const octokit = new Octokit({ auth: req.user.githubAccessToken });
  octokit.request('GET /user/repos', { per_page: 100 })
    .then(response => res.json(response.data))
    .catch(err => res.status(500).json({ error: err.message }));
});

app.get('/api/github/repo/:owner/:name', authenticateHybrid, async (req, res) => {
  const { owner, name } = req.params;
  const octokit = new Octokit({ auth: req.user.githubAccessToken });

  try {
    const { data: repo } = await octokit.request('GET /repos/{owner}/{repo}', { owner, repo: name });
    const defaultBranch = repo.default_branch;

    const { data: tree } = await octokit.request('GET /repos/{owner}/{repo}/git/trees/{tree_sha}', {
      owner,
      repo: name,
      tree_sha: defaultBranch,
      recursive: 1,
    });

    const codeFiles = [];
    for (const item of tree.tree) {
      if (item.type === 'blob' && /\.(js|jsx|ts|tsx|py|java|cpp|html|css)$/.test(item.path)) {
        const { data } = await octokit.request('GET /repos/{owner}/{repo}/contents/{path}', {
          owner,
          repo: name,
          path: item.path,
        });
        codeFiles.push({
          path: item.path,
          content: Buffer.from(data.content, 'base64').toString('utf-8'),
        });
      }
    }

    if (codeFiles.length === 0) {
      return res.json({
        performanceScore: 100, accessibilityScore: 100, seoScore: 100, codeHealthScore: 100,
        issues: [],
        suggestions: 'No supported code files (HTML, CSS, JS, etc.) found in the repository.',
        repo: `${owner}/${name}`
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `Analyze the following code files from a GitHub repo. Provide suggestions for code improvements which must have line given,javascript code,and mainly to improve end points, best practices, and potential issues. Focus on python codeweb development projects (HTML, CSS, and JavaScript) and give beginner-friendly advice. Respond with a single JSON object.
while giving the suggestions, code suggestion in javascript files or python files comes first,then end point parsing, then HTML,CSS and other suggestions like best practices when it comes to giving issues.
    The JSON object should have the following structure:
    {
      "performance": "A single integer score between 1 and 100 representing the performance of the code.",
      "accessibility": "A single integer score between 1 and 100 representing the accessibility of the code.",
      "seo": "A single integer score between 1 and 100 representing the SEO health of the code.",
      "codeHealth": "A single integer score between 1 and 100 representing the overall code quality.",
      "issues": [
        {"title": "Concise title of the issue", "description": "Detailed description and suggestion for a fix."},
        // up to 5 issues
      ],
      "overallSuggestions": "A brief summary of general advice, as a string."
    }

    
    The code to analyze is:\n\n` +
      codeFiles.map(file => `File: ${file.path}\nContent:\n${file.content}\n\n`).join('');
    
    const result = await withRetry(() => model.generateContent(prompt));
    const geminiResponseText = result.response.text();

    const jsonMatch = geminiResponseText.match(/```json\n([\s\S]*?)\n```/);

    if (!jsonMatch || jsonMatch.length < 2) {
      throw new Error("Could not find valid JSON content in the API response.");
    }

    const jsonString = jsonMatch[1];
    const analysisData = JSON.parse(jsonString);

    res.json({
      performanceScore: analysisData.performance,
      accessibilityScore: analysisData.accessibility,
      seoScore: analysisData.seo,
      codeHealthScore: analysisData.codeHealth,
      issues: analysisData.issues,
      suggestions: analysisData.overallSuggestions,
      repo: `${owner}/${name}`
    });

  } catch (err) {
    console.error("Gemini API or JSON parsing error:", err);
    res.status(500).json({ error: `An error occurred while analyzing the code. Please try again. ${err.message}` });
  }
});

app.get("/api/user/me", authenticateJWT, async (req, res) => {
  res.json({ user: req.user });
});

app.get('/logout', (req, res) => {
  req.logout(() => res.redirect('http://localhost:5173/'));
});

mongoose.connect("mongodb+srv://svsrikar14:Svsrikar14@cluster0.ivqnong.mongodb.net/SiteV")
.then(async()=>{
  await seedTasks();
})
.catch((err)=> console.log(err));

app.use("/api/tasks", Taskroutes);

app.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already in use. Please log in instead." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      username,
      email,
      password: hashedPassword,
    });
    
    res.status(201).json({ message: "User created successfully!", user: { id: user._id, username: user.username } });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

// Corrected login route to send a token instead of a redirect
app.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      // Generate and send a JWT token
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
      return res.json({ message: "Authenticated successfully!", token });
    });
  })(req, res, next);
});

// New route to assign issues to the user
app.post('/api/assign-issues', authenticateJWT, async (req, res) => {
  try {
    const { issues, repoName } = req.body;
    
    const newAssignedIssues = issues.map(issue => ({
      title: issue.title,
      description: issue.description,
      repoName: repoName,
      status: 'Assigned',
    }));

    await UserModel.findByIdAndUpdate(req.user._id, {
      $push: { assignedIssues: { $each: newAssignedIssues } }
    });
    
    res.status(200).json({ message: 'Issues assigned to your profile!' });

  } catch (err) {
    console.error('Error assigning issues:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// New route to complete tasks
app.post('/api/tasks/complete', authenticateJWT, async (req, res) => {
  try {
    const { task, points } = req.body;
    
    await UserModel.findByIdAndUpdate(req.user._id, {
      $pull: { assignedIssues: { _id: task._id } },
      $inc: { points: points },
    });
    
    res.status(200).json({ message: 'Task marked as complete!', points: points });
    
  } catch (err) {
    console.error('Error completing task:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(port, () => console.log(`Server running on port ${port}`));

