export const pomodoroWidget =
() => {

    return `

        <div class="
            metric-card
            text-center
        ">

            <div class="
                mb-6
            ">

                <h2 class="
                    text-2xl
                    font-bold
                    mb-2
                ">
                    Focus Timer
                </h2>

                <p class="
                    text-slate-400
                ">
                    Pomodoro Session
                </p>

            </div>

            <div class="
                text-6xl
                font-black
                mb-8
                text-violet-400
            "
            id="timer"
            >
                25:00
            </div>

            <div class="
                flex
                justify-center
                gap-4
            ">

                <button
                    id="startTimer"
                    class="
                        bg-violet-600
                        px-6
                        py-3
                        rounded-2xl
                    "
                >
                    Start
                </button>

                <button
                    id="resetTimer"
                    class="
                        bg-white/10
                        px-6
                        py-3
                        rounded-2xl
                    "
                >
                    Reset
                </button>

            </div>

        </div>

    `
}