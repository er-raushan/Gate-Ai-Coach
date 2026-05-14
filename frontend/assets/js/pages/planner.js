import { pomodoroWidget }
from '../components/pomodoro.js'

import { heatmapWidget }
from '../components/heatmap.js'

import { activityFeed }
from '../components/activity-feed.js'

export const renderPlannerPage =
() => {

    const dashboard =
        document.getElementById(
            'dashboard-content'
        )

    dashboard.innerHTML = `

        <section class="
            dashboard-grid
        ">

            ${pomodoroWidget()}

            ${heatmapWidget()}

            ${activityFeed()}

        </section>

    `

    initializeTimer()

}

const initializeTimer =
() => {

    let seconds = 1500

    const timer =
        document.getElementById(
            'timer'
        )

    let interval

    document
        .getElementById(
            'startTimer'
        )
        .addEventListener(
            'click',
            () => {

                clearInterval(interval)

                interval =
                    setInterval(() => {

                        const mins =
                            Math.floor(
                                seconds / 60
                            )

                        const secs =
                            seconds % 60

                        timer.innerText =
                            `${mins}:${
                                secs < 10
                                ? '0'
                                : ''
                            }${secs}`

                        seconds--

                    }, 1000)

            }
        )

    document
        .getElementById(
            'resetTimer'
        )
        .addEventListener(
            'click',
            () => {

                seconds = 1500

                timer.innerText =
                    '25:00'

                clearInterval(interval)

            }
        )

}