//Referencias iniciais
let decInp = document.getElementById("dec-inp");
let binInp = document.getElementById("bin-inp");
let errorMsg = document.getElementById("erro-msg");

// conversão dos números decimais para binarios
decInp.addEventListener("input", () => {
    let decValue = parseInt(decInp.value);
    binInp.value = decValue.toString(2);
});

// conversão dos números binarios para decimais
binInp.addEventListener("input", () => {
    let binValue = binInp.value;

    if(binValidator(binValue)){
        decInp.value = parseInt(binValue, 2);
        errorMsg.textContent = "";
    }
    else {
        errorMsg.textContent = "Por favor, adicione um número binario";
    }

    function binValidator(num) {
        for(let i = 0; i < num.length; i++) {
            if(num[i] != "0" && num[i] != "1") {
                return false;
            }
        }
        return true;
    }
});
