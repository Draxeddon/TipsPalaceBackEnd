import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import Role from '../models/role.model.js';
import { createAccessToken } from '../libs/jwt.js';
import { TOKEN_SECRET } from '../config.js';

export const esAdulto = (fechaNacimiento) => {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  const edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate()))
    return edad - 1 >= 18;
  return edad >= 18;
};

export const findUserByEmail = (email) => User.findOne({ email });
export const findUserById = (id) => User.findById(id);
export const findRoleByName = (roleName) => Role.findOne({ role: roleName });

export const hashPassword = (password) => bcrypt.hash(password, 10);
export const comparePassword = (password, hash) => bcrypt.compare(password, hash);

export const createUser = async ({ username, email, password, fechaNacimiento, roleId }) => {
  const passwordHash = await hashPassword(password);
  const newUser = new User({
    username,
    email,
    password: passwordHash,
    fechaNacimiento: new Date(fechaNacimiento),
    role: roleId,
  });

  return newUser.save();
};

export const createAuthCookie = (res, token) => {
  const cookieOptions = process.env.ENVIRONMENT === 'local'
    ? { sameSite: 'lax' }
    : { sameSite: 'none', secure: true };

  res.cookie('token', token, cookieOptions);
};

export const buildUserResponse = (user, roleName) => ({
  id: user._id,
  username: user.username,
  email: user.email,
  role: user.role,
  roleName,
});

export const verifyJwtToken = (token) => new Promise((resolve, reject) => {
  jwt.verify(token, TOKEN_SECRET, (err, user) => {
    if (err) return reject(err);
    resolve(user);
  });
});

export const signToken = (payload) => createAccessToken(payload);
