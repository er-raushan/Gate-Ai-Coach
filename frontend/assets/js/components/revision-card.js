export const revisionCard = (
    title,
    progress
) => {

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
                    ${title}
                </h2>

                <span class="
                    text-violet-400
                    font-bold
                ">
                    ${progress}%
                </span>

            </div>

            <div class="
                w-full
                bg-white/5
                h-4
                rounded-full
                overflow-hidden
            ">

                <div
                    class="
                        h-full
                        bg-gradient-to-r
                        from-violet-600
                        to-cyan-500
                    "
                    style="
                        width:${progress}%
                    "
                ></div>

            </div>

        </div>

    `
}