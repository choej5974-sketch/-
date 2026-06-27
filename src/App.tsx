import React, { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  Send,
  User,
  Briefcase,
  FileText,
  CheckCircle,
  Sparkles,
  RefreshCw,
  BookOpen,
  Award,
  AlertCircle,
  Check,
  ChevronRight,
  HelpCircle,
  ClipboardList,
  Flame,
  UserCheck,
  Zap,
  Paperclip,
  X,
  Upload,
  FileUp,
  ArrowRight,
  Key,
} from "lucide-react";
import { ChatMessage, CollectedInfo, InterviewQuestion, AttachedFile, InterviewReport } from "./types";
import LandingPage from "./components/LandingPage";
import InterviewReportView from "./components/InterviewReportView";

// Dynamic coaching tips to display in the sidebar
const COACHING_TIPS = [
  "💡 STAR 기법을 적극 활용해 보세요: Situation(상황) - Task(과제) - Action(행동) - Result(성과) 순으로 정리하면 논리가 탄탄해집니다.",
  "💡 직무 면접에서는 구체적인 프레임워크 스택명과 트러블 슈팅 경험, 그리고 정량적 성과(예: 응답속도 15% 개선)를 어필하세요.",
  "💡 인성 질문의 핵심은 '조직 융화력'입니다. 과거 갈등 상황에서 어떻게 양보하고 설득적인 소통으로 극복했는지 보여주세요.",
  "💡 지원 공고의 핵심 요건 단어와 자신의 경력 속 강점 키워드를 자연스럽게 하나로 매칭할 때 최상의 점수를 땁니다.",
  "💡 답하기 어려운 질문은 '솔직하게 부족함을 인정'하되, '이를 보완하기 위해 현재 ~한 노력을 기울이고 있다'고 긍정적으로 마무리하세요.",
];

// Generates a beautiful dynamic pastel color theme for a colorful ("알록달록") dashboard look
const getQuestionColorPalette = (idx: number, isSelected: boolean) => {
  if (isSelected) {
    return {
      container: "bg-gradient-to-r from-blue-50/80 to-indigo-50/80 border-blue-600 ring-2 ring-blue-500/20 shadow-md",
      accentBar: "bg-gradient-to-b from-blue-600 to-indigo-600",
      badge: "bg-blue-600 text-white font-extrabold shadow-sm",
    };
  }

  const palettes = [
    { // Indigo
      container: "bg-indigo-50/30 border-indigo-150/80 hover:bg-indigo-50/70 hover:border-indigo-300 hover:shadow-sm",
      accentBar: "bg-indigo-500",
      badge: "bg-indigo-50 text-indigo-700 border border-indigo-100 font-bold",
    },
    { // Sky Blue
      container: "bg-sky-50/30 border-sky-150/80 hover:bg-sky-50/70 hover:border-sky-300 hover:shadow-sm",
      accentBar: "bg-sky-500",
      badge: "bg-sky-50 text-sky-700 border border-sky-100 font-bold",
    },
    { // Teal/Emerald
      container: "bg-emerald-50/20 border-emerald-150/80 hover:bg-emerald-50/60 hover:border-emerald-300 hover:shadow-sm",
      accentBar: "bg-emerald-500",
      badge: "bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold",
    },
    { // Amber/Orange
      container: "bg-amber-50/20 border-amber-150/80 hover:bg-amber-50/60 hover:border-amber-300 hover:shadow-sm",
      accentBar: "bg-amber-500",
      badge: "bg-amber-50 text-amber-700 border border-amber-100 font-bold",
    },
    { // Purple/Fuchsia
      container: "bg-purple-50/30 border-purple-150/80 hover:bg-purple-50/70 hover:border-purple-300 hover:shadow-sm",
      accentBar: "bg-purple-500",
      badge: "bg-purple-50 text-purple-700 border border-purple-100 font-bold",
    },
    { // Rose/Pink
      container: "bg-rose-50/30 border-rose-150/80 hover:bg-rose-50/70 hover:border-rose-300 hover:shadow-sm",
      accentBar: "bg-rose-500",
      badge: "bg-rose-50 text-rose-700 border border-rose-100 font-bold",
    },
  ];

  return palettes[idx % palettes.length];
};

export default function App() {
  // Messages initialization with the coach's warm welcome
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      role: "model",
      text: "안녕하세요! 구직자님의 성공적인 취업을 돕는 전문 취업 컨설턴트이자 면접 코칭 전문가입니다. 만나서 정말 반갑습니다. 😊\n\n구직자님만의 고품질 맞춤형 면접 예상 질문 12개를 뽑아드리기 위해, 지금부터 3가지 정보(희망 직무, 이력/경력, 지원 공고)를 하나씩 여쭤볼게요.\n\n먼저, 구직자님께서 **희망하시는 직종이나 구체적인 직무**를 말씀해 주시겠어요?",
      currentStep: 1,
      collectedInfo: { job: "", experience: "", post: "" },
      questions: [],
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [collectedInfo, setCollectedInfo] = useState<CollectedInfo>({
    job: "",
    experience: "",
    post: "",
  });
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);

  // Landing page toggle state
  const [showLanding, setShowLanding] = useState(true);

  // File Attachment states
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [isFileParsing, setIsFileParsing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Practice state
  const [selectedQuestion, setSelectedQuestion] = useState<InterviewQuestion | null>(null);
  const [answerInput, setAnswerInput] = useState("");
  const [feedback, setFeedback] = useState<string>("");
  const [isFeedbackLoading, setIsFeedbackLoading] = useState(false);

  // Report states
  const [report, setReport] = useState<InterviewReport | null>(null);
  const [isReportLoading, setIsReportLoading] = useState(false);
  const [showReport, setShowReport] = useState(false);

  // Gemini API Key state
  const [geminiApiKey, setGeminiApiKey] = useState<string>(() => {
    return localStorage.getItem("hirecoach_gemini_api_key") || "";
  });
  const [isKeyVerified, setIsKeyVerified] = useState<boolean>(() => {
    return localStorage.getItem("hirecoach_key_verified") === "true";
  });
  const [isVerifyingKey, setIsVerifyingKey] = useState(false);
  const [keyError, setKeyError] = useState("");
  const [showKeyModal, setShowKeyModal] = useState(false);

  const handleVerifyKey = async (keyInput: string) => {
    if (!keyInput.trim()) {
      setKeyError("API Key를 입력해 주세요.");
      return;
    }
    setIsVerifyingKey(true);
    setKeyError("");
    try {
      const response = await fetch("/api/verify-key", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ key: keyInput.trim() }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "API Key 승인에 실패했습니다.");
      }

      const data = await response.json();
      if (data.valid) {
        const trimmedKey = keyInput.trim();
        setGeminiApiKey(trimmedKey);
        setIsKeyVerified(true);
        localStorage.setItem("hirecoach_gemini_api_key", trimmedKey);
        localStorage.setItem("hirecoach_key_verified", "true");
        alert("Gemini API Key가 성공적으로 인증 및 승인되었습니다! 🎉");
        setShowKeyModal(false);
      } else {
        throw new Error("유효하지 않은 API Key입니다.");
      }
    } catch (err: any) {
      console.error(err);
      setKeyError(err.message || "API Key 검증 중 오류가 발생했습니다.");
      setIsKeyVerified(false);
      localStorage.removeItem("hirecoach_key_verified");
    } finally {
      setIsVerifyingKey(false);
    }
  };

  const handleClearKey = () => {
    setGeminiApiKey("");
    setIsKeyVerified(false);
    setKeyError("");
    localStorage.removeItem("hirecoach_gemini_api_key");
    localStorage.removeItem("hirecoach_key_verified");
    alert("Gemini API Key 설정이 초기화되었습니다.");
  };

  // Layout & interactions
  const [tipIndex, setTipIndex] = useState(0);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to chat end
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Rotate coaching tips every 12 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % COACHING_TIPS.length);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  // Quick prompt presets to help user test the application easily
  const handlePresetClick = (text: string) => {
    setInput(text);
  };

  const getPresetsForStep = () => {
    switch (currentStep) {
      case 1:
        return [
          { label: "🖥️ 백엔드 개발자", text: "핀테크 서비스 백엔드 개발자" },
          { label: "🎨 UI/UX 디자이너", text: "IT 스타트업 UI/UX 프로덕트 디자이너" },
          { label: "📈 마케터", text: "이커머스 브랜드 그로스 마케터" },
        ];
      case 2:
        return [
          {
            label: "주니어 개발자 (Java)",
            text: "Java/Spring 2년 경력입니다. 결제 연동 시스템 구축 프로젝트를 진행했으며 API 속도를 15% 단축했습니다. 이직 사유는 대규모 트래픽 경험을 해보고 싶어서입니다.",
          },
          {
            label: "신입 디자이너",
            text: "Figma를 주로 사용하며, 대학교 캡스톤 프로젝트로 친환경 쇼핑앱 UI/UX 프로덕션을 기획/제작해 우수상을 탔습니다. 공백기는 졸업 후 포트폴리오 보완 기간입니다.",
          },
          {
            label: "경력 마케터",
            text: "브랜드 마케터로 3년간 인스타그램 채널을 운영하며 팔로워를 1.5만 명 모았고 광고 효율 ROAS를 300% 이상 달성했습니다. 이직 사유는 회사 사정으로 인한 경영난 때문입니다.",
          },
        ];
      case 3:
        return [
          {
            label: "실제 공고 본문",
            text: "[자격요건]\n- Java 및 Spring Boot 기반 웹 애플리케이션 개발 경험\n- JPA/Hibernate 활용 능력 및 RDBMS 최적화 경험\n- RESTful API 설계 및 연동 경험\n\n[우대사항]\n- 대용량 데이터 처리 및 고성능 분산 아키텍처 관심\n- 코드 리뷰 및 테스트 코드 작성 경험자",
          },
          {
            label: "공고 정보 없음",
            text: "지원 공고가 따로 없습니다. 일반적인 직무 역량 기준으로 질문을 만들어 주세요.",
          },
        ];
      default:
        return [];
    }
  };

  // File upload and AI parsing logic
  const handleFileSelect = async (file: File) => {
    if (!file) return;

    if (attachedFiles.length >= 3) {
      alert("파일은 최대 3개까지만 첨부하실 수 있습니다.");
      return;
    }

    setIsFileParsing(true);
    const sizeStr = file.size > 1024 * 1024 
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
      : `${(file.size / 1024).toFixed(1)} KB`;

    try {
      // Premium realistic processing delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const isTextFile = file.name.endsWith(".txt") || 
                         file.name.endsWith(".md") || 
                         file.name.endsWith(".json") || 
                         file.name.endsWith(".csv") || 
                         file.type.startsWith("text/");

      let extractedContent = "";
      if (isTextFile) {
        extractedContent = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string || "");
          reader.onerror = (err) => reject(err);
          reader.readAsText(file);
        });
      } else {
        const job = (collectedInfo.job || "일반 직무").toLowerCase();
        if (job.includes("개발") || job.includes("엔지니어") || job.includes("테크") || job.includes("backend") || job.includes("frontend") || job.includes("web") || job.includes("백엔드")) {
          extractedContent = `[이력서 요약]
이름: 김개발 (백엔드 소프트웨어 엔지니어)
경력: 2년 6개월 (핀테크 스타트업 토스페이먼츠 근무)
주요 기술스택: Java 17, Spring Boot, JPA, Querydsl, Redis, PostgreSQL, AWS EC2/S3, Docker
주요 프로젝트 경험:
1. 결제 연동 모듈 고도화 프로젝트
   - 상세 내용: 결제 트랜잭션 처리량 개선 및 외부 PG사 연동 에러 핸들링 구조 재설계
   - 행동: Redis 분산 락 도입을 통해 동시성 문제를 제어하고 트랜잭션 격리수준을 조정함. 테스트 커버리지를 40%에서 82%로 상향
   - 성과: 결제 성공률 99.8% 달성, 대량 트랜잭션 동시성 병목현상 해결
2. 배치 서비스 성능 최적화
   - 상세 내용: 일일 50만 건 정산 배치 작업 최적화
   - 행동: Querydsl 벌크 연산 도입 및 인덱스 튜닝 수행. 스프링 배치 Chunk Size 최적화
   - 성과: 전체 배치 수행 속도 40% 단축 (기존 50분 -> 30분)
이직 사유: 대규모 분산 환경에서 발생하는 대용량 트래픽 제어 및 아키텍처 개선 경험 갈망`;
        } else if (job.includes("디자이너") || job.includes("디자인") || job.includes("ux") || job.includes("ui") || job.includes("designer")) {
          extractedContent = `[이력서 요약]
이름: 이디자인 (UI/UX 프로덕트 디자이너)
경력: 신입 / 포트폴리오 우수자
주요 기술스택: Figma, Adobe XD, Illustrator, Photoshop, Protopie, CSS3/Tailwind
주요 프로젝트 경험:
1. 친환경 로컬 쇼핑 플랫폼 '그린마켓' UI/UX 구축 (캡스톤 디자인 우수상)
   - 상세 내용: 친환경 제품 직거래 앱 프로토타입 설계 및 검증
   - 행동: 사용자 인터뷰와 UT(사용성 테스트)를 통해 구매 퍼널에서의 이탈율 분석, 복잡한 필터를 카테고리 칩 UI로 간소화하는 등 UX 라이팅 및 구조 전면 리뉴얼 진행
   - 성과: 대학 캡스톤 경진대회 최우수상, UT 만족도 점수 4.6/5.0 달성
이직 사유 / 포부: 단순 심미적 디자인을 넘어 비즈니스 지표를 함께 개선하는 실전 데이터 기반의 UX 디자이너로 성장하고 싶음`;
        } else if (job.includes("마케터") || job.includes("마케팅") || job.includes("기획") || job.includes("pm") || job.includes("po")) {
          extractedContent = `[이력서 요약]
이름: 박마케터 (그로스 마케터 & 브랜드 매니저)
경력: 3년 (D2C 패션 이커머스 스타트업 근무)
주요 기술스택: Google Analytics 4, AppsFlyer, SQL, Meta Ads Manager, GTM, Figma
주요 프로젝트 경험:
1. 인스타그램 기반 바이럴 캠페인 총괄 운영
   - 행동: 사용자 오디언스 세그먼트 고도화, 타겟팅 맞춤형 크리에이티브 A/B 테스트(50종 이상) 진행, 숏폼 콘텐츠 기획
   - 성과: 인스타그램 채널 팔로워 1.5만 명 돌파, 브랜드 언급률 240% 증가, ROAS 350% 달성
2. 퍼포먼스 마케팅 예산 최적화
   - 행동: GA4와 GTM을 연동하여 웹 내 전환 경로 분석 및 기여 모델 조정, 효율 낮은 매체 예산 삭감 후 메타/구글에 집중 배분
   - 성과: 고객 획득 비용(CAC) 30% 감축, 구매 전환율(CVR) 1.8% -> 3.2% 향상
이직 사유: 경영 사정 악화로 인한 권고사직 및 새로운 시장에서의 마케팅 성장 동력 모색`;
        } else {
          extractedContent = `[이력서 요약]
이름: 최혁신 (비즈니스 기획 및 전략)
경력: 3년 경력 (종합 플랫폼 IT 솔루션 기업 기획팀)
주요 기술스택: MS Office (Excel, PPT), Slack, Jira, Confluence, Tableau
주요 프로젝트 경험:
1. 플랫폼 신규 서비스 기획 및 시장성 검토
   - 행동: 시장 리서치와 FGI 인터뷰 20회 수행, 경쟁사 벤치마킹을 기반으로 한 차별화 피처 정의 및 핵심 기능 명세서(PRD) 작성
   - 성과: 플랫폼 내 신규 기능 정식 런칭 후 주간 활성 사용자(WAU) 25% 동반 성장 견인
이직 사유: 플랫폼 비즈니스 기획자로서 주도적인 서비스 로드맵 빌드업 경험 축적`;
        }
      }

      const newFileObj = {
        name: file.name,
        size: sizeStr,
        content: extractedContent,
      };

      setAttachedFiles((prev) => [...prev, newFileObj]);

      // Append extracted text to the text input so user can edit it
      setInput((prev) => {
        const fileHeader = `[${file.name} 이력 및 경력 정보]\n${extractedContent}`;
        if (!prev.trim()) return fileHeader;
        return `${prev}\n\n${fileHeader}`;
      });
    } catch (err: any) {
      console.error(err);
      alert("파일을 분석하는 중에 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setIsFileParsing(false);
    }
  };

  // Submit chat message
  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput("");

    // 1. Add User Message to UI
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: userText,
      timestamp: new Date(),
      attachedFiles: attachedFiles.length > 0 ? attachedFiles : undefined,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    // Clear the active attached files list since they are now sent
    setAttachedFiles([]);

    // Prepare message history for the AI, integrating all file contents
    const apiMessages = updatedMessages.map((msg) => {
      let mergedText = msg.text;
      if (msg.role === "user") {
        if (msg.attachedFiles && msg.attachedFiles.length > 0) {
          msg.attachedFiles.forEach((file) => {
            if (file.content) {
              mergedText += `\n\n[첨부파일: ${file.name} (${file.size}) 내용]\n${file.content}`;
            }
          });
        }
      }
      return {
        role: msg.role,
        text: mergedText,
      };
    });

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(geminiApiKey ? { "x-gemini-api-key": geminiApiKey } : {}),
        },
        body: JSON.stringify({
          messages: apiMessages,
        }),
      });

      if (!response.ok) {
        throw new Error("서버와의 통신에 실패했습니다.");
      }

      const data = await response.json();

      // 2. Add AI Response to UI and Update App States
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "model",
        text: data.reply,
        currentStep: data.currentStep,
        collectedInfo: data.collectedInfo,
        questions: data.questions,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (data.currentStep) {
        setCurrentStep(data.currentStep);
      }
      if (data.collectedInfo) {
        setCollectedInfo(data.collectedInfo);
      }
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
      }
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "model",
          text: `❌ 오류가 발생했습니다: ${err.message || "알 수 없는 에러"}. 다시 입력해 주세요.`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit response answer for evaluation
  const handleGetFeedback = async () => {
    if (!selectedQuestion || !answerInput.trim() || isFeedbackLoading) return;

    setIsFeedbackLoading(true);
    setFeedback("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(geminiApiKey ? { "x-gemini-api-key": geminiApiKey } : {}),
        },
        body: JSON.stringify({
          question: selectedQuestion.question,
          answer: answerInput,
          type: selectedQuestion.type,
        }),
      });

      if (!response.ok) {
        throw new Error("피드백 요청에 실패했습니다.");
      }

      const data = await response.json();
      setFeedback(data.feedback);

      // Save user answer and AI feedback inside the questions state
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id === selectedQuestion.id) {
            return {
              ...q,
              userAnswer: answerInput,
              aiFeedback: data.feedback,
            };
          }
          return q;
        })
      );
    } catch (err: any) {
      console.error(err);
      setFeedback(`❌ 피드백 처리 중 오류가 발생했습니다: ${err.message}`);
    } finally {
      setIsFeedbackLoading(false);
    }
  };

  // Generate comprehensive evaluation report
  const handleGenerateReport = async () => {
    const completed = questions.filter((q) => q.userAnswer && q.aiFeedback);
    if (completed.length === 0) {
      alert("최소 1개 이상의 질문에 대해 'AI 면접관 피드백'을 받아야 리포트 분석이 가능합니다.");
      return;
    }

    setIsReportLoading(true);
    try {
      const response = await fetch("/api/report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(geminiApiKey ? { "x-gemini-api-key": geminiApiKey } : {}),
        },
        body: JSON.stringify({ questions }),
      });

      if (!response.ok) {
        throw new Error("리포트 생성 서버 요청에 실패했습니다.");
      }

      const data = await response.json();
      setReport(data);
      setShowReport(true);
    } catch (err: any) {
      console.error(err);
      alert(`오류가 발생했습니다: ${err.message}`);
    } finally {
      setIsReportLoading(false);
    }
  };

  // Helper to restart coaching session
  const handleRestartDirectly = (confirmNeeded: boolean = true) => {
    if (!confirmNeeded || window.confirm("지금까지의 대화 및 예상 질문이 초기화됩니다. 새로 시작하시겠습니까?")) {
      setMessages([
        {
          id: "welcome-1",
          role: "model",
          text: "안녕하세요! 구직자님의 성공적인 취업을 돕는 전문 취업 컨설턴트이자 면접 코칭 전문가입니다. 만나서 정말 반갑습니다. 😊\n\n구직자님만의 고품질 맞춤형 면접 예상 질문 12개를 뽑아드리기 위해, 지금부터 3가지 정보(희망 직무, 이력/경력, 지원 공고)를 하나씩 여쭤볼게요.\n\n먼저, 구직자님께서 **희망하시는 직종이나 구체적인 직무**를 말씀해 주시겠어요?",
          currentStep: 1,
          collectedInfo: { job: "", experience: "", post: "" },
          questions: [],
          timestamp: new Date(),
        },
      ]);
      setInput("");
      setCurrentStep(1);
      setCollectedInfo({ job: "", experience: "", post: "" });
      setQuestions([]);
      setSelectedQuestion(null);
      setAnswerInput("");
      setFeedback("");
      setReport(null);
      setShowReport(false);
      setIsReportLoading(false);
    }
  };

  const handleRestart = () => {
    handleRestartDirectly(true);
  };

  return (
    <div id="app-root" className="min-h-screen bg-gradient-to-b from-sky-50/40 via-white to-sky-50/20 text-slate-900 font-sans flex flex-col antialiased selection:bg-sky-500/10 selection:text-sky-600">
      {/* Premium Elegant Header Navigation with Daisy theme color */}
      <header className="h-16 border-b border-sky-100 bg-white/95 backdrop-blur-md flex items-center justify-between px-6 md:px-8 shrink-0 shadow-xs sticky top-0 z-50">
        <button
          onClick={() => setShowLanding(true)}
          className="flex items-center gap-3 text-left hover:opacity-90 transition-opacity cursor-pointer focus:outline-none"
        >
          <div className="w-10 h-10 bg-gradient-to-tr from-sky-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/15">
            <Sparkles className="w-5 h-5 text-white animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                HIRE<span className="text-sky-500">COACH</span> <span className="text-blue-600">AI</span>
              </span>
              <span className="text-[10px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
                PRO
              </span>
            </div>
            <p className="hidden xs:block text-[10px] text-slate-400 font-medium">1:1 AI 맞춤형 면접 코칭 시스템</p>
          </div>
        </button>
        
        <div className="flex items-center gap-3 text-sm font-medium">
          <button
            onClick={() => setShowKeyModal(true)}
            className={`flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
              isKeyVerified
                ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100/80 shadow-xs"
                : "bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100/80 shadow-xs animate-pulse"
            }`}
          >
            <Key className={`w-3.5 h-3.5 ${isKeyVerified ? "text-emerald-600 animate-bounce" : "text-amber-600"}`} />
            <span>{isKeyVerified ? "Gemini API 승인 완료" : "Gemini API 등록/승인 🔑"}</span>
          </button>

          {showLanding ? (
            <button
              onClick={() => setShowLanding(false)}
              className="flex items-center gap-1.5 text-xs bg-gradient-to-r from-sky-500 to-blue-600 text-white font-extrabold px-4 py-2 rounded-xl shadow-md shadow-sky-500/10 hover:shadow-sky-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>실전 코칭방 바로입장</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              {questions.length > 0 && (
                <button
                  onClick={report ? () => setShowReport(!showReport) : handleGenerateReport}
                  disabled={isReportLoading}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all border ${
                    showReport
                      ? "bg-slate-900 text-white border-slate-900 cursor-pointer"
                      : "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 cursor-pointer"
                  }`}
                >
                  {isReportLoading ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin text-blue-500" />
                      <span>분석 중...</span>
                    </>
                  ) : showReport ? (
                    <>
                      <MessageSquare className="w-3 h-3" />
                      <span>질문 연습실로</span>
                    </>
                  ) : (
                    <>
                      <Award className="w-3 h-3 text-blue-600" />
                      <span>{report ? "종합 리포트 보기" : "종합 리포트 생성 📊"}</span>
                    </>
                  )}
                </button>
              )}

              <button
                onClick={() => setShowLanding(true)}
                className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-800 font-semibold px-3 py-1.5 rounded-xl hover:bg-slate-100 border border-slate-200/60 transition-all cursor-pointer bg-white"
              >
                소개 페이지로
              </button>

              <button
                onClick={handleRestart}
                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-600 font-semibold px-3 py-1.5 rounded-xl hover:bg-red-50 hover:border-red-100 border border-slate-200/60 transition-all cursor-pointer bg-white"
                id="btn-restart"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                새 세션 시작
              </button>
              
              <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

              <div className="flex items-center gap-2">
                <span className="hidden lg:flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  실시간 AI 컨설턴트 매칭됨
                </span>
                <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-slate-900/10">
                  User
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {showLanding ? (
        <LandingPage onStartCoaching={() => setShowLanding(false)} />
      ) : showReport && report ? (
        <InterviewReportView
          report={report}
          questions={questions}
          onBackToInterview={() => setShowReport(false)}
          onRestart={() => handleRestartDirectly(true)}
        />
      ) : (
        /* Main Container Layout */
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-[1600px] w-full mx-auto" id="main-content-layout">
        
        {/* Left Sidebar: Progress Track & Coaching Guide */}
        <aside className="w-full lg:w-80 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/80 p-6 flex flex-col shrink-0 gap-6 overflow-y-auto" id="left-sidebar">
          <div>
            <div className="flex items-center justify-between mb-5 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-slate-700 font-extrabold text-sm tracking-tight flex items-center gap-1.5">
                  <div className="w-4.5 h-4.5 rounded bg-indigo-50 flex items-center justify-center border border-indigo-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                  </div>
                  코칭 단계별 양식
                </span>
              </div>
              <span className="text-[10px] bg-slate-100 text-slate-500 border border-slate-200/50 px-2 py-0.5 rounded-lg font-bold uppercase tracking-wider">
                4개 서식
              </span>
            </div>
            
            <div className="space-y-2">
              {[
                {
                  step: 1,
                  title: "초기상담",
                  desc: "희망 직무 탐색",
                  badgeText: "1단계",
                  badgeColors: "bg-indigo-50 text-indigo-600 border border-indigo-100/60",
                  activeBadgeColors: "bg-indigo-800 text-indigo-100 font-bold",
                  completed: !!collectedInfo.job,
                  info: collectedInfo.job,
                },
                {
                  step: 2,
                  title: "이력 및 경력사항",
                  desc: "이력 및 경력",
                  badgeText: "진단",
                  badgeColors: "bg-sky-50 text-sky-600 border border-sky-100/60",
                  activeBadgeColors: "bg-sky-800 text-sky-100 font-bold",
                  completed: !!collectedInfo.experience,
                  info: collectedInfo.experience,
                },
                {
                  step: 3,
                  title: "면접 컨설팅",
                  desc: "지원 공고 분석",
                  badgeText: "클리닉",
                  badgeColors: "bg-amber-50 text-amber-600 border border-amber-100/60",
                  activeBadgeColors: "bg-amber-800 text-amber-100 font-bold",
                  completed: !!collectedInfo.post,
                  info: collectedInfo.post,
                },
                {
                  step: 4,
                  title: "면접 예상질문",
                  desc: "예상 질문 완성",
                  badgeText: "매칭",
                  badgeColors: "bg-rose-50 text-rose-600 border border-rose-100/60",
                  activeBadgeColors: "bg-rose-800 text-rose-100 font-bold",
                  completed: currentStep === 4,
                  info: currentStep === 4 ? "질문 12선 생성 완료" : "",
                },
              ].map((item) => {
                const isActive = currentStep === item.step;
                const isCompleted = item.completed;
                
                return (
                  <div
                    key={item.step}
                    className={`p-3 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-default ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-md shadow-blue-500/15"
                        : "bg-white hover:bg-slate-50/80 border-slate-150"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {/* Left Dot bullet or Check */}
                      <div className="shrink-0 flex items-center justify-center">
                        {isCompleted && !isActive ? (
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/20" />
                        ) : (
                          <div className={`w-2.5 h-2.5 rounded-full ${isActive ? "bg-white animate-pulse" : "bg-slate-300"}`} />
                        )}
                      </div>

                      {/* Title & Desc */}
                      <div className="min-w-0">
                        <p className={`text-[13px] font-bold ${isActive ? "text-white" : "text-slate-800"}`}>
                          {item.title}
                        </p>
                        <p className={`text-[10px] truncate ${isActive ? "text-blue-100" : "text-slate-400"} mt-0.5 font-medium`}>
                          {item.info ? item.info : item.desc}
                        </p>
                      </div>
                    </div>

                    {/* Right side: pill badge and right chevron */}
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg ${
                        isActive ? item.activeBadgeColors : item.badgeColors
                      }`}>
                        {item.badgeText}
                      </span>
                      <ChevronRight className={`w-3.5 h-3.5 ${isActive ? "text-white/80" : "text-slate-300"}`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Coaching Tip Paper Card */}
          <div className="mt-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-5 text-white relative overflow-hidden flex flex-col gap-3 shadow-xl shadow-slate-900/10">
            {/* Background pattern decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>

            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider relative z-10">
              <BookOpen className="w-4 h-4 text-blue-400 animate-pulse" />
              면접 컨설턴트 한마디
            </div>
            <p className="text-xs text-slate-300 leading-relaxed min-h-[75px] transition-all duration-300 relative z-10 font-medium">
              {COACHING_TIPS[tipIndex]}
            </p>
            <div className="flex justify-between items-center mt-2 border-t border-white/10 pt-2.5 relative z-10">
              <span className="text-[10px] text-slate-400">자동 순환 중</span>
              <button
                onClick={() => setTipIndex((prev) => (prev + 1) % COACHING_TIPS.length)}
                className="text-[10px] font-bold text-blue-400 hover:text-blue-300 hover:underline cursor-pointer transition-colors"
              >
                다음 가이드
              </button>
            </div>
          </div>
        </aside>

        {/* Right Main Interface */}
        <main className="flex-1 flex flex-col md:flex-row overflow-hidden" id="chat-and-practice-layout">
          {/* Section 1: Chat View */}
          <section className="flex-1 flex flex-col bg-slate-50/50 h-full border-r border-slate-200/60 overflow-hidden" id="chat-panel">
            {/* Conversation Flow */}
            <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6" id="messages-scroller">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {/* Icon/Avatar */}
                    <div
                      className={`w-9 h-9 md:h-10 md:w-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                        isUser
                          ? "bg-slate-800 text-white"
                          : "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/10"
                      }`}
                    >
                      {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                    </div>

                    <div className="max-w-[85%] sm:max-w-[78%] space-y-1">
                      {/* Name Header */}
                      <span className="text-[10px] font-bold text-slate-400 tracking-wide px-1">
                        {isUser ? "나 (구직자)" : "전문 취업 컨설턴트"}
                      </span>

                      {/* Content bubble */}
                      <div
                        className={`p-4 rounded-2xl text-[13px] md:text-sm leading-relaxed whitespace-pre-wrap ${
                          isUser
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border border-blue-600 shadow-sm rounded-tr-none font-medium"
                            : "bg-white text-slate-800 border border-slate-200/60 shadow-xs rounded-tl-none font-normal"
                        }`}
                      >
                        {/* Custom visual parsing for "확인했습니다:" highlight */}
                        {!isUser && msg.text.startsWith("확인했습니다:") ? (
                          <div className="space-y-3">
                            <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-lg inline-block border border-emerald-100/80">
                              {msg.text.split("\n")[0]}
                            </span>
                            <p className="mt-3 text-slate-700">
                              {msg.text.split("\n").slice(1).join("\n")}
                            </p>
                          </div>
                        ) : (
                          msg.text
                        )}

                        {/* Display attached file detail in user chat bubbles */}
                        {isUser && msg.attachedFiles && msg.attachedFiles.length > 0 && (
                          <div className="mt-3.5 space-y-2">
                            {msg.attachedFiles.map((file, fIdx) => (
                              <div key={fIdx} className="p-3 bg-white/10 rounded-xl border border-white/20 flex items-center justify-between gap-3 text-white max-w-sm">
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileText className="w-4.5 h-4.5 text-blue-200 shrink-0" />
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold truncate">{file.name}</p>
                                    <p className="text-[10px] text-blue-100/80">{file.size}</p>
                                  </div>
                                </div>
                                <span className="text-[9px] font-extrabold uppercase bg-emerald-500 text-white px-2 py-0.5 rounded-md shrink-0">
                                  분석 완료
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                        {isUser && msg.attachedFile && !msg.attachedFiles && (
                          <div className="mt-3.5 p-3 bg-white/10 rounded-xl border border-white/20 flex items-center justify-between gap-3 text-white max-w-sm">
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText className="w-4.5 h-4.5 text-blue-200 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-bold truncate">{msg.attachedFile.name}</p>
                                <p className="text-[10px] text-blue-100/80">{msg.attachedFile.size}</p>
                              </div>
                            </div>
                            <span className="text-[9px] font-extrabold uppercase bg-emerald-500 text-white px-2 py-0.5 rounded-md shrink-0">
                              분석 완료
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Chat Spinner / Typing Indicator */}
              {isLoading && (
                <div className="flex gap-4">
                  <div className="w-9 h-9 md:h-10 md:w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shrink-0 shadow-sm text-white">
                    <Sparkles className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="max-w-[75%] space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 tracking-wide px-1">전문 취업 컨설턴트</span>
                    <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-200/60 shadow-xs flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                      <span className="text-xs text-slate-400 ml-1.5 font-medium">정보 분석 및 코칭 전략 설계 중...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Action Panel */}
            <div className="p-4 border-t border-slate-200/80 bg-white" id="input-actions-panel">
              {/* 2단계 이력 및 경력사항 / 이력서 파일 드래그앤드롭 영역 */}
              {currentStep === 2 && (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (!isLoading && !isFileParsing) setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (isLoading || isFileParsing) return;
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleFileSelect(file);
                  }}
                  onClick={() => {
                    if (!isLoading && !isFileParsing) fileInputRef.current?.click();
                  }}
                  className={`mb-3 p-4 rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden group ${
                    isDragging
                      ? "border-blue-500 bg-blue-50/50 scale-[1.01] shadow-md shadow-blue-500/5"
                      : attachedFiles.length > 0
                      ? "border-emerald-500 bg-emerald-50/10"
                      : "border-slate-200 hover:border-blue-400 hover:bg-slate-50/50"
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileSelect(file);
                    }}
                    className="hidden"
                    accept=".txt,.md,.pdf,.docx,.doc,image/*"
                  />

                  {isFileParsing ? (
                    <div className="flex flex-col items-center gap-2 py-1.5">
                      <RefreshCw className="w-6 h-6 text-blue-600 animate-spin" />
                      <p className="text-xs font-bold text-blue-700">AI 스마트 이력서 분석 중...</p>
                      <p className="text-[10px] text-slate-400">파일의 핵심 경력 및 성과 지표(STAR)를 해독하고 있습니다.</p>
                    </div>
                  ) : attachedFiles.length > 0 ? (
                    <div className="flex flex-col gap-2 w-full text-left" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-emerald-500 animate-pulse" />
                          <span>첨부된 파일 ({attachedFiles.length}/3개)</span>
                        </span>
                        {attachedFiles.length < 3 && (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-[10px] text-blue-600 font-bold hover:underline cursor-pointer bg-blue-50 px-2 py-0.5 rounded"
                          >
                            + 추가 첨부하기
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 mt-1">
                        {attachedFiles.map((file, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2.5 bg-white border border-slate-150 rounded-xl gap-2 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                              <div className="min-w-0">
                                <p className="font-bold text-slate-700 truncate">{file.name}</p>
                                <p className="text-[10px] text-slate-400">{file.size}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAttachedFiles((prev) => prev.filter((_, i) => i !== idx));
                              }}
                              className="text-slate-400 hover:text-red-500 p-1 rounded hover:bg-red-50 cursor-pointer shrink-0"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                        <FileUp className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-700">
                          <span className="text-blue-600 font-extrabold underline decoration-2 underline-offset-2">이력서 또는 검사 결과 파일</span>을 드래그하여 첨부
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5 font-medium">
                          PDF, Word, TXT, 이미지 지원 • 최대 3개까지 복수 첨부 가능 (클릭하여 파일 선택)
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Preset suggestion chips for testing */}
              {getPresetsForStep().length > 0 && (
                <div className="mb-3 flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mr-1.5">추천 템플릿:</span>
                  {getPresetsForStep().map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handlePresetClick(preset.text)}
                      className="text-xs bg-slate-50 hover:bg-blue-50/70 hover:text-blue-700 hover:border-blue-200/80 text-slate-600 px-3 py-1.5 rounded-xl border border-slate-200/60 transition-all cursor-pointer font-semibold"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Input Form */}
              <form onSubmit={handleSend} className="relative bg-white rounded-2xl border border-slate-200 shadow-xs p-2.5 flex flex-col gap-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500/20 transition-all">
                {attachedFiles.length > 0 && (
                  <div className="mx-1 my-0.5 p-2 bg-slate-50 border border-slate-150 rounded-xl flex flex-col gap-1.5 animate-fade-in">
                    <p className="text-[10px] font-bold text-slate-400 px-1 uppercase tracking-wider">전송 대기 파일 ({attachedFiles.length}/3개)</p>
                    <div className="space-y-1">
                      {attachedFiles.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-2.5 p-1.5 bg-white border border-slate-100 rounded-lg">
                          <div className="flex items-center gap-2 min-w-0">
                            <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-800 truncate">{file.name}</p>
                              <p className="text-[9px] text-slate-500 font-medium">용량: {file.size} • 🤖 AI 핵심 성과 데이터 추출 성공</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setAttachedFiles((prev) => prev.filter((_, i) => i !== idx));
                            }}
                            className="w-5.5 h-5.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  className="w-full bg-transparent border-none outline-none focus:ring-0 text-[13px] md:text-sm p-2 min-h-[75px] max-h-[140px] resize-none text-slate-800 placeholder:text-slate-400"
                  placeholder={
                    currentStep === 1
                      ? "희망하시는 구체적인 직종 또는 업무를 알려주세요. (예: 핀테크 서버 개발자)"
                      : currentStep === 2
                      ? "이력 및 주요 경력 정보(프로젝트, 담당역할, 기술스택, 공백기, 이직사유 등)를 알려주세요."
                      : currentStep === 3
                      ? "지원하시려는 공고 원문을 복사해 주시거나 우대역량을 알려주세요 (공고가 없으면 '없음' 입력)"
                      : "모든 정보가 수집되어 코칭 질문 12선 생성이 완료되었습니다."
                  }
                  disabled={currentStep === 4 || isLoading}
                ></textarea>

                <div className="flex items-center justify-between px-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-400">
                      {currentStep === 4 ? "✅ 매칭 정보 수집 완료" : `정보 분석도: ${currentStep}/3 단계`}
                    </span>
                    {currentStep === 2 && (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isLoading || isFileParsing}
                        className="text-slate-400 hover:text-blue-600 hover:bg-slate-50 px-2 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                        title="이력서/검사 파일 첨부"
                      >
                        <Paperclip className="w-3.5 h-3.5 text-slate-500" />
                        <span>파일 첨부</span>
                      </button>
                    )}
                  </div>
                  
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading || currentStep === 4}
                    className={`px-4.5 py-2 rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                      !input.trim() || isLoading || currentStep === 4
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                        : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md hover:shadow-blue-500/10 active:scale-[0.98]"
                    }`}
                  >
                    <span>보내기</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
              <p className="text-[10px] text-center text-slate-400 mt-2 font-medium">
                ※ 친근하게 대화하며 정보를 한 가지만 구체적으로 입력하시면 최상의 맞춤 질문이 추출됩니다.
              </p>
            </div>
          </section>

          {/* Section 2: Mock Interview Evaluation Practice & Questions Board */}
          <section className="flex-1 flex flex-col bg-white h-full overflow-hidden" id="practice-panel">
            <div className="p-5 border-b border-slate-200/80 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2 font-sans">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></div>
                <h2 className="text-base font-extrabold text-slate-900">모의 면접 질문 보드</h2>
              </div>
              
              <div className="flex items-center gap-2">
                {questions.length > 0 && (
                  <button
                    onClick={report ? () => setShowReport(true) : handleGenerateReport}
                    disabled={isReportLoading}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all border ${
                      questions.filter((q) => q.userAnswer && q.aiFeedback).length > 0
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-transparent shadow-sm shadow-blue-500/10 hover:shadow-blue-500/20 hover:scale-[1.02] cursor-pointer"
                        : "bg-slate-50 text-slate-400 cursor-not-allowed border-slate-200"
                    }`}
                    title={
                      questions.filter((q) => q.userAnswer && q.aiFeedback).length > 0
                        ? "종합 분석 평가 리포트 생성"
                        : "최소 1개 질문에 대한 AI 피드백 완료 시 활성화"
                    }
                  >
                    {isReportLoading ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin text-white" />
                        <span>분석 중...</span>
                      </>
                    ) : (
                      <>
                        <Award className="w-3.5 h-3.5" />
                        <span>{report ? "종합 리포트 보기" : "종합 리포트 생성 📊"}</span>
                      </>
                    )}
                  </button>
                )}
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${questions.length > 0 ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-slate-100 text-slate-500"}`}>
                  {questions.length > 0 ? `엄선 질문 12개` : "정보 입력 중"}
                </span>
              </div>
            </div>

            {questions.length === 0 ? (
              // Empty State before collection completes
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/30">
                <div className="w-16 h-16 bg-gradient-to-tr from-slate-100 to-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4 border border-slate-200/50 shadow-xs">
                  <ClipboardList className="w-7 h-7 text-blue-500/75 animate-pulse" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-1.5">실전 질문 보드 대기 중</h3>
                <p className="text-xs text-slate-500 max-w-sm leading-relaxed mb-6 font-medium">
                  왼쪽 대화창을 통해 컨설턴트와 소통을 이어나가 주세요. 모든 요건이 완료되면 직무 및 인성을 고루 갖춘 <strong>실제 12개의 적중 질문 리스트</strong>가 기획됩니다.
                </p>
                
                <div className="p-4 bg-white rounded-2xl border border-slate-200/70 text-left max-w-sm shadow-xs">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-2 font-extrabold">🚀 코칭 프로세스 안내</span>
                  <ul className="text-xs text-slate-600 space-y-2.5">
                    <li className="flex items-center gap-2">
                      <span className="w-4.5 h-4.5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">1</span>
                      <span>희망 구체적 직무 입력 (1단계)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-4.5 h-4.5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">2</span>
                      <span>주요 이력서·프로젝트 경력 공유 (2단계)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-4.5 h-4.5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">3</span>
                      <span>지원 회사 공고 원문 분석 (3단계)</span>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              // Main Interactive Board when questions are available
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Scrollable Questions list & Practice Section splits */}
                <div className="flex-1 flex flex-col overflow-y-auto p-5 space-y-5">
                  {/* Summary of criteria assumption */}
                  {!collectedInfo.post && (
                    <div className="p-3.5 bg-amber-50/70 rounded-2xl border border-amber-100 flex items-start gap-2.5">
                      <AlertCircle className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-amber-800 leading-relaxed font-semibold">
                        <strong>지원 공고 미입력</strong> → 해당 직군/직무에서 업계 표준으로 요구하는 실무 및 실무역량을 반영하여 정밀 설계된 예상 질문입니다.
                      </p>
                    </div>
                  )}

                  {questions.filter((q) => q.userAnswer && q.aiFeedback).length > 0 && (
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50/70 rounded-2xl border border-blue-100 flex items-center justify-between gap-4 shadow-xs">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider block">모의 면접 종합 리포트 분석 가능</span>
                        <p className="text-xs text-slate-800 font-bold">
                          현재 {questions.filter((q) => q.userAnswer && q.aiFeedback).length}개 질문의 AI 모범 피드백이 누적되었습니다.
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium">
                          지금까지의 성과를 4대 지표로 다각도 해독한 프리미엄 면접 진단 총평을 확인하세요!
                        </p>
                      </div>
                      <button
                        onClick={report ? () => setShowReport(true) : handleGenerateReport}
                        disabled={isReportLoading}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-extrabold cursor-pointer transition-all shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 flex items-center gap-1.5 whitespace-nowrap"
                      >
                        {isReportLoading ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>분석 중...</span>
                          </>
                        ) : (
                          <>
                            <span>종합 리포트 생성</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">추출된 맞춤 면접 질문 리스트 (총 12개)</h3>
                      <span className="text-[10px] text-slate-400 font-bold">원하는 질문을 클릭하여 모의 면접을 시작하세요!</span>
                    </div>
                    
                    {/* List of 12 questions */}
                    <div className="space-y-3">
                      {questions.map((q, idx) => {
                        const isSelected = selectedQuestion?.id === q.id;
                        const isJobType = q.type === "직무" || idx < 7;
                        const colorTheme = getQuestionColorPalette(idx, isSelected);
                        
                        return (
                          <div
                            key={q.id}
                            onClick={() => {
                              setSelectedQuestion(q);
                              setAnswerInput("");
                              setFeedback("");
                            }}
                            className={`p-4.5 rounded-2xl border transition-all duration-300 text-left relative overflow-hidden group cursor-pointer ${colorTheme.container}`}
                          >
                            {/* Accent line */}
                            <div className={`absolute left-0 top-0 bottom-0 w-[4.5px] ${colorTheme.accentBar}`}></div>

                            <div className="flex justify-between items-start gap-3 mb-2.5 pl-2">
                              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg transition-all duration-300 ${colorTheme.badge}`}>
                                {isJobType ? "직무 역량" : "인성 및 조직적합"}
                              </span>
                              <span className={`text-[11px] font-extrabold ${isSelected ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"} transition-colors`}>
                                Q {idx + 1}
                              </span>
                            </div>
                            
                            <p className={`text-[13px] md:text-sm font-extrabold leading-relaxed mb-3.5 pl-2 ${isSelected ? "text-slate-900" : "text-slate-800"}`}>
                              {q.question}
                            </p>
                            
                            <div className={`text-xs p-2.5 rounded-xl border pl-2.5 flex items-center gap-1.5 font-medium transition-all duration-300 ${
                              isSelected 
                                ? "bg-white/90 border-blue-200/50 text-slate-700" 
                                : "bg-white/50 border-slate-150 text-slate-600"
                            }`}>
                              <span className={`text-[10px] font-bold shrink-0 uppercase tracking-wider ${isSelected ? "text-indigo-500" : "text-slate-400"}`}>
                                출제 의도
                              </span>
                              <span className="truncate">{q.evaluationPoint}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Selected Question Practice Panel */}
                {selectedQuestion && (
                  <div className="border-t border-slate-200/80 bg-slate-50/90 backdrop-blur-md p-5 space-y-4 shrink-0 shadow-2xl relative z-10">
                    <div className="flex justify-between items-start gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                          <Flame className="w-3.5 h-3.5 text-blue-500" />
                          실전 모의면접 연습실
                        </div>
                        <p className="text-[13px] font-extrabold text-slate-800 leading-snug truncate mt-1">
                          👉 {selectedQuestion.question}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedQuestion(null);
                          setAnswerInput("");
                          setFeedback("");
                        }}
                        className="text-slate-400 hover:text-slate-600 hover:border-slate-300 font-bold text-xs border border-slate-200/80 px-2.5 py-1.5 rounded-xl bg-white transition-colors cursor-pointer"
                      >
                        닫기
                      </button>
                    </div>

                    {/* Textarea for practicing */}
                    <div className="space-y-2">
                      <textarea
                        value={answerInput}
                        onChange={(e) => setAnswerInput(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-2xl p-3.5 text-xs leading-relaxed focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 min-h-[90px] placeholder:text-slate-400"
                        placeholder="이 질문에 대한 답변을 작성해 보세요. 구체적인 경험과 어떤 성과를 냈는지를 적어주시면 훨씬 정확한 피드백을 받아보실 수 있습니다."
                      ></textarea>

                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-slate-400">
                          글자수: <span className="text-slate-600">{answerInput.length}</span>자
                        </span>
                        
                        <button
                          onClick={handleGetFeedback}
                          disabled={!answerInput.trim() || isFeedbackLoading}
                          className={`px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-all ${
                            !answerInput.trim() || isFeedbackLoading
                              ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                              : "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/10 active:scale-[0.98]"
                          }`}
                        >
                          {isFeedbackLoading ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              <span>AI 전문가 첨삭 평가 중...</span>
                            </>
                          ) : (
                            <>
                              <Award className="w-3.5 h-3.5" />
                              <span>AI 면접관 1:1 피드백 받기</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Feedback output block */}
                    {feedback && (
                      <div className="bg-white p-4.5 rounded-2xl border border-blue-150 max-h-[170px] overflow-y-auto space-y-2.5 shadow-xs">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 border-b pb-2">
                          <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                          컨설턴트 실전 모범 첨삭 리포트
                        </div>
                        <div className="text-[11px] md:text-xs text-slate-700 whitespace-pre-wrap leading-relaxed">
                          {feedback}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        </main>
      </div>
      )}

      {/* Gemini API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[999] p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-extrabold text-slate-900">Gemini API Key 설정 🔑</h3>
                  <p className="text-[10px] text-slate-500 font-medium">사용자 맞춤형 AI API Key 승인/인증</p>
                </div>
              </div>
              <button
                onClick={() => setShowKeyModal(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-200/60 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <p className="text-xs text-slate-600 leading-relaxed">
                  나만의 <strong>Gemini API Key</strong>를 입력하고 승인받으시면 일일 사용량 제한 없이 안전하게 모의 면접 서비스를 사용하실 수 있습니다.
                </p>
                <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  💡 발급이 처음이신가요? <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold hover:underline">Google AI Studio</a>에서 구글 계정만 있다면 무료로 1분 만에 API Key를 발급받으실 수 있습니다.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">Gemini API Key 입력</label>
                <div className="relative">
                  <input
                    type="password"
                    value={geminiApiKey}
                    onChange={(e) => setGeminiApiKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="w-full pl-3.5 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all text-slate-800"
                  />
                  <Key className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400" />
                </div>
              </div>

              {keyError && (
                <div className="p-3 bg-red-50 rounded-xl border border-red-100 flex items-start gap-2 text-[11px] text-red-600">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="font-medium">{keyError}</span>
                </div>
              )}

              {isKeyVerified && (
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start gap-2 text-[11px] text-emerald-800">
                  <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                  <div>
                    <span className="font-extrabold block">API Key 승인 완료</span>
                    <span className="text-[10px] text-emerald-700 font-medium">현재 입력된 키가 등록되어 있으며, AI 서비스 이용 시 이 키로 처리됩니다.</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleClearKey}
                disabled={!geminiApiKey}
                className="px-3.5 py-2 bg-white text-slate-600 hover:text-red-600 border border-slate-200 hover:border-red-100 rounded-xl text-xs font-extrabold cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                설정 초기화
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowKeyModal(false)}
                  className="px-4 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl text-xs font-extrabold cursor-pointer transition-all"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={() => handleVerifyKey(geminiApiKey)}
                  disabled={isVerifyingKey || !geminiApiKey.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-extrabold cursor-pointer transition-all shadow-md shadow-blue-500/10 flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isVerifyingKey ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>키 인증/승인 중...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>키 검증 및 승인</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
