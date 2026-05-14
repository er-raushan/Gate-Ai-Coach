export const errorState = (
    title,
    description
) => {

    return `

        <div class="
            metric-card
            text-center
            py-20
        ">

            <div class="
                text-7xl
                mb-8
            ">
                ⚠️
            </div>

            <h2 class="
                text-4xl
                font-bold
                mb-4
            ">
                ${title}
            </h2>

            <p class="
                text-slate-400
                max-w-xl
                mx-auto
                leading-8
            ">
                ${description}
            </p>

        </div>

    `
}