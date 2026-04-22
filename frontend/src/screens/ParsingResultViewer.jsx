import {
  BarChart3,
  ExternalLink,
  FileText,
  Image,
  Search,
  TableProperties,
} from 'lucide-react'

const filterTabs = ['전체', '텍스트', '표', '그래프', '이미지', 'HWP 전용']

const resultItems = [
  {
    type: '표',
    page: 'p.12',
    preview: '연도별 매출 현황 (다중표, 병합 셀 포함)',
    grounding: 'Visual Grounding 적용',
    icon: TableProperties,
    active: true,
  },
  {
    type: '그래프',
    page: 'p.15',
    preview: '분기별 성장률 추이 (VLM 분석 완료)',
    grounding: 'Visual Grounding 적용',
    icon: BarChart3,
    active: false,
  },
  {
    type: '이미지',
    page: 'p.18',
    preview: '조직도',
    grounding: 'Visual Grounding 적용',
    icon: Image,
    active: false,
  },
  {
    type: '텍스트',
    page: 'p.3',
    preview: '경영진 메시지',
    grounding: 'Visual Grounding 적용',
    icon: FileText,
    active: false,
  },
]

const metadataTags = [
  '위치: 12페이지',
  '좌표: (120, 340)',
  '참조ID: TBL-012',
  '다중표: 병합 셀 3개',
]

function getTypeStyles(type) {
  switch (type) {
    case '표':
      return 'bg-blue-50 text-[#2563EB]'
    case '그래프':
      return 'bg-cyan-50 text-cyan-600'
    case '이미지':
      return 'bg-violet-50 text-violet-600'
    default:
      return 'bg-slate-100 text-slate-600'
  }
}

export default function ParsingResultViewer() {
  return (
    <div className="mx-auto w-full max-w-[1360px]">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            파싱 결과 뷰어
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            추출된 텍스트, 표, 그래프, 이미지를 검색하고 세부 결과를 검토합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[35%_65%]">
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="결과 내 검색..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {filterTabs.map((tab, index) => (
                <button
                  key={tab}
                  type="button"
                  className={
                    index === 0
                      ? 'rounded-full bg-[#EFF6FF] px-4 py-2 text-sm font-semibold text-[#2563EB]'
                      : 'rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-200 hover:text-slate-700'
                  }
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-6 max-h-[720px] space-y-3 overflow-y-auto pr-1">
              {resultItems.map((item) => {
                const Icon = item.icon

                return (
                  <button
                    key={`${item.type}-${item.page}-${item.preview}`}
                    type="button"
                    className={
                      item.active
                        ? 'w-full rounded-2xl border border-blue-200 bg-[#EFF6FF] p-4 text-left shadow-sm'
                        : 'w-full rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-slate-300 hover:bg-slate-50'
                    }
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${getTypeStyles(item.type)}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            [{item.type}]
                          </span>
                          <span className="text-sm font-medium text-slate-400">
                            {item.page}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {item.preview}
                        </p>
                        <div className="mt-3">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                            {item.grounding}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="flex min-h-[760px] flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-sm font-semibold text-[#2563EB]">
                  p.12
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">
                  참조ID TBL-012
                </span>
              </div>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <ExternalLink className="h-4 w-4" />
                원본 보기
              </button>
            </div>

            <div className="flex-1 py-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-950">
                      연도별 매출 현황
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      다중표 구조와 병합 셀이 포함된 표 결과입니다.
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
                    표 인식 정확도 98.4%
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                  <table className="min-w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700">
                        <th
                          rowSpan="2"
                          className="border-b border-r border-slate-200 px-4 py-4 text-left font-semibold"
                        >
                          연도
                        </th>
                        <th
                          colSpan="2"
                          className="border-b border-r border-slate-200 px-4 py-4 text-center font-semibold"
                        >
                          국내 매출
                        </th>
                        <th
                          colSpan="2"
                          className="border-b border-r border-slate-200 px-4 py-4 text-center font-semibold"
                        >
                          해외 매출
                        </th>
                        <th
                          rowSpan="2"
                          className="border-b border-slate-200 px-4 py-4 text-center font-semibold"
                        >
                          합계
                        </th>
                      </tr>
                      <tr className="bg-slate-50 text-slate-500">
                        <th className="border-b border-r border-slate-200 px-4 py-3 text-center font-medium">
                          상반기
                        </th>
                        <th className="border-b border-r border-slate-200 px-4 py-3 text-center font-medium">
                          하반기
                        </th>
                        <th className="border-b border-r border-slate-200 px-4 py-3 text-center font-medium">
                          상반기
                        </th>
                        <th className="border-b border-r border-slate-200 px-4 py-3 text-center font-medium">
                          하반기
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="text-slate-700">
                        <td className="border-b border-r border-slate-200 px-4 py-4 font-semibold">
                          2021
                        </td>
                        <td className="border-b border-r border-slate-200 px-4 py-4 text-center">
                          128억
                        </td>
                        <td className="border-b border-r border-slate-200 px-4 py-4 text-center">
                          141억
                        </td>
                        <td className="border-b border-r border-slate-200 px-4 py-4 text-center">
                          74억
                        </td>
                        <td className="border-b border-r border-slate-200 px-4 py-4 text-center">
                          81억
                        </td>
                        <td className="border-b border-slate-200 px-4 py-4 text-center font-semibold">
                          424억
                        </td>
                      </tr>
                      <tr className="bg-slate-50/70 text-slate-700">
                        <td className="border-b border-r border-slate-200 px-4 py-4 font-semibold">
                          2022
                        </td>
                        <td
                          colSpan="2"
                          className="border-b border-r border-slate-200 px-4 py-4 text-center font-medium text-slate-800"
                        >
                          312억
                        </td>
                        <td className="border-b border-r border-slate-200 px-4 py-4 text-center">
                          95억
                        </td>
                        <td className="border-b border-r border-slate-200 px-4 py-4 text-center">
                          102억
                        </td>
                        <td className="border-b border-slate-200 px-4 py-4 text-center font-semibold">
                          509억
                        </td>
                      </tr>
                      <tr className="text-slate-700">
                        <td className="border-r border-slate-200 px-4 py-4 font-semibold">
                          2023
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4 text-center">
                          166억
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4 text-center">
                          184억
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4 text-center">
                          113억
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4 text-center">
                          127억
                        </td>
                        <td className="px-4 py-4 text-center font-semibold">590억</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {metadataTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              RAG 챗봇에서 이 결과 사용
            </button>
          </section>
        </div>
      </div>
    </div>
  )
}
