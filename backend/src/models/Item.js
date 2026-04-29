import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 120
    },
    rollNumber: {
      type: String,
      trim: true,
      maxlength: 40,
      default: ''
    },
    course: {
      type: String,
      trim: true,
      maxlength: 120,
      default: ''
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 160,
      default: ''
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export const Item = mongoose.model('Item', itemSchema);
