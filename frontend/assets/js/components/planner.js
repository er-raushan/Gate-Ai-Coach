export const renderPlanner = () => {

    return `

        <div class="metric-card">

            <div class="
                flex
                items-center
                justify-between
                mb-6
            ">

                <h2 class="text-2xl font-bold">
                    AI Study Planner
                </h2>

                <i class="
                    fa-solid
                    fa-calendar-days
                    text-violet-400
                    text-2xl
                "></i>

            </div>

            <div class="space-y-4">

                <div class="
                    bg-white/5
                    p-4
                    rounded-2xl
                ">
                    <p class="font-semibold">
                        Morning
                    </p>

                    <p class="text-slate-400">
                        Data Structures Revision
                    </p>
                </div>

                <div class="
                    bg-white/5
                    p-4
                    rounded-2xl
                ">
                    <p class="font-semibold">
                        Afternoon
                    </p>

                    <p class="text-slate-400">
                        Mock Test Practice
                    </p>
                </div>

                <div class="
                    bg-white/5
                    p-4
                    rounded-2xl
                ">
                    <p class="font-semibold">
                        Evening
                    </p>

                    <p class="text-slate-400">
                        AI Recommended PYQs
                    </p>
                </div>

            </div>

        </div>

    `
}