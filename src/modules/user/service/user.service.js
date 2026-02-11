const User = require("../model/user.model");
const bcrypt = require("bcrypt");

async function createUser({ name, email, password }) {
  if (!name || !email || !password) throw { status: 400, message: "All fields are required" };
  const hashedPassword = await bcrypt.hash(password, 10);
  return User.create({ name, email, password: hashedPassword });
}

async function getUser(id) {
  const user = await User.findByPk(id, { attributes: { exclude: ["password"] } });
  if (!user) throw { status: 404, message: "User not found" };
  return user;
}

module.exports = { createUser, getUser };
