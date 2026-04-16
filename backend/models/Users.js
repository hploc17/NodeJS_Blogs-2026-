const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'], // Chỉ cho phép 1 trong 2 giá trị này
    default: 'user'
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('User', UserSchema);