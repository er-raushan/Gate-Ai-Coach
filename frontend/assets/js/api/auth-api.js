import { API_BASE_URL } from './config.js'

export const loginUser =
async (data) => {

    try {

        const response =
            await fetch(

                `${API_BASE_URL}/auth/login`,

                {

                    method: 'POST',

                    headers: {

                        'Content-Type':
                            'application/json'

                    },

                    body: JSON.stringify(
                        data
                    )

                }

            )

        return await response.json()

    }

    catch(error){

        console.error(error)

    }

}

export const registerUser =
async (data) => {

    try {

        const response =
            await fetch(

                `${API_BASE_URL}/auth/register`,

                {

                    method: 'POST',

                    headers: {

                        'Content-Type':
                            'application/json'

                    },

                    body: JSON.stringify(
                        data
                    )

                }

            )

        return await response.json()

    }

    catch(error){

        console.error(error)

    }

}