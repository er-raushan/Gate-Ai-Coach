import { revisionCard }
from '../components/revision-card.js'

export const renderRevisionPage =
() => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    dashboard.innerHTML = `

        <section class="
            dashboard-grid
        ">

            ${
                revisionCard(
                    'DBMS Revision',
                    72
                )
            }

            ${
                revisionCard(
                    'OS Revision',
                    54
                )
            }

            ${
                revisionCard(
                    'CN Revision',
                    88
                )
            }

        </section>

    `

}