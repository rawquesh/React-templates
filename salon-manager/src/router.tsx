import { createBrowserRouter, Navigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { LoginPage } from '@/pages/Login'
import { DashboardPage } from '@/pages/Dashboard'
import { AppointmentsPage } from '@/pages/Appointments'
import { CustomersPage } from '@/pages/Customers'
import { StaffPage } from '@/pages/Staff'
import { ServicesPage } from '@/pages/Services'
import { SchedulePage } from '@/pages/Schedule'
import { PaymentsPage } from '@/pages/Payments'
import { ReportsPage } from '@/pages/Reports'
import { BranchesPage } from '@/pages/Branches'
import { AnnouncementsPage } from '@/pages/Announcements'
import { SettingsPage } from '@/pages/Settings'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <Navigate to="/login" replace />,
	},
	{
		path: '/login',
		element: <LoginPage />,
	},
	{
		path: '/',
		element: <DashboardLayout />,
		children: [
			{ index: true, element: <Navigate to="/dashboard" replace /> },
			{ path: 'dashboard', element: <DashboardPage /> },
			{ path: 'appointments', element: <AppointmentsPage /> },
			{ path: 'customers', element: <CustomersPage /> },
			{ path: 'staff', element: <StaffPage /> },
			{ path: 'services', element: <ServicesPage /> },
			{ path: 'schedule', element: <SchedulePage /> },
			{ path: 'payments', element: <PaymentsPage /> },
			{ path: 'reports', element: <ReportsPage /> },
			{ path: 'branches', element: <BranchesPage /> },
			{ path: 'announcements', element: <AnnouncementsPage /> },
			{ path: 'settings', element: <SettingsPage /> },
		],
	},
])
