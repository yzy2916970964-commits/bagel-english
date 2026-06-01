# Proposal: Bagel English MVP

## Intent
开发一款名为「Bagel English」的 AI 英语口语练习 Web App MVP。

## Scope
- 单页面 SPA，移动端优先
- 比格犬 AI 考官引导 IELTS Part 3 口语练习
- 目标词汇检测 + 游戏化反馈
- Web Speech API 语音输入
- OpenAI GPT-4o 后端对话

## Tech Stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Framer Motion (动画)
- lucide-react (图标)
- OpenAI SDK
- Web Speech API

## Files to Create
- `src/app/page.tsx` — 主页面
- `src/app/layout.tsx` — 布局
- `src/app/globals.css` — 全局样式
- `src/app/api/chat/route.ts` — AI 对话 API
- `src/components/Header.tsx` — 顶部状态栏
- `src/components/TargetVocab.tsx` — 目标词汇卡片
- `src/components/ChatArea.tsx` — 聊天区域
- `src/components/InputArea.tsx` — 底部输入区
- `src/components/BoneAnimation.tsx` — 骨头飘感动画
- `src/lib/vocab.ts` — 词汇检测逻辑

## Risks
- Web Speech API 浏览器兼容性（主要支持 Chrome）
- OpenAI API key 需要用户配置
