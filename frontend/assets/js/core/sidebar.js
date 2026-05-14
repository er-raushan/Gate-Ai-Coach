export const renderSidebar = () => {

    const sidebar =
        document.getElementById(
            'sidebar'
        )

    const menuItems = [

        {
            icon: 'fa-solid fa-chart-line',
            title: 'Dashboard',
            page: 'dashboard'
        },

        {
            icon: 'fa-solid fa-brain',
            title: 'AI Mentor',
            page: 'mentor'
        },

        {
            icon: 'fa-solid fa-file-pen',
            title: 'Mock Tests',
            page: 'tests'
        },

        {
            icon: 'fa-solid fa-chart-pie',
            title: 'Analytics',
            page: 'analytics'
        },

        {
            icon: 'fa-solid fa-video',
            title: 'Videos',
            page: 'videos'
        },

        {
            icon: 'fa-solid fa-calendar',
            title: 'Planner',
            page: 'planner'
        },

        {
            icon: 'fa-solid fa-book',
            title: 'Question Bank',
            page: 'questions'
        },

        {
            icon: 'fa-solid fa-trophy',
            title: 'Leaderboard',
            page: 'leaderboard'
        },

        {
            icon: 'fa-solid fa-gear',
            title: 'Settings',
            page: 'settings'
        },
        {
            icon:'fa-solid fa-chart-simple',
            title:'Progress',
            page:'progress'
        },

    ]

    sidebar.innerHTML = `

        <div>

            <div class="
                flex
                items-center
                gap-4
                mb-14
            ">

                <div class="
                    w-16
                    h-16
                    rounded-3xl

                    bg-gradient-to-r
                    from-violet-600
                    to-cyan-500

                    flex
                    items-center
                    justify-center

                    text-3xl
                ">
                    🚀
                </div>

                <div>

                    <h1 class="
                        text-4xl
                        font-black
                    ">
                        GATE AI Coach
                    </h1>

                    <p class="
                        text-slate-400
                    ">
                        AIR 1 Ecosystem
                    </p>

                </div>

            </div>

            <ul class="
                space-y-4
            ">

                ${menuItems.map(item => `

                    <li

                        class="
                            sidebar-item
                            flex
                            items-center
                            gap-4

                            p-4

                            rounded-2xl

                            cursor-pointer
                        "

                        data-page="${item.page}"
                    >

                        <i class="
                            ${item.icon}
                        "></i>

                        <span>
                            ${item.title}
                        </span>

                    </li>

                `).join('')}

            </ul>

            <button
                id="logoutBtn"

                class="
                    mt-10
                    w-full

                    bg-red-500/20
                    text-red-400

                    py-4

                    rounded-2xl
                "
            >

                Logout

            </button>

        </div>

    `

}