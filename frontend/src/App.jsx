import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import BillingDashboard from './pages/BillingDashboard'
import DocumentUpload from './pages/DocumentUpload'
import MainDashboard from './pages/MainDashboard'
import ParsingResultViewer from './pages/ParsingResultViewer'
import ParsingStatus from './pages/ParsingStatus'
import RAGChatbot from './pages/RAGChatbot'

const routes = [
  { path: '/', element: <MainDashboard /> },
  { path: '/upload', element: <DocumentUpload /> },
  { path: '/parsing', element: <ParsingStatus /> },
  { path: '/result', element: <ParsingResultViewer /> },
  { path: '/chat', element: <RAGChatbot /> },
  { path: '/billing', element: <BillingDashboard /> },
]

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<Layout>{route.element}</Layout>}
          />
        ))}
      </Routes>
    </BrowserRouter>
  )
}
