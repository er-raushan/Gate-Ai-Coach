import { metricCard } from '../components/cards.js'

import { renderPlanner } from '../components/planner.js'

import { aiInsightWidget } from '../components/widgets.js'

import { renderStudyChart } from '../components/charts.js'

import { leaderboardWidget } from '../components/leaderboard.js'

import { streakWidget } from '../components/streak.js'

import { goalsWidget } from '../components/goals.js'

import { notificationPanel } from '../components/notifications.js'

import { liveWidget } from '../components/live-widget.js'

import { fetchDashboardData } from '../api/dashboard.js'

export const renderDashboard =
async() => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )
        const data =
            await fetchDashboardData()

    dashboard.innerHTML = `

        <section class="
            dashboard-grid
        ">

${
    metricCard(
        "Study Hours",
        data.study_hours + 'h',
        "fa-solid fa-clock",
        "#7c3aed"
    )
}

${
    metricCard(
        "Accuracy",
        data.accuracy + '%',
        "fa-solid fa-chart-line",
        "#06b6d4"
    )
}

${
    metricCard(
        "AIR Prediction",
        data.rank_prediction,
        "fa-solid fa-trophy",
        "#f59e0b"
    )
}

${
    metricCard(
        "Study Hours",
        data.study_hours + 'h',
        "fa-solid fa-clock",
        "#7c3aed"
    )
}

                ${
                    metricCard(
                        "Accuracy",
                        data.accuracy + '%',
                        "fa-solid fa-chart-line",
                        "#06b6d4"
                    )
                }

                ${
                    metricCard(
                        "AIR Prediction",
                        data.rank_prediction,
                        "fa-solid fa-trophy",
                        "#f59e0b"
                    )
                }

                ${
                    metricCard(
                        "Questions Solved",
                        data.questions_solved,
                        "fa-solid fa-book-open",
                        "#10b981"
                    )
                }

        </section>

        <section class="
            analytics-section
        ">

            <div class="
                metric-card
                chart-card
            ">

                <div class="
                    flex
                    justify-between
                    items-center
                    mb-8
                ">

                    <div>

                        <h2 class="
                            text-2xl
                            font-bold
                        ">
                            Weekly Analytics
                        </h2>

                        <p class="
                            text-slate-400
                        ">
                            AI powered insights
                        </p>

                    </div>

                </div>

                <canvas
                    id="studyChart"
                ></canvas>

            </div>

            <div class="
                ai-panel
            ">

                ${aiInsightWidget()}

                ${renderPlanner()}

            </div>

        </section>

        <section class="
            dashboard-grid
        ">
            ${liveWidget()}

            ${streakWidget()}

            ${goalsWidget()}

            ${leaderboardWidget()}

            ${notificationPanel()}

        </section>

    `

    renderStudyChart()

}