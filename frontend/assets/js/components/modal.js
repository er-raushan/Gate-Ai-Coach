export const openModal = (
    title,
    content
) => {

    const modal = document.createElement('div')

    modal.className = `
        fixed
        inset-0
        bg-black/70
        flex
        items-center
        justify-center
        z-50
    `

    modal.innerHTML = `

        <div class="
            bg-slate-900
            p-8
            rounded-3xl
            w-[500px]
            border
            border-white/10
        ">

            <div class="
                flex
                justify-between
                items-center
                mb-6
            ">

                <h2 class="text-2xl font-bold">
                    ${title}
                </h2>

                <button id="closeModal">
                    ✖
                </button>

            </div>

            <div>
                ${content}
            </div>

        </div>

    `

    document.body.appendChild(modal)

    document
        .getElementById('closeModal')
        .addEventListener('click', () => {
            modal.remove()
        })

}