const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

router.get('/events', eventController.getEvents);
router.post('/events', eventController.createEvent);
router.post('/bookings', eventController.bookTicket);
router.post('/events/:id/attendance', eventController.checkAttendance);

module.exports = router;