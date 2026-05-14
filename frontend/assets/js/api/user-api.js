import { API_BASE_URL }
from './config.js'

export const fetchCurrentUser =
async () => {

    const token =
        localStorage.getItem(
            'token'
        )

    const response =
        await fetch(

            `${API_BASE_URL}/user/me`,

            {

                headers: {

                    Authorization:
                        `Bearer ${token}`

                }

            }

        )

    return await response.json()

}