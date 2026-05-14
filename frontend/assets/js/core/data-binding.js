export const bindData = (
    selector,
    value
) => {

    const element =
        document.querySelector(
            selector
        )

    if(element){

        element.innerText = value

    }

}