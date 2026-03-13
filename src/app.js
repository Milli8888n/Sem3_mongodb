const express = require('express');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
const session = require('express-session');
const flash = require('connect-flash');
const { errorHandler } = require('./middlewares/errorHandler');
const homeController = require('./controllers/homeController');
const buddyRoutes = require('./routes/buddyRoutes');
const categoryRoutes = require('./routes/categoryRoutes');

const app = express();

// 1. Cấu hình View Engine (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 2. Middlewares
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Cấu hình Session (Cần thiết cho Flash messages)
app.use(session({
    secret: 'pet_management_secret',
    resave: false,
    saveUninitialized: true
}));

app.use(flash());

// Middleware để truyền Flash messages vào tất cả các View
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    next();
});

// 3. Routes
app.use('/admin/buddy', buddyRoutes);
app.use('/admin/category', categoryRoutes);

// Trang chủ hiện thị Dashboard
app.get('/', homeController.getDashboard);

// Error Handler
app.use(errorHandler);

module.exports = app;