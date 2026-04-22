import { CreditCard, Download, ServerCog, ShieldCheck, Wallet } from 'lucide-react'

const pricingSummary = [
  {
    title: 'Shared SaaS',
    value: '49,000~390,000원/월',
    description: '14일 무료 체험 제공, 파싱·RAG·챗봇을 통합 제공하는 월정액 플랜입니다.',
    icon: Wallet,
    iconClassName: 'bg-blue-50 text-[#2563EB]',
  },
  {
    title: 'Private VPC',
    value: '별도 협의',
    description: '기업 전용 격리 환경, 고객 인프라는 NHN Cloud와 직접 계약합니다.',
    icon: ServerCog,
    iconClassName: 'bg-cyan-50 text-cyan-600',
  },
  {
    title: 'Managed Private',
    value: '별도 협의',
    description: '공공기관용 운영관리 구독 플랜, CSAP 요건 충족 보안 아키텍처 구성 포함입니다.',
    icon: ShieldCheck,
    iconClassName: 'bg-indigo-50 text-indigo-600',
  },
]

const sharedPlans = [
  {
    name: 'Free Trial (14일)',
    price: '무료',
    pages: '100p',
    queries: '200건',
    deployment: 'Shared SaaS',
    featured: false,
  },
  {
    name: 'Starter',
    price: '49,000원',
    pages: '500p',
    queries: '1,000건',
    deployment: 'Shared SaaS',
    featured: false,
  },
  {
    name: 'Pro',
    price: '149,000원',
    pages: '3,000p',
    queries: '10,000건',
    deployment: 'Shared SaaS',
    featured: true,
  },
  {
    name: 'Business',
    price: '390,000원',
    pages: '10,000p',
    queries: '50,000건',
    deployment: 'Private VPC',
    featured: false,
  },
  {
    name: 'Enterprise',
    price: '별도 협의',
    pages: '무제한',
    queries: '무제한',
    deployment: 'Managed Private',
    featured: false,
  },
]

const deploymentPlans = [
  {
    name: 'Private VPC 구독 플랜',
    badge: '기업 전용',
    setupFee: '별도 협의',
    recurringFee: '별도 협의',
    note: '1회성 환경 구성·모델 배포 포함, 월 유지보수는 업데이트·기술지원·모니터링 포함',
  },
  {
    name: 'Managed Private SaaS 구독 플랜',
    badge: '공공기관 전용',
    setupFee: '별도 협의',
    recurringFee: '별도 협의',
    note: 'CSAP 요건 충족 보안 아키텍처 구성 포함, 운영관리 구독료에 감사로그·기술지원 포함',
  },
]

const infraCosts = [
  {
    model: '8B',
    instance: 'g2.t4.c8m64 × 2대',
    cost: '2,403,000원',
  },
  {
    model: '13B',
    instance: 'g2.t4.c16m128 + g2.t4.c8m64',
    cost: '3,583,800원',
  },
  {
    model: '20B',
    instance: 'g2.v100.c8m90 + g2.t4.c8m64',
    cost: '4,215,960원',
  },
]

const instanceCosts = [
  {
    type: 'g2.t4.c8m64 (T4, 64GB)',
    usage: 'LLM 8B · VLM · 임베딩',
    price: '1,201,500원',
  },
  {
    type: 'g2.t4.c16m128 (T4, 128GB)',
    usage: 'LLM 13B',
    price: '2,382,300원',
  },
  {
    type: 'g2.v100.c8m90 (V100, 90GB)',
    usage: 'LLM 20B',
    price: '3,014,460원',
  },
]

const tokenCosts = [
  {
    model: '8B',
    instance: 'g2.t4.c8m64',
    tps: '90',
    costPerQuery: '약 13원',
  },
  {
    model: '13B',
    instance: 'g2.t4.c16m128',
    tps: '50',
    costPerQuery: '약 46원',
  },
  {
    model: '20B',
    instance: 'g2.v100.c8m90',
    tps: '35',
    costPerQuery: '약 83원',
  },
]

const benchmarkRows = [
  {
    service: 'DocMind AI',
    billing: '월정액',
    unitPrice: '49,000~390,000원/월 (파싱+RAG+챗봇 통합)',
    feature: '파싱 + RAG + 챗봇 통합, HWP·Visual Grounding 포함',
    featured: true,
  },
  {
    service: 'LlamaParse',
    billing: '페이지당 종량제',
    unitPrice: '$3.00 / 1,000p',
    feature: '파싱 전용, RAG 미포함, HWP 미지원',
    featured: false,
  },
  {
    service: 'AWS Textract',
    billing: '페이지당 종량제',
    unitPrice: '$1.50~$65.00 / 1,000p',
    feature: 'OCR·표 추출 중심, RAG 미포함, HWP 미지원',
    featured: false,
  },
  {
    service: 'Unstructured AI',
    billing: '페이지당 종량제',
    unitPrice: '$10.00 / 1,000p',
    feature: '파싱·ETL 전용, RAG 미포함, HWP 미지원',
    featured: false,
  },
]

const billingRows = [
  {
    billedAt: '2026.04.01',
    item: 'Private VPC 월 유지보수 구독료',
    amount: '1,000,000원',
    status: '결제 완료',
  },
  {
    billedAt: '2026.03.01',
    item: 'Private VPC 월 유지보수 구독료',
    amount: '1,000,000원',
    status: '결제 완료',
  },
  {
    billedAt: '2026.02.15',
    item: 'Private VPC 초기 설치비',
    amount: '5,000,000원',
    status: '영수증 발행',
  },
]

function SummaryCard({ item }) {
  const Icon = item.icon

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
      <div className="flex items-start justify-between gap-4">
        <div className={`rounded-2xl p-3 ${item.iconClassName}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
          구독형
        </span>
      </div>
      <div className="mt-5 text-sm font-medium text-slate-400">{item.title}</div>
      <div className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
        {item.value}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-500">{item.description}</p>
    </div>
  )
}

function BillingStatusBadge({ status }) {
  const className =
    status === '결제 완료'
      ? 'bg-emerald-50 text-emerald-600'
      : 'bg-blue-50 text-[#2563EB]'

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${className}`}>
      {status}
    </span>
  )
}

export default function BillingDashboard() {
  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">
          구독 관리
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          14일 무료 체험부터 Shared SaaS, Private VPC, Managed Private까지 현재 가격 정책과
          청구 구조를 한 화면에서 확인할 수 있습니다.
        </p>
      </div>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
              14일 무료 체험 제공
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">
              모든 배포 모델은 구독 계약 기반으로 운영합니다.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Free Trial로 진입 장벽을 낮추고, Shared SaaS는 월정액 구독으로 확장합니다.
              Private VPC와 Managed Private는 설치비와 월 구독료를 분리하고, 고객 인프라는
              NHN Cloud와 직접 계약하는 구조입니다.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5 lg:w-[340px]">
            <div className="text-sm font-medium text-slate-400">정책 요약</div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
                Shared SaaS: 49,000~390,000원/월
              </div>
              <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
                Private VPC: 별도 협의
              </div>
              <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
                Managed Private: 별도 협의
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {pricingSummary.map((item) => (
          <SummaryCard key={item.title} item={item} />
        ))}
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">Shared SaaS 구독 플랜</h2>
            <p className="mt-1 text-sm text-slate-500">
              14일 무료 체험 이후 Starter, Pro, Business로 확장하는 월정액 플랜입니다.
            </p>
          </div>
          <div className="inline-flex self-start rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
            추천 플랜: Pro
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm">
            <thead>
              <tr className="text-slate-400">
                <th className="px-4 py-2 font-medium">플랜</th>
                <th className="px-4 py-2 font-medium">월 구독료</th>
                <th className="px-4 py-2 font-medium">파싱 페이지/월</th>
                <th className="px-4 py-2 font-medium">RAG 질의/월</th>
                <th className="px-4 py-2 font-medium">배포 환경</th>
              </tr>
            </thead>
            <tbody>
              {sharedPlans.map((plan) => (
                <tr
                  key={plan.name}
                  className={
                    plan.featured
                      ? 'rounded-2xl bg-[#EFF6FF] text-slate-700'
                      : 'rounded-2xl bg-slate-50 text-slate-700'
                  }
                >
                  <td className="rounded-l-2xl px-4 py-4 font-semibold text-slate-950">
                    {plan.name}
                  </td>
                  <td className="px-4 py-4">{plan.price}</td>
                  <td className="px-4 py-4">{plan.pages}</td>
                  <td className="px-4 py-4">{plan.queries}</td>
                  <td className="rounded-r-2xl px-4 py-4">{plan.deployment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">전용 배포형 요금 구조</h2>
            <p className="mt-1 text-sm text-slate-500">
              기업과 공공기관 전용 플랜은 설치비와 월 구독료가 분리되며, 인프라 비용은 별도입니다.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {deploymentPlans.map((plan) => (
              <div
                key={plan.name}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
                      {plan.badge}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-slate-950">
                      {plan.name}
                    </h3>
                  </div>
                  <div className="rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-200">
                    <div className="text-xs font-medium text-slate-400">월 구독료</div>
                    <div className="mt-1 text-lg font-bold text-slate-950">
                      {plan.recurringFee}
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
                    <div className="text-xs font-medium text-slate-400">초기 비용</div>
                    <div className="mt-1 text-sm font-semibold text-slate-900">
                      {plan.setupFee}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
                    <div className="text-xs font-medium text-slate-400">고객 인프라</div>
                    <div className="mt-1 text-sm font-semibold text-slate-900">
                      NHN Cloud와 직접 계약
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-500">{plan.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-[#EFF6FF] p-3 text-[#2563EB]">
              <ServerCog className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-950">고객 인프라 비용</h2>
              <p className="mt-1 text-sm text-slate-500">
                선택 모델에 따라 필요한 NHN Cloud 인프라 월 비용이 달라집니다.
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead>
                <tr className="text-slate-400">
                  <th className="pb-4 font-medium">선택 모델</th>
                  <th className="pb-4 font-medium">필요 인스턴스</th>
                  <th className="pb-4 font-medium">고객 월 인프라 비용</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {infraCosts.map((row) => (
                  <tr key={row.model}>
                    <td className="py-4 font-semibold text-slate-950">{row.model}</td>
                    <td className="py-4">{row.instance}</td>
                    <td className="py-4 font-semibold text-slate-950">{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-xl font-semibold text-slate-950">NHN Cloud GPU 인스턴스 단가</h2>
          <p className="mt-1 text-sm text-slate-500">
            2026년 4월 기준 실측 단가이며, VAT는 별도입니다.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead>
                <tr className="text-slate-400">
                  <th className="pb-4 font-medium">인스턴스 타입</th>
                  <th className="pb-4 font-medium">용도</th>
                  <th className="pb-4 font-medium">월 요금</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {instanceCosts.map((row) => (
                  <tr key={row.type}>
                    <td className="py-4 font-semibold text-slate-950">{row.type}</td>
                    <td className="py-4">{row.usage}</td>
                    <td className="py-4 font-semibold text-slate-950">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-xs text-slate-400">
            2026년 4월 NHN Cloud 요금 계산 기준
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-xl font-semibold text-slate-950">토큰당 원가 산출</h2>
          <p className="mt-1 text-sm text-slate-500">
            질의 1회당 2,500토큰 기준 예상 원가와 처리 성능입니다.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead>
                <tr className="text-slate-400">
                  <th className="pb-4 font-medium">모델</th>
                  <th className="pb-4 font-medium">인스턴스</th>
                  <th className="pb-4 font-medium">예상 TPS</th>
                  <th className="pb-4 font-medium">질의 1회 원가</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {tokenCosts.map((row) => (
                  <tr key={row.model}>
                    <td className="py-4 font-semibold text-slate-950">{row.model}</td>
                    <td className="py-4">{row.instance}</td>
                    <td className="py-4">{row.tps}</td>
                    <td className="py-4 font-semibold text-slate-950">{row.costPerQuery}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">글로벌 가격 벤치마크</h2>
            <p className="mt-1 text-sm text-slate-500">
              글로벌 파싱·RAG 서비스의 과금 방식과 비교했을 때, 통합형 월정액 모델을 강조합니다.
            </p>
          </div>
          <div className="inline-flex self-start rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
            제안 서비스 강조
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead>
              <tr className="text-slate-400">
                <th className="pb-4 font-medium">서비스</th>
                <th className="pb-4 font-medium">과금 방식</th>
                <th className="pb-4 font-medium">단가</th>
                <th className="pb-4 font-medium">특징</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {benchmarkRows.map((row) => (
                <tr
                  key={row.service}
                  className={row.featured ? 'bg-blue-50/60' : ''}
                >
                  <td className="py-4 font-semibold text-slate-950">{row.service}</td>
                  <td className="py-4">{row.billing}</td>
                  <td className="py-4">{row.unitPrice}</td>
                  <td className="py-4">{row.feature}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">청구 이력</h2>
            <p className="mt-1 text-sm text-slate-500">
              구독 계약 기준 청구 항목만 표시하며, 인프라 비용은 고객이 NHN Cloud와 별도 계약합니다.
            </p>
          </div>
          <div className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
            최근 3건
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <thead>
              <tr className="text-sm text-slate-400">
                <th className="pb-4 font-medium">청구일</th>
                <th className="pb-4 font-medium">항목</th>
                <th className="pb-4 font-medium">금액</th>
                <th className="pb-4 font-medium">상태</th>
                <th className="pb-4 text-right font-medium">영수증</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {billingRows.map((row) => (
                <tr key={`${row.billedAt}-${row.item}`} className="text-sm text-slate-600">
                  <td className="py-5 font-medium text-slate-900">{row.billedAt}</td>
                  <td className="py-5">{row.item}</td>
                  <td className="py-5 font-semibold text-slate-900">{row.amount}</td>
                  <td className="py-5">
                    <BillingStatusBadge status={row.status} />
                  </td>
                  <td className="py-5 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <Download className="h-4 w-4" />
                      다운로드
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
