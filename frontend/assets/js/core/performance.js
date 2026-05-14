export const initializePerformance =
() => {

    const lazyElements =
        document.querySelectorAll(
            '[data-lazy]'
        )

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if(
                            entry.isIntersecting
                        ){

                            entry.target.classList.add(
                                'loaded'
                            )

                            observer.unobserve(
                                entry.target
                            )

                        }

                    }
                )

            }
        )

    lazyElements.forEach(
        element => {

            observer.observe(element)

        }
    )

}