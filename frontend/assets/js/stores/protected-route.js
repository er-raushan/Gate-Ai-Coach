export const protectedRoute =
() => {

    const token =
        localStorage.getItem(
            'token'
        )

    if(!token){

        window.location.reload()

    }

}