import { Trash2, Upload } from 'lucide-react'

const formats = ['HWP', 'HWPX', 'PDF', 'DOCX', 'XLSX', 'PPTX']

const uploadedFiles = [
  {
    name: '2024_연간보고서.pdf',
    format: 'PDF',
    size: '4.2MB',
    status: '업로드 완료',
    progress: 100,
  },
  {
    name: 'ERP_매뉴얼.hwpx',
    format: 'HWPX',
    size: '1.8MB',
    status: '업로드 완료',
    progress: 100,
  },
  {
    name: '계약서_묶음.pdf',
    format: 'PDF',
    size: '12.1MB',
    status: '업로드 중...',
    progress: 68,
  },
]

function FileStatus({ file }) {
  if (file.status === '업로드 완료') {
    return (
      <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
        업로드 완료
      </span>
    )
  }

  return (
    <div className="min-w-[180px]">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#2563EB]">업로드 중...</span>
        <span className="text-xs font-medium text-slate-400">{file.progress}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-[#2563EB]"
          style={{ width: `${file.progress}%` }}
        />
      </div>
    </div>
  )
}

export default function DocumentUpload() {
  return (
    <div className="mx-auto w-full max-w-[1360px]">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            문서 업로드
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            파싱할 문서를 업로드하고 모델 설정을 선택한 뒤 처리 작업을 시작합니다.
          </p>
        </div>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <button
            type="button"
            className="flex min-h-[280px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 text-center transition hover:bg-[#EFF6FF]"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-[#2563EB]">
              <Upload className="h-7 w-7" />
            </div>
            <p className="mt-6 text-xl font-semibold text-slate-900">
              문서를 드래그하거나 클릭하여 업로드
            </p>
            <p className="mt-2 text-sm text-slate-500">
              다중 파일 업로드를 지원하며 업로드 후 바로 파싱 대기열에 등록됩니다.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {formats.map((format) => (
                <span
                  key={format}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500"
                >
                  {format}
                </span>
              ))}
            </div>
          </button>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-950">
                  업로드된 파일 목록
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  업로드 상태를 확인하고 필요 시 파일을 제거할 수 있습니다.
                </p>
              </div>
              <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                총 3개 파일
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left">
                <thead>
                  <tr className="text-sm text-slate-400">
                    <th className="pb-4 font-medium">파일명</th>
                    <th className="pb-4 font-medium">포맷</th>
                    <th className="pb-4 font-medium">크기</th>
                    <th className="pb-4 font-medium">상태</th>
                    <th className="pb-4 text-right font-medium">삭제</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {uploadedFiles.map((file) => (
                    <tr key={file.name} className="text-sm text-slate-600">
                      <td className="py-5 font-semibold text-slate-900">
                        {file.name}
                      </td>
                      <td className="py-5">{file.format}</td>
                      <td className="py-5">{file.size}</td>
                      <td className="py-5">
                        <FileStatus file={file} />
                      </td>
                      <td className="py-5 text-right">
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-600"
                          aria-label={`${file.name} 삭제`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <h2 className="text-xl font-semibold text-slate-950">
              파싱 및 RAG 모델 설정
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              파이프라인에 사용할 모델과 최대 토큰 수를 설정합니다.
            </p>

            <div className="mt-6 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  LLM 선택
                </span>
                <select className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100">
                  <option>GPT-4o</option>
                  <option>Claude 3.5 Sonnet</option>
                  <option>HyperCLOVA X</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  벡터DB 선택
                </span>
                <select className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100">
                  <option>Qdrant</option>
                  <option>Weaviate</option>
                  <option>Pinecone</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  임베딩 모델
                </span>
                <select className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100">
                  <option>text-embedding-3-large</option>
                  <option>bge-m3</option>
                  <option>KoSimCSE</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  최대 토큰 수
                </span>
                <input
                  type="number"
                  defaultValue={8192}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </label>
            </div>

            <button
              type="button"
              className="mt-8 inline-flex h-13 w-full items-center justify-center rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Agentic 자율 파싱 시작
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
