export const fetchCurrentUser =
async () => {

    const token =
        localStorage.getItem(
            'token'
        )

    const response =
        await fetch(
            'http://127.0.0.1:8000/user/me',
            {

                headers: {

                    Authorization:
                        `Bearer ${token}`

                }

            }
        )

    return await response.json()

}