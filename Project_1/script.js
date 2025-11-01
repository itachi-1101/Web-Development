const input_func = document.getElementById("box1");
const button_func = document.getElementById("chapo1");
const output_func = document.getElementById("output1");

function output_mechanism(text) 
{
    let Div=document.createElement("div")
    Div.classList.add("output-box")

    let P=document.createElement("p")
    P.textContent=text

    Div.appendChild(P);
    output_func.appendChild(Div)
}

button_func.addEventListener("click", function (){
    const output_text = input_func.value;
    if (output_text != "") 
    {
        output_mechanism(output_text);
        input_func.value = "";
    }
})
input_func.addEventListener("keydown", function (event) {
    if (event.key == "Enter") 
    {
        const output_text = input_func.value;
        if (output_text != "") 
        {
            output_mechanism(output_text);
            input_func.value = "";
        }
    }
})