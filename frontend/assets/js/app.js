import { renderSidebar } from './core/sidebar.js'

import { renderDashboard } from './pages/dashboard.js'

import { initializeRouter } from './router.js'

import { floatingAIButton } from './components/floating-ai.js'

import { commandPalette } from './components/command-palette.js'

import { initializeCommandPalette } from './core/command-center.js'

import { mobileNav } from './components/mobile-nav.js'

import { logout } from './core/logout.js'

import { loadingScreen } from './components/loading-screen.js'

import { initializeLoading } from './core/loading.js'

import { initializeNotifications } from './core/notifications.js'

import { topbar } from './components/topbar.js'

import { notificationDrawer } from './components/notification-drawer.js'

import { initializeDrawer } from './core/drawer.js'

import { networkStatus } from './components/network-status.js'

import { initializeNetworkStatus } from './core/network.js'

import { initializeRealtime } from './core/realtime.js'

import { initializePerformance } from './core/performance.js'

import { initializeAccessibility } from './core/accessibility.js'

const initializeApp = async () => {

    const token =
        localStorage.getItem(
            'token'
        )

    if(!token){

        window.location.href =
            './auth.html'

        return
    }

    const app =
        document.getElementById(
            'app'
        )

    app.innerHTML = `

        <div class="app-layout">

            <aside
                class="sidebar"
                id="sidebar"
            ></aside>

            <main class="main-content">

                <section
                    id="dashboard-content"
                ></section>

            </main>

        </div>

        ${floatingAIButton()}

        ${commandPalette()}

        ${loadingScreen()}

        ${mobileNav()}

        ${notificationDrawer()}

        ${networkStatus()}

    `

    renderSidebar()

    const mainContent =
        document.querySelector(
            '.main-content'
        )

    mainContent.insertAdjacentHTML(

        'afterbegin',

        await topbar()

    )

    await renderDashboard()

    initializeRouter()

    initializeCommandPalette()

    initializeLoading()

    initializeNotifications()

    initializeDrawer()

    initializeNetworkStatus()

    initializeRealtime()

    initializePerformance()

    initializeAccessibility()

    const logoutBtn =
        document.getElementById(
            'logoutBtn'
        )

    if(logoutBtn){

        logoutBtn.addEventListener(
            'click',
            logout
        )

    }

}

initializeApp()