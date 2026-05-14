export const showToast = (
    message,
    type = 'success'
) => {

    const toast =
        document.createElement('div')

    toast.className = `

        fixed
        top-8
        right-8
        z-[9999]

        px-6
        py-4

        rounded-2xl

        text-white

        shadow-2xl

        fade-up

        ${type === 'success'
            ? 'bg-emerald-500'
            : 'bg-red-500'
        }

    `

    toast.innerHTML = `

        <div class="
            flex
            items-center
            gap-3
        ">

            <i class="
                fa-solid
                ${
                    type === 'success'
                    ? 'fa-circle-check'
                    : 'fa-circle-xmark'
                }
            "></i>

            <span>
                ${message}
            </span>

        </div>

    `

    document.body.appendChild(toast)

    setTimeout(() => {

        toast.remove()

    }, 3000)

}