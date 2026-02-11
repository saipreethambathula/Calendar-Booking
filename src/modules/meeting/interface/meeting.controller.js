const service = require("../service/meeting.service");

async function create(req, res, next) {
  try {
    const { userId, title, startTime, endTime } = req.body;
    if (!userId || !title || !startTime || !endTime)
      return res.status(400).json({ message: "All fields are required" });
    if (new Date(startTime) >= new Date(endTime))
      return res
        .status(400)
        .json({ message: "startTime must be before endTime" });
    const meeting = await service.createMeeting({
      userId,
      title,
      startTime,
      endTime,
    });
    res.status(201).json(meeting);
  } catch (err) {
    next(err);
  }
}

async function list(req, res, next) {
  try {
    const meetings = await service.getMeetings(req.query);
    res.json(meetings);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const meeting = await service.updateMeeting(req.params.id, req.body);
    res.json(meeting);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await service.deleteMeeting(req.params.id);
    res.status(204).send({ message: "meeting deleted." });
  } catch (err) {
    next(err);
  }
}

module.exports = { create, list, update, remove };
