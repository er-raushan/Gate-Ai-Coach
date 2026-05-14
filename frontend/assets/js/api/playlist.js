export const addPlaylist =
async (link) => {

    const token =
        localStorage.getItem(
            'token'
        )

    const response =
        await fetch(
            'http://127.0.0.1:8000/videos/add-playlist',
            {

                method:'POST',

                headers: {

                    'Content-Type':
                        'application/json',

                    Authorization:
                        `Bearer ${token}`

                },

                body: JSON.stringify({

                    link

                })

            }
        )

    return await response.json()

}