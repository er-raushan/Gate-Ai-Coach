export const initializeAccessibility =
() => {

    document.addEventListener(
        'keydown',
        e => {

            if(e.key === 'Escape'){

                document
                    .querySelectorAll(
                        '.modal'
                    )
                    .forEach(
                        modal => {

                            modal.remove()

                        }
                    )

            }

        }
    )

}