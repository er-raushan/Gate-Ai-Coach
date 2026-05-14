import { API } from './api.js'

export const login = async (
    email,
    password
) => {

    return await API.post(
        '/auth/login',
        {
            email,
            password
        }
    )

}