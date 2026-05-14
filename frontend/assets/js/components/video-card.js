export const videoCard = (
    item,
    watched = false,
    saved = false,
    trusted = false
) => {

    const uniqueId =
        item.video_id ||
        item.playlist_id ||
        item.url

    return `

        <div

            class="
                metric-card
                video-card

                overflow-hidden

                cursor-pointer

                transition-all
                duration-300

                hover:-translate-y-2
            "

            data-id="${uniqueId}"

            data-type="${item.type}"

            data-url="${item.url}"

            data-video-id="${item.video_id || ''}"

            data-playlist-id="${item.playlist_id || ''}"

        >

            <div class="
                relative
            ">

                <img
                    src="${item.thumbnail}"

                    class="
                        w-full
                        h-56
                        object-cover
                    "
                />

                <div class="
                    absolute
                    top-4
                    left-4

                    flex
                    gap-2
                ">

                    ${
                        trusted
                        ?
                        `
                        <span class="
                            px-3
                            py-1

                            rounded-full

                            bg-emerald-500/20

                            text-emerald-300

                            text-xs
                            font-bold
                        ">

                            Trusted

                        </span>
                        `
                        :
                        ''
                    }

                    ${
                        item.type === 'playlist'
                        ?
                        `
                        <span class="
                            px-3
                            py-1

                            rounded-full

                            bg-amber-500/20

                            text-amber-300

                            text-xs
                            font-bold
                        ">

                            Playlist

                        </span>
                        `
                        :
                        ''
                    }

                </div>

            </div>

            <div class="
                p-6
            ">

                <h2 class="
                    text-xl
                    font-bold
                    mb-4

                    line-clamp-2
                ">
                    ${item.title}
                </h2>

                <div class="
                    flex
                    justify-between
                    text-slate-400
                    mb-5
                ">

                    <span>
                        ${item.channel}
                    </span>

                    <span>
                        ${item.duration}
                    </span>

                </div>

                <div class="
                    flex
                    justify-between
                    items-center
                ">

                    <div class="
                        flex
                        gap-4
                    ">

                        <button
                            class="
                                save-btn

                                text-xl

                                ${
                                    saved
                                    ?
                                    'text-yellow-400'
                                    :
                                    'text-slate-500'
                                }
                            "
                        >

                            <i class="
                                fa-solid
                                fa-bookmark
                            "></i>

                        </button>

                        <button
                            class="
                                watched-btn

                                text-xl

                                ${
                                    watched
                                    ?
                                    'text-emerald-400'
                                    :
                                    'text-slate-500'
                                }
                            "
                        >

                            <i class="
                                fa-solid
                                fa-check-circle
                            "></i>

                        </button>

                    </div>

                    <button class="
                        px-5
                        py-3

                        rounded-2xl

                        bg-red-500

                        font-semibold
                    ">

                        Watch

                    </button>

                </div>

            </div>

        </div>

    `
}