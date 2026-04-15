import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { SidebarProvider } from "@/context/SidebarContext";
import { AppRoutes } from "@/routes";

export function App() {
	return (
		<BrowserRouter>
			<ThemeProvider>
				<SidebarProvider>
					<AppRoutes />
				</SidebarProvider>
			</ThemeProvider>
		</BrowserRouter>
	);
}
