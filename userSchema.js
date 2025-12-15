const mongoose = require('mongoose')

const schema = mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
        },
        lastName: {
            type: String,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
        },
        password:{
            type:String,
            required:true,
            minlength:8
        },
        age: {
            type: Number,
            required: true,
            min: 1
        },
        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other'],
            default: 'Other'
        },
        courses: {
            type: [String], // Array of course names
            default: []
        }

    },
    {
        timestamps:true
    }
)

const Student = mongoose.model( "student" , schema )

module.exports = Student