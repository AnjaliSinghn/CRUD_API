
function sendResponse(res, statusCode, payload = [], message = null) {
  if (message) {
    return res.status(statusCode).json({ payload, message });
  }
  return res.status(statusCode).json(payload);
}
module.exports = sendResponse;