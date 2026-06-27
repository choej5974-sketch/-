import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Briefcase,
  FileUp,
  ClipboardList,
  CheckCircle,
  TrendingUp,
  Award,
  Zap,
  MessageSquare,
  Shield,
  HelpCircle,
  Check,
  ChevronRight,
  FileText,
  Star,
  Users,
} from "lucide-react";

interface LandingPageProps {
  onStartCoaching: () => void;
}

export default function LandingPage({ onStartCoaching }: LandingPageProps) {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const stepsInfo = [
    {
      id: 1,
      title: "1단계: 초기상담 (희망 직무 탐색)",
      tag: "TARGETING",
      icon: Briefcase,
      color: "from-blue-600 to-indigo-600",
      bgLight: "bg-blue-50/50",
      textColor: "text-blue-600",
      desc: "대화형 AI 컨설턴트와의 첫 미팅을 통해 본인이 지향하는 직종과 상세 역할(역량 스택)을 정교하게 설정합니다.",
      mockupTitle: "🤖 AI 코칭 센터 - 1단계 초기상담",
      mockupContent: (
        <div className="space-y-3.5 text-xs">
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-[10px] shrink-0">
              AI
            </div>
            <div className="bg-slate-100 text-slate-800 p-3 rounded-2xl rounded-tl-xs max-w-[85%] font-medium leading-relaxed">
              안녕하세요! 구직자님을 위한 1:1 맞춤 면접 설계사입니다. 준비하시는 **희망 직종이나 구체적인 직무**를 알려주세요!
            </div>
          </div>
          <div className="flex items-start gap-2.5 justify-end">
            <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-xs max-w-[85%] font-semibold shadow-sm">
              핀테크 및 이커머스 백엔드 엔지니어 신입/주니어 직군을 희망합니다. Spring Boot와 대용량 트래픽 처리에 관심이 많습니다!
            </div>
            <div className="w-7 h-7 rounded-xl bg-slate-900 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
              ME
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-[10px] shrink-0">
              AI
            </div>
            <div className="bg-slate-100 text-slate-800 p-3 rounded-2xl rounded-tl-xs max-w-[85%] font-medium leading-relaxed animate-pulse">
              탁월한 선택이십니다! Spring Boot 아키텍처와 관련된 실전 성능 개선 경험을 발굴해 보겠습니다. 다음 단계에서 관련 **이력서 파일**을 첨부해 주세요!
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "2단계: 이력 및 경력사항 (스마트 파일 분석)",
      tag: "ANALYSIS",
      icon: FileUp,
      color: "from-indigo-600 to-purple-600",
      bgLight: "bg-indigo-50/50",
      textColor: "text-indigo-600",
      desc: "업계 최초로 이력서, 포트폴리오 혹은 성향 진단서 파일을 드래그앤드롭하여 첨부할 수 있습니다. AI가 이력 속 핵심 성과를 STAR 기법에 맞춰 신속히 요약하고 데이터화합니다.",
      mockupTitle: "📂 2단계 스마트 파일 해독 프로세스",
      mockupContent: (
        <div className="space-y-4 text-xs">
          <div className="border border-dashed border-emerald-300 bg-emerald-50/20 rounded-xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 shrink-0">
                <FileText className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-slate-800 text-[11px] truncate">김민수_이력서_최종본.pdf</p>
                <p className="text-[10px] text-slate-400">파일 크기: 1.2 MB • 해독 완료</p>
              </div>
            </div>
            <span className="text-[9px] font-extrabold bg-emerald-500 text-white px-2 py-0.5 rounded-md">
              AI EXTRACTED
            </span>
          </div>
          <div className="bg-slate-50 border border-slate-150 rounded-xl p-3 space-y-2">
            <h4 className="font-extrabold text-[10px] text-slate-500 uppercase tracking-wider">🤖 AI 핵심 성과 데이터 추출본</h4>
            <div className="space-y-1 text-[11px] leading-relaxed">
              <p className="text-slate-700 font-medium">
                • <strong className="text-slate-900">Situation:</strong> 기존 정산용 배치 서비스의 주기적 병목현상 발생 (일 50만 건)
              </p>
              <p className="text-slate-700 font-medium">
                • <strong className="text-slate-900">Action:</strong> Querydsl 벌크 연산 도입 및 Chunk Size 튜닝, 인덱스 리빌드 진행
              </p>
              <p className="text-slate-700 font-medium">
                • <strong className="text-slate-900">Result:</strong> 전체 배치 수행 시간 40% 단축 (<span className="text-blue-600 font-bold">50분 → 30분</span>)
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "3단계: 면접 컨설팅 (지원 공고 분석)",
      tag: "MATCHING",
      icon: ClipboardList,
      color: "from-purple-600 to-pink-600",
      bgLight: "bg-purple-50/50",
      textColor: "text-purple-600",
      desc: "지원하려는 기업의 실제 채용 공고(JD)를 기반으로 우대 조건 및 직무 자격 요건을 파싱하고, 내 이력서 강점과의 매칭 적합도를 입체적으로 분석합니다.",
      mockupTitle: "🎯 3단계 공고 요구 역량 동기화",
      mockupContent: (
        <div className="space-y-3.5 text-xs">
          <div className="bg-slate-950 text-slate-100 p-3.5 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">TARGET_JD</span>
              <span className="text-[10px] font-bold text-pink-400">매칭 점수: 92%</span>
            </div>
            <p className="font-bold text-white text-[11px] mb-1">토스페이먼츠 백엔드 개발자 수시채용</p>
            <p className="text-[10px] text-slate-400 font-mono">우대 조건: 분산 데이터베이스 환경 경험, 대용량 트래픽 최적화</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-lg">
              <p className="text-[9px] font-bold text-emerald-800">매칭된 보유 강점</p>
              <p className="text-[10.5px] font-semibold text-emerald-900 mt-1">Redis 분산락 및 동시성 제어</p>
            </div>
            <div className="bg-amber-50 border border-amber-100 p-2.5 rounded-lg">
              <p className="text-[9px] font-bold text-amber-800">보완 필요 예상 키워드</p>
              <p className="text-[10.5px] font-semibold text-amber-900 mt-1">대용량 DB 샤딩 전략 기술</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: "4단계: 맞춤 질문 및 모의 면접 코칭",
      tag: "COACHING",
      icon: Sparkles,
      color: "from-pink-600 to-blue-600",
      bgLight: "bg-pink-50/50",
      textColor: "text-pink-600",
      desc: "설정된 커리어를 관통하는 12개의 적중 질문을 AI가 직접 출제합니다. 답변을 입력하는 즉시 구조적 완성도 및 기술적 개선 방향을 1:1로 밀착 지도합니다.",
      mockupTitle: "⚡ 4단계 실시간 STAR 첨삭 피드백",
      mockupContent: (
        <div className="space-y-3.5 text-xs">
          <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-xl text-slate-800">
            <span className="text-[9px] font-bold bg-blue-600 text-white px-1.5 py-0.5 rounded">Q1. 직무 역량</span>
            <p className="font-bold text-slate-900 mt-1.5 text-[11.5px] leading-relaxed">
              "정산 시스템 병목현상 해결을 위해 Querydsl과 청크 튜닝을 하신 상세 과정을 STAR 구조로 말씀해 주시겠어요?"
            </p>
          </div>
          <div className="p-3 bg-emerald-50/50 border border-emerald-150 rounded-xl space-y-1.5">
            <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-[10.5px]">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>AI 실시간 클리닉 결과 (우수)</span>
            </div>
            <p className="text-[10.5px] text-slate-600 leading-relaxed font-medium">
              • <strong className="text-slate-800">강점:</strong> 정량적 수치 변화(50분→30분)가 정확히 언급되어 신뢰감이 뛰어납니다.<br />
              • <strong className="text-slate-800">조언:</strong> 트레이드오프나 스프링 배치 청크 단위를 늘릴 때 일어날 수 있는 OutOfMemory 방지 노력도 추가해 보세요.
            </p>
          </div>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      q: "이력서나 진단서 파일 첨부 시 안전하게 보관되나요?",
      a: "그럼요! 본 시스템은 브라우저 세션 및 AI Studio API 호출 서버 프레시 메모리 내에서만 작동합니다. 업로드된 파일이나 개인 정보는 외부 데이터베이스에 별도 영구 저장되지 않으며 보안이 철저히 지켜집니다.",
    },
    {
      q: "직무 질문과 인성 질문은 몇 개씩 생성되나요?",
      a: "HIRECOACH AI는 면접관 관점에서 구직자를 다각도 평가하도록 설계되어 있습니다. 입력한 커리어 정보를 토대로 직무 역량 강화를 위한 정밀 질문 7개와 리더십, 소통, 조직 적합성을 검증하는 인성 질문 5개, 총 12개의 적중 질문 패키지를 정밀 분석 및 생성해 드립니다.",
    },
    {
      q: "질문 추천 프리셋 외에 저만의 경험도 다룰 수 있나요?",
      a: "물론입니다! 1단계에서 3단계의 대화형 수집 과정에서 질문 프리셋(예시)을 클릭하셔도 되고, 본인만의 독창적인 경력, 특이점, 공고 내용을 자유롭게 한글이나 텍스트로 타이핑하여 전송해 주시면 완벽하게 맞춤형 면접 코스가 설계됩니다.",
    },
    {
      q: "피드백에서 말하는 STAR 기법이란 무엇인가요?",
      a: "STAR는 글로벌 대기업 및 핵심 면접관들이 평가 기준으로 사용하는 기법으로, Situation(상황), Task(과제), Action(행동), Result(성과)를 뜻합니다. 본 코치 시스템은 구직자가 행동(Action)과 정량적 성과(Result) 위주로 답변을 잘 채워 넣었는지를 실시간 탐색 및 평가하여 최적의 교정 솔루션을 드립니다.",
    },
  ];

  return (
    <div id="landing-container" className="flex-1 flex flex-col relative overflow-x-hidden bg-gradient-to-b from-sky-100 via-sky-50/60 to-white">
      
      {/* Decorative background grid and glowing circles with Daisy Flower themed accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-45">
        <div className="absolute top-10 left-10 w-[400px] h-[400px] rounded-full bg-sky-200/50 blur-3xl opacity-60 animate-pulse"></div>
        <div className="absolute top-1/2 right-10 w-[500px] h-[500px] rounded-full bg-amber-100/40 blur-3xl opacity-50"></div>
        <div className="absolute bottom-10 left-1/3 w-[350px] h-[350px] rounded-full bg-blue-100/50 blur-3xl opacity-55"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#bae6fd_1px,transparent_1px),linear-gradient(to_bottom,#bae6fd_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-30"></div>
      </div>

      {/* Main Content Sections */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-16 flex-1 flex flex-col gap-16 md:gap-24">
        
        {/* HERO SECTION */}
        <section className="text-center max-w-4xl mx-auto flex flex-col items-center gap-6 mt-2 md:mt-6 animate-fade-in">
          {/* Badge with Daisy Icon style (Yellow center, white border) */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-sky-200 rounded-full text-sky-800 text-xs font-extrabold shadow-md shadow-sky-100/50 tracking-wide">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-white outline outline-2 outline-amber-300 animate-ping shrink-0"></span>
            <span>AI 기반 1:1 완벽 초개인화 면접 솔루션</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            당신의 커리어를 꿰뚫는 <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600">
              1:1 AI 맞춤형 면접 코치
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-sm md:text-base lg:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl">
            단순히 준비되지 않은 기성 질문은 가라! 희망 직무 탐색, 스마트 이력서 분석, 지원 공고 분석(JD)을 기반으로 <strong className="text-slate-800">오직 당신만을 위한 12개 실전 예상 질문</strong>을 실시간 기획하고 완벽하게 교정 피드백 해드립니다.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto mt-4">
            <button
              onClick={onStartCoaching}
              className="w-full sm:w-auto px-8 py-4.5 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 text-white font-extrabold rounded-2xl shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 text-base group"
            >
              <span>무료 AI 코칭 시작하기</span>
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform" />
            </button>
            
            <a
              href="#features-section"
              className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-sky-50/50 border border-slate-200 hover:border-sky-200 text-slate-700 font-bold rounded-2xl transition-all duration-200 flex items-center justify-center gap-1.5 text-sm cursor-pointer shadow-xs"
            >
              <span>어떻게 코칭되나요?</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>

          {/* Daisy Sky Banner Card Integration (Requested UI visual mapping) */}
          <div className="relative w-full max-w-3xl rounded-3xl overflow-hidden border border-white/80 shadow-2xl mt-6 group/banner">
            <div className="aspect-[16/9] w-full relative">
              <img
                src="/src/assets/images/daisy_sky_wide_1782544202279.jpg"
                alt="Daisy Sky Wide Banner"
                className="w-full h-full object-cover group-hover/banner:scale-105 transition-transform duration-[4000ms] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent flex flex-col justify-end p-6 md:p-8 text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0 shadow-xs"></span>
                  <span className="text-[10px] md:text-xs font-bold text-sky-200 tracking-wider font-mono">HIRECOACH ATELIER</span>
                </div>
                <p className="text-white text-sm md:text-lg font-black tracking-tight leading-snug drop-shadow-sm max-w-xl">
                  "맑고 푸른 하늘 아래 활짝 피어난 데이지 꽃처럼,<br />구직자님의 소중한 내일과 합격의 기쁨이 눈부시게 피어나기를 응원합니다."
                </p>
              </div>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-3 gap-2 sm:gap-6 md:gap-12 mt-12 w-full max-w-3xl border-t border-sky-100/80 pt-8 text-center">
            <div className="px-1">
              <p className="text-sm sm:text-lg md:text-2xl lg:text-3.5xl font-extrabold text-slate-950 font-mono whitespace-nowrap">
                4.9<span className="text-sky-600 font-sans text-xs sm:text-base md:text-lg lg:text-2xl ml-1">/ 5.0</span>
              </p>
              <p className="text-[10px] sm:text-xs text-slate-400 font-semibold mt-1 whitespace-nowrap">합격 만족도 평점</p>
            </div>
            <div className="border-x border-sky-100 px-1 sm:px-2">
              <p className="text-sm sm:text-lg md:text-2xl lg:text-3.5xl font-extrabold text-slate-950 font-mono whitespace-nowrap">
                94.2<span className="text-blue-600 font-sans text-xs sm:text-base md:text-lg lg:text-2xl ml-0.5">%</span>
              </p>
              <p className="text-[10px] sm:text-xs text-slate-400 font-semibold mt-1 whitespace-nowrap">서류 및 면접 합격률</p>
            </div>
            <div className="px-1">
              <p className="text-sm sm:text-lg md:text-2xl lg:text-3.5xl font-extrabold text-slate-950 font-mono whitespace-nowrap">
                12,800<span className="text-indigo-600 font-sans text-xs sm:text-base md:text-lg lg:text-2xl ml-0.5">+명</span>
              </p>
              <p className="text-[10px] sm:text-xs text-slate-400 font-semibold mt-1 whitespace-nowrap">누적 코칭 인재 수</p>
            </div>
          </div>
        </section>

        {/* STEP BY STEP INTERACTIVE PREVIEW */}
        <section id="features-section" className="scroll-mt-24 space-y-12 animate-fade-in" style={{ animationDelay: '150ms' }}>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">AI COACHING PROCESS</span>
            <h2 className="text-2xl sm:text-3.5xl font-extrabold text-slate-950 tracking-tight">
              합격으로 이끄는 4단계 면접 마스터 빌드업
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm">
              정교하게 설계된 4단계를 차근차근 밝고 올라가며, AI 실시간 코칭과 피드백을 직접 받아보세요.
            </p>
          </div>

          {/* Interactive tabs grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Steps select panel */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {stepsInfo.map((step) => {
                const isSelected = activeTab === step.id;
                const StepIcon = step.icon;
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveTab(step.id)}
                    className={`w-full p-4.5 rounded-2xl border text-left transition-all duration-300 flex items-start gap-4 cursor-pointer relative overflow-hidden group ${
                      isSelected
                        ? "bg-white border-blue-500 shadow-lg ring-4 ring-blue-500/5"
                        : "bg-white/60 border-slate-200 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    {/* Active highlight side bar */}
                    {isSelected && (
                      <div className="absolute left-0 top-0 bottom-0 w-[4.5px] bg-gradient-to-b from-blue-600 to-indigo-600"></div>
                    )}
                    
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? `bg-gradient-to-tr ${step.color} text-white shadow-md`
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    } transition-colors duration-300`}>
                      <StepIcon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          isSelected
                            ? "bg-blue-50 text-blue-700"
                            : "bg-slate-100 text-slate-500"
                        }`}>
                          {step.tag}
                        </span>
                        <span className={`text-xs font-bold ${isSelected ? "text-blue-600" : "text-slate-400"}`}>
                          Step 0{step.id}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-sm mt-1">
                        {step.title}
                      </h3>
                      <p className={`text-xs mt-1.5 leading-relaxed ${
                        isSelected ? "text-slate-600 font-medium" : "text-slate-400"
                      }`}>
                        {step.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Display panel with simulated UI mockup */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden flex flex-col relative min-h-[380px]">
              {/* Header mockup frame */}
              <div className="h-12 border-b border-slate-150 bg-slate-50/80 px-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                    <span className="w-3 h-3 rounded-full bg-green-400"></span>
                  </div>
                  <span className="h-4 w-px bg-slate-200"></span>
                  <span className="text-[11px] font-bold text-slate-500 tracking-tight flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></div>
                    {stepsInfo[activeTab - 1].mockupTitle}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 font-mono uppercase bg-slate-200/50 px-2 py-0.5 rounded">
                  STAGE_PREVIEW
                </span>
              </div>

              {/* Mockup Screen Core Body */}
              <div className="p-6 flex-1 bg-slate-50/50 flex flex-col justify-center">
                {stepsInfo[activeTab - 1].mockupContent}
              </div>

              {/* Mini CTA footer under mock */}
              <div className="p-4 border-t border-slate-100 bg-white flex items-center justify-between">
                <p className="text-[11px] text-slate-400 font-semibold">
                  * 실제 코칭 시에는 구직자 정보에 맞춰 초정밀 생성됩니다.
                </p>
                <button
                  onClick={onStartCoaching}
                  className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-xl font-bold text-xs transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>이 기능 직접 해보기</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CORE STRENGTHS HIGHLIGHT */}
        <section className="space-y-12 animate-fade-in" style={{ animationDelay: '300ms' }}>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest font-mono">CORE ADVANTAGES</span>
            <h2 className="text-2xl sm:text-3.5xl font-extrabold text-slate-950 tracking-tight">
              차이를 만드는 하이어코치 AI만의 4가지 무기
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm">
              기존 기성 AI 자소서 평가 도구들의 단순 칭찬을 넘어 실전 합격률을 압도적으로 높여 드립니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs hover:border-blue-300 hover:shadow-md transition-all duration-300 group">
              <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4.5 group-hover:scale-110 transition-transform">
                <FileUp className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm.5 mb-2">
                이력서 & 첨부파일 해독
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                작성하기 막막했던 텍스트 입력 대신, 이력서(PDF, TXT, Word)나 성향 분석 파일을 업로드해 보세요. AI가 자동으로 STAR 성과 데이터를 기입해 줍니다.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all duration-300 group">
              <div className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4.5 group-hover:scale-110 transition-transform">
                <Zap className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm.5 mb-2">
                STAR 기법 정밀 피드백
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                면접 답변에 빠지기 쉬운 구체적 행동(Action)과 정량적 성과(Result)를 평가하여 면접관을 단번에 사로잡을 논리적 대안 문장을 재구성해 줍니다.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs hover:border-purple-300 hover:shadow-md transition-all duration-300 group">
              <div className="w-11 h-11 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4.5 group-hover:scale-110 transition-transform">
                <ClipboardList className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm.5 mb-2">
                직무 7개 + 인성 5개 패키지
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                어떤 질문에 대비해야 할지 혼란스럽지 않도록, 직무 역량 핵심 질문 7개와 인성 및 조직적합도 5개의 완벽한 밸런스로 딱 12개 실전 패키지를 꽉 채워 기획합니다.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs hover:border-pink-300 hover:shadow-md transition-all duration-300 group">
              <div className="w-11 h-11 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mb-4.5 group-hover:scale-110 transition-transform">
                <Award className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm.5 mb-2">
                알록달록 다채로운 대시보드
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                질문마다 감각적이고 다채로운 파스텔 파랑, 초록, 보라 등 고품격 대시보드 디자인을 적용하여 장시간 준비 과정에서도 지루하지 않은 매력적인 UI를 선사합니다.
              </p>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="space-y-12 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest font-mono">SUCCESS STORIES</span>
            <h2 className="text-2xl sm:text-3.5xl font-extrabold text-slate-950 tracking-tight">
              하이어코치 AI와 함께 합격한 선배들의 솔직한 후기
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm">
              인턴, 주니어 엔지니어, 마케터, 디자이너 등 실제 합격을 경험한 인재들의 열광적인 리뷰를 확인해 보세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6.5 rounded-2xl border border-slate-200/60 shadow-xs relative">
              <div className="flex items-center gap-1 text-amber-400 mb-3.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs.5 text-slate-600 leading-relaxed mb-5 font-semibold">
                "이전 모의 면접 앱들은 뻔한 조언뿐이었는데, 하이어코치 AI는 제 <span className="text-blue-600 font-extrabold">Spring Boot 결제 모듈 이력서 파일</span>을 그대로 분석해서 정밀한 동시성 제어 질문을 만들더라고요! 면접 날 실제로 그 질문이 나와서 자신있게 STAR 패턴으로 대답해 한방에 합격했습니다."
              </p>
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">
                  김D
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs">김도현 (26세)</h4>
                  <p className="text-[10px] text-slate-400 font-medium">토스페이먼츠 백엔드 신입 합격자</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6.5 rounded-2xl border border-slate-200/60 shadow-xs relative">
              <div className="flex items-center gap-1 text-amber-400 mb-3.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs.5 text-slate-600 leading-relaxed mb-5 font-semibold">
                "디자이너로서 이력서나 성향 분석지를 넣고 해독하는 과정이 너무 간편했습니다. UI/UX 용어에 맞게 포트폴리오 성과를 STAR에 따라 구조화해 주어 면접 준비 방향을 완벽히 잡았습니다. 특히 알록달록한 질문 대시보드가 예뻐서 준비하는 동안 기분도 좋았어요!"
              </p>
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs shrink-0">
                  이S
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs">이수연 (25세)</h4>
                  <p className="text-[10px] text-slate-400 font-medium">카카오 UX 디자인 인턴 합격자</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6.5 rounded-2xl border border-slate-200/60 shadow-xs relative">
              <div className="flex items-center gap-1 text-amber-400 mb-3.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs.5 text-slate-600 leading-relaxed mb-5 font-semibold">
                "실제 공고의 요구 요건(JD)과 내 기술 역량이 얼마나 일치하는지 3단계에서 정확히 파악하는 순간 소름이 돋았습니다. 면접 현장에서 면접관이 무조건 물어볼 핵심 논점 12개를 뽑아주어 모의 답변 연습만 5번 넘게 돌리고 갔습니다. 무조건 추천합니다!"
              </p>
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0">
                  박M
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs">박태경 (29세)</h4>
                  <p className="text-[10px] text-slate-400 font-medium">D2C 쇼핑몰 그로스 마케팅 경력직 이직</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="space-y-12 animate-fade-in" style={{ animationDelay: '500ms' }}>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest font-mono">FAQ</span>
            <h2 className="text-2xl sm:text-3.5xl font-extrabold text-slate-950 tracking-tight">
              자주 묻는 질문들
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm">
              HIRECOACH AI 서비스 이용 전 궁금한 점을 시원하게 해결해 드립니다.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden transition-all duration-300 shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-4.5 text-left flex items-center justify-between font-extrabold text-xs.5 md:text-sm text-slate-800 hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className={`text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-90 text-blue-600" : ""}`}>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs.5 text-slate-500 leading-relaxed font-medium border-t border-slate-50 bg-slate-50/30">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* BOTTOM CALL TO ACTION */}
        <section className="animate-fade-in" style={{ animationDelay: '600ms' }}>
          <div className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-500/10">
            {/* Background Image blend with Daisy sky wide */}
            <div className="absolute inset-0 opacity-20 mix-blend-overlay">
              <img
                src="/src/assets/images/daisy_sky_wide_1782544202279.jpg"
                alt="Daisy Sky Wide Background blend"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Grid bg */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-5">
              <span className="text-[10px] bg-white/10 text-sky-100 border border-white/20 px-3 py-1 rounded-full font-extrabold tracking-widest uppercase">
                COACHING PASS CARD
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold leading-tight">
                준비된 사람만이 기회를 잡습니다. <br />
                지금 당신만의 면접 특화 질문을 확인하세요.
              </h2>
              <p className="text-xs md:text-sm text-sky-50/90 font-medium leading-relaxed max-w-lg">
                수많은 탈락 메일 뒤에 가려졌던 당신의 숨겨진 가치, 하이어코치 AI의 과학적 STAR 분석 및 실전 코칭 기획으로 당당히 증명하세요.
              </p>
              
              <button
                onClick={onStartCoaching}
                className="mt-4 px-8 py-4 bg-white text-slate-900 font-extrabold rounded-2xl shadow-xl hover:shadow-2xl hover:bg-sky-50 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer flex items-center gap-2 text-sm.5"
              >
                <span>무료 AI 모의면접 코칭 바로가기</span>
                <ArrowRight className="w-4 h-4 text-sky-600" />
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* Landing Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-8 text-center text-xs text-slate-400 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-800">HIRECOACH AI</span>
            <span className="text-[9px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-bold">PRO</span>
          </div>
          <p className="font-medium">
            © 2026 HIRECOACH AI. All rights reserved. Designed for ultimate interview success.
          </p>
          <div className="flex items-center gap-4 font-semibold text-[11px] text-slate-500">
            <a href="#features-section" className="hover:text-blue-600">이용 안내</a>
            <span>•</span>
            <button onClick={onStartCoaching} className="hover:text-blue-600 cursor-pointer">실전 코칭방</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
