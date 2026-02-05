import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  loginTime: {
    type: Date,
    required: true
  },
  logoutTime: Date,
  breaks: [{
    breakType: String, 
    startTime: Date,
    endTime: Date,
    duration: Number
  }],
  totalWorkDuration: Number,
  totalBreakDuration: Number
}, {
  timestamps: true
});

sessionSchema.index({ user: 1, loginTime: 1 });

const Session = mongoose.model('Session', sessionSchema);
export default Session;