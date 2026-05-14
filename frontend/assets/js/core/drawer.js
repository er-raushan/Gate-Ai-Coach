export const initializeDrawer =
() => {

    const drawer =
        document.getElementById(
            'notificationDrawer'
        )

    const close =
        document.getElementById(
            'closeDrawer'
        )

    document
        .querySelectorAll(
            '.notification-btn'
        )
        .forEach(button => {

            button.addEventListener(
                'click',
                () => {

                    drawer.classList.remove(
                        'translate-x-full'
                    )

                }
            )

        })

    close.addEventListener(
        'click',
        () => {

            drawer.classList.add(
                'translate-x-full'
            )

        }
    )

}