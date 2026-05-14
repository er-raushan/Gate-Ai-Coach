export const leaderboardWidget = () => {

    const students = [

        {
            name: 'Aman',
            xp: 2450
        },

        {
            name: 'Raushan',
            xp: 2320
        },

        {
            name: 'Vikas',
            xp: 2100
        }

    ]

    return `

        <div class="metric-card">

            <div class="
                flex
                items-center
                justify-between
                mb-6
            ">

                <h2 class="text-2xl font-bold">
                    Leaderboard
                </h2>

                <i class="
                    fa-solid
                    fa-ranking-star
                    text-yellow-400
                "></i>

            </div>

            <div class="space-y-4">

                ${
                    students.map(
                        (
                            student,
                            index
                        ) => `

                        <div class="
                            flex
                            items-center
                            justify-between
                            bg-white/5
                            rounded-2xl
                            p-4
                        ">

                            <div class="
                                flex
                                items-center
                                gap-4
                            ">

                                <div class="
                                    w-10
                                    h-10
                                    rounded-full
                                    bg-violet-600
                                    flex
                                    items-center
                                    justify-center
                                ">
                                    ${index + 1}
                                </div>

                                <div>

                                    <h3 class="
                                        font-semibold
                                    ">
                                        ${student.name}
                                    </h3>

                                    <p class="
                                        text-sm
                                        text-slate-400
                                    ">
                                        Ranker
                                    </p>

                                </div>

                            </div>

                            <div class="
                                font-bold
                                text-violet-400
                            ">
                                ${student.xp} XP
                            </div>

                        </div>

                    `
                    ).join('')
                }

            </div>

        </div>

    `
}