const User = require("../models/User");
//i add it now-----------
const bcrypt = require("bcryptjs");

// Admin create user
exports.createUserByAdmin = async (req, res) => {
  try {
    const { name, email, password, birth, phone } = req.body;

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ message: "Email déjà utilisé" });

    const hashedPassword = await bcrypt.hash(password || "123456", 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      birth,
      phone,
      role: "user"
    });

    await user.save();
    res.status(201).json({ message: "Utilisateur ajouté avec succès", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all users (admin only)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
