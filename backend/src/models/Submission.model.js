const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true
    },
    countryCode: {
      type: String,
      required: [true, 'Country code is required'],
      trim: true
    },
    email: {
      type: String,
      required: false,
      lowercase: true,
      trim: true,
      default: ''
    },
    message: {
      type: String,
      required: false,
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
      default: ''
    },
    dateTime: {
      type: Date,
      default: Date.now
    },
    pageUrl: {
      type: String,
      default: 'unknown'
    },
    ipAddress: {
      type: String,
      default: 'unknown'
    },
    leadStatus: {
      type: String,
      enum: ['select', 'hot', 'warm', 'cold'],
      default: 'select',
      required: true
    },
    recaptchaVerified: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

submissionSchema.index({ dateTime: -1 });
submissionSchema.index({ email: 1 });
submissionSchema.index({ leadStatus: 1 });

module.exports = mongoose.model('Submission', submissionSchema);
