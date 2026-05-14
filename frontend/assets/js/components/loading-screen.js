export const loadingScreen =
() => {

    return `

        <div class="
            fixed
            inset-0
            bg-[#0b1120]
            flex
            items-center
            justify-center
            z-[9999]
        "
        id="loadingScreen"
        >

            <div class="
                text-center
            ">

                <div class="
                    w-28
                    h-28
                    rounded-3xl
                    bg-gradient-to-r
                    from-violet-600
                    to-cyan-500

                    flex
                    items-center
                    justify-center

                    text-6xl

                    mx-auto
                    mb-8

                    floating-animation
                ">
                    🚀
                </div>

                <h1 class="
                    text-4xl
                    font-black
                    mb-3
                ">
                    GATE AI Coach
                </h1>

                <p class="
                    text-slate-400
                ">
                    Initializing AI Systems...
                </p>

            </div>

        </div>

    `
}