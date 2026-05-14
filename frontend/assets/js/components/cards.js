export const metricCard = (
    title,
    value,
    icon,
    color
) => {

    return `

        <div class="
            metric-card
            fade-up
        ">

            <div class="
                flex
                items-center
                justify-between
                mb-6
            ">

                <div>

                    <p class="text-slate-400 mb-2">
                        ${title}
                    </p>

                    <h2 class="text-4xl font-bold">
                        ${value}
                    </h2>

                </div>

                <div class="
                    w-16
                    h-16
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    text-2xl
                "
                style="background:${color}"
                >
                    <i class="${icon}"></i>
                </div>

            </div>

            <div class="w-full bg-white/5 h-2 rounded-full">

                <div class="
                    h-full
                    rounded-full
                    bg-violet-500
                "
                style="width:75%"
                ></div>

            </div>

        </div>

    `
}