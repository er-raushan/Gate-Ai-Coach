export const persistState =
(
    key,
    state
) => {

    localStorage.setItem(
        key,
        JSON.stringify(state)
    )

}

export const loadPersistedState =
(key) => {

    return JSON.parse(
        localStorage.getItem(key)
    )

}