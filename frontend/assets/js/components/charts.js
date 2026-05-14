export const renderStudyChart = () => {

    const ctx =
        document
        .getElementById('studyChart')

    new Chart(ctx, {

        type: 'line',

        data: {

            labels: [
                'Mon',
                'Tue',
                'Wed',
                'Thu',
                'Fri',
                'Sat',
                'Sun'
            ],

            datasets: [

                {
                    label: 'Study Hours',

                    data: [2,4,6,5,8,7,9],

                    borderColor: '#7c3aed',

                    backgroundColor:
                        'rgba(124,58,237,0.2)',

                    fill: true,

                    tension: 0.4
                }

            ]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    labels: {
                        color: 'white'
                    }
                }

            },

            scales: {

                x: {
                    ticks: {
                        color: '#94a3b8'
                    }
                },

                y: {
                    ticks: {
                        color: '#94a3b8'
                    }
                }

            }

        }

    })

}