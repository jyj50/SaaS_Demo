import Sidebar from './Sidebar'

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-row">
      <Sidebar />
      <main className="ml-[240px] flex-1 bg-[#F8FAFC] p-8">{children}</main>
    </div>
  )
}
