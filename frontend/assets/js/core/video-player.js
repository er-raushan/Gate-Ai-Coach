export const initializeVideoPlayer =
() => {

    const modal =
        document.getElementById(
            'videoModal'
        )

    const frame =
        document.getElementById(
            'videoFrame'
        )

    const closeBtn =
        document.getElementById(
            'closeVideoModal'
        )

    document
        .querySelectorAll(
            '.video-card'
        )
        .forEach(card => {

            card.addEventListener(
                'click',

                () => {

                    const type =
                        card.dataset.type

                    const videoId =
                        card.dataset.videoId

                    const playlistId =
                        card.dataset.playlistId

                    let embed = ''

                    if(type === 'playlist'){

                        embed =
`https://www.youtube.com/embed/videoseries?list=${playlistId}`

                    }

                    else{

                        embed =
`https://www.youtube.com/embed/${videoId}`

                    }

                    frame.src = embed

                    modal.classList.remove(
                        'hidden'
                    )

                    modal.classList.add(
                        'flex'
                    )

                }

            )

        })

    closeBtn.addEventListener(
        'click',

        () => {

            modal.classList.add(
                'hidden'
            )

            modal.classList.remove(
                'flex'
            )

            frame.src = ''

        }
    )

}