window.onload = onLoad
let colors = {"Black": "#000000","White": "#ffffff","Red": "#cf0000","Green": "#0ba825"}
let choosenColor = 0
let colorDiv;
function onLoad(){
    colorDiv = document.getElementById("colors")
    renderColors()
}
function renderColors(){
    colorDiv.innerHTML = ""
    for(let i = 0; i < Object.keys(colors).length; i++){
        colorDiv.innerHTML += "<div width='50' height='50' style='background-color: "+colors[Object.keys(colors)[i]]+";' "+(i == choosenColor ? "class='active-color'": "")+"></div><p>"+ Object.keys(colors)[i]+"</p>"
    }
}