export const activityFeed =
() => {

    const activities = [

        'Completed OS Revision',

        'Solved 50 PYQs',

        'Maintained 21 Day Streak',

        'Improved Accuracy by 6%',

        'AI Generated New Plan'

    ]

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

                <h2 class="
                    text-2xl
                    font-bold
                ">
                    Activity Feed
                </h2>

                <i class="
                    fa-solid
                    fa-wave-square
                    text-cyan-400
                "></i>

            </div>

            <div class="
                space-y-4
            ">

                ${
                    activities.map(
                        activity => `

                        <div class="
                            flex
                            items-center
                            gap-4
                            bg-white/5
                            rounded-2xl
                            p-4
                        ">

                            <div class="
                                w-4
                                h-4
                                rounded-full
                                bg-violet-500
                            "></div>

                            <p>
                                ${activity}
                            </p>

                        </div>

                    `
                    ).join('')
                }

            </div>

        </div>

    `
}