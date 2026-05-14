import { fetchProgress }
from '../api/progress.js'

import { progressCard }
from '../components/progress-card.js'

export const renderProgressPage =
async () => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    dashboard.innerHTML = `
        <div class="
            text-center
            py-20
        ">
            Loading Progress...
        </div>
    `

    const subjects =
        await fetchProgress()

    dashboard.innerHTML = `

        <section class="
            dashboard-grid
        ">

            ${
                subjects.map(
                    subject =>

                    progressCard(

                        subject.subject,

                        subject.completion,

                        subject.accuracy,

                        subject.weak_topics

                    )

                ).join('')
            }

        </section>

    `

}