export const renderLeaderboardPage =
() => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    const leaderboard = [

        {
            rank: 1,
            name: 'Aman Verma',
            xp: 12540,
            streak: 64,
            accuracy: 94
        },

        {
            rank: 2,
            name: 'Raushan',
            xp: 11820,
            streak: 21,
            accuracy: 82
        },

        {
            rank: 3,
            name: 'Priyanshu',
            xp: 11200,
            streak: 42,
            accuracy: 88
        },

        {
            rank: 4,
            name: 'Aditya',
            xp: 10650,
            streak: 35,
            accuracy: 81
        },

        {
            rank: 5,
            name: 'Vikas',
            xp: 10210,
            streak: 18,
            accuracy: 79
        }

    ]

    dashboard.innerHTML = `

        <section class="
            mb-10
        ">

            <div class="
                metric-card
            ">

                <div class="
                    flex
                    justify-between
                    items-center
                    mb-10
                ">

                    <div>

                        <h1 class="
                            text-4xl
                            font-black
                            mb-3
                        ">
                            Leaderboard
                        </h1>

                        <p class="
                            text-slate-400
                        ">
                            Compete with top GATE aspirants
                        </p>

                    </div>

                    <div class="
                        px-6
                        py-3
                        rounded-2xl
                        bg-violet-500/20
                        text-violet-400
                        font-semibold
                    ">
                        Global Rankings
                    </div>

                </div>

                <div class="
                    overflow-x-auto
                ">

                    <table class="
                        w-full
                        border-separate
                        border-spacing-y-4
                    ">

                        <thead>

                            <tr class="
                                text-slate-400
                                text-left
                            ">

                                <th class="pb-4">
                                    Rank
                                </th>

                                <th class="pb-4">
                                    Student
                                </th>

                                <th class="pb-4">
                                    XP
                                </th>

                                <th class="pb-4">
                                    Accuracy
                                </th>

                                <th class="pb-4">
                                    Streak
                                </th>

                                <th class="pb-4">
                                    Badge
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            ${
                                leaderboard.map(
                                    student => `

                                    <tr class="
                                        bg-white/5
                                        hover:bg-white/10
                                        transition
                                    ">

                                        <td class="
                                            p-5
                                            rounded-l-2xl
                                            font-bold
                                            text-xl
                                        ">

                                            ${
                                                student.rank === 1
                                                ? '🥇'

                                                : student.rank === 2
                                                ? '🥈'

                                                : student.rank === 3
                                                ? '🥉'

                                                : `#${student.rank}`
                                            }

                                        </td>

                                        <td class="p-5">

                                            <div class="
                                                flex
                                                items-center
                                                gap-4
                                            ">

                                                <img
                                                    src="
                                                    https://i.pravatar.cc/150?img=${student.rank}
                                                    "
                                                    class="
                                                        w-14
                                                        h-14
                                                        rounded-full
                                                        border
                                                        border-violet-500
                                                    "
                                                />

                                                <div>

                                                    <h3 class="
                                                        font-bold
                                                        text-lg
                                                    ">
                                                        ${student.name}
                                                    </h3>

                                                    <p class="
                                                        text-slate-400
                                                        text-sm
                                                    ">
                                                        Future AIR 1
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        <td class="
                                            p-5
                                            font-bold
                                            text-violet-400
                                        ">
                                            ${student.xp}
                                        </td>

                                        <td class="
                                            p-5
                                        ">

                                            <div class="
                                                flex
                                                items-center
                                                gap-3
                                            ">

                                                <div class="
                                                    w-28
                                                    h-3
                                                    bg-white/10
                                                    rounded-full
                                                    overflow-hidden
                                                ">

                                                    <div
                                                        class="
                                                            h-full
                                                            bg-gradient-to-r
                                                            from-cyan-500
                                                            to-violet-500
                                                        "
                                                        style="
                                                            width:${student.accuracy}%
                                                        "
                                                    ></div>

                                                </div>

                                                <span>
                                                    ${student.accuracy}%
                                                </span>

                                            </div>

                                        </td>

                                        <td class="
                                            p-5
                                            text-orange-400
                                            font-bold
                                        ">
                                            🔥 ${student.streak}
                                        </td>

                                        <td class="
                                            p-5
                                            rounded-r-2xl
                                        ">

                                            <span class="
                                                px-4
                                                py-2
                                                rounded-xl
                                                bg-yellow-500/20
                                                text-yellow-400
                                                font-semibold
                                            ">
                                                Elite
                                            </span>

                                        </td>

                                    </tr>

                                `
                                ).join('')
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </section>

    `

}