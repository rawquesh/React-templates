import './global.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { ThemeProvider } from './theme/themeContext'
import { SidebarProvider } from './hooks/SidebarContext'

const container = document.querySelector('#root')
if (container) {
	const root = createRoot(container)
	root.render(
		<StrictMode>
			<ThemeProvider>
				<SidebarProvider>
					<RouterProvider router={router} />
				</SidebarProvider>
			</ThemeProvider>
		</StrictMode>
	)
}
