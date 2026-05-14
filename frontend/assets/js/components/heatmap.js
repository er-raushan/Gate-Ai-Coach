export const heatmapWidget =
() => {

    const days = Array(35)
        .fill(0)

    return `

        <div class="
            metric-card
        ">

            <div class="
                flex
                justify-between
                items-center
                mb-8
            ">

                <div>

                    <h2 class="
                        text-2xl
                        font-bold
                    ">
                        Consistency Heatmap
                    </h2>

                    <p class="
                        text-slate-400
                    ">
                        Last 35 days activity
                    </p>

                </div>

            </div>

            <div class="
                grid
                grid-cols-7
                gap-3
            ">

                ${
                    days.map(() => `

                        <div class="
                            aspect-square
                            rounded-lg
                            bg-violet-500/20
                            hover:bg-violet-500/60
                            transition
                        "></div>

                    `).join('')
                }

            </div>

        </div>

    `
}