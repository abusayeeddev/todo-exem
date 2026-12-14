const mongoose = require('mongoose')
const { Schema } = mongoose

const userSchema = new Schema({
  fullname: { type: String },
  email: { type: String,
            required: true, 
            unique: true 
        },
  password: { type: String,
              required: true 
            },
  terms: { type: Boolean,
            required: true
        },
  role: { type: String, enum: ['user', 'admin'], default: 'viewer' },
})

module.exports = mongoose.model('User', userSchema)