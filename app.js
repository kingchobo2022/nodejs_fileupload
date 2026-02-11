require('dotenv').config();
const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

// EJS Setting
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Multer 저장소 설정
const storage1 = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // 파일이 저장될 폴더
    }
    ,
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage1 });

app.get('/', (req, res) => {
    res.render('index', { imagePath: null });
})

app.post('/upload', upload.single('image'), (req, res) => {
    if(!req.file) {
        return res.send('파일이 업로드되지 않았습니다.');
    }
    res.render('index', { imagePath: `/uploads/${req.file.filename}` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})