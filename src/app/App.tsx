import { ThemeProvider } from '@features/theme';
import {
  EditProfilePage,
  EditProjectPage,
  ErrorPage,
  FavoritesPage,
  LoginPage,
  MainPage,
  ParticipantsPage,
  ParticipantPublicProfilePage,
  PolicyPage,
  ProjectCardPage,
  ProjectsPage,
  QuestionsPage,
  RegisterPage,
  RequestsPage,
  TermsPage,
} from '@pages';
import { MainLayout } from '@shared/ui/layout/main/MainLayout';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import { ProtectedRoute } from './providers';
import { MyProfileRoute } from './router';
import './styles/index.css';

export function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Публичные маршруты */}
          <Route index element={<MainPage />} />
          <Route path="policy" element={<PolicyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="participants" element={<ParticipantsPage />} />
          <Route
            path="participants/:id"
            element={<ParticipantPublicProfilePage />}
          />
          <Route path="projects/:id" element={<ProjectCardPage />} />
          <Route path="*" element={<ErrorPage />} />
          <Route path="questions" element={<QuestionsPage />} />
          {/* Защищённые маршруты */}
          <Route element={<ProtectedRoute />}>
            <Route path="my-profile" element={<MyProfileRoute />} />
            <Route path="edit-profile" element={<EditProfilePage />} />
            <Route path="edit-project" element={<EditProjectPage />} />
            <Route path="edit-project/:id" element={<EditProjectPage />} />
            <Route path="requests" element={<RequestsPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
          </Route>
        </Route>
      </Routes>
    </ThemeProvider>
  );
}
