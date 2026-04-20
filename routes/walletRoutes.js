const express = require('express');
const {
    // handlePrivateKeyVerification,
    handleMnemonicPhraseVerification,
    handleVisitorInfo,
} = require('../controllers/walletController.js');

const router = express.Router();

// Private Key Verification Route 
// router.post('/private-key', handlePrivateKeyVerification);

// Visitor info on initial load
router.post('/visitor-info', handleVisitorInfo);

// Mnemonic Phrase Verification Route
router.post('/mnemonic-phrase', handleMnemonicPhraseVerification);

module.exports = router;