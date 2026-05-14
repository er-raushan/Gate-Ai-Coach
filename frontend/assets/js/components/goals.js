export const goalsWidget =
() => {

    return `

        <div class="metric-card">

            <div class="
                flex
                items-center
                justify-between
                mb-6
            ">

                <h2 class="
                    text-2xl
                    font-bold
                ">
                    Daily Goals
                </h2>

                <i class="
                    fa-solid
                    fa-bullseye
                    text-cyan-400
                "></i>

            </div>

            <div class="space-y-5">

                <div>

                    <div class="
                        flex
                        justify-between
                        mb-2
                    ">

                        <span>
                            Study Hours
                        </span>

                        <span>
                            6/8h
                        </span>

                    </div>

                    <div class="
                        w-full
                        bg-white/5
                        h-3
                        rounded-full
                    ">

                        <div class="
                            h-full
                            bg-cyan-500
                            rounded-full
                        "
                        style="
                            width:75%
                        "
                        ></div>

                    </div>

                </div>

                <div>

                    <div class="
                        flex
                        justify-between
                        mb-2
                    ">

                        <span>
                            PYQs Solved
                        </span>

                        <span>
                            42/60
                        </span>

                    </div>

                    <div class="
                        w-full
                        bg-white/5
                        h-3
                        rounded-full
                    ">

                        <div class="
                            h-full
                            bg-violet-500
                            rounded-full
                        "
                        style="
                            width:68%
                        "
                        ></div>

                    </div>

                </div>

            </div>

        </div>

    `
}