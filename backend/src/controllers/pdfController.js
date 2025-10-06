const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const PDF = require('../models/PDF');

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/pdfs/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed!'), false);
    }
  }
}).single('pdf');

// Upload PDF
exports.uploadPDF = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
      // Extract text from PDF
      const dataBuffer = fs.readFileSync(req.file.path);
      const pdfData = await pdfParse(dataBuffer);

      // Save PDF info to database
      const pdf = new PDF({
        filename: req.file.filename,
        originalName: req.file.originalname,
        path: req.file.path,
        textContent: pdfData.text,
        pageCount: pdfData.numpages
      });

      await pdf.save();

      res.status(201).json({
        message: 'PDF uploaded successfully',
        pdf: {
          id: pdf._id,
          filename: pdf.originalName,
          pageCount: pdf.pageCount
        }
      });
    } catch (error) {
      console.error('Error processing PDF:', error);
      res.status(500).json({ error: 'Failed to process PDF' });
    }
  });
};

// Get all PDFs
exports.getAllPDFs = async (req, res) => {
  try {
    const pdfs = await PDF.find().select('-textContent').sort('-createdAt');
    res.json({ pdfs });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch PDFs' });
  }
};

// Get single PDF
exports.getPDF = async (req, res) => {
  try {
    const pdf = await PDF.findById(req.params.id);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }
    
    // Send the PDF file
    res.sendFile(path.resolve(pdf.path));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch PDF' });
  }
};

// Delete PDF
exports.deletePDF = async (req, res) => {
  try {
    const pdf = await PDF.findById(req.params.id);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    // Delete file from filesystem
    fs.unlinkSync(pdf.path);

    // Delete from database
    await pdf.deleteOne();

    res.json({ message: 'PDF deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete PDF' });
  }
};