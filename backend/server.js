const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
    origin: 'http://localhost:3000', // Allow requests from the React frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
    allowedHeaders: ['Content-Type'] // Allowed headers
}));
app.use(express.json()); // Middleware to parse JSON bodies

let posts = [
    { id: 1, title: 'Bài viết đầu tiên', content: 'Nội dung bài 1', author: 'Admin' },
    { id: 2, title: 'Hướng dẫn NextJS', content: 'Nội dung bài 2', author: 'Admin' },
];

app.get('/api/posts', (req, res) => {
    res.json(posts);
});

app.listen(5000, () => {
    console.log('Backend is running on port 5000');
});

app.post('/api/posts', (req, res) => {
    const { title, content, author } = req.body;

    if (!title || !content || !author){
        return res.status(400).json({ error: 'Thiếu dữ liệu' });
    }

    const newPost = {
        id: Date.now(),
        title,
        content,
        author,
        createdAt: new Date().toISOString()
    };
    posts.push(newPost);
    res.status(201).json(newPost);
});

app.delete('/api/posts/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = posts.findIndex(post => post.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Bài viết không tồn tại' });
    }

    posts.splice(index, 1);
    res.json({ message: 'Bài viết đã được xóa' });
});