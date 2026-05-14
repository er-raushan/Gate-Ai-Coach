import { themeToggle } from '../components/theme-toggle.js'

import { logoutButton } from '../components/logout.js'

export const renderSettingsPage = () => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    dashboard.innerHTML = `

        <section class="
            dashboard-grid
        ">

            <!-- APPEARANCE -->

            <div class="
                metric-card
            ">

                <h2 class="
                    text-3xl
                    font-bold
                    mb-8
                ">
                    Appearance
                </h2>

                ${themeToggle()}

            </div>

            <!-- ACCOUNT -->

            <div class="
                metric-card
            ">

                <h2 class="
                    text-3xl
                    font-bold
                    mb-8
                ">
                    Account
                </h2>

                ${logoutButton()}

            </div>

        </section>

    `

    initializeTheme()

    initializeLogout()

}

const initializeTheme = () => {

    const button =
        document.getElementById(
            'themeToggle'
        )

    if(!button) return

    button.addEventListener(
        'click',
        () => {

            document.body.classList.toggle(
                'light-theme'
            )

        }
    )

}

const initializeLogout = () => {

    const button =
        document.getElementById(
            'logoutBtn'
        )

    if(!button) return

    button.addEventListener(
        'click',
        () => {

            localStorage.removeItem(
                'token'
            )

            window.location.href =
                './auth.html'

        }
    )

}