# NHQA 診斷平台 — 部署說明

## 快速開始（本機測試）

### 1. 安裝 Node.js
https://nodejs.org 下載安裝（建議 v18 以上）

### 2. 安裝套件
```
npm install
```

### 3. 設定 API Key
複製 `.env.example` 為 `.env`，填入你的 Anthropic API Key：
```
ANTHROPIC_API_KEY=sk-ant-你的金鑰
```
> API Key 申請：https://console.anthropic.com

### 4. 啟動伺服器
```
node server.js
```

### 5. 開啟瀏覽器
前往 http://localhost:3000

---

## 免費雲端部署（推薦：Render.com）

1. 到 https://render.com 免費註冊
2. 點 "New Web Service" → 連接你的 GitHub repo
3. 設定：
   - Build Command: `npm install`
   - Start Command: `node server.js`
4. 在 Environment Variables 加入：
   - Key: `ANTHROPIC_API_KEY`
   - Value: 你的 API Key
5. 點 Deploy → 幾分鐘後取得公開網址

**費用**：Render 免費方案足夠小規模使用（每月 750 小時）

---

## 其他部署選項

| 平台 | 免費額度 | 適合情境 |
|------|---------|---------|
| Render.com | 750h/月 | 推薦，最簡單 |
| Railway.app | $5 免費額度 | 速度較快 |
| Fly.io | 3個免費VM | 進階用戶 |
| 自有主機 | 無限制 | 有IT支援 |

---

## 檔案結構

```
nhqa-website/
├── index.html      # 前端網站（單一檔案，所有頁面）
├── server.js       # 後端 API 代理
├── package.json    # Node.js 套件設定
├── .env.example    # 環境變數範本
└── README.md       # 本說明文件
```

---

## API 費用估算

使用 Claude Sonnet 4，每次分析約：
- 輸入：~5,000 tokens（報告書內容）
- 輸出：~1,500 tokens（診斷結果）
- 費用：約 **NT$0.5–1 元 / 次**

---

## 常見問題

**Q：上傳 PDF 後沒有反應？**
A：請確認 `.env` 中 API Key 正確，且伺服器已啟動。

**Q：分析結果不準確？**
A：AI 分析為輔助參考，建議搭配人工審閱。PDF 中若有大量圖片（非文字），萃取效果較差。

**Q：可以同時多人使用嗎？**
A：可以，但 Anthropic API 有速率限制（預設 5 requests/min）。
