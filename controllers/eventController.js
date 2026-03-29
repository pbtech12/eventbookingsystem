const db = require('../config/db');
const crypto = require('crypto');

exports.getEvents = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM events WHERE event_date >= NOW()');
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
};


exports.createEvent = async (req, res) => {
    const { title, description, date, capacity } = req.body;
    if (!title || !date || !capacity) return res.status(400).json({ error: 'Missing fields' });

    try {
        const [result] = await db.query(
            'INSERT INTO events (title, description, event_date, total_capacity, remaining_tickets) VALUES (?, ?, ?, ?, ?)',
            [title, description, date, capacity, capacity]
        );
        res.status(201).json({ id: result.insertId, message: 'Event created successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.bookTicket = async (req, res) => {
    const { user_id, event_id } = req.body;
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const [events] = await connection.query('SELECT remaining_tickets FROM events WHERE id = ? FOR UPDATE', [event_id]);

        if (events.length === 0 || events[0].remaining_tickets <= 0) {
            throw new Error('No tickets available');
        }

        const uniqueCode = crypto.randomBytes(3).toString('hex').toUpperCase();
        await connection.query('UPDATE events SET remaining_tickets = remaining_tickets - 1 WHERE id = ?', [event_id]);
        await connection.query('INSERT INTO bookings (user_id, event_id, unique_code) VALUES (?, ?, ?)', [user_id, event_id, uniqueCode]);

        await connection.commit();
        res.status(201).json({ message: 'Booking successful', code: uniqueCode });
    } catch (err) {
        await connection.rollback();
        res.status(400).json({ error: err.message });
    } finally {
        connection.release();
    }
};

exports.checkAttendance = async (req, res) => {
    const { code } = req.body;
    const eventId = req.params.id;

    try {
        const [rows] = await db.query(
            'SELECT COUNT(*) as ticketCount FROM bookings WHERE event_id = ? AND unique_code = ?',
            [eventId, code]
        );
        
        if (rows[0].ticketCount > 0) {
            res.status(200).json({ status: 'Verified', tickets_booked: rows[0].ticketCount });
        } else {
            res.status(404).json({ error: 'Invalid code for this event' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};