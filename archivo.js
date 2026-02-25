/**function suma(){
    var a1=document.getElementById("a1").value;
    var a2=document.getElementById("a2").value;
    a1= parseInt(a1);
    a2= parseInt(a2);
    alert(a1+a2);
}

function resta(){
    var a1=document.getElementById("a1").value;
    var a2=document.getElementById("a2").value;
    a1= parseInt(a1);
    a2= parseInt(a2);
    alert(a1-a2);
}

function producto(){
    var a1=document.getElementById("a1").value;
    var a2=document.getElementById("a2").value;
    a1= parseInt(a1);
    a2= parseInt(a2);
    alert(a1*a2);
}

function division(){
    var a1=document.getElementById("a1").value;
    var a2=document.getElementById("a2").value;
    a1= parseInt(a1);
    a2= parseInt(a2);
    if(a2==0){
        alert("El denominador no puede ser 0")
    }else{alert(a1/a2);}
}
*/
function operacion(valor){
    var a1=document.getElementById("a1").value;
    var a2=document.getElementById("a2").value;
    a1=parseInt(a1);
    a2=parseInt(a2);
    var operacion = document.getElementById("operacion").value;
    /**var select = document.getElementById("operacion").value;*/

    switch (operacion) {
        case "suma":
            var resultado = a1 + a2;
            break;
        case "resta":
            var resultado = a1 - a2;
            break;
        case "producto":
            var resultado = a1 * a2;
            break;
        case "division":
            if (a2 == 0) {
                alert("El denominador no puede ser 0");
            }else{
                var resultado = a1 / a2;
            }
            break;
        }
        alert(resultado);
}