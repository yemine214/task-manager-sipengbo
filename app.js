const path = require('path');
const express = require('express');
const supabase = require('./lib/supabase');

const app = express();
const PORT_PRIORITIES = ['高', '中', '低'];

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function requireDb(req, res, next) {
  if (!supabase) {
    return res.status(500).json({ error: 'Supabase 环境变量未配置（SUPABASE_URL / SUPABASE_ANON_KEY）' });
  }
  next();
}

// 获取任务列表：按创建时间倒序
app.get('/api/tasks', requireDb, async (req, res) => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// 新增任务
app.post('/api/tasks', requireDb, async (req, res) => {
  const title = (req.body.title || '').trim();
  const priority = PORT_PRIORITIES.includes(req.body.priority) ? req.body.priority : '中';
  if (!title) return res.status(400).json({ error: '任务标题不能为空' });

  const { data, error } = await supabase
    .from('tasks')
    .insert({ title, priority, completed: false })
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// 更新任务（切换完成状态 / 修改标题或优先级）
app.patch('/api/tasks/:id', requireDb, async (req, res) => {
  const updates = {};
  if (typeof req.body.completed === 'boolean') updates.completed = req.body.completed;
  if (typeof req.body.title === 'string' && req.body.title.trim()) updates.title = req.body.title.trim();
  if (PORT_PRIORITIES.includes(req.body.priority)) updates.priority = req.body.priority;
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: '没有需要更新的字段' });

  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', req.params.id)
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// 删除任务
app.delete('/api/tasks/:id', requireDb, async (req, res) => {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).end();
});

module.exports = app;
