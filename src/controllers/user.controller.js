import User from '../models/user.model.js';

export const searchUsers = async (req, res) => {
  const { username } = req.query;
  if (!username || !username.trim())
    return res.status(400).json({ message: ['Ingresa un nombre de usuario para buscar'] });

  try {
    const users = await User.find(
      {
        username: { $regex: username.trim(), $options: 'i' },
        _id: { $ne: req.user.id },
      },
      'username'
    ).limit(10);

    res.json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: ['Error al buscar usuarios'] });
  }
};
