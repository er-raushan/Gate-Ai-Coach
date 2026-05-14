import { testCard } from '../components/test-card.js'

export const renderTestsPage = () => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    dashboard.innerHTML = `

        <section class="
            dashboard-grid
        ">

            ${
                testCard(
                    'Full Length Mock',
                    65,
                    '3 Hours',
                    'Hard'
                )
            }

            ${
                testCard(
                    'Operating Systems',
                    30,
                    '60 Min',
                    'Medium'
                )
            }

            ${
                testCard(
                    'DBMS Practice',
                    25,
                    '45 Min',
                    'Easy'
                )
            }

        </section>

    `

}