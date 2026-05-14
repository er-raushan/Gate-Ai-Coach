export const rankPredictorWidget =
() => {

    return `

        <div class="
            metric-card
            glow-animation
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
                        AI Rank Predictor
                    </h2>

                    <p class="
                        text-slate-400
                    ">
                        Based on current progress
                    </p>

                </div>

                <div class="
                    w-20
                    h-20
                    rounded-full
                    bg-yellow-500/20
                    flex
                    items-center
                    justify-center
                    text-4xl
                ">
                    🏆
                </div>

            </div>

            <div class="
                text-center
                mb-8
            ">

                <h1 class="
                    text-6xl
                    font-black
                    text-violet-400
                    mb-4
                ">
                    AIR 248
                </h1>

                <p class="
                    text-slate-400
                ">
                    Confidence Score: 89%
                </p>

            </div>

            <div class="
                bg-white/5
                rounded-2xl
                p-5
                leading-8
            ">

                AI suggests improving:

                <br>

                • Computer Networks

                <br>

                • TOC Accuracy

                <br>

                • Mock Test Consistency

            </div>

        </div>

    `
}