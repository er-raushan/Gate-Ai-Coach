import { mentorChatUI }
from '../components/mentor-chat.js'

export const renderMentorPage =
() => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    dashboard.innerHTML = `

        <section
            class="h-[calc(100vh-120px)]"
        >

            ${mentorChatUI()}

        </section>

    `

}