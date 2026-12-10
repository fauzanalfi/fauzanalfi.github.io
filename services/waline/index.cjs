const Application = require('@waline/vercel');

function requestPath(ctx) {
  return String(ctx.path || '').split('?')[0];
}

function isEmailRegistration(ctx) {
  return ctx.method === 'POST' && /^\/(?:api\/)?user\/?$/iu.test(requestPath(ctx));
}

function isSocialAccountRequest(ctx) {
  return /^\/(?:api\/)?oauth(?:\/|$)/iu.test(requestPath(ctx));
}

const app = Application({
  plugins: [
    {
      middlewares: [
        async (ctx, next) => {
          if (isEmailRegistration(ctx) || isSocialAccountRequest(ctx)) {
            ctx.status = 403;
            ctx.body = {
              errno: 403,
              errmsg: 'New accounts cannot be created.',
            };
            return;
          }
          await next();
        },
      ],
    },
  ],
  async postSave() {
    // Hook kept for future notifications (email/webhook).
  },
});

module.exports = function handler(req, res) {
  const path = String(req.url || '').split('?')[0];
  if ((req.method === 'GET' || req.method === 'HEAD') && /^\/ui\/register\/?$/iu.test(path)) {
    res.statusCode = 302;
    res.setHeader('Location', '/ui/login');
    res.end();
    return;
  }
  return app(req, res);
};
