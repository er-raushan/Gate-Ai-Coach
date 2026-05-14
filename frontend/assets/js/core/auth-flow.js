import { loginUser } from '../api/auth-api.js'

export const initializeAuthFlow =
() => {

    const form =
        document.getElementById(
            'loginForm'
        )

    if(!form) return

    form.addEventListener(
        'submit',

        async (e) => {

            e.preventDefault()

            const email =
                document.getElementById(
                    'email'
                ).value

            const password =
                document.getElementById(
                    'password'
                ).value

            const response =
                await loginUser({

                    email,
                    password

                })

            if(
                response.access_token
            ){

                localStorage.setItem(

                    'token',

                    response.access_token

                )

                window.location.reload()

            }

            else {

                alert(
                    'Invalid Credentials'
                )

            }

        }
    )

}