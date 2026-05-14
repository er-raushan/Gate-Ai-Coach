export const initializeCommandPalette =
() => {

    const palette =
        document.getElementById(
            'commandPalette'
        )

    document.addEventListener(
        'keydown',
        e => {

            if(
                (
                    e.ctrlKey ||
                    e.metaKey
                )
                &&
                e.key === 'k'
            ){

                e.preventDefault()

                palette.classList.toggle(
                    'hidden'
                )

                palette.classList.toggle(
                    'flex'
                )

            }

        }
    )

}