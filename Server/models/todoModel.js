const mongoose = require('mongoose')
const { Schema } = mongoose

const todoSchema = new Schema({
  task: { 
    type: String,
    required: true 
    },
  description: { type: String },

  priority: { 
    type: String,
    enum: ['urgent', 'high', 'medium', 'low'],
     default: 'low' 
    },

  date: { 
    type: Date 
    },
    
  category: {
    type: Schema.Types.ObjectId,
    ref: 'Category' 
}
})

module.exports = mongoose.model('Todo', todoSchema)