import { showToast }
from '../components/toast.js'

export const initializeNotifications =
() => {

    setTimeout(() => {

        showToast(
            'AI generated new study plan'
        )

    }, 2000)

}