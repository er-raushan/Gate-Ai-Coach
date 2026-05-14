export const mobileNav =
() => {

    return `

        <div class="
            fixed
            bottom-0
            left-0
            right-0

            bg-slate-900/90
            backdrop-blur-xl

            border-t
            border-white/10

            h-24

            hidden
            max-md:flex

            items-center
            justify-around

            z-50
        ">

            <button class="
                text-violet-400
                text-2xl
            ">
                <i class="
                    fa-solid
                    fa-house
                "></i>
            </button>

            <button class="
                text-slate-400
                text-2xl
            ">
                <i class="
                    fa-solid
                    fa-brain
                "></i>
            </button>

            <button class="
                text-slate-400
                text-2xl
            ">
                <i class="
                    fa-solid
                    fa-chart-line
                "></i>
            </button>

            <button class="
                text-slate-400
                text-2xl
            ">
                <i class="
                    fa-solid
                    fa-gear
                "></i>
            </button>

        </div>

    `
}