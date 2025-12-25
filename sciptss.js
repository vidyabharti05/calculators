document.addEventListener("DOMContentLoaded", function () {  //html poori load ho aur image css ka wait na kare
    //ye line error se bachne aur speed  html load nhi huaa to code crash na ho

    let input = document.getElementById('inputBox');
    let buttons = document.querySelectorAll('button');

    let string = "";

    buttons.forEach(button => {  // jisme saare button h har ek pe bari bari jaayega 
        button.addEventListener('click', function (e) {

            console.log(e.target.innerHTML); // DEBUG

            if (e.target.innerHTML === '=') {
                string = eval(string).toString();
                input.value = string;
            }
            else if (e.target.innerHTML === "AC") {
                string = "";
                input.value = string;
            }
            else if (e.target.innerHTML === "DEL") {
                string = string.slice(0, -1);
                input.value = string;
            }
            else {
                string += e.target.innerHTML;
                input.value = string;
            }

        });
    });

});
