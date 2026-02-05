import mongoose from 'mongoose';

const breakSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  totalWorkDuration: Number,
  totalBreakDuration: Number
}, {
  timestamps: true
});

breakSchema.index({ user: 1, loginTime: 1 });

const Break = mongoose.model('Breaks', breakSchema);
export default Break;