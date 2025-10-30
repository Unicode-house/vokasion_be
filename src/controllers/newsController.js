// dummy data
let newsData = [
  { id: 1, title: "A", content: "....", author: "Admin", date: "2025-10-29" },
];

export const getAllNews = (req, res) => {
  res.json({ success: true, data: newsData });
};

export const createNews = (req, res) => {
  const { title, content, author } = req.body;
  if (!title || !content || !author) {
    return res.status(400).json({ success: false, message: "title, content, author wajib." });
  }
  const newItem = { id: newsData.length + 1, title, content, author, date: new Date().toISOString().split("T")[0] };
  newsData.push(newItem);
  res.status(201).json({ success: true, message: "Berita ditambahkan", data: newItem });
};
