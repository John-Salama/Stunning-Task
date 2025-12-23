const express = require('express');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');

const Router = require('./routes/Router');

const AppError = require('./utils/AppError');
const globalErrorHandler = require('./controllers/errorController');

const app = express();

// Only enable trust proxy in production
if (process.env.NODE_ENV === 'production') {
  app.enable('trust proxy');
}

/* -------------------------------------------------------------------------- */
/*                                 MIDDLEWARE                                 */
/* -------------------------------------------------------------------------- */
//Implement CORS
app.use(cors());
//Access-Control-Allow-Origin allow all apps or domain to access our api

//for non-simple requests
app.options('*', cors());

//set secure http header
app.use(helmet());

//body parser and limit the body to 10kb only
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true }));

//compress the text sent to client using Gzip
app.use(compression());

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

//limit the req rate per hour
const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 1000,
  message: 'you reached the max number of request please try again in hour',
  standardHeaders: true,
  legacyHeaders: false,
  // Skip rate limiting in development if not behind a proxy
  skip: (req) =>
    process.env.NODE_ENV === 'development' && !req.get('x-forwarded-for'),
});
app.use('/api', limiter);

/* -------------------------------------------------------------------------- */
/*                                   ROUTES                                   */
/* -------------------------------------------------------------------------- */
app.use('/api/v1', Router);

//global middleware to handle unhandled routes
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

//middleware error handling if middleware with four parameters
app.use(globalErrorHandler);

/* -------------------------------------------------------------------------- */
/*                                   SERVER                                   */
/* -------------------------------------------------------------------------- */
module.exports = app;
