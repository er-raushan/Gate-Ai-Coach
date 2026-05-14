export const fetchVideos =
async () => {

    const token =
        localStorage.getItem(
            'token'
        )

    const response =
        await fetch(
            'http://127.0.0.1:8000/videos',
            {

                headers: {

                    Authorization:
                        `Bearer ${token}`

                }

            }
        )

    return await response.json()

}

export const addDemoVideos =
async () => {

    const token =
        localStorage.getItem(
            'token'
        )

    await fetch(
        'http://127.0.0.1:8000/videos/add-demo',
        {

            method:'POST',

            headers: {

                Authorization:
                    `Bearer ${token}`

            }

        }
    )

}