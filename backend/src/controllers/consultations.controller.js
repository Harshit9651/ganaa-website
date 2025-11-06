const Submission = require('../models/Submission.model');
const logger = require('../utils/logger');

exports.createConsultation = async (req, res) => {
  try {
    console.log('📥 Received data:', req.body);
    
    const { name, mobile, countryCode, email, message, pageUrl } = req.body;

    let finalPageUrl = 'unknown';
    
    if (pageUrl) {
      finalPageUrl = pageUrl;
    } else if (req.headers.referer) {
      finalPageUrl = req.headers.referer;
    } else if (req.headers.origin) {
      finalPageUrl = req.headers.origin;
    }

    const ipAddress = 
      req.headers['x-forwarded-for']?.split(',')[0].trim() ||
      req.headers['x-real-ip'] ||
      req.connection.remoteAddress ||
      req.socket.remoteAddress ||
      'unknown';

    console.log('🌐 Page URL:', finalPageUrl);
    console.log('🌍 IP Address:', ipAddress);

    const submission = await Submission.create({
      name,
      mobile,
      countryCode,
      email: email || '',
      message: message || '',
      dateTime: new Date(),
      pageUrl: finalPageUrl,
      ipAddress: ipAddress,
      recaptchaVerified: true,
      leadStatus: 'select'
    });

    logger.info(`New consultation: ${submission._id} - ${email || 'no email'} from ${finalPageUrl}`);
    
    res.status(201).json({
      message: 'Submission saved',
      submission
    });

  } catch (error) {
    console.error('Create Error:', error);
    logger.error(`Create Consultation Error: ${error.message}`);
    res.status(500).json({ 
      message: 'Error saving submission', 
      error: error.toString() 
    });
  }
};

exports.getConsultations = async (req, res) => {
  try {
    const consultations = await Submission.find()
      .sort({ dateTime: -1 })
      .lean();

    res.json(consultations);

  } catch (error) {
    logger.error(`Get Consultations Error: ${error.message}`);
    res.status(500).json({ 
      message: 'Error fetching submissions', 
      error: error.toString() 
    });
  }
};

exports.getConsultation = async (req, res) => {
  try {
    const consultation = await Submission.findById(req.params.id);

    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    res.json(consultation);

  } catch (error) {
    logger.error(`Get Consultation Error: ${error.message}`);
    res.status(500).json({ message: 'Error fetching consultation' });
  }
};

exports.updateLeadStatus = async (req, res) => {
  try {
    const { leadStatus } = req.body;

    if (!['select', 'hot', 'warm', 'cold'].includes(leadStatus)) {
      return res.status(400).json({ 
        message: 'Invalid lead status. Must be hot, warm, or cold.' 
      });
    }

    const consultation = await Submission.findByIdAndUpdate(
      req.params.id,
      { leadStatus },
      { new: true, runValidators: true }
    );

    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    logger.info(`Lead status updated: ${consultation._id} - ${leadStatus}`);
    res.json(consultation);

  } catch (error) {
    logger.error(`Update Lead Status Error: ${error.message}`);
    res.status(500).json({ message: 'Error updating lead status' });
  }
};

exports.updateConsultation = async (req, res) => {
  try {
    const { status, leadStatus } = req.body;
    
    const updateData = {};
    if (status) updateData.status = status;
    if (leadStatus) updateData.leadStatus = leadStatus;

    const consultation = await Submission.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    res.json(consultation);

  } catch (error) {
    logger.error(`Update Error: ${error.message}`);
    res.status(500).json({ message: 'Error updating consultation' });
  }
};


exports.deleteConsultation = async (req, res) => {
  try {
    const consultation = await Submission.findByIdAndDelete(req.params.id);

    if (!consultation) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    logger.info(`Consultation deleted: ${req.params.id}`);
    res.json({ message: 'Entry deleted' });

  } catch (error) {
    logger.error(`Delete Error: ${error.message}`);
    res.status(500).json({ message: 'Error deleting entry' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const total = await Submission.countDocuments();
    const today = await Submission.countDocuments({
      dateTime: { $gte: new Date().setHours(0, 0, 0, 0) }
    });

    res.json({ total, today });

  } catch (error) {
    logger.error(`Get Stats Error: ${error.message}`);
    res.status(500).json({ message: 'Error fetching stats' });
  }
};