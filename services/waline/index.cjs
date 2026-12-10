const Application = require('@waline/vercel');

module.exports = Application({
  plugins: [],
  async postSave() {
    // Hook kept for future notifications (email/webhook).
  },
});
