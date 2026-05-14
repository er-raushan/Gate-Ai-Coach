export const commandPalette =
() => {

    return `

        <div
            id="commandPalette"
            class="
                fixed
                inset-0
                bg-black/70
                hidden
                items-start
                justify-center
                pt-32
                z-50
            "
        >

            <div class="
                w-full
                max-w-2xl
                metric-card
            ">

                <input
                    type="text"
                    placeholder="Search anything..."
                    class="
                        w-full
                        bg-white/5
                        border
                        border-white/10
                        rounded-2xl
                        px-6
                        py-5
                        outline-none
                        text-lg
                        mb-6
                    "
                />

                <div class="
                    space-y-3
                ">

                    <div class="
                        bg-white/5
                        rounded-2xl
                        p-4
                    ">
                        Dashboard
                    </div>

                    <div class="
                        bg-white/5
                        rounded-2xl
                        p-4
                    ">
                        AI Mentor
                    </div>

                    <div class="
                        bg-white/5
                        rounded-2xl
                        p-4
                    ">
                        Mock Tests
                    </div>

                </div>

            </div>

        </div>

    `
}