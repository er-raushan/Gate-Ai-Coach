export const renderNavbar = () => {

    return `

        <header class="topbar">

            <div>
                <h1 class="text-3xl font-bold">
                    Dashboard
                </h1>

                <p class="text-slate-400 mt-1">
                    AI Powered GATE Preparation
                </p>
            </div>

            <div class="flex items-center gap-4">

                <div class="
                    bg-white/5
                    border
                    border-white/10
                    rounded-2xl
                    px-4
                    py-3
                    flex
                    items-center
                    gap-3
                ">
                    <i class="fa-solid fa-fire text-orange-400"></i>

                    <span>21 Day Streak</span>
                </div>

                <button class="
                    bg-violet-600
                    hover:bg-violet-700
                    px-5
                    py-3
                    rounded-2xl
                    transition
                ">
                    Upgrade Pro
                </button>

            </div>

        </header>

    `
}