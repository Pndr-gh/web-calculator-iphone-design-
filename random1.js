let last = document.getElementById('asl-kar');
function buttonCatcher(something) {
    if (last.innerHTM == "0"){
        button_CE()
    }
    document.getElementById('asl-kar').innerHTML =
    last.innerHTML + something
}
function button_CE() {
    document.getElementById('asl-kar').innerHTML =
    "";
}
function button_C() {
    document.getElementById('asl-kar').innerHTML = 
    last.innerHTML.slice(0, -1)
}
function operate(){
    let spltArray;
    let sum = 0;
    if (last.innerHTML.includes("+")) {
        spltArray = last.innerHTML.split("+");//
        for (let i in spltArray) {
            sum += parseFloat(spltArray[i]);
        }
    } else if (last.innerHTML.includes("-")) {
        spltArray = last.innerHTML.split("-");
        for (let i in spltArray) {
            if (i == 0){
                sum += parseFloat(spltArray[0])
            } else {
                sum -= parseFloat(spltArray[i]);
                document.getElementById('asl-kar').innerHTML =
                i;
            }
            }
    } else if (last.innerHTML.includes("×")) {
        sum = 1
        spltArray = last.innerHTML.split("×");//*
        for (let i in spltArray) {
            sum *= parseFloat(spltArray[i]);
        }
    } else if (last.innerHTML.includes("÷")) {
        spltArray = last.innerHTML.split("÷");//(/)
        for (let i in spltArray) {
            if (i == 0){
                sum = spltArray[0]
            } else {
            sum /= parseFloat(spltArray[i]);
            }
        }   
    } else if (last.innerHTML.includes("%")) {
        spltArray = last.innerHTML.split("%");
        for (let i in spltArray) {
            if (i == 0){
                sum = spltArray[0]
            } else {
            sum %= parseFloat(spltArray[i]);
            }
        }   
    } else {
        document.getElementById('asl-kar').innerHTML =
        "elsed";

    }
    
    document.getElementById('asl-kar').innerHTML =
    sum;
    
}