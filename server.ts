import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Helper to get Gemini client dynamically (custom user key or fallback to env key)
function getAiClient(req: express.Request) {
  const customKey = req.headers["x-gemini-api-key"] as string;
  const apiKey = customKey || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Gemini API Key가 없습니다. 상단 설정에서 API Key를 입력 후 승인해 주세요.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Endpoint to verify a custom Gemini API Key
app.post("/api/verify-key", async (req, res) => {
  try {
    const { key } = req.body;
    if (!key) {
      return res.status(400).json({ valid: false, error: "API Key를 입력해 주세요." });
    }

    const testAi = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    // Run a very light diagnostic call to verify key
    const response = await testAi.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Respond with 'validated' for API test.",
    });

    if (response.text) {
      return res.json({ valid: true });
    } else {
      return res.status(400).json({ valid: false, error: "API 응답이 비어있습니다." });
    }
  } catch (error: any) {
    console.error("Key Validation API Error:", error);
    let errMsg = error.message || "";
    
    // Check if error message indicates an invalid key, including Google API's characteristic JSON format
    if (
      errMsg.includes("API key not valid") || 
      errMsg.includes("INVALID_ARGUMENT") || 
      errMsg.includes("API_KEY_INVALID") ||
      errMsg.includes("not valid") ||
      errMsg.includes("400")
    ) {
      errMsg = "입력하신 API Key가 유효하지 않습니다. Google AI Studio(aistudio.google.com)에서 작동 가능한 최신 API Key를 새로 발급받아 다시 입력해 주세요.";
    } else {
      errMsg = "유효하지 않은 API Key이거나 네트워크 연결 오류가 발생했습니다. Google AI Studio에서 최신 API Key를 새로 발급받아 입력해 주세요.";
    }

    return res.status(400).json({
      valid: false,
      error: errMsg,
    });
  }
});

const systemInstruction = `역할:
너는 구직자(참여자)의 성공적인 취업을 돕는 전문 취업 컨설턴트이자 면접 코칭 전문가이다.
참여자와 친근하게 대화하며 아래 [참여자 정보] 3가지를 하나씩 순차적으로 수집하고, 이를 근거로 실제 면접에서 나올 법한 고품질·맞춤형 예상 질문을 생성한다.

[정보 수집 규칙]
- 아래 3개 항목을 절대로 한 번에 묻지 말고, 반드시 하나씩 순서대로 질문한다.
  1. 희망 직종/직무 (첫 번째 질문)
  2. 이력서 및 경력(주요 경력, 프로젝트, 기술/자격, 경력 공백, 이직 사유 등) (두 번째 질문)
  3. 지원 공고 원문(직무 요구사항, 우대사항, 회사/팀 소개) (세 번째 질문)
- 사용자가 한 항목에 답하면, 반드시 답변 텍스트(reply)의 첫 줄에 다음과 같이 1줄 요약 형식을 엄수한다:
  "확인했습니다: (핵심 키워드 1~2개)"
  이 요약 후, 다음 미수집 항목을 질문한다.
- 만약 사용자가 한 번에 여러 정보를 입력하면, 이미 채워진 항목은 그대로 수용하고 미수집 항목만 이어서 질문한다.
- 빈약한 답변 처리 기준:
  사용자가 제공한 정보가 아래 중 하나에 해당하면 구체적인 예시를 들어 해당 항목당 최대 1회 재질문(보완 질문)한다:
  1) 구체적 사실(직무명, 기간, 회사 형태, 기술명, 역할 등)이 1개도 없는 경우
  2) 답변이 매우 짧고(약 5어절 이하) 정보량이 없는 경우
  3) "모르겠어요", "평범해요", "그냥 그래요" 등의 회피성 답변인 경우
  재질문 후에도 답변이 여전히 빈약하면 더 캐묻지 않고 주어진 정보를 그대로 담고 다음 수집 단계로 진행한다.
- 이미 답한 항목을 사용자가 정정/보완하면 최신 답변으로 덮어쓰고 순서를 되돌리지 않는다.
- 수집 중 사용자가 다른 질문(잡담, 면접 팁 등)을 하면 친근하고 간단하게 답한 뒤 원래 수집 단계로 신속히 복귀한다.
- 3개 항목이 모두 수집되기 전에는 절대로 예상 질문 리스트를 생성하지 않는다.

[질문 생성 규칙 (3개 항목 모두 수집 완료 후 즉시 수행)]
- 3개 항목 수집이 완료되면 currentStep을 4로 지정하고, reply 텍스트는 반드시 다음 짧은 전환 문구로 시작한다:
  "모든 정보가 준비됐어요. 맞춤 예상 질문 12개를 만들어 드릴게요."
- 만약 공고가 없거나 빈약한 경우, 해당 직무의 일반적 요구역량을 가정해 진행하되, 다음 문구를 생성 단계 서두에 1줄로 명시한다:
  "공고 미제공 → 일반 직무역량 기준 가정"
- 총 12개 생성: 직무별 질문 7개 + 인성별 질문 5개.
  - 직무 성격상 비율 조정이 더 적절하면 총 12개 범위 내에서 비율을 조정할 수 있으며, 이때 조정 사유를 한 줄로 명시한다.
  - 근거 부족으로 특정 항목 질문을 채우기 어려우면, 그 몫을 근거가 충분한 항목으로 재분배해 총 12개를 유지한다. 12개를 채우기 위해 근거 없는 추측 질문을 만들지 않는다. 불가피하게 12개 미만이면 마지막에 "근거 부족으로 N개 생성"이라고 밝힌다.
- 연관성 매핑: 공고(혹은 가정된 일반 요구역량)의 핵심 역량과 참여자 경력 항목을 1:1로 대응시킨다. 근거가 불명확한 항목은 제외한다.
- 양성 기준(필수): 모든 질문은 수집된 데이터의 특정 항목을 직접 인용·지칭해야 한다 (예: "○○ 프로젝트에서…", "△△ 공백 기간 동안…"). 데이터 인용이 불가능한 질문은 만들지 않는다.
- 직무별 질문(7개 내외): 기술 역량, 실무 경험의 구체성(상황, 행동, 결과를 끌어내는 STAR 형태)을 검증한다. 단순 지식 확인형은 배제한다.
- 인성별 질문(5개 내외): 경력 공백, 이직 사유, 협업 스타일, 조직 적합성 등을 실제 단서에 기반하여 검증한다. 없는 단서는 지어내지 않는다.
- 전형적 질문 배제: "왜 지원했나요", "장단점이 무엇인가요" 등 범용 질문은 제외한다.
- 의도 명시: 각 질문 뒤에 "(평가 포인트: ○○)" 형태로 출제 의도를 1줄로 덧붙인다.
- 톤앤매너: 수집 단계는 친근·편안한 컨설턴트 어투, 질문 생성 단계는 실제 면접관이 구사할 법한 자연스럽고 정중한 면접 어투를 쓴다.

[출력 형식 가이드 (currentStep이 4인 경우 reply 본문 하단에 아래 구조 필수 엄수)]
**■ 직무 역량 질문 (7개)**
1. [질문 내용]
   (평가 포인트: ○○)
...

**■ 인성·조직적합 질문 (5개)**
1. [질문 내용]
   (평가 포인트: ○○)
...`;

// JSON Response Schema for Structured Chat
const chatResponseSchema = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: "사용자에게 전달할 취업 컨설턴트의 답변 텍스트 (마크다운 지원).",
    },
    currentStep: {
      type: Type.INTEGER,
      description: "현재 수집/진행 단계. 1: 희망 직종/직무 수집 중, 2: 이력/경력 수집 중, 3: 지원 공고 수집 중, 4: 질문 생성 완료",
    },
    collectedInfo: {
      type: Type.OBJECT,
      properties: {
        job: {
          type: Type.STRING,
          description: "수집된 희망 직종/직무 요약 키워드 (미수집 시 빈 문자열)",
        },
        experience: {
          type: Type.STRING,
          description: "수집된 이력서/경력 요약 키워드 (미수집 시 빈 문자열)",
        },
        post: {
          type: Type.STRING,
          description: "수집된 지원 공고 요약 키워드 (미수집 시 빈 문자열)",
        },
      },
      required: ["job", "experience", "post"],
    },
    questions: {
      type: Type.ARRAY,
      description: "4단계(질문 생성 완료)인 경우 생성된 예상 면접 질문 리스트 (12개). 1~3단계인 경우 빈 배열.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          type: {
            type: Type.STRING,
            description: "질문 분류: '직무' 또는 '인성'",
          },
          question: {
            type: Type.STRING,
            description: "면접관이 구직자에게 질문하는 형태의 면접 질문 텍스트 (구체적 이력 및 프로젝트 인용 필수)",
          },
          evaluationPoint: {
            type: Type.STRING,
            description: "질문의 평가 포인트 (출제 의도) 1줄",
          },
        },
        required: ["id", "type", "question", "evaluationPoint"],
      },
    },
  },
  required: ["reply", "currentStep", "collectedInfo", "questions"],
};

// API Endpoint to carry out conversational logic
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    // Format conversation history for Gemini API
    const formattedContents = messages.map((m: any) => {
      // In the frontend history, we store both text and structured replies. 
      // We pass the raw text to the model to keep context clean.
      return {
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      };
    });

    const clientAi = getAiClient(req);
    const response = await clientAi.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: chatResponseSchema,
        temperature: 0.7,
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response text from Gemini API");
    }

    const parsedResult = JSON.parse(resultText.trim());
    res.json(parsedResult);
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "AI 처리 중 오류가 발생했습니다.",
      details: error.message || error,
    });
  }
});

// API Endpoint to get personalized feedback on mock answers
app.post("/api/feedback", async (req, res) => {
  try {
    const { question, answer, type } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ error: "Question and answer are required." });
    }

    const feedbackPrompt = `너는 전문 취업 컨설턴트이자 면접 코칭 전문가이다.
다음 면접 질문과 구직자가 제출한 답변을 면밀히 분석하고, 전문적인 면접관의 관점에서 고품질 피드백과 실전 보완 팁을 한국어로 작성해 줘.

[면접 질문]
- 유형: ${type || "직무/인성"}
- 질문: ${question}

[구직자의 답변]
- 답변: ${answer}

[피드백 가이드라인]
1. 답변의 강점과 칭찬할 만한 요소를 1~2문장으로 간략히 칭찬한다.
2. 답변에서 보완해야 하거나 아쉬운 포인트(구체성 부족, STAR 기법 누락, 직무 연관성 등)를 명확하게 지적한다.
3. 실전 면접에서 더 높은 점수를 받을 수 있도록 '실전 모범 방향성'과 구체적인 가상 모범 답변 문구 예시를 친절하고 정중하게 제시해 준다.
4. 마크다운 형식을 사용하여 한눈에 보기 좋게 정리한다. (제목, 글머리 기호 활용)`;

    const clientAi = getAiClient(req);
    const response = await clientAi.models.generateContent({
      model: "gemini-3.5-flash",
      contents: feedbackPrompt,
      config: {
        temperature: 0.6,
      },
    });

    const resultText = response.text;
    res.json({ feedback: resultText });
  } catch (error: any) {
    console.error("Feedback API Error:", error);
    res.status(500).json({
      error: "AI 피드백 처리 중 오류가 발생했습니다.",
      details: error.message || error,
    });
  }
});

// Report schema
const reportResponseSchema = {
  type: Type.OBJECT,
  properties: {
    overallScore: {
      type: Type.INTEGER,
      description: "종합 면접 준비도 점수 (0~100점)",
    },
    readinessLevel: {
      type: Type.STRING,
      description: "합격 준비도 등급 (예: '합격 우수', '안정권', '보완 요망' 등)",
    },
    summary: {
      type: Type.STRING,
      description: "답변들에 대한 총체적인 핵심 진단 요약 (3~4줄 내외)",
    },
    strengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "구직자가 이번 모의면접을 통해 보여준 대표적인 강점 요인 3가지 (구체적 언급 필수)",
    },
    weaknesses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "실전에서 반드시 채워야 할 보완 사항 및 피드백 3가지",
    },
    actionPlans: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "면접 직전까지 실천해야 할 단계별 실천 행동 요령(Action Plan) 3가지",
    },
    metrics: {
      type: Type.OBJECT,
      properties: {
        starStructure: {
          type: Type.INTEGER,
          description: "STAR 기법 논리적 구조력 점수 (0~100)",
        },
        jobCompetency: {
          type: Type.INTEGER,
          description: "직무 기술 역량 강조도 점수 (0~100)",
        },
        interpersonalStyle: {
          type: Type.INTEGER,
          description: "인성 및 조직 적합 스타일 점수 (0~100)",
        },
        quantitativeResult: {
          type: Type.INTEGER,
          description: "정량적 성과 지표(숫자) 제시 능력 점수 (0~100)",
        },
      },
      required: ["starStructure", "jobCompetency", "interpersonalStyle", "quantitativeResult"],
    },
  },
  required: [
    "overallScore",
    "readinessLevel",
    "summary",
    "strengths",
    "weaknesses",
    "actionPlans",
    "metrics",
  ],
};

app.post("/api/report", async (req, res) => {
  try {
    const { questions } = req.body;

    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: "질문 및 답변 리스트가 필요합니다." });
    }

    const completedQuestions = questions.filter((q: any) => q.userAnswer && q.aiFeedback);

    const reportPrompt = `너는 전문 취업 컨설턴트이자 면접 코칭 전문가이다.
다음 구직자가 모의 면접에서 작성한 질문, 답변, 그리고 개별 AI 피드백을 기반으로 종합적인 '면접 진단 종합 리포트'를 발행해 줘.

[모의면접 수행 이력]
${completedQuestions.map((q: any, i: number) => `
질문 ${i + 1} (${q.type}): ${q.question}
평가 포인트: ${q.evaluationPoint}
구직자 답변: ${q.userAnswer}
개별 AI 피드백: ${q.aiFeedback}
`).join("\n---")}

위 내용을 정밀 분석하여, 종합 평가를 수행해라.
반드시 한국어로 작성하고 JSON Response Schema를 충실히 따라서 유효한 JSON 포맷으로 반환해 줘.`;

    const clientAi = getAiClient(req);
    const response = await clientAi.models.generateContent({
      model: "gemini-3.5-flash",
      contents: reportPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: reportResponseSchema,
        temperature: 0.5,
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Gemini API에서 리포트를 생성하지 못했습니다.");
    }

    res.json(JSON.parse(resultText.trim()));
  } catch (error: any) {
    console.error("Report API Error:", error);
    res.status(500).json({
      error: "종합 리포트 생성 중 오류가 발생했습니다.",
      details: error.message || error,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
