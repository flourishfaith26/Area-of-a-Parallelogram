const baseInput = document.getElementById('baseValue')
const heightInput = document.getElementById('heightValue')
const calcBtnButton = document.getElementById('calcBtn')

const parAreaDisplay = document.getElementById('parArea')

const calcArea = () => {
    let b = baseInput.value
    let h = heightInput.value
    let answer = (b * h)
    console.log(answer);

    parAreaDisplay.innerHTML = (answer);
}