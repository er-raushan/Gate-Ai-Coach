import { playlistTabs }
from '../components/playlist-tabs.js'

import { videoGrid }
from '../components/video-grid.js'

import { videoModal }
from '../components/video-modal.js'

import { initializeVideoPlayer }
from '../core/video-player.js'

let activePlaylist = 1

export const renderVideosPage =
async () => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

const token =
    localStorage.getItem(
        'token'
    )

const response =
    await fetch(

'http://127.0.0.1:8000/videos/',

        {
            headers: {

                Authorization:
`Bearer ${token}`

            }
        }

    )

    const playlists =
        await response.json()
        if(
    !Array.isArray(
        playlists
    )
){

    dashboard.innerHTML = `

        <div class="
            text-center
            py-32
        ">

            <h2 class="
                text-4xl
                font-black
                text-red-400
                mb-4
            ">
                Authentication Error
            </h2>

            <p class="
                text-slate-400
            ">
                Please login again
            </p>

        </div>

    `

    return
}

    if(
        playlists.length === 0
    ){

        dashboard.innerHTML = `

            <div class="
                text-center
                py-32
            ">

                <h2 class="
                    text-4xl
                    font-black
                    mb-5
                ">
                    No Playlists Yet
                </h2>

                <p class="
                    text-slate-400
                ">
                    Add your first playlist
                </p>

            </div>

        `

        return
    }

    const currentPlaylist =
        playlists.find(
            p => p.id === activePlaylist
        ) || playlists[0]

    dashboard.innerHTML = `

        <section class="
            page-fade
        ">

            <div class="
                flex
                justify-between
                items-center

                mb-10
            ">

                <div>

                    <h1 class="
                        text-5xl
                        font-black
                        mb-3
                    ">
                        Video Library
                    </h1>

                    <p class="
                        text-slate-400
                    ">
                        AI Powered Learning
                    </p>

                </div>

                <button

                    id="addPlaylistBtn"

                    class="
                        px-7
                        py-4

                        rounded-2xl

                        bg-violet-600

                        font-bold
                    "

                >

                    + Add Playlist

                </button>

            </div>

            ${playlistTabs(
                playlists,
                currentPlaylist.id
            )}

            ${videoGrid(
                currentPlaylist
            )}

            ${videoModal()}

        </section>

    `

    initializeTabs(
        playlists
    )

    initializeVideoPlayer()

}