let form = document.querySelector("form");
let maincard = document.querySelector("#mainHouse")
//let submitBtn = document.querySelector("");

form.addEventListener("submit", function(e){
e.preventDefault()
console.log(e)
let div = document.createElement("div")

let div2 = document.createElement("div")
div.id = "topOfCard";
div.style.border = "2px red solod"

let img = document.createElement("img")
img.src = `${form[0].value}`;

let div3 = document.createElement("div");
div3.id = "username"
div3.textContent = `${form[1].value}`

div2.appendChild(img)
div2.appendChild(div3)

let div4 = document.createElement("div")
div4.id = "moreInfo"

let div5 = document.createElement("div")
div5.textContent = `${form[2].value}`

let div6 = document.createElement("div")
div6.textContent = `${form[3].value}`


div4.appendChild(div5)
div4.appendChild(div6)


div.id = "mainHouseOfCard";
div.appendChild(div2)
div.appendChild(div4)

        maincard.append(div)
    })


    /*<div  id="topOfCard">
            <img src="img1.jpg" alt="profile image">
            <div id="username">username</div>
        </div>

        <div id="moreInfo">
            <div>web devloper</div>
            <div>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Temporibus ipsa accu.</div>
        </div>*/