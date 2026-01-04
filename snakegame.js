const board = document.getElementById('gameboard')
const context = board.getContext('2d');
const scoretext = document.getElementById('scorevalue')

const width = board.width;
const height = board.height;
//width nd height 500 nu kuduthurukom html..when html la change pana inga uh change panite irukanum..so atha oru variable la store pani atha pass panikarom

const unit = 25; //food oda width nd height rendume 25
let foodx;
let foody;

let xvel = 25;   //snake move aagabothu box unit la tha move aaganum so unit val 25 yea use pandrom..moving only in x axis so y=0[left to right]
let yvel = 0;

let score = 0

let active = true; //true nu iruntha tha game crt ah run aaguthu nu aartham..i need to start game only after when any key is pressed so i give false
let started = false;

let snakearr = [  //array kula iruka oru oru obj uh oru kutty square ah mention panum
    { x: unit * 3, y: 0 },  //--[0th index]      //snake 4box aala aanathu na 4box ku x and y yenna nu solanum
    { x: unit * 2, y: 0 },  //--[1st index]
    { x: unit, y: 0 },      //--[2nd index]
    { x: 0, y: 0 },       //--[3rd index]      //snake row wise draw pandra nala y always 0 x axis la tha oru oru unit aathigam aaga pothu
]

window.addEventListener('keydown', keypress)
// etho oru key ah press pana ley[ress() fun ah call panu..antha func vechy entha key press panirukanga nu solu]

startgame();

function startgame() {
    context.fillStyle = '#212121';

    // rectange la--row is x axis which start from (0,0) and increase till width size given..column is y axis start from(0,0) and increase till height size
    context.fillRect(0, 0, width, height) //antha box ie.full rectangle ku clr mathanum [Syntax:xstart,ystart,width,height]

    createfood();
    displayfood();
    drawsnake();
}

function clearboard() {   //drawsnake call aaga bothu unit increase aaguthu but remove aagal..remove only in arr so display la remove aaga agn antha rec ah fill pandra black clr aala
    context.fillStyle = '#212121';
    context.fillRect(0, 0, width, height)
}

function createfood() {
    // 0to500 variku iruka multiples of 25 ah matu random ah gendrate pandrom
    foodx = Math.floor(Math.random() * width / unit) * unit
    foody = Math.floor(Math.random() * height / unit) * unit

}

function displayfood() {
    context.fillStyle = 'red';
    context.fillRect(foodx, foody, unit, unit)
    // xstart and ystart namba yenna unit kuduthomo starting atha vecha crt ah irukum atha vda kamiya kudutha crt ah varathu..ie.500width nd height ah 15 15 units ah split pani 15unit box full rect ah iruka mari imagine panikanum
    // so x and y start kudukara value ellame multiples of 25 ah tha irukanum..
}

function drawsnake() {
    context.fillStyle = 'aqua'
    // snakearr coordinates ah loop pana porom
    context.strokestyle = '#212121'  //snake oda each part ie.each square ku center la oru gap..gives like outline
    snakearr.forEach((snakepart) => {
        context.fillRect(snakepart.x, snakepart.y, unit, unit)
        context.strokeRect(snakepart.x, snakepart.y, unit, unit)

    })
}

function movesnake() {
    // snake move aaga bothu left to right so left la iruka oru unit remove aaganum and right la oru unit add aaganum apo tha moving mari theriyum
    const head = { x: snakearr[0].x + xvel, y: snakearr[0].y + yvel }
    // unit*3 athu kuda xvel ah add pandra ie..unit*4 aagirum

    snakearr.unshift(head)  //A new head is created in the next direction (using xvel/yvel).unshift() adds this new head to the front of the snake array.

    // -------head = { x: 450 + 25, y: 0 } = { x: 475, y: 0 }-------food is at 475 when snake id left edge and food is right edge 475 then the new head added when head reached 450-----
    // ----------------snakearr.unshift({ x: 475, y: 0 })  ✅ HEAD ADDED HERE-------------

    if (snakearr[0].x == foodx && snakearr[0].y == foody) {  //snake oda 0th index foodx iruka unit ah touch pana or foody iruka unit ah touch pana sapta mari meaning
        score = score + 1; //food sapta score increase pananum
        scoretext.textContent = score;
        createfood(); //inga call pandra apo food agn vera box la random ah display aagirum
    }
    else { //If the new head lands on food → do not remove tail → snake grows.Else (no food eaten) → pop() removes the tail → snake stays same length.
        snakearr.pop();  //food sapdala na matu pop pandrom ie. last box ah remove pandrom
    }
    // snakearr.pop() //pop will remove last element

}

function nexttick() {
    if (active) {   //active ah iruntha tha run aaganum ..ie. game over aagama iruntha intha func la run aaganum
        setTimeout(() => {
            clearboard();
            displayfood();
            movesnake();
            drawsnake();
            checkgameover();  //oru oru move ku gameover ah check panum
            nexttick();  //calling itself----so agn call all above function,,looks real like snake is moving
        }, 500) //snake move aagara speed
        // 1st yea nexttick() ah call panitom so antha fun kula tha clear,displayfood,move,draw ellame iruku so ellame nadantha apro agn nextick call aagum..apo agn nexttick kula iruka all fun call aagum
    }
    else {
        clearboard();
        context.font = 'bold 50px serif';
        context.fillStyle = 'white';
        context.textAlign = 'center';
        context.fillText("Game Over!!", width / 2, height / 2);  //width nd height divide by 2 becoz to align in center
    }

}

function keypress(event) {
    if (!started) {
        started = true
        nexttick();
    }
    // event.keycode  -- key nabagam vekka kaistam so key val ah store panitu can handle in switch case
    // key code ah kudukum so that yenna key press panirukanga nu pakalam..37-left,38-up,39-right,40-down
    const left = 37
    const up = 38
    const right = 39
    const down = 40

    switch (true) {

        //event.keycode la button click pana athoda val store aagirukum athu uh namba declare pana val uh equal ah check
        case (event.keyCode === left && xvel != unit):
            // right la move aaga bothu left key press panalu left la move aaga kudathu..so xvel pos ah illana na matu left move pana solanum
            xvel = -unit; //x ah neg ah change pandrom..right la poga pos unit,so not equal to pos ah iruntha direction ah change pananum
            yvel = 0;
            break;

        case (event.keyCode === right && xvel != -unit):
            xvel = unit;
            yvel = 0;
            break;

        case (event.keyCode === up && yvel != unit): //down la pogama iruntha tha allow pananum..y pos na keel poitu iruku nu aartham
            xvel = 0;
            yvel = -unit;
            break;

        case (event.keyCode === down && yvel != -unit):
            xvel = 0;
            yvel = unit;  //y increae aaganum so pos ah kudukarom
            break;

    }
}
function checkgameover() {
    switch (true) {
        case (snakearr[0].x < 0)://LEFT WALL BOUNDARY - x less than 0 ah iruntha box vtu velila nu aartham,so head wall la mutiruchu
        case (snakearr[0].x >= width):  //RIGHT -- width ku greater or equal ah irunthave game over
        case (snakearr[0].y < 0):
        case (snakearr[0].y >= height):
            active = false;  //mutita game over so give false
            break;
    }
}