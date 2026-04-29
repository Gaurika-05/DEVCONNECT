const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required:true,
    unique: true,
    maxlength:100, 
  },
  content: {
    type: String,
    required:true,
  },
  author: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  likes: [{
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }]
  },{timestamps:true}
);

module.exports = mongoose.model('Post', postSchema);

