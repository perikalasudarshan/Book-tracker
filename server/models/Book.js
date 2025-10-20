const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a book title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters']
    },
    author: {
      type: String,
      required: [true, 'Please provide author name'],
      trim: true,
      maxlength: [50, 'Author name cannot be more than 50 characters']
    },
    genre: {
      type: String,
      required: [true, 'Please provide a genre'],
      trim: true,
      maxlength: [30, 'Genre cannot be more than 30 characters']
    },
    status: {
      type: String,
      enum: ['plan-to-read', 'reading', 'completed'],
      default: 'plan-to-read'
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot be more than 500 characters']
    },
    rating: {
      type: Number,
      min: 0,
      max: 5
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Book', bookSchema);