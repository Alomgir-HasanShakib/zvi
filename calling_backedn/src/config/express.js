import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';

const configureExpress = (app) => {
  // Basic middleware
  app.enable('trust proxy');
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));
  app.use(cors());
  app.use(helmet());
  app.use(morgan('combined'));
  app.use(compression());
  
  // Security middleware
  app.use(mongoSanitize());
  app.use(xss());
  // app.use(limiter);
  
  // Serve static files from uploads directory
  app.use('/uploads', express.static('uploads'));
};

export default configureExpress;