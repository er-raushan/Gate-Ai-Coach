export const videoModal =
() => {

    return `

        <div

            id="videoModal"

            class="
                fixed
                inset-0

                hidden

                items-center
                justify-center

                bg-black/80

                backdrop-blur-md

                z-50
            "
        >

            <div class="
                relative

                w-[90%]
                max-w-6xl

                bg-slate-950

                rounded-3xl

                overflow-hidden
            ">

                <button

                    id="closeVideoModal"

                    class="
                        absolute
                        top-5
                        right-5

                        z-50

                        text-3xl
                    "
                >

                    ✖

                </button>

                <div class="
                    relative
                    pt-[56.25%]
                ">

                    <iframe

                        id="videoFrame"

                        class="
                            absolute
                            inset-0

                            w-full
                            h-full
                        "

                        allowfullscreen

                    ></iframe>

                </div>

            </div>

        </div>

    `
}