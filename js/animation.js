//--Matrix Rain Animation--
//To swap this animation later, just replace the entire file.

const canvas= document.getElementById('matrix-canvas');
const ctx= canvas.getContext('2d');

//Characters to fall (you can customize this !)
const chars= '01アイウエオカキクケコABCDEFGHIJKLMNOP{}[]<>/\\;:';
const charArray= chars.split('');

const fontSize= 14;
let columns;
let drops;

//Set canvas to full screen size
function initCanvas(){
    canvas.width= window.innerWidth;
    canvas.height= window.innerHeight;
    columns= Math.floor(canvas.width/ fontSize);
    drops= Array(columns).fill(1);
}

//Draw one frame
function drawMatrix(){
    //Semi-transparent black overlay - creates the face/ trail effect
    ctx.fillStyle= 'rgba(10, 10, 10, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    //Green characters
    ctx.fillStyle= '#00ff88';
    ctx.font= fontSize + 'px monospace';

    for(let i=0; i<drops.length; i++){
        //Pick a random character
        const char= charArray[Math.floor(Math.random() * charArray.length)];

        //Draw it
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        //Reset drop to top randomly after it passes screen
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975){
            drops[i]= 0;
        }

        drops[i]++;
    }
}

//Resize canvas when window resizes
window.addEventListener('resize', initCanvas);

//Start everything
initCanvas();
setInterval(drawMatrix, 50);