export const notificationDrawer =
() => {

    return `

        <div
            id="notificationDrawer"

            class="
                fixed
                top-0
                right-0

                h-screen
                w-[420px]

                bg-slate-900/95
                backdrop-blur-xl

                border-l
                border-white/10

                p-8

                translate-x-full

                transition

                z-50
            "
        >

            <div class="
                flex
                justify-between
                items-center
                mb-10
            ">

                <h2 class="
                    text-3xl
                    font-black
                ">
                    Notifications
                </h2>

                <button
                    id="closeDrawer"
                    class="
                        text-2xl
                    "
                >
                    ✖
                </button>

            </div>

            <div class="
                space-y-5
            ">

                <div class="
                    bg-white/5
                    p-5
                    rounded-2xl
                ">

                    🧠 AI generated new study plan

                </div>

                <div class="
                    bg-white/5
                    p-5
                    rounded-2xl
                ">

                    📈 Accuracy improved by 6%

                </div>

                <div class="
                    bg-white/5
                    p-5
                    rounded-2xl
                ">

                    🔥 Streak maintained

                </div>

            </div>

        </div>

    `
}