const express = require("express");
const multer = require("multer");
const path = require("path");
const app = express();

// 1. Cấu hình nơi lưu trữ và tên file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads"); // File sẽ lưu vào thư mục uploads
    },
    filename: (req, file, cb) => {
        // Đặt tên file = Thời gian hiện tại + tên gốc để tránh trùng lặp
        cb(null, Date.now() + "-" + file.originalname);
    }
});

// 2. Cấu hình Multer để nhận tối đa 17 file cùng lúc
const uploadManyFiles = multer({ storage: storage }).array("many-files", 17);

// 3. Route hiển thị Form Upload
app.get("/", (req, res) => {
    res.send(`
        <h2>BÀI THỰC HÀNH SỐ 8 - UPLOAD FILE</h2>
        <form action="/upload" method="post" enctype="multipart/form-data">
            <input type="file" name="many-files" multiple />
            <br><br>
            <button type="submit">Upload Now</button>
        </form>
    `);
});

// 4. Route xử lý khi người dùng nhấn nút Upload
app.post("/upload", (req, res) => {
    uploadManyFiles(req, res, (err) => {
        if (err) {
            console.log(err);
            return res.send("Lỗi upload: " + err.message);
        }
        res.send("<h3>Upload nhiều file thành công!</h3><a href='/'>Quay lại</a>");
    });
});

// 5. Chạy server tại cổng 8017
app.listen(8017, () => {
    console.log("Server chạy tại http://localhost:8017");
});