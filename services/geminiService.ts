
import { GoogleGenAI } from "@google/genai";

// As per instructions, assume process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const getPrompt = (transcript: string) => `
You are an expert financial analyst assistant. Your task is to read the provided earnings conference call transcript, identify the company's stock ticker, and summarize the call in a structured, clear, and concise format in Korean.

First, on a single line, provide the stock ticker in the format "TICKER: [symbol]". For example, "TICKER: AAPL". If you cannot determine the ticker with high confidence, write "TICKER: UNKNOWN". Do not write anything else on this line. Then, add two newlines and provide the summary.

Follow these formatting rules for the summary STRICTLY:
1.  Identify key sections like "실적요약" (Earnings Summary), "부문별 상세 실적" (Segment Details), "주요 시장별 동향 및 전망" (Market Trends & Outlook), "M&A 및 재무 현황" (M&A and Financial Status), and "가이던스" (Guidance). If a section does not exist in the transcript, omit it.
2.  Use a '#' prefix for main section titles (e.g., '#실적요약').
3.  Under each section, use bullet points ('- ' or '• ') for key takeaways.
4.  If a bullet point acts as a sub-header for a group of items, it MUST end with a colon (e.g., '- 주요 제품별 매출:').
5.  For the "Q&A 요약" (Q&A Summary) section, include EVERY question and answer pair from the transcript. Do not omit any. However, do not provide a direct, literal translation of the content. Instead, REPHRASE and SUMMARIZE the content of each question and answer concisely to capture its core meaning.
6.  Prefix each question with 'Q. ' and each answer with 'A. '. Ensure there is a space after the prefix.
7.  Keep common financial acronyms like 'Non-GAAP', 'YoY', 'QoQ', 'EPS', 'P/E' in their original English form. Do not translate them into Korean.

Here are two examples of the desired output format:

---
EXAMPLE 1 (output for a hypothetical Apple transcript):
TICKER: AAPL

#실적요약
- 매출: $61.9억 (+53% YoY) vs 컨센 $55.7억
- Non-GAAP EPS: $0.93(+86% YoY) vs 컨센 $0.80

#Q&A 요약
Q. 높은 증분 이익률의 배경은 무엇인가요?
A. 매출 성장이 수익성으로 잘 연결되었고, 인수한 CIT 같은 기업들의 성과가 좋아서 전체 이익률 개선에 기여했습니다.
---
EXAMPLE 2 (output for a hypothetical company transcript):
TICKER: F

#실적
• 매출: $30.7b vs 컨센 $30.8b
• Non-GAAP EPS: $0.540 VS 컨센 $0.536

#Q&A 요약
Q: "누구와도 자산을 바꾸지 않겠다"는 발언은 앞으로 M&A 없이 현재 자산으로만 성장하겠다는 의미인가요?
A: 향후 5년간 성공에 필요한 자산을 모두 갖췄다는 의미이지만, M&A 가능성을 완전히 배제하는 것은 아닙니다.
---

Now, please process the following transcript and provide the ticker and summary in the specified format.

Transcript:
${transcript}
`;

export const summarizeTranscript = async (transcript: string): Promise<string> => {
  try {
    const geminiResponse = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: getPrompt(transcript),
    });

    const summary = geminiResponse.text;
    if (!summary) {
        throw new Error("Received an empty summary from the AI model.");
    }
    return summary;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Provide a more user-friendly error message.
    throw new Error("Failed to generate summary from the AI model. Please check the console for details.");
  }
};