// Netlify Function 入口：把 Express app 包装成 serverless handler。
const serverless = require('serverless-http');
const app = require('../../app');

exports.handler = serverless(app);
