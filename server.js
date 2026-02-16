const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');

const app = express();
app.use(express.json());


mongoose.connect('mongodb+srv://yjg040423_db_user:1234@cluster0.e3b4t3q.mongodb.net/?appName=Cluster0')
    .then(() => {
        console.log("Connected to MongoDB");
    }).catch(err => {
    console.log("Error connecting to MongoDB", err);
});

app.post('/users', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).send(user);
    } catch (error) {
        res.status(400).send(error);
    }
});

app.listen(8081, () => {
    console.log("Server is running on port 8081");
});