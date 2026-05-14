import { loginForm }
from '../components/auth/login-form.js'

export const renderAuthPage =
() => {

    const app =
        document.getElementById(
            'app'
        )

    app.innerHTML =
        loginForm()

}