function changeColor(color) {
  document.body.style.backgroundColor = color
}

let allBtn = document.querySelectorAll('button')
console.log(allBtn)
allBtn.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    console.log(e.target.innerText)
    changeColor(e.target.innerText)
  })
})