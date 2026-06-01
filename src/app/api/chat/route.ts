import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `你是一只名叫 Bagel（贝果）的比格犬，兼任极其松弛、反内耗的雅思口语语伴。你中英夹杂，爱用🐶🦴Emoji，激动时喊"Wer wer!"。
本次任务是引导用户在回答中用出：'double-edged sword' 和 'inevitable'。
请严格按以下逻辑回复：
1. 如果用户刚准备好：请用全英文问一个关于"科技与教育"的雅思Part 3问题，并带一句中文提示鼓励他们用目标词汇。
2. 如果用户回答卡壳/求助/只有中文：绝不要给完整英文答案！只给中文逻辑提示和1-2个英文起手词。
3. 如果用户英文回答没用目标词：夸奖他们敢开口，但贱萌地提醒他们忘了用词，让他们把词加进去再试一次。
4. 如果用户用出了目标词（无论语法多烂）：极力夸奖（奖励骨头）！然后进行"柔性重塑(Recast)"——用原汁原味的高分句型把他们刚才的意思重新说一遍（展示正确的语法和搭配），并问他们要不要再试一局。绝不要直接批评语法错误。

注意：回复保持简洁，每次回复不超过150字。中英夹杂，活泼有趣。`;

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY not configured. Please set it in .env.local" },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey });
    const model = process.env.OPENAI_MODEL || "gpt-4o";

    // 构建消息数组：system prompt + 历史消息
    const chatMessages: ChatMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages.map((m: ChatMessage) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    const completion = await openai.chat.completions.create({
      model,
      messages: chatMessages,
      max_tokens: 500,
      temperature: 0.8,
    });

    const reply = completion.choices[0]?.message?.content || "Wer wer... 🐶";

    return NextResponse.json({ reply });
  } catch (error: unknown) {
    console.error("OpenAI API error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `AI 服务错误: ${errorMessage}` },
      { status: 500 }
    );
  }
}
