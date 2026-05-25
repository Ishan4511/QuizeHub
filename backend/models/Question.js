const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true
  },
  options: {
    type: [String],
    required: [true, 'Options are required'],
    validate: {
      validator: function (v) {
        return v.length >= 2 && v.length <= 6;
      },
      message: 'A question must have between 2 and 6 options'
    }
  },
  answer: {
    type: Number,
    required: [true, 'Correct answer index is required'],
    validate: {
      validator: function (v) {
        return v >= 0;
      },
      message: 'Answer index must be a non-negative number'
    }
  },
  explanation: {
    type: String,
    required: [true, 'Explanation is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    default: 'Physics'
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Question', questionSchema);
