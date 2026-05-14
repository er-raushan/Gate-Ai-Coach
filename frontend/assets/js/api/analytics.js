import { API } from './api.js'

export const fetchAnalytics =
    async () => {

    return await API.get(
        '/analytics'
    )

}