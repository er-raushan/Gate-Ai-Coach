export const playlistCard =
(
    playlist
) => {

    return `

        <div class="
            metric-card
            mb-8
        ">

            <div class="
                flex
                justify-between
                items-center

                mb-6
            ">

                <div
                    class="
                        flex
                        items-center
                        gap-5
                    "
                >

                    <img
                        src="${playlist.thumbnail}"

                        class="
                            w-28
                            h-20
                            object-cover
                            rounded-2xl
                        "
                    />

                    <div>

                        <h2 class="
                            text-2xl
                            font-black
                            mb-2
                        ">
                            ${playlist.title}
                        </h2>

                        <p class="
                            text-slate-400
                        ">
                            ${playlist.videos.length}
                            Videos
                        </p>

                    </div>

                </div>

                <div class="
                    flex
                    gap-3
                ">

                    <button

                        class="
                            expand-playlist

                            px-5
                            py-3

                            rounded-2xl

                            bg-violet-600
                        "

                        data-id="${playlist.id}"

                    >

                        Expand

                    </button>

                    <button

                        class="
                            delete-playlist

                            px-5
                            py-3

                            rounded-2xl

                            bg-red-500
                        "

                        data-id="${playlist.id}"

                    >

                        Delete

                    </button>

                </div>

            </div>

            <div

                id="playlist-${playlist.id}"

                class="
                    hidden

                    grid
                    grid-cols-1
                    md:grid-cols-2
                    xl:grid-cols-3

                    gap-6
                "

            >

                ${
                    playlist.videos.map(
                        video => `

                        <div class="
                            bg-white/5

                            rounded-3xl

                            overflow-hidden
                        ">

                            <img
                                src="${video.thumbnail}"

                                class="
                                    w-full
                                    h-44
                                    object-cover
                                "
                            />

                            <div class="
                                p-5
                            ">

                                <h3 class="
                                    font-bold
                                    mb-4

                                    line-clamp-2
                                ">
                                    ${video.title}
                                </h3>

                                <button

                                    class="
                                        play-video

                                        w-full

                                        py-3

                                        rounded-2xl

                                        bg-red-500
                                    "

                                    data-video="${video.video_id}"

                                >

                                    Play Video

                                </button>

                            </div>

                        </div>

                    `
                    ).join('')
                }

            </div>

        </div>

    `
}