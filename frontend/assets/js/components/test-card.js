export const testCard = (
    title,
    questions,
    duration,
    difficulty
) => {

    return `

        <div class="
            metric-card
            floating-animation
        ">

            <div class="
                flex
                justify-between
                items-start
                mb-6
            ">

                <div>

                    <h2 class="
                        text-2xl
                        font-bold
                        mb-3
                    ">
                        ${title}
                    </h2>

                    <p class="
                        text-slate-400
                    ">
                        ${questions} Questions
                    </p>

                </div>

                <div class="
                    px-4
                    py-2
                    rounded-xl
                    bg-violet-500/20
                    text-violet-400
                ">
                    ${difficulty}
                </div>

            </div>

            <div class="
                flex
                justify-between
                mb-8
            ">

                <div>

                    <p class="
                        text-slate-400
                        mb-1
                    ">
                        Duration
                    </p>

                    <h3 class="
                        text-xl
                        font-bold
                    ">
                        ${duration}
                    </h3>

                </div>

                <div>

                    <p class="
                        text-slate-400
                        mb-1
                    ">
                        AI Score
                    </p>

                    <h3 class="
                        text-xl
                        font-bold
                        text-emerald-400
                    ">
                        92%
                    </h3>

                </div>

            </div>

            <button class="
                w-full
                bg-violet-600
                hover:bg-violet-700
                py-4
                rounded-2xl
                transition
                font-semibold
            ">
                Start Test
            </button>

        </div>

    `
}