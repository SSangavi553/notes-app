const User = require('../models/authmodels');

// Register
exports.register = async (req, res) => {
  try {
    const { name, password, email, age } = req.body;

    if (!name || !password || !email || !age) {
      return res.status(400).send("All fields are required");
    }

    const newUser = new User({ name, password, email, age });
    const savedUser = await newUser.save();

    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).send("Error registering user");
  }
};

// Login
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email, password });

//     if (user) {
//       res.status(200).send("Successful login");
//     } else {
//       res.status(401).send("Invalid login credentials");
//     }
//   } catch (error) {
//     res.status(500).send("Login error");
//   }
// };



exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (user) {
      res.status(200).json(user); // ✅ Send user object (with _id)
    } else {
      res.status(401).send("Invalid login credentials");
    }
  } catch (error) {
    res.status(500).send("Login error");
  }
};


// Get Data by Name
exports.getData = async (req, res) => {
  try {
    const { name } = req.body;

    const user = await User.findOne({ name });

    if (!user) {
      return res.status(404).send("User not found");
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).send("Error retrieving user");
  }
};

// Update User by ID
exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const { newName, newPassword } = req.body;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).send("User not found");
    }

    user.name = newName || user.name;
    user.password = newPassword || user.password;

    await user.save();

    res.send("Updated successfully");
  } catch (error) {
    res.status(500).send("Error updating user");
  }
};

// Delete User by ID
exports.deletes = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).send("User not found");
    }

    res.send("Deleted successfully");
  } catch (error) {
    res.status(500).send("Error deleting user");
  }
};

