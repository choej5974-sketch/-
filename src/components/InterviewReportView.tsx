import React, { useState } from "react";
import {
  Sparkles,
  Award,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  RotateCcw,
  MessageSquare,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Copy,
  Printer,
  FileText,
  Calendar,
  User,
  Activity,
  ThumbsUp,
  Lightbulb,
} from "lucide-react";
import { InterviewQuestion, InterviewReport } from "../types";

interface InterviewReportViewProps {
  report: InterviewReport;
  questions: InterviewQuestion[];
  onBackToInterview: () => void;
  onRestart: () => void;
}

export default function InterviewReportView({
  report,
  questions,
  onBackToInterview,
  onRestart,
}: InterviewReportViewProps) {
  const [selectedReviewQuestionId, setSelectedReviewQuestionId] = useState<number | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const completedQuestions = questions.filter((q) => q.userAnswer && q.aiFeedback);

  const handleCopyReportText = () => {
    const text = `
[HIRECOACH AI - 면접 진단 종합 리포트]
■ 종합 점수: ${report.overallScore}점 (${report.readinessLevel})
■ 진단 총평: ${report.summary}

■ 핵심 강점 요인 3가지:
${report.strengths.map((s, i) => `${i + 1}. ${s}`).join("\n")}

■ 실전 보완 핵심 피드백:
${report.weaknesses.map((w, i) => `${i + 1}. ${w}`).join("\n")}

■ 합격 행동 실천 플랜 (Action Plan):
${report.actionPlans.map((a, i) => `${i + 1}. ${a}`).join("\n")}

■ 상세 역량 점수:
- STAR 논리 구성력: ${report.metrics.starStructure}점
- 직무 기술 역량 강조도: ${report.metrics.jobCompetency}점
- 인성 및 협업 태도: ${report.metrics.interpersonalStyle}점
- 정량적 성과 지표 제시력: ${report.metrics.quantitativeResult}점
    `.trim();

    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const getMetricColor = (val: number) => {
    if (val >= 90) return { bg: "bg-emerald-500", text: "text-emerald-700", border: "border-emerald-200", fill: "from-emerald-500 to-teal-500" };
    if (val >= 80) return { bg: "bg-blue-500", text: "text-blue-700", border: "border-blue-200", fill: "from-blue-500 to-indigo-500" };
    if (val >= 70) return { bg: "bg-purple-500", text: "text-purple-700", border: "border-purple-200", fill: "from-purple-500 to-indigo-500" };
    return { bg: "bg-amber-500", text: "text-amber-700", border: "border-amber-200", fill: "from-amber-500 to-orange-500" };
  };

  return (
    <div id="report-view" className="flex-1 overflow-y-auto bg-slate-50/50 p-6 md:p-8 space-y-8 animate-fade-in relative">
      
      {/* Background elegant details */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-200 blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-200 blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        
        {/* Top bar with actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-blue-100 text-blue-700 font-extrabold px-2.5 py-0.5 rounded-lg uppercase tracking-wide">
                EVALUATION REPORT
              </span>
              <span className="text-xs text-slate-400 font-bold font-mono">ID: HIRECOACH_AI_{new Date().getFullYear()}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 mt-1 flex items-center gap-2">
              <Award className="w-6.5 h-6.5 text-blue-600 shrink-0" />
              <span>실전 면접 진단 종합 리포트</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleCopyReportText}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer shadow-xs transition-all"
            >
              <Copy className="w-3.5 h-3.5 text-slate-500" />
              <span>{isCopied ? "복사 완료!" : "텍스트 결과 복사"}</span>
            </button>
            
            <button
              onClick={onBackToInterview}
              className="flex-1 sm:flex-initial px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-extrabold cursor-pointer shadow-md shadow-blue-500/10 active:scale-95 transition-all"
            >
              모의 면접 이어가기
            </button>
          </div>
        </div>

        {/* BENTO GRID OF CORE ANALYTICS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Card 1: Score & Level Gauge (Large) */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/30 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none"></div>
            
            <div className="space-y-1">
              <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-500" />
                종합 준비도 점수
              </h3>
              <p className="text-xs text-slate-500 font-medium">답변의 구체성과 성과 표현도를 합산 분석한 결과입니다.</p>
            </div>

            {/* Circular Gauge */}
            <div className="my-6 flex flex-col items-center justify-center">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="62"
                    className="stroke-slate-100"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="62"
                    className="stroke-blue-600 transition-all duration-1000 ease-out"
                    strokeWidth="12"
                    strokeDasharray={389.5}
                    strokeDashoffset={389.5 - (389.5 * report.overallScore) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-4xl font-black text-slate-900 font-mono tracking-tighter">
                    {report.overallScore}
                  </span>
                  <span className="text-sm font-extrabold text-slate-400 ml-0.5">점</span>
                  <div className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-extrabold mt-1.5">
                    {report.readinessLevel}
                  </div>
                </div>
              </div>
            </div>

            {/* Total practice status */}
            <div className="border-t border-slate-100 pt-4.5 flex justify-between text-xs font-semibold">
              <div className="text-slate-500">
                수행률: <span className="text-slate-800 font-bold">{completedQuestions.length} / 12</span> 개 완료
              </div>
              <button
                onClick={onRestart}
                className="text-red-500 hover:text-red-600 font-extrabold flex items-center gap-1 cursor-pointer hover:underline text-[11px]"
              >
                <RotateCcw className="w-3 h-3" />
                처음부터 시작
              </button>
            </div>
          </div>

          {/* Card 2: Strategic Diagnostics Radar Metrics */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 flex flex-col justify-between">
            <div className="space-y-1">
              <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />
                4대 면접 지표 상세 평가
              </h3>
              <p className="text-xs text-slate-500 font-medium">각 영역별 성과를 정밀 데이터 지표로 해독한 강점 분포도입니다.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5 my-5">
              {/* Metric 1 */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-800 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    STAR 논리 구성력
                  </span>
                  <span className="font-bold text-slate-700 font-mono">{report.metrics.starStructure}점</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-1000"
                    style={{ width: `${report.metrics.starStructure}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">상황-과제-행동-성과에 따른 입체적 서술 완성도</p>
              </div>

              {/* Metric 2 */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-800 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    직무 기술 역량 강조도
                  </span>
                  <span className="font-bold text-slate-700 font-mono">{report.metrics.jobCompetency}점</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-1000"
                    style={{ width: `${report.metrics.jobCompetency}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">요구 요건(JD)에 부합하는 전문 기술의 적재적소 어필도</p>
              </div>

              {/* Metric 3 */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-800 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    인성 및 협업 태도
                  </span>
                  <span className="font-bold text-slate-700 font-mono">{report.metrics.interpersonalStyle}점</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full transition-all duration-1000"
                    style={{ width: `${report.metrics.interpersonalStyle}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">소통력, 문제해결 및 인재상 부합도 진단</p>
              </div>

              {/* Metric 4 */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-800 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                    정량적 성과 지표 제시력
                  </span>
                  <span className="font-bold text-slate-700 font-mono">{report.metrics.quantitativeResult}점</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full transition-all duration-1000"
                    style={{ width: `${report.metrics.quantitativeResult}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">애매한 수식어 대신 숫자 및 통계적 데이터 구사력</p>
              </div>
            </div>

            {/* Overall Summary statement */}
            <div className="p-3 bg-indigo-50/40 border border-indigo-100/50 rounded-2xl flex items-start gap-2.5 text-xs text-indigo-950 font-medium leading-relaxed">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold text-indigo-900 block mb-0.5">AI 컨설턴트 핵심 진단평가</span>
                {report.summary}
              </div>
            </div>
          </div>

        </div>

        {/* STRENGTHS AND WEAKNESSES BENTO (2 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Strengths Column */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6.5 space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm.5 flex items-center gap-2 border-b border-slate-100 pb-3">
              <span className="w-7 h-7 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                <ThumbsUp className="w-4.5 h-4.5" />
              </span>
              <span>나의 핵심 면접 강점 (Top 3)</span>
            </h3>
            
            <div className="space-y-3.5">
              {report.strengths.map((strength, idx) => (
                <div key={idx} className="flex gap-3 items-start group">
                  <div className="w-5.5 h-5.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-100 transition-all">
                    {idx + 1}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                      {strength}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weaknesses Column */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6.5 space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm.5 flex items-center gap-2 border-b border-slate-100 pb-3">
              <span className="w-7 h-7 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center shrink-0">
                <AlertCircle className="w-4.5 h-4.5" />
              </span>
              <span>반드시 채워야 할 아쉬운 보완점 (Top 3)</span>
            </h3>
            
            <div className="space-y-3.5">
              {report.weaknesses.map((weakness, idx) => (
                <div key={idx} className="flex gap-3 items-start group">
                  <div className="w-5.5 h-5.5 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber-100 transition-all">
                    {idx + 1}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                      {weakness}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ROADMAP ACTION PLANS */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6.5 space-y-4">
          <h3 className="font-extrabold text-slate-900 text-sm.5 flex items-center gap-2 border-b border-slate-100 pb-3">
            <span className="w-7 h-7 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shrink-0">
              <Lightbulb className="w-4.5 h-4.5" />
            </span>
            <span>합격 안착을 위한 행동 실천 플랜 (Roadmap)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {report.actionPlans.map((plan, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-150 relative overflow-hidden flex flex-col justify-between hover:border-indigo-200 hover:bg-slate-50/80 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-extrabold uppercase tracking-wide">
                      Phase 0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs.5 text-slate-700 leading-relaxed font-semibold">
                    {plan}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* REVIEW OF COMPLETED QUESTIONS */}
        {completedQuestions.length > 0 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6.5 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-sm.5 flex items-center gap-2">
                <span className="w-7 h-7 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <BookOpen className="w-4.5 h-4.5" />
                </span>
                <span>이번 모의면접 피드백 총복습하기</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-medium">작성하셨던 답변과 인성/직무 피드백을 한눈에 복기해 보세요.</p>
            </div>

            <div className="space-y-3">
              {completedQuestions.map((q, idx) => {
                const isOpen = selectedReviewQuestionId === q.id;
                return (
                  <div
                    key={q.id}
                    className="border border-slate-150 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setSelectedReviewQuestionId(isOpen ? null : q.id)}
                      className="w-full p-4 text-left flex items-start justify-between gap-4 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                            q.type === "직무" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"
                          }`}>
                            {q.type} 역량
                          </span>
                          <span className="text-slate-400 text-[10px] font-extrabold">Q {idx + 1}</span>
                        </div>
                        <p className="font-extrabold text-slate-800 text-xs.5 mt-1 leading-snug truncate">
                          {q.question}
                        </p>
                      </div>
                      <span className={`text-slate-400 shrink-0 mt-1 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="p-4 border-t border-slate-100 space-y-4 bg-white">
                        {/* User answer block */}
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">구직자 나의 답변</span>
                          <div className="bg-slate-50 p-3 rounded-xl text-xs text-slate-700 leading-relaxed font-semibold border border-slate-100">
                            {q.userAnswer}
                          </div>
                        </div>

                        {/* AI feedback block */}
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-extrabold text-blue-500 uppercase tracking-wider block">AI 면접관의 모범 1:1 교정</span>
                          <div className="bg-blue-50/30 p-4 rounded-xl text-xs text-slate-700 leading-relaxed font-medium border border-blue-100/30 whitespace-pre-wrap">
                            {q.aiFeedback}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Back and bottom actions */}
        <div className="flex justify-center items-center gap-4 pt-4 pb-8">
          <button
            onClick={onRestart}
            className="px-6 py-3 border border-slate-200 hover:border-red-200 text-slate-600 hover:text-red-600 rounded-xl text-xs font-bold bg-white transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>완전 새로 시작하기</span>
          </button>
          
          <button
            onClick={onBackToInterview}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
          >
            <span>실전 코칭 연습실로 돌아가기</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
