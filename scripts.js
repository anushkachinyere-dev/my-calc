screen = document.querySelector('.cal-1')


inputs = document.querySelectorAll('input')
inputs.forEach(chi => {
    chi.addEventListener('click', function (e) {
        if(e.target.value=='C'){
            screen.innerHTML = '0'
        } 
        else if (e.target.value == '='){
            try {
                screen.innerHTML = eval(screen.innerHTML)
            } catch (error) {
                screen.innerHTML = 'syntax error'
            }
        }
        else if(e.target.value =='DEL'){
            screen.innerHTML =''
        }
        else{
            screen.innerHTML += e.target.value
        }
    })
});



