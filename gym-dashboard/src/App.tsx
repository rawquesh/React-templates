import { AppLayout } from '@/layouts';
import {
  Dashboard,
  Members,
  Attendance,
  MembershipPlans,
  Trainers,
  ClassesSchedule,
  Payments,
  Reports,
  Branches,
  Announcements,
  SettingsPage,
  HelpSupport,
  LoginPage,
} from '@/pages';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router';
import { TooltipProvider, ToastProvider } from '@/components/ui';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <Navigate to="/" replace />,
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'members', element: <Members /> },
      { path: 'attendance', element: <Attendance /> },
      { path: 'plans', element: <MembershipPlans /> },
      { path: 'trainers', element: <Trainers /> },
      { path: 'classes', element: <ClassesSchedule /> },
      { path: 'payments', element: <Payments /> },
      { path: 'reports', element: <Reports /> },
      { path: 'branches', element: <Branches /> },
      { path: 'announcements', element: <Announcements /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'help', element: <HelpSupport /> },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);

export function App() {
  return (
    <ThemeProvider defaultTheme="sidebar-dark">
      <AuthProvider>
        <TooltipProvider>
          <ToastProvider>
            <RouterProvider router={router} />
          </ToastProvider>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
