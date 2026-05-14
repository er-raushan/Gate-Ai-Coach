export const initializeRealtime =
() => {

    setInterval(() => {

        const streakElements =
            document.querySelectorAll(
                '.live-time'
            )

        streakElements.forEach(
            element => {

                const date =
                    new Date()

                element.innerText =
                    date.toLocaleTimeString()

            }
        )

    }, 1000)

}