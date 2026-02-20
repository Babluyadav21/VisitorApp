const express = require('express');
const router = express.Router();
const VisitorRequest = require('../models/VisitorRequest');
const User = require('../models/User');



// GET Recent Visitors (latest 10)
router.get('/recent-visitors', async (req, res) => {
  const visitors = await VisitorRequest.find().sort({ createdAt: -1 }).limit(5);
  console.log("Recent Visitors API called", visitors);
  res.json(visitors);
});



// ✅ GET ALL VISITOR REQUESTS (FOR ADMIN DASHBOARD)
router.get('/', async (req, res) => {
  try {
    const requests = await VisitorRequest.find().sort({createdAt:-1}).populate('toResidentId', 'name'); // Show resident name
    res.json(requests);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// ✅ ADD NEW VISITOR REQUEST
// ✅ ADD NEW VISITOR
router.post('/', async (req, res) => {
  try {
    console.log("dfdfs",req.body)
    const { name, phone } = req.body;

    // Create a new visitor entry
    const newVisitor = new VisitorRequest({
      name,
      phone,
      status: 'pending' // or 'approved' if you want default
    });

    const savedVisitor = await newVisitor.save();
    res.status(201).json(savedVisitor);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});



// ✅ APPROVE VISITOR REQUEST
router.post('/approve/:id', async (req, res) => {
  try {
    const request = await VisitorRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ msg: 'Request not found' });

    request.status = 'approved';
    request.qrCode = `QR-${request._id}`; // Simple QR Code placeholder
    await request.save();

    res.json({ msg: 'Visitor request approved', request });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// ✅ REJECT VISITOR REQUEST
router.post('/reject/:id', async (req, res) => {
  try {
    const request = await VisitorRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ msg: 'Request not found' });

    request.status = 'rejected';
    await request.save();

    res.json({ msg: 'Visitor request rejected', request });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
