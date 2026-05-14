export const loginForm = () => {

    return `

        <div class="
            min-h-screen
            flex
            items-center
            justify-center
            p-8
        ">

            <div class="
                w-full
                max-w-md
                metric-card
            ">

                <div class="
                    text-center
                    mb-10
                ">

                    <div class="
                        w-24
                        h-24
                        rounded-3xl
                        bg-gradient-to-r
                        from-violet-600
                        to-cyan-500
                        flex
                        items-center
                        justify-center
                        text-5xl
                        mx-auto
                        mb-6
                    ">
                        🚀
                    </div>

                    <h1 class="
                        text-4xl
                        font-black
                        mb-3
                    ">
                        Welcome Back
                    </h1>

                    <p class="
                        text-slate-400
                    ">
                        Login to GATE AI Coach
                    </p>

                </div>

                <form
                    id="loginForm"
                    class="space-y-6"
                >

                    <div>

                        <label class="
                            block
                            mb-3
                            text-sm
                            text-slate-400
                        ">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="Enter email"
                            class="
                                w-full
                                bg-white/5
                                border
                                border-white/10
                                rounded-2xl
                                px-5
                                py-4
                                outline-none
                            "
                        />

                    </div>

                    <div>

                        <label class="
                            block
                            mb-3
                            text-sm
                            text-slate-400
                        ">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter password"
                            class="
                                w-full
                                bg-white/5
                                border
                                border-white/10
                                rounded-2xl
                                px-5
                                py-4
                                outline-none
                            "
                        />

                    </div>

                    <button
                        class="
                            w-full
                            py-4
                            rounded-2xl
                            bg-violet-600
                            hover:bg-violet-700
                            transition
                            font-semibold
                        "
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    `
}