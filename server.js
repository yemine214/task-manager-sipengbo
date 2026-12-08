// 本地启动入口：先读取同目录 .env（若存在），再启动 Express。
const fs = require('fs');
const path = require('path');

const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  fs.readFileSync(envFile, 'utf8')
    .split(/\r?\n/)
    .forEach((line) => {
      const m = line.match(/^\s*([^#=]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    });
}

const app = require('./app');
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`任务管理系统已启动：http://localhost:${port}`);
});
