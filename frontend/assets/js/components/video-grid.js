import { videoCard }
from './video-card.js'

export const videoGrid =
(
    playlist
) => {

    const videos =
        playlist.videos ||

        [playlist]

    return `

        <div class="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3

            gap-8
        ">

            ${
                videos.map(
                    video => videoCard(video)
                ).join('')
            }

        </div>

    `
}