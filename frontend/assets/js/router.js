import { renderDashboard } from './pages/dashboard.js'

import { renderMentorPage } from './pages/mentor.js'

import { renderTestsPage } from './pages/tests.js'

import { renderAnalyticsPage } from './pages/analytics.js'

import { renderVideosPage } from './pages/videos.js'

import { renderPlannerPage } from './pages/planner.js'

import { renderQuestionsPage } from './pages/questions.js'

import { renderRevisionPage } from './pages/revision.js'

import { renderLeaderboardPage } from './pages/leaderboard.js'

import { renderSettingsPage } from './pages/settings.js'

import { renderProfilePage } from './pages/profile.js'

import { renderProgressPage } from './pages/progress.js'

export const initializeRouter =
async () => {

    document
        .querySelectorAll(
            '.sidebar-item'
        )
        .forEach(item => {

            item.addEventListener(
                'click',

                async () => {

                    document
                        .querySelectorAll(
                            '.sidebar-item'
                        )
                        .forEach(el => {

                            el.classList.remove(
                                'active'
                            )

                        })

                    item.classList.add(
                        'active'
                    )

                    const page =
                        item.dataset.page

                    switch(page){

                        case 'dashboard':

                            await renderDashboard()

                            break

                        case 'mentor':

                            renderMentorPage()

                            break

                        case 'tests':

                            renderTestsPage()

                            break

                        case 'analytics':

                            renderAnalyticsPage()

                            break

                        case 'videos':

                            renderVideosPage()

                            break

                        case 'planner':

                            renderPlannerPage()

                            break

                        case 'questions':

                            renderQuestionsPage()

                            break

                        case 'revision':

                            renderRevisionPage()

                            break

                        case 'leaderboard':

                            renderLeaderboardPage()

                            break

                        case 'settings':

                            renderSettingsPage()

                            break

                        case 'profile':

                            renderProfilePage()

                            break
                        case 'progress':

                            await renderProgressPage()

                            break

                    }

                }

            )

        })

}