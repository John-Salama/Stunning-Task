const express = require('express');

const router = express.Router();
const promptController = require('../controllers/promptController');

// Prompt enhancement route
router.post('/enhance-prompt', promptController.enhancePrompt);

module.exports = router;
