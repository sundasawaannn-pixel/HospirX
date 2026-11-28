// Helper function to find user by email
export const getUserByEmail = async (req, res, next) => {
  try {
    const { email } = req.params;
    
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found with this email' });
    }
    
    res.json({ user });
  } catch (err) {
    next(err);
  }
};
