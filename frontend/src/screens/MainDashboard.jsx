import {
  ActivitySquare,
  ArrowUpRight,
  BotMessageSquare,
  Clock3,
  Database,
  Eye,
  Files,
  FolderKanban,
} from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

const stats = [
  {
    label: '이번 달 파싱 페이지',
    value: '12,450 pages',
    trend: '↑ 23% 전월 대비',
    icon: Files,
    iconClassName: 'bg-blue-50 text-[#2563EB]',
  },
  {
    label: 'API 호출 횟수',
    value: '3,280 calls',
    trend: '↑ 12%',
    icon: ActivitySquare,
    iconClassName: 'bg-sky-50 text-sky-600',
  },
  {
    label: 'LLM 토큰 사용량',
    value: '1.2M tokens',
    trend: '↑ 8%',
    icon: Database,
    iconClassName: 'bg-cyan-50 text-cyan-600',
  },
  {
    label: '활성 프로젝트',
    value: '3개',
    trend: '운영 중',
    icon: FolderKanban,
    iconClassName: 'bg-indigo-50 text-indigo-600',
  },
]

const projects = [
  {
    name: '2024 연간보고서',
    documents: '12개',
    format: 'PDF, HWP',
    status: '완료',
    updatedAt: '2026.04.10',
    action: '챗봇 열기',
  },
  {
    name: 'ERP 연동 매뉴얼',
    documents: '5개',
    format: 'HWPX, DOCX',
    status: '처리중',
    updatedAt: '2026.04.12',
    action: '보기',
  },
  {
    name: '법무 계약서 묶음',
    documents: '28개',
    format: 'PDF',
    status: '대기',
    updatedAt: '2026.04.13',
    action: '보기',
  },
]

const activities = [
  {
    title: '2024 연간보고서 파싱이 완료되었습니다.',
    detail: '문서 12건의 본문 추출과 메타데이터 정리가 마무리되었습니다.',
    time: '방금 전',
  },
  {
    title: 'ERP 연동 매뉴얼에 신규 문서가 추가되었습니다.',
    detail: '운영 가이드 DOCX 2건이 업로드되어 처리 대기열에 등록되었습니다.',
    time: '12분 전',
  },
  {
    title: '법무 계약서 묶음 프로젝트가 대기 상태로 전환되었습니다.',
    detail: '우선순위 조정으로 다음 배치 실행을 기다리고 있습니다.',
    time: '34분 전',
  },
  {
    title: 'RAG 챗봇 응답 캐시가 갱신되었습니다.',
    detail: '최근 7일 기준 자주 묻는 질문 템플릿이 재생성되었습니다.',
    time: '1시간 전',
  },
  {
    title: '이번 달 사용량 리포트가 업데이트되었습니다.',
    detail: '파싱 페이지와 API 호출량이 월간 기준치 대비 상승했습니다.',
    time: '오늘 09:20',
  },
]

const usageData = [
  { name: 'Shared SaaS', value: 52, amount: '3개 프로젝트', color: '#2563EB' },
  { name: 'Private VPC', value: 31, amount: '1개 프로젝트', color: '#38BDF8' },
  { name: 'Managed Private', value: 17, amount: '1개 프로젝트', color: '#0F172A' },
]

function StatusBadge({ status }) {
  const styles = {
    완료: 'bg-emerald-50 text-emerald-600',
    처리중: 'bg-blue-50 text-[#2563EB]',
    대기: 'bg-slate-100 text-slate-500',
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  )
}

function UsageTooltip({ active, payload }) {
  if (!active || !payload?.length) {
    return null
  }

  const item = payload[0].payload

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg">
      <div className="text-sm font-semibold text-slate-900">{item.name}</div>
      <div className="mt-1 text-sm text-slate-500">{item.amount}</div>
      <div className="mt-2 text-xs font-medium text-slate-400">
        사용 비중 {item.value}%
      </div>
    </div>
  )
}

function StatCard({ item }) {
  const Icon = item.icon

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <div className="flex items-start justify-between gap-4">
        <div className={`rounded-2xl p-3 ${item.iconClassName}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
          {item.trend}
        </span>
      </div>
      <div className="mt-6 text-3xl font-bold tracking-tight text-slate-900">
        {item.value}
      </div>
      <div className="mt-2 text-sm font-medium text-slate-500">{item.label}</div>
    </div>
  )
}

export default function MainDashboard() {
  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            DocMind AI 운영 대시보드
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            문서 파싱 현황과 프로젝트 사용량을 한눈에 확인할 수 있습니다.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm ring-1 ring-slate-200">
          <Clock3 className="h-4 w-4 text-slate-400" />
          마지막 업데이트 2026.04.14 10:30
        </div>
      </div>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} item={item} />
        ))}
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">프로젝트 목록</h2>
            <p className="mt-1 text-sm text-slate-500">
              업로드된 문서 묶음과 현재 파싱 진행 상황입니다.
            </p>
          </div>
          <div className="inline-flex self-start rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
            총 3개 프로젝트
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <thead>
              <tr className="text-sm text-slate-400">
                <th className="pb-4 font-medium">프로젝트명</th>
                <th className="pb-4 font-medium">문서 수</th>
                <th className="pb-4 font-medium">포맷</th>
                <th className="pb-4 font-medium">파싱 상태</th>
                <th className="pb-4 font-medium">마지막 수정</th>
                <th className="pb-4 text-right font-medium">액션</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((project) => (
                <tr key={project.name} className="text-sm text-slate-600">
                  <td className="py-5 font-semibold text-slate-900">
                    {project.name}
                  </td>
                  <td className="py-5">{project.documents}</td>
                  <td className="py-5">{project.format}</td>
                  <td className="py-5">
                    <StatusBadge status={project.status} />
                  </td>
                  <td className="py-5">{project.updatedAt}</td>
                  <td className="py-5 text-right">
                    <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-700">
                      {project.action === '챗봇 열기' ? (
                        <BotMessageSquare className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                      {project.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 2xl:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)]">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">
                최근 파싱 활동
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                가장 최근에 발생한 처리 이력을 확인할 수 있습니다.
              </p>
            </div>
            <div className="inline-flex self-start rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
              실시간 모니터링
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {activities.map((activity) => (
              <div
                key={`${activity.title}-${activity.time}`}
                className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      {activity.title}
                    </p>
                    <span className="text-xs font-medium text-slate-400">
                      {activity.time}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {activity.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">
                사용량 현황 도넛 차트
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Shared SaaS, Private VPC, Managed Private 구독 유형별 비중입니다.
              </p>
            </div>
            <div className="inline-flex self-start rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
              이번 달 기준
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative mx-auto h-[280px] w-full max-w-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={usageData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={78}
                    outerRadius={112}
                    paddingAngle={3}
                    cornerRadius={10}
                  >
                    {usageData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<UsageTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm font-medium text-slate-400">
                    구독 유형
                  </div>
                  <div className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                    100%
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {usageData.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm font-semibold text-slate-900">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {item.value}%
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-slate-500">{item.amount}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
