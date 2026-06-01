/**
 * 词汇检测工具
 * 检查用户消息是否包含目标词汇（忽略大小写和标点）
 */

export const TARGET_VOCAB = ["double-edged sword", "inevitable"] as const;

export function detectVocab(message: string): string[] {
  // 移除标点，转小写
  const normalized = message.toLowerCase().replace(/[.,!?;:'"()]/g, " ").replace(/\s+/g, " ");
  const found: string[] = [];

  for (const word of TARGET_VOCAB) {
    if (normalized.includes(word.toLowerCase())) {
      found.push(word);
    }
  }

  return found;
}

export function getInitialVocabState() {
  return TARGET_VOCAB.map((word) => ({
    word,
    activated: false,
  }));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
