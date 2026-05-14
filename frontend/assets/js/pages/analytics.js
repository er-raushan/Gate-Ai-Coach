import { rankPredictorWidget }
from '../components/rank-predictor.js'

export const renderAnalyticsPage =
() => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    dashboard.innerHTML = `

        <section class="
            dashboard-grid
        ">

            ${rankPredictorWidget()}

        </section>

    `

}