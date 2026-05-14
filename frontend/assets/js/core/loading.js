export const initializeLoading =
() => {

    window.addEventListener(
        'load',
        () => {

            const loader =
                document.getElementById(
                    'loadingScreen'
                )

            setTimeout(() => {

                loader.style.opacity = '0'

                setTimeout(() => {

                    loader.remove()

                }, 500)

            }, 1200)

        }
    )

}