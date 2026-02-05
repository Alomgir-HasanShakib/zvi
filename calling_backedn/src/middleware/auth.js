import jwt from 'jsonwebtoken';
import { errorResponse } from '../utils/response.js';
import User from '../models/user.model.js';

export const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return errorResponse(res, 'Not authorized', 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    return errorResponse(res, 'Not authorized', 401);
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return errorResponse(
        res,
        'User role not authorized to access this route',
        403
      );
    }
    next();
  };
};