import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { ContactModal } from './components/ContactModal'
import { DashboardPage } from './pages/DashboardPage'
import { EditorPage } from './pages/EditorPage'
import { HomeRedirect } from './pages/HomeRedirect'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { LearnScrollWrapper } from './components/learn/LearnScrollWrapper'
import { LearnHomePage } from './pages/LearnHomePage'
import { LearnLessonPage } from './pages/LearnLessonPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ContactModal />
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route
            path="/learn"
            element={
              <LearnScrollWrapper>
                <LearnHomePage />
              </LearnScrollWrapper>
            }
          />
          <Route
            path="/learn/:lessonId"
            element={
              <LearnScrollWrapper>
                <LearnLessonPage />
              </LearnScrollWrapper>
            }
          />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/editor/guest" element={<EditorPage />} />
          <Route path="/editor/:projectId" element={<EditorPage />} />
          <Route path="/editor" element={<EditorPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
