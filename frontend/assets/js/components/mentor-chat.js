export const mentorChatUI = () => {

    return `

        <div class="
            metric-card
            h-full
            flex
            flex-col
        ">

            <div class="
                flex
                items-center
                justify-between
                mb-6
            ">

                <div class="
                    flex
                    items-center
                    gap-4
                ">

                    <div class="
                        w-14
                        h-14
                        rounded-2xl
                        bg-gradient-to-r
                        from-violet-600
                        to-cyan-500
                        flex
                        items-center
                        justify-center
                        text-2xl
                    ">
                        🤖
                    </div>

                    <div>

                        <h2 class="
                            text-2xl
                            font-bold
                        ">
                            AI Mentor
                        </h2>

                        <p class="
                            text-slate-400
                        ">
                            Personalized study assistant
                        </p>

                    </div>

                </div>

                <div class="
                    bg-emerald-500/20
                    text-emerald-400
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                ">
                    Online
                </div>

            </div>

            <div class="
                flex-1
                space-y-4
                overflow-y-auto
                pr-2
            ">

                <div class="
                    bg-white/5
                    rounded-2xl
                    p-4
                    max-w-[80%]
                ">

                    <p class="
                        text-slate-300
                        leading-7
                    ">

                        Your DBMS accuracy
                        has improved by 14%.

                        Recommended next step:
                        Solve medium-hard PYQs.

                    </p>

                </div>

                <div class="
                    bg-violet-600
                    rounded-2xl
                    p-4
                    ml-auto
                    max-w-[80%]
                ">

                    <p>
                        Generate today's plan
                    </p>

                </div>

                <div class="
                    bg-white/5
                    rounded-2xl
                    p-4
                    max-w-[80%]
                ">

                    <p class="
                        leading-7
                    ">

                        Today's AI Plan:

                        <br><br>

                        • Operating Systems Revision

                        <br>

                        • 1 Mock Test

                        <br>

                        • 30 PYQs

                        <br>

                        • 2 Hour DSA Practice

                    </p>

                </div>

            </div>

            <div class="
                mt-6
                flex
                items-center
                gap-4
            ">

                <input
                    type="text"
                    placeholder="Ask AI Mentor..."
                    class="
                        flex-1
                        bg-white/5
                        border
                        border-white/10
                        rounded-2xl
                        px-5
                        py-4
                        outline-none
                    "
                />

                <button class="
                    w-14
                    h-14
                    rounded-2xl
                    bg-violet-600
                    hover:bg-violet-700
                    transition
                ">
                    <i class="
                        fa-solid
                        fa-paper-plane
                    "></i>
                </button>

            </div>

        </div>

    `
}