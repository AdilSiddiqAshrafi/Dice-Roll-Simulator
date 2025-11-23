document.getElementById("btn").addEventListener("click", game);
let RollNo = 0;
function game() {
    RollNo++;
    let randomnum = Math.ceil(Math.random() * 6)
    let imgtag = document.getElementById("img");
    imgtag.src = `dice${randomnum}.png`;

    let newelement = document.createElement('div')
    newelement.setAttribute('class', 'cont')
    newelement.innerHTML = `<div class="bg-secondary mx-auto d-block mt-3 rounded d-flex w-25 justify-content-between p-2">
    <span class="span1">Roll No${RollNo}:</span>
        <span><img src="dice${randomnum}.png" style="width: 25px;" alt=""></span>
    </div>`
    document.getElementById("a").appendChild(newelement);
}
