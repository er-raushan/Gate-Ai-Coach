import { questionCard }
from '../components/question-card.js'

export const renderQuestionsPage =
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
                questionCard(
                    'DBMS',
                    'Medium',
                    'Explain normalization with examples.'
                )
            }

            ${
                questionCard(
                    'Operating System',
                    'Hard',
                    'Explain deadlock prevention techniques.'
                )
            }

            ${
                questionCard(
                    'Computer Networks',
                    'Easy',
                    'What is subnetting?'
                )
            }

        </section>

    `

}