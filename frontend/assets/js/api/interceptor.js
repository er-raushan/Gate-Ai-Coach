export const apiRequest = async (
    url,
    options = {}
) => {

    try {

        const token =
            localStorage.getItem(
                'token'
            )

        const response =
            await fetch(url, {

                ...options,

                headers: {

                    'Content-Type':
                        'application/json',

                    Authorization:
                        `Bearer ${token}`,

                    ...options.headers

                }

            })

        if(!response.ok){

            throw new Error(
                'API Request Failed'
            )

        }

        return await response.json()

    }

    catch(error){

        console.error(error)

        return {
            success: false,
            error
        }

    }

}