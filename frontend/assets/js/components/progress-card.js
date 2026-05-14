export const progressCard =
(
    subject,
    completion,
    accuracy,
    weakTopics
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

                <h2 class="
                    text-2xl
                    font-bold
                ">
                    ${subject}
                </h2>

                <span class="
                    text-violet-400
                    font-bold
                ">
                    ${completion}%
                </span>

            </div>

            <div class="
                w-full
                h-4

                bg-white/5

                rounded-full

                overflow-hidden

                mb-6
            ">

                <div

                    class="
                        h-full

                        bg-gradient-to-r
                        from-violet-600
                        to-cyan-500
                    "

                    style="
                        width:${completion}%
                    "

                ></div>

            </div>

            <div class="
                flex
                justify-between
                text-sm
                text-slate-400
                mb-4
            ">

                <span>
                    Accuracy
                </span>

                <span>
                    ${accuracy}%
                </span>

            </div>

            <div class="
                bg-red-500/10

                border
                border-red-500/20

                p-4

                rounded-2xl

                text-red-300
            ">

                Weak Topic:
                ${weakTopics}

            </div>

        </div>

    `
}