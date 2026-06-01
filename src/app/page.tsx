"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import TargetVocab from "@/components/TargetVocab";
import ChatArea, { ChatMessage } from "@/components/ChatArea";
import InputArea from "@/components/InputArea";
import BoneAnimation from "@/components/BoneAnimation";
import { detectVocab, getInitialVocabState, generateId } from "@/lib/vocab";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Wer wer! 🐶 欢迎来到雅思 Part 3 模拟考场！\n\n今天你要想办法把 `double-edged sword` 和 `inevitable` 这两个词塞进你的回答里赚骨头！🦴\n\n准备好了就打字告诉我「来吧」！",
};

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [vocabList, setVocabList] = useState(getInitialVocabState());
  const [isLoading, setIsLoading] = useState(false);
  const [bones, setBones] = useState<{ id: string; x: number }[]>([]);

  // 触发骨头动画
  const triggerBone = useCallback(() => {
    const id = generateId();
    const x = Math.random() * 200 + 100; // 随机水平位置
    setBones((prev) => [...prev, { id, x }]);
    setTimeout(() => {
      setBones((prev) => prev.filter((b) => b.id !== id));
    }, 2000);
  }, []);

  // 发送消息到 API
  const sendMessage = useCallback(
    async (userText: string) => {
      // 1. 显示用户消息
      const userMsg: ChatMessage = {
        id: generateId(),
        role: "user",
        content: userText,
      };
      setMessages((prev) => [...prev, userMsg]);

      // 2. 词汇检测
      const found = detectVocab(userText);
      if (found.length > 0) {
        setVocabList((prev) =>
          prev.map((v) =>
            found.includes(v.word) ? { ...v, activated: true } : v
          )
        );
        // 每个匹配的词触发一个骨头
        found.forEach((_, i) => {
          setTimeout(() => triggerBone(), i * 300);
        });
      }

      // 3. 调用 API
      setIsLoading(true);
      try {
        const history = [...messages, userMsg].map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
        });

        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }

        const data = await res.json();
        const assistantMsg: ChatMessage = {
          id: generateId(),
          role: "assistant",
          content: data.reply || "呜呜，Bagel 脑子短路了... 🐶💥",
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        console.error("Chat error:", err);
        const errorMsg: ChatMessage = {
          id: generateId(),
          role: "assistant",
          content:
            "嗷呜... 连接出了点问题 🐶💦 请检查网络或 API 配置后重试！",
        };
        setMessages((prev) => [...prev, errorMsg]);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, triggerBone]
  );

  // 求助按钮
  const handleHelp = useCallback(() => {
    sendMessage("我不太会说，能给我一些中文提示吗？");
  }, [sendMessage]);

  return (
    <div className="flex flex-col h-full">
      <Header />
      <TargetVocab vocabList={vocabList} />
      <ChatArea messages={messages} isLoading={isLoading} />
      <InputArea onSend={sendMessage} onHelp={handleHelp} disabled={isLoading} />
      <BoneAnimation bones={bones} />
    </div>
  );
}
