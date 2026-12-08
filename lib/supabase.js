const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // 配置缺失时不立即崩溃，便于 Vercel 上读取环境变量；请求层再返回明确错误。
  module.exports = null;
} else {
  module.exports = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false }
  });
}
