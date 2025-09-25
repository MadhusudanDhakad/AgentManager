// middleware/uploadMiddleware.js
const multer = require('multer');
const path = require('path');

// file storage (in memory — we’ll parse directly, not save to disk)
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowed = ['.csv', '.xlsx', '.xls'];
  if (!allowed.includes(ext)) {
    return cb(new Error('Only CSV, XLSX, and XLS files are allowed'), false);
  }
  cb(null, true);
};

const upload = multer({ storage, fileFilter });

module.exports = upload;