export const notificationPanel =
() => {

    const notifications = [

        {
            icon: '🔥',
            title:
                'You maintained your streak'
        },

        {
            icon: '🧠',
            title:
                'AI suggested DBMS revision'
        },

        {
            icon: '📈',
            title:
                'Accuracy improved by 8%'
        }

    ]

    return `

        <div class="metric-card">

            <div class="
                flex
                items-center
                justify-between
                mb-6
            ">

                <h2 class="
                    text-2xl
                    font-bold
                ">
                    Notifications
                </h2>

                <i class="
                    fa-solid
                    fa-bell
                    text-yellow-400
                "></i>

            </div>

            <div class="space-y-4">

                ${
                    notifications.map(
                        item => `

                        <div class="
                            flex
                            items-center
                            gap-4
                            bg-white/5
                            p-4
                            rounded-2xl
                        ">

                            <div class="
                                text-2xl
                            ">
                                ${item.icon}
                            </div>

                            <p class="
                                text-slate-300
                            ">
                                ${item.title}
                            </p>

                        </div>

                    `
                    ).join('')
                }

            </div>

        </div>

    `
}