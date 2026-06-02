import User from '../models/user.model.js';
import Role from '../models/role.model.js';
import {
  esAdulto,
  findUserByEmail,
  findUserById,
  findRoleByName,
  createUser,
  createAuthCookie,
  buildUserResponse,
  verifyJwtToken,
  comparePassword,
  signToken,
} from '../services/auth.service.js';

const roleUser = process.env.SETUP_ROLE_USER;

export const verifyToken = async (req, res) => {
  const { token } = req.cookies;
  if (!token)
    return res.status(400).json({ message: ['No autorizado'] });

  try {
    const payload = await verifyJwtToken(token);
    const userFound = await findUserById(payload.id);
    if (!userFound)
      return res.status(401).json({ message: ['Usuario no encontrado'] });

    const roleDoc = await Role.findById(userFound.role);
    return res.json(buildUserResponse(userFound, roleDoc?.role || 'user'));
  } catch (error) {
    return res.status(401).json({ message: ['No autorizado'] });
  }
};

export const register = async (req, res) => {
  try {
    const { username, email, password, fechaNacimiento } = req.body;

    if (!esAdulto(fechaNacimiento))
      return res.status(400).json({ message: ['Debes tener al menos 18 años para registrarte'] });

    const userFound = await findUserByEmail(email);
    if (userFound)
      return res.status(400).json({ message: ['El email ya está registrado'] });

    const role = await findRoleByName(roleUser);
    if (!role)
      return res.status(400).json({ message: ['El rol para usuarios no está definido'] });

    const userSaved = await createUser({
      username,
      email,
      password,
      fechaNacimiento,
      roleId: role._id,
    });

    const token = await signToken({ id: userSaved._id });
    createAuthCookie(res, token);

    res.json(buildUserResponse(userSaved, role.role));
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: ['Error al registrar usuario'] });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userFound = await findUserByEmail(email);
    if (!userFound)
      return res.status(400).json({ message: ['Usuario no encontrado'] });

    const isMatch = await comparePassword(password, userFound.password);
    if (!isMatch)
      return res.status(400).json({ message: ['La contraseña no coincide'] });

    const role = await Role.findById(userFound.role);
    if (!role)
      return res.status(400).json({ message: ['Rol no encontrado'] });

    const token = await signToken({ id: userFound._id });
    createAuthCookie(res, token);

    res.json(buildUserResponse(userFound, role.role));
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: ['Error al iniciar sesión'] });
  }
};

export const logout = (req, res) => {
  res.cookie('token', '', { expires: new Date(0) });
  return res.status(200).json({ message: ['Sesión finalizada'] });
};

export const profile = async (req, res) => {
  const userFound = await findUserById(req.user.id);
  if (!userFound)
    return res.status(400).json({ message: ['Usuario no encontrado'] });

  return res.json({
    id: userFound._id,
    username: userFound.username,
    email: userFound.email,
    fechaNacimiento: userFound.fechaNacimiento,
  });
};
