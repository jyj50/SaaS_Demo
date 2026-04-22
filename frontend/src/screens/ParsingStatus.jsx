const summaryStats = [
  { label: '전체 페이지', value: '48' },
  { label: '처리 완료', value: '32' },
  { label: '남은 페이지', value: '16' },
]

const stages = [
  { label: '문서 수신 및 포맷 감지', status: 'done' },
  { label: 'Pre-Analysis Agent (레이아웃 분석 · 난이도 측정)', status: 'done' },
  { label: 'Orchestrator Agent (자율 라우팅)', status: 'done' },
  { label: 'Worker Agents 병렬 실행 (텍스트 · 표 · 그래프 · 이미지)', status: 'current' },
  { label: 'QA & Retry Agent (품질 점수 QS 산출 · 자동 재처리)', status: 'pending' },
  { label: 'DocMind IR 저장 및 임베딩 생성', status: 'pending' },
  { label: '완료', status: 'pending' },
]

const detections = [
  {
    title: '탐지된 표',
    value: '23개',
    detail: '다중표 7개 포함',
  },
  {
    title: '탐지된 그래프',
    value: '8개',
    detail: 'VLM 분석 완료 5개',
  },
  {
    title: '탐지된 이미지',
    value: '14개',
    detail: '본문 내 시각 자료 기준',
  },
]

const logLines = [
  '[Pre-Analysis] 페이지 복잡도 스코어: 0.87 → VLM 투입 대상 선별',
  '[Orchestrator] p.12 다중표 감지 → Table Transformer + Rule-based 조합 선택',
  '[Worker] HWP Native Parser 적용 → 결재란·공문 형식 인식 완료',
  '[QA] QS 0.74 → 임계값 미달, 자동 재처리 시작 (1/3)',
  '[QA] QS 0.91 → 기준치 통과, DocMind IR 저장 진행',
  '[IR] 텍스트·표·그래프·이미지 임베딩 생성 완료 (3종 인덱스 구성)',
]

function StageItem({ stage, isLast }) {
  const baseClassName =
    'flex min-w-[150px] items-center gap-3 rounded-2xl border px-4 py-4 text-sm font-semibold'

  const statusClassName = {
    done: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    current:
      'border-blue-200 bg-[#EFF6FF] text-[#2563EB] shadow-sm ring-2 ring-blue-100',
    pending: 'border-slate-200 bg-white text-slate-400',
  }

  const markerClassName = {
    done: 'bg-emerald-500 text-white',
    current: 'bg-[#2563EB] text-white animate-pulse',
    pending: 'bg-slate-200 text-slate-500',
  }

  const markerText = {
    done: '✓',
    current: '←',
    pending: '•',
  }

  return (
    <div className="flex items-center gap-3">
      <div className={`${baseClassName} ${statusClassName[stage.status]}`}>
        <span
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm ${markerClassName[stage.status]}`}
        >
          {markerText[stage.status]}
        </span>
        <span className="leading-5">{stage.label}</span>
      </div>
      {!isLast ? <div className="hidden h-px w-8 bg-slate-200 xl:block" /> : null}
    </div>
  )
}

export default function ParsingStatus() {
  return (
    <div className="mx-auto w-full max-w-[1360px]">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            파싱 상태
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            현재 문서 처리 진행률과 파이프라인 단계별 상태를 실시간으로 확인합니다.
          </p>
        </div>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div className="text-sm font-medium text-slate-400">처리 중인 파일</div>
              <div className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                2024_연간보고서.pdf
              </div>
              <div className="mt-3 inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-sm font-semibold text-[#2563EB]">
                Worker Agents 병렬 실행 중...
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 px-5 py-4 text-right">
              <div className="text-sm font-medium text-slate-400">전체 진행률</div>
              <div className="mt-1 text-3xl font-bold text-slate-950">67%</div>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between gap-4 text-sm">
              <span className="font-semibold text-slate-700">진행률</span>
              <span className="font-medium text-slate-400">32 / 48 페이지 완료</span>
            </div>
            <div className="h-5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="flex h-full items-center justify-end rounded-full bg-[#2563EB] pr-3 text-xs font-semibold text-white transition-all duration-700"
                style={{ width: '67%' }}
              >
                <span className="animate-pulse">67%</span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {summaryStats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4"
              >
                <div className="text-sm font-medium text-slate-400">{item.label}</div>
                <div className="mt-2 text-2xl font-bold text-slate-950">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">
              파이프라인 단계 현황
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              처리 완료 단계와 현재 수행 중인 작업을 순서대로 표시합니다.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 xl:flex-nowrap xl:gap-0">
            {stages.map((stage, index) => (
              <StageItem
                key={stage.label}
                stage={stage}
                isLast={index === stages.length - 1}
              />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {detections.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
            >
              <div className="text-sm font-medium text-slate-400">{item.title}</div>
              <div className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
                {item.value}
              </div>
              <div className="mt-2 text-sm font-medium text-slate-500">
                {item.detail}
              </div>
            </div>
          ))}
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">실시간 로그</h2>
              <p className="mt-1 text-sm text-slate-500">
                최근 처리 이력이 순차적으로 갱신됩니다.
              </p>
            </div>
            <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
              최근 6줄
            </div>
          </div>

          <div className="mt-6 max-h-[280px] overflow-y-auto rounded-2xl bg-slate-950 p-5 font-mono text-sm leading-7 text-slate-200">
            {logLines.map((line) => (
              <div key={line} className="whitespace-pre-wrap border-b border-white/5 py-1 last:border-b-0">
                {line}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
