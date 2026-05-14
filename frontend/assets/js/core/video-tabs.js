import { renderVideosPage }
from '../pages/videos.js'

import { initializeTabs }
from '../core/video-tabs.js'

export const initializeTabs =
(
    playlists
) => {

    document
        .querySelectorAll(
            '.playlist-tab'
        )
        .forEach(tab => {

            tab.addEventListener(
                'click',

                async () => {

                    window.activePlaylist =
                        Number(
                            tab.dataset.id
                        )

                    renderVideosPage()

                }

            )

        })

}