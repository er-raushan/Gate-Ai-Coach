export const initializeNetworkStatus =
() => {

    const status =
        document.getElementById(
            'networkStatus'
        )

    const update =
        () => {

            if(navigator.onLine){

                status.innerText =
                    'Connected'

                status.classList.remove(
                    'bg-red-500'
                )

                status.classList.add(
                    'bg-emerald-500'
                )

            }

            else {

                status.innerText =
                    'Offline'

                status.classList.remove(
                    'bg-emerald-500'
                )

                status.classList.add(
                    'bg-red-500'
                )

            }

        }

    window.addEventListener(
        'online',
        update
    )

    window.addEventListener(
        'offline',
        update
    )

    update()

}