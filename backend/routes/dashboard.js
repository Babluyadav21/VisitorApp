const express = require('express');
const router = express.Router();
const VisitorRequest = require('../models/VisitorRequest');
const User = require('../models/User');

// GET Stats for Dashboard
router.get('/stats', async (req, res) => {
  try {
    const totalRegisteredVisitors = await User.countDocuments({ role: 'visitor' });
    const residents = await User.countDocuments({ role: 'resident' });
    const totalVisitorRequests = await VisitorRequest.countDocuments();
    const pendingRequests = await VisitorRequest.countDocuments({ status: 'pending' });
console.log("Dashboard stats API called");

    res.json({
      totalRegisteredVisitors,
      residents,
      totalVisitorRequests,
      pendingRequests
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});



module.exports = router;
