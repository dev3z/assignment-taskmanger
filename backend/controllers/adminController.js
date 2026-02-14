const User = require('../models/User');
const Task = require('../models/Task');

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete admin users' });
    }

    await Task.deleteMany({ user: user._id });
    await user.deleteOne();

    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    next(error);
  }
};
