export const searchBar = () => {

    return `

        <div class="
            relative
            w-full
            max-w-[420px]
        ">

            <i class="
                fa-solid
                fa-magnifying-glass

                absolute
                left-5
                top-1/2
                -translate-y-1/2

                text-slate-500
                text-lg

                pointer-events-none
            "></i>

            <input
                type="text"

                placeholder="
Search tests, PYQs, videos...
                "

                class="
                    block
                    w-full

                    bg-white/5

                    border
                    border-white/10

                    rounded-2xl

                    py-4
                    pl-14
                    pr-5

                    outline-none

                    text-left

                    text-white

                    placeholder-slate-500

                    // appearance-none
                "

                style="
                    text-align:left;
                "
            />

        </div>

    `
}