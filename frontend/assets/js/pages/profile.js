import { fetchCurrentUser }
from '../api/user-api.js'

export const renderProfilePage =
async () => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    const user =
        await fetchCurrentUser()

    dashboard.innerHTML = `

        <section class="
            dashboard-grid
        ">

            <div class="
                metric-card
                text-center
            ">

                <h1 class="
                    text-5xl
                    font-black
                    mb-4
                ">
                    ${user.name}
                </h1>

                <p class="
                    text-slate-400
                    mb-8
                ">
                    ${user.email}
                </p>

                <div class="
                    bg-violet-500/20
                    text-violet-400
                    inline-flex
                    px-6
                    py-3
                    rounded-2xl
                ">
                    Authenticated User
                </div>

            </div>

        </section>

    `

}