export const playlistTabs = (
    playlists,
    activePlaylist
) => {

    return `

        <div class="
            flex
            gap-4

            overflow-x-auto

            pb-4
            mb-8

            scrollbar-hide
        ">

            ${
                playlists.map(
                    playlist => `

                    <button

                        class="
                            playlist-tab

                            px-6
                            py-3

                            rounded-2xl

                            whitespace-nowrap

                            transition-all
                            duration-300

                            ${
                                activePlaylist === playlist.id

                                ?

                                'bg-violet-600 text-white shadow-lg shadow-violet-500/30'

                                :

                                'bg-white/5 hover:bg-white/10 text-slate-300'
                            }
                        "

                        data-id="${playlist.id}"

                    >

                        ${playlist.title}

                    </button>

                `
                ).join('')
            }

        </div>

    `
}