import { API } from './api.js'

export const getAIRecommendations =
    async () => {

    return await API.get(
        '/ai/recommendations'
    )

}