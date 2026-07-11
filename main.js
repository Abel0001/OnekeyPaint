window.onload = onLoad
let colors = {"Black": "#000000","White": "#ffffff","Red": "#cf0000","Green": "#0ba825", "Purple": "#c5116b", "Yellow": "#eeff00"}
let choosenColor = 0
let colorDiv;
let canvas;
let ctx;
function onLoad(){
    colorDiv = document.getElementById("colors")
    canvas = document.getElementById("canvas")
    ctx = canvas.getContext("2d")
    exportBtn = document.getElementById("exportbtn")
    renderColors()
    exportBtn.addEventListener('click', (e)=>{e.preventDefault()})
exportBtn.addEventListener('mouseover', ()=>{isHoverExportBtn = true})
exportBtn.addEventListener('mouseout', ()=>{isHoverExportBtn = false})
}
function renderColors(){
    colorDiv.innerHTML = ""
    for(let i = 0; i < Object.keys(colors).length; i++){
        colorDiv.innerHTML += "<div width='50' height='70' style='background-color: "+colors[Object.keys(colors)[i]]+";' "+(i == choosenColor ? "class='active-color'": "")+"></div><p>"+ Object.keys(colors)[i]+"</p>"
    }

}
function exportImage(){
    let img = document.getElementById("canvas").toDataURL("image/png",'_blank')
    let tempDown = document.createElement("a")
    tempDown.href = img;
    tempDown.download = "drawing.png"
    document.body.appendChild(tempDown)
    tempDown.click()
    document.body.removeChild(tempDown)
    doubleTapTimer = 0
    pressTimer = Date.now()
    buttonHeld = false
}
document.addEventListener('mousemove', (e)=>{
    mouseX = e.clientX
    mouseY = e.clientY
    if(buttonHeld){
                ctx.beginPath();
        ctx.arc((mouseX - canvas.getBoundingClientRect().left) * (canvas.width / canvas.getBoundingClientRect().width), (mouseY- canvas.getBoundingClientRect().top) *(canvas.height / canvas.getBoundingClientRect().height), 3, 0, 2 * Math.PI);
        ctx.fillStyle = colors[Object.keys(colors)[choosenColor]];
        ctx.fill();
    }
})
let pressTimer = 0.0
let doubleTapTimer = 0.0
let mouseX = 0
let mouseY = 0
let buttonHeld = false
let isHoverExportBtn = false
let exportBtn;
window.addEventListener("keydown", (e) => {
    if(e.key == "f"){
        if(!e.repeat) {
            pressTimer = Date.now()
            if(isHoverExportBtn) exportImage()

        }
    buttonHeld = true
                ctx.beginPath();
        ctx.arc((mouseX - canvas.getBoundingClientRect().left) * (canvas.width / canvas.getBoundingClientRect().width), (mouseY- canvas.getBoundingClientRect().top) *(canvas.height / canvas.getBoundingClientRect().height), 3, 0, 2 * Math.PI);
        ctx.fillStyle = colors[Object.keys(colors)[choosenColor]];
        ctx.fill();

    }
}
)



window.addEventListener("keyup", (e) => {if(e.key == "f") 
{
    if(Date.now() - pressTimer < 300){
        choosenColor += 1
        if(choosenColor >= Object.keys(colors).length) choosenColor = 0
        renderColors()
    }
    buttonHeld = false
    pressTimer = 0
            
        }
    doubleTapTimer = Date.now()

    }

)