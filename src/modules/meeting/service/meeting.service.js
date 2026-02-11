const Meeting = require("../model/meeting.model");
const { Op } = require("sequelize");

async function checkConflict({ userId, startTime, endTime, excludeId }) {
  const conflict = await Meeting.findOne({
    where: {
      userId,
      ...(excludeId ? { id: { [Op.ne]: excludeId } } : {}),
      startTime: { [Op.lt]: endTime },
      endTime: { [Op.gt]: startTime },
    },
  });
  return conflict;
}

async function createMeeting(data) {
  const conflict = await checkConflict(data);
  if (conflict) throw { status: 400, message: "Time slot already booked" };
  return Meeting.create(data);
}

async function updateMeeting(id, data) {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) throw { status: 404, message: "Meeting not found" };
  const conflict = await checkConflict({ ...data, excludeId: id });
  if (conflict) throw { status: 400, message: "Time slot already booked" };
  return meeting.update(data);
}

async function getMeetings(filters) {
  const where = {};
  if (filters.userId) where.userId = filters.userId;
  if (filters.startDate && filters.endDate) {
    where.startTime = { [Op.gte]: filters.startDate };
    where.endTime = { [Op.lte]: filters.endDate };
  }
  return Meeting.findAll({ where });
}

async function deleteMeeting(id) {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) throw { status: 404, message: "Meeting not found" };
  await meeting.destroy();
  return;
}

module.exports = { createMeeting, updateMeeting, getMeetings, deleteMeeting };
