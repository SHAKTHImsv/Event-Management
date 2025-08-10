const bcrypt = require('bcrypt');
const StudentRegister = require('../models/StudentRagisterModel'); 
const multer = require('multer');

// Setup multer storage (adjust if already done in routes)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const extension = file.originalname.split('.').pop();
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + extension);
  }
});
const upload = multer({ storage: storage });

exports.registerWithProfile = [
  upload.single('profile'),
  async (req, res) => {
    try {
      const userData = req.body;

      // Check if profile picture was uploaded
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Profile picture is required'
        });
      }
      
      userData.profile = req.file.path;

      const existing = await StudentRegister.findOne({ email: userData.email });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: "User already registered"
        });
      }

      const hashedPassword = await bcrypt.hash(userData.password, 10);
      userData.password = hashedPassword;

      const newUser = await StudentRegister.create(userData);

      // exclude password from response
      const userResponse = newUser.toObject();
      delete userResponse.password;

      res.status(201).json({
        success: true,
        data: userResponse
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
];
