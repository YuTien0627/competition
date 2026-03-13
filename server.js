/**
 * NHQA 診斷平台 - 後端 API 代理
 * 用途：安全地代理 Anthropic API，避免 API Key 暴露在前端
 * 
 * 安裝：npm install express cors node-fetch dotenv
 * 啟動：node server.js
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// 靜態檔案（前端）
app.use(express.static(path.join(__dirname, '.')));

// API 代理端點
app.post('/api/analyze', async (req, res) => {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: '伺服器未設定 API Key，請聯絡管理員。' });
  }

  try {
    // Dynamic import for node-fetch compatibility
    const { default: fetch } = await import('node-fetch');
    
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || '分析失敗' });
    }

    res.json(data);
  } catch (err) {
    console.error('API proxy error:', err);
    res.status(500).json({ error: '伺服器內部錯誤：' + err.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n🏥 NHQA 診斷平台已啟動`);
  console.log(`📡 http://localhost:${PORT}`);
  console.log(`\n設定方式：請在 .env 檔案中加入 ANTHROPIC_API_KEY=sk-ant-...\n`);
});
