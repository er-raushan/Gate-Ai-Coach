import { searchBar } from './search-bar.js'

import { fetchCurrentUser } from '../api/user.js'

export const topbar =
async () => {

    const user =
        await fetchCurrentUser()

    return `

        <header class="
            flex
            flex-col
            lg:flex-row

            lg:items-center
            justify-between

            gap-6

            mb-10
        ">

            <div>

                <h1 class="
                    text-3xl
                    md:text-4xl
                    font-black
                    mb-2
                ">

                    Welcome Back,
                    ${user.name} 👋

                </h1>

                <p class="
                    text-slate-400
                ">
                    AI powered GATE preparation
                </p>

            </div>

            <div class="
                flex
                items-center
                gap-4

                w-full
                lg:w-auto
            ">

                <div class="
                    flex-1
                    lg:flex-none
                    min-w-0
                ">

                    ${searchBar()}

                </div>

                <div class="
                    flex
                    items-center
                    gap-4
                ">

                    <button class="
                        notification-btn

                        min-w-[56px]
                        h-14

                        rounded-2xl

                        bg-white/5

                        border
                        border-white/10

                        text-xl
                    ">
                        🔔
                    </button>

                    <img
                        src="
https://i.pravatar.cc/150
                        "

                        class="
                            w-14
                            h-14
                            rounded-2xl
                            border
                            border-violet-500
                        "
                    />

                </div>

            </div>

        </header>

    `
}