export const playlistModal =
() => {

    return `

        <div
            id="playlistModal"

            class="
                fixed
                inset-0

                bg-black/70

                backdrop-blur-sm

                hidden

                items-center
                justify-center

                z-50
            "
        >

            <div class="
                w-full
                max-w-xl

                metric-card
            ">

                <div class="
                    flex
                    justify-between
                    items-center
                    mb-8
                ">

                    <h2 class="
                        text-3xl
                        font-black
                    ">
                        Add Playlist
                    </h2>

                    <button
                        id="closePlaylistModal"

                        class="
                            text-2xl
                        "
                    >
                        ✖
                    </button>

                </div>

                <form
                    id="playlistForm"

                    class="
                        space-y-6
                    "
                >

                    <div>

                        <label class="
                            block
                            mb-3
                            text-slate-400
                        ">
                            YouTube Playlist Link
                        </label>

                        <input
                            type="text"

                            id="playlistLink"

                            placeholder="
https://youtube.com/playlist?list=...
                            "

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
                        type="submit"

                        class="
                            w-full

                            py-4

                            rounded-2xl

                            bg-violet-600

                            font-bold
                        "
                    >

                        Add Playlist

                    </button>

                </form>

            </div>

        </div>

    `
}