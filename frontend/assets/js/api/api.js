import { APP_CONFIG } from '../config.js'

export class API {

    static async get(endpoint) {

        try {

            const response =
                await fetch(
                    `${APP_CONFIG.apiBaseURL}${endpoint}`
                )

            return await response.json()

        } catch(error) {

            console.error(error)

        }

    }

    static async post(
        endpoint,
        data
    ) {

        try {

            const response =
                await fetch(
                    `${APP_CONFIG.apiBaseURL}${endpoint}`,
                    {

                        method: 'POST',

                        headers: {
                            'Content-Type':
                                'application/json'
                        },

                        body:
                            JSON.stringify(data)

                    }
                )

            return await response.json()

        } catch(error) {

            console.error(error)

        }

    }

}