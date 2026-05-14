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

                    <input
                        type="email"
                        id="email"
                        placeholder="Email"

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

                    <input
                        type="password"
                        id="password"
                        placeholder="Password"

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

                    <button
                        class="
                            w-full
                            py-4
                            rounded-2xl
                            bg-violet-600
                            hover:bg-violet-700
                        "
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    `
}