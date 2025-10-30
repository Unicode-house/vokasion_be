// Dummy data (anggap ini data dari DB)
const users = [
  { id: 1, name: "Budi Santoso", role: "Mahasiswa" },
  { id: 2, name: "Siti Nurhaliza", role: "Dosen" },
  { id: 3, name: "Andi Saputra", role: "Admin" },
];

// Controller untuk ambil semua user
export const getAllUsers = (req, res) => {
  res.json({
    success: true,
    message: "List of users",
    data: users,
  });
};

// Controller untuk ambil user berdasarkan ID
export const getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  res.json({
    success: true,
    data: user,
  });
};
