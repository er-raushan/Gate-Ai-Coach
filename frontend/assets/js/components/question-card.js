export const questionCard = (
    subject,
    difficulty,
    question
) => {

    return `

        <div class="
            metric-card
        ">

            <div class="
                flex
                justify-between
                items-center
                mb-6
            ">

                <div class="
                    px-4
                    py-2
                    rounded-xl
                    bg-violet-500/20
                    text-violet-400
                ">
                    ${subject}
                </div>

                <div class="
                    px-4
                    py-2
                    rounded-xl
                    bg-cyan-500/20
                    text-cyan-400
                ">
                    ${difficulty}
                </div>

            </div>

            <h2 class="
                text-xl
                font-semibold
                leading-8
                mb-8
            ">
                ${question}
            </h2>

            <div class="
                flex
                gap-4
            ">

                <button class="
                    flex-1
                    py-3
                    rounded-2xl
                    bg-violet-600
                ">
                    Solve
                </button>

                <button class="
                    flex-1
                    py-3
                    rounded-2xl
                    bg-white/10
                ">
                    Bookmark
                </button>

            </div>

        </div>

    `
}