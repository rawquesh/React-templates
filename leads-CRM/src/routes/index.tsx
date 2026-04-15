import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

const LoginPage = lazy(() => import("@/pages/Login").then((m) => ({ default: m.LoginPage })));
const DashboardPage = lazy(() => import("@/pages/Dashboard").then((m) => ({ default: m.DashboardPage })));
const LeadsPage = lazy(() => import("@/pages/Leads").then((m) => ({ default: m.LeadsPage })));
const LeadDetailsPage = lazy(() => import("@/pages/LeadDetails").then((m) => ({ default: m.LeadDetailsPage })));
const PipelinePage = lazy(() => import("@/pages/Pipeline").then((m) => ({ default: m.PipelinePage })));
const ContactsPage = lazy(() => import("@/pages/Contacts").then((m) => ({ default: m.ContactsPage })));
const CompaniesPage = lazy(() => import("@/pages/Companies").then((m) => ({ default: m.CompaniesPage })));
const ActivitiesPage = lazy(() => import("@/pages/Activities").then((m) => ({ default: m.ActivitiesPage })));
const TasksPage = lazy(() => import("@/pages/Tasks").then((m) => ({ default: m.TasksPage })));
const MeetingsPage = lazy(() => import("@/pages/Meetings").then((m) => ({ default: m.MeetingsPage })));
const ReportsPage = lazy(() => import("@/pages/Reports").then((m) => ({ default: m.ReportsPage })));
const TeamPage = lazy(() => import("@/pages/Team").then((m) => ({ default: m.TeamPage })));
const SettingsPage = lazy(() => import("@/pages/Settings").then((m) => ({ default: m.SettingsPage })));

function PageLoader() {
	return (
		<div className="flex items-center justify-center h-64">
			<div className="flex flex-col items-center gap-3">
				<div className="w-8 h-8 rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)] animate-spin" />
				<span className="text-sm text-[var(--color-text-muted)]">Loading...</span>
			</div>
		</div>
	);
}

export function AppRoutes() {
	return (
		<Suspense fallback={<PageLoader />}>
			<Routes>
				<Route path="/" element={<Navigate to="/login" replace />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/dashboard" element={<DashboardPage />} />
				<Route path="/leads" element={<LeadsPage />} />
				<Route path="/leads/:id" element={<LeadDetailsPage />} />
				<Route path="/pipeline" element={<PipelinePage />} />
				<Route path="/contacts" element={<ContactsPage />} />
				<Route path="/companies" element={<CompaniesPage />} />
				<Route path="/activities" element={<ActivitiesPage />} />
				<Route path="/tasks" element={<TasksPage />} />
				<Route path="/meetings" element={<MeetingsPage />} />
				<Route path="/reports" element={<ReportsPage />} />
				<Route path="/team" element={<TeamPage />} />
				<Route path="/settings" element={<SettingsPage />} />
				<Route path="*" element={<Navigate to="/dashboard" replace />} />
			</Routes>
		</Suspense>
	);
}
