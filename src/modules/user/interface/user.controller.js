const service = require("../service/user.service");

async function create(req, res, next) {
  try {
    const user = await service.createUser(req.body);
    res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (err) {
    next(err);
  }
}

async function get(req, res, next) {
  try {
    const user = await service.getUser(req.params.id);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

module.exports = { create, get };
