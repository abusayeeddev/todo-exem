const dns = require('node:dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])

require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('./models/userModel')
const Category = require('./models/categoryModel')
const Todo = require('./models/todoModel')

const app = express()
app.use(express.json())   
app.use(cors())  

let port = process.env.PORT || 5000
let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log('Connected to MongoDB')
})

app.post('/registration', async(req, res)=>{
    const { fullname, email, password, confirmPassword, terms } = req.body

    if(!fullname || !email || !password || !confirmPassword || !terms){
        return res.status(400).json({
            success: false,
            message: 'Please fill in all fields'
        })
    }

    if(!pattern.test(email)){
        return res.status(400).json({
            success: false,
            message: 'Please enter a valid email address'
        })
    }

    let existingUser = await User.findOne({ email: email })
    if(existingUser){
        return res.status(400).json({ message: 'Email already exists' })
    }

    if(password !== confirmPassword){
        return res.status(400).json({ message: 'Passwords do not match' })
    }

   let hash = await bcrypt.hash(password, 10)
    
    let user = new User({
        fullname: fullname,
        email: email,
        password: hash,
        terms: terms
    })

    await user.save()

    res.status(201).json({
        success: true,
        message: 'User registered successfully'
    })
    

})


// Login Route

app.post('/login', async (req, res) => {
    const { email, password } = req.body

    // ১. নাও
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Please fill in all fields' })
    }

    // ২. খোঁজো
    let user = await User.findOne({ email: email })
    if (!user) {
        return res.status(400).json({ success: false, message: 'User not found' })
    }

    // ৩. মিলাও
    let match = await bcrypt.compare(password, user.password)
    if (!match) {
        return res.status(400).json({ success: false, message: 'Invalid Credential' })
    }

    // ৪. token বানিয়ে উত্তর দাও
    let token = jwt.sign({ id: user._id, email: user.email }, 'secret', { expiresIn: '1d' })

    res.json({
        success: true,
        message: 'Logged in',
        accessToken: token
    })
})



// Category Route
app.post('/create/category', async (req, res) => {
    const { name, color } = req.body

    if (!name) {
        return res.status(400).json({ success: false, message: 'Category name is required' })
    }

    let category = new Category({ name, color })
    await category.save()

    res.status(201).json({
        success: true,
        message: 'Category Created',
        data: category
    })
})

// Todo Route
app.post('/create/todo', async (req, res) => {
    const { task, description, priority, date, category } = req.body

    if (!task) {
        return res.status(400).json({ success: false, message: 'Task is required' })
    }

    let todo = new Todo({ task, description, priority, date, category })
    await todo.save()

    res.status(201).json({
        success: true,
        message: 'Todo Created',
        data: todo
    })
})

app.listen(port, () => {
    console.log('Server is running on port 5000')
})