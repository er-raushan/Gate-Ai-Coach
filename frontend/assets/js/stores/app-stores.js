class AppStore {

    constructor(){

        this.state = {

            user: {
                name: 'Raushan',
                rank: 248,
                streak: 21
            },

            theme: 'dark',

            notifications: [],

            planner: [],

            tests: [],

            currentPage: 'dashboard'

        }

        this.listeners = []

    }

    subscribe(listener){

        this.listeners.push(listener)

    }

    notify(){

        this.listeners.forEach(
            listener => listener(this.state)
        )

    }

    setState(newState){

        this.state = {

            ...this.state,

            ...newState

        }

        this.notify()

    }

    getState(){

        return this.state

    }

}

export const store =
    new AppStore()