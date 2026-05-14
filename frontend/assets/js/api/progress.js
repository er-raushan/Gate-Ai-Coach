export const fetchProgress =
async () => {

    const token =
        localStorage.getItem(
            'token'
        )

    const response =
        await fetch(
            'http://127.0.0.1:8000/progress',
            {

                headers: {

                    Authorization:
                        `Bearer ${token}`

                }

            }
        )

    return await response.json()

}