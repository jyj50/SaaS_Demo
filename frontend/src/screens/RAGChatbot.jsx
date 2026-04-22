import {
  BarChart3,
  BotMessageSquare,
  CheckCircle,
  FileText,
  Send,
  Table,
} from 'lucide-react'

const documents = [
  '2024_연간보고서.pdf',
  '부록_재무제표.pdf',
  'IR_발표자료.pptx',
]

export default function RAGChatbot() {
  return (
    <div className="mx-auto w-full max-w-[1360px]">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            RAG 챗봇
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            파싱된 문서를 기반으로 질의응답을 수행하고 시각적 근거를 함께 확인합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[30%_70%]">
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <div>
              <div className="text-sm font-medium text-slate-400">프로젝트명</div>
              <div className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                2024 연간보고서
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
              <h2 className="text-sm font-semibold text-slate-900">모델 정보</h2>
              <div className="mt-3 space-y-3 text-sm text-slate-600">
                <div>
                  <span className="font-semibold text-slate-900">LLM:</span> GPT-4o
                </div>
                <div>
                  <span className="font-semibold text-slate-900">벡터DB:</span>{' '}
                  Qdrant
                </div>
                <div>
                  <span className="font-semibold text-slate-900">임베딩:</span>{' '}
                  text-embedding-3-large
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-sm font-semibold text-slate-900">문서 목록</h2>
              <div className="mt-4 space-y-3">
                {documents.map((document) => (
                  <div
                    key={document}
                    className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                  >
                    <CheckCircle className="h-5 w-5 shrink-0 text-emerald-500" />
                    <span className="text-sm font-medium text-slate-700">
                      {document}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-[#EFF6FF] p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Visual Grounding 모드
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    표, 그래프, 이미지 원본 근거를 함께 반환합니다.
                  </div>
                </div>
                <button
                  type="button"
                  className="flex h-8 w-14 items-center rounded-full bg-[#2563EB] px-1"
                  aria-pressed="true"
                >
                  <span className="sr-only">Visual Grounding 모드 ON</span>
                  <span className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#2563EB]">
                    ON
                  </span>
                </button>
              </div>
            </div>
          </section>

          <section className="flex min-h-[760px] flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
            <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                <BotMessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-950">
                  RAG 챗봇 · 2024 연간보고서
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  문서 근거와 함께 응답을 제공합니다.
                </p>
              </div>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto bg-slate-50/70 px-6 py-6">
              <div className="flex justify-end">
                <div className="max-w-[78%] rounded-2xl bg-[#2563EB] px-5 py-4 text-sm font-medium leading-6 text-white shadow-sm">
                  2023년 4분기 매출 현황 표를 보여줘
                </div>
              </div>

              <div className="flex justify-start">
                <div className="max-w-[88%] space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
                  <div className="text-sm leading-7 text-slate-700">
                    2023년 4분기 매출 현황은 다음과 같습니다.
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex h-44 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-200/70">
                      <div className="flex flex-col items-center gap-3 text-slate-500">
                        <Table className="h-8 w-8" />
                        <span className="text-sm font-medium">
                          표 원본 이미지 플레이스홀더
                        </span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                        📄 p.12 · TBL-012 · 원본 반환
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="max-w-[78%] rounded-2xl bg-[#2563EB] px-5 py-4 text-sm font-medium leading-6 text-white shadow-sm">
                  분기별 성장률 그래프도 보여줘
                </div>
              </div>

              <div className="flex justify-start">
                <div className="max-w-[88%] space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
                  <div className="text-sm leading-7 text-slate-700">
                    분기별 성장률 추이 그래프입니다.
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex h-44 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-200/70">
                      <div className="flex flex-col items-center gap-3 text-slate-500">
                        <BarChart3 className="h-8 w-8" />
                        <span className="text-sm font-medium">
                          그래프 이미지 플레이스홀더
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                        📄 p.15 · GRP-015 · VLM 분석 완료
                      </span>
                    </div>
                    <div className="mt-4 rounded-xl bg-white px-4 py-3 text-sm font-medium text-slate-700 ring-1 ring-slate-200">
                      수치 요약: Q1 12.3% / Q2 18.7% / Q3 15.2% / Q4 22.1%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 bg-white px-6 py-5">
              <div className="flex flex-col gap-3 md:flex-row">
                <input
                  type="text"
                  placeholder="문서에 대해 질문하세요..."
                  className="h-13 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
                <button
                  type="button"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Send className="h-4 w-4" />
                  전송
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
