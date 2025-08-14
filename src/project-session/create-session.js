module.exports = {
  createSession: () => {
    const SessionManager = require("./blogit-session");
    return new SessionManager();
  },
};
