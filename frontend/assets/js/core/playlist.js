export const initializePlaylists =
(
    rerender
) => {

    document
        .querySelectorAll(
            '.expand-playlist'
        )
        .forEach(btn => {

            btn.addEventListener(
                'click',

                () => {

                    const id =
                        btn.dataset.id

                    const section =
                        document.getElementById(
                            `playlist-${id}`
                        )

                    section.classList.toggle(
                        'hidden'
                    )

                    btn.innerText =
                        section.classList.contains(
                            'hidden'
                        )

                        ? 'Expand'

                        : 'Collapse'

                }

            )

        })

    document
        .querySelectorAll(
            '.play-video'
        )
        .forEach(btn => {

            btn.addEventListener(
                'click',

                () => {

                    const videoId =
                        btn.dataset.video

                    window.open(

`https://youtube.com/watch?v=${videoId}`,

                        '_blank'

                    )

                }

            )

        })

    document
        .querySelectorAll(
            '.delete-playlist'
        )
        .forEach(btn => {

            btn.addEventListener(
                'click',

                async () => {

                    const id =
                        btn.dataset.id

                    await fetch(

`http://127.0.0.1:8000/playlists/${id}`,

                        {
                            method:'DELETE'
                        }

                    )

                    rerender()

                }

            )

        })

}