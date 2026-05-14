export const updatePageTitle =
(title) => {

    document.title =
        `${title} | GATE AI Coach 2027`

}

export const setActiveSidebar =
(page) => {

    document
        .querySelectorAll(
            '.sidebar-item'
        )
        .forEach(item => {

            item.classList.remove(
                'active'
            )

            if(
                item.dataset.page === page
            ){

                item.classList.add(
                    'active'
                )

            }

        })

}

export const showLoadingState =
() => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    if(!dashboard) return

    dashboard.innerHTML = `

        <div class="
            flex
            items-center
            justify-center

            py-24
        ">

            <div class="
                w-16
                h-16

                border-4
                border-violet-500/20

                border-t-violet-500

                rounded-full

                animate-spin
            "></div>

        </div>

    `
}

export const showErrorState =
(message = 'Something went wrong') => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    if(!dashboard) return

    dashboard.innerHTML = `

        <div class="
            metric-card

            text-center

            py-20
        ">

            <div class="
                text-6xl
                mb-6
            ">
                ⚠
            </div>

            <h2 class="
                text-3xl
                font-bold
                mb-4
            ">
                Error
            </h2>

            <p class="
                text-slate-400
                mb-8
            ">
                ${message}
            </p>

            <button

                onclick="
                    window.location.reload()
                "

                class="
                    px-6
                    py-4

                    rounded-2xl

                    bg-violet-600

                    font-semibold
                "
            >

                Reload Page

            </button>

        </div>

    `
}

export const clearDashboard =
() => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    if(dashboard){

        dashboard.innerHTML = ''

    }

}

export const scrollToTop =
() => {

    window.scrollTo({

        top:0,

        behavior:'smooth'

    })

}

export const pageTransition =
async (
    callback
) => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    if(!dashboard){

        callback()

        return
    }

    dashboard.style.opacity = '0'

    dashboard.style.transform =
        'translateY(20px)'

    await new Promise(
        resolve => setTimeout(
            resolve,
            200
        )
    )

    await callback()

    dashboard.style.opacity = '1'

    dashboard.style.transform =
        'translateY(0px)'

}