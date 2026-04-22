import {
  ActivitySquare,
  BotMessageSquare,
  CreditCard,
  House,
  LogOut,
  SlidersHorizontal,
  TableProperties,
  Upload,
  UserRound,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { label: '대시보드', to: '/', icon: House },
  { label: '문서 업로드', to: '/upload', icon: Upload },
  { label: '파싱 상태', to: '/parsing', icon: ActivitySquare },
  { label: '파싱 결과', to: '/result', icon: TableProperties },
  { label: 'RAG 챗봇', to: '/chat', icon: BotMessageSquare },
  { label: '구독 관리', to: '/billing', icon: CreditCard },
]

const quickActions = [
  { label: '계정 설정', icon: UserRound },
  { label: '모델 설정', icon: SlidersHorizontal },
]

function isActivePath(currentPath, targetPath) {
  if (targetPath === '/') {
    return currentPath === '/'
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`)
}

export default function Sidebar() {
  const { pathname } = useLocation()

  return (
    <aside className="fixed inset-y-0 left-0 flex w-[240px] flex-col border-r border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="px-6 pb-8 pt-7">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-[#2563EB]"
        >
          DocMind AI
        </Link>
      </div>

      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.to)
            const Icon = item.icon

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={[
                    'flex min-h-11 items-center gap-3 rounded-r-xl border-l-[3px] px-4 text-sm font-medium transition-colors',
                    active
                      ? 'border-l-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                      : 'border-l-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-900',
                  ].join(' ')}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-[#E2E8F0] px-4 py-4">
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EFF6FF] text-sm font-bold text-[#2563EB]">
              정
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-slate-900">
                새올소프트 | 정영재
              </div>
              <div className="mt-0.5 text-xs font-medium text-slate-400">
                관리자 계정
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {quickActions.map((action) => {
              const Icon = action.icon

              return (
                <button
                  key={action.label}
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {action.label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <LogOut className="h-3.5 w-3.5" />
            로그아웃
          </button>
        </div>
      </div>
    </aside>
  )
}
