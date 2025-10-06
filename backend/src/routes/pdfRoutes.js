const express = require('express');
const router = express.Router();
const pdfController = require('../controllers/pdfController');

router.post('/upload', pdfController.uploadPDF);
router.get('/', pdfController.getAllPDFs);
router.get('/:id', pdfController.getPDF);
router.delete('/:id', pdfController.deletePDF);

module.exports = router;