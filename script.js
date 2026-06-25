var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var btn = document.getElementById("add-popup-button")

btn.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})


var cancelbtn = document.getElementById("Cancel-popup")

cancelbtn.addEventListener("click",function(){
    event.preventDefault()
     popupoverlay.style.display="none"
    popupbox.style.display="none"
})


var container = document.querySelector(".container")
var addbtn= document.getElementById("Add-book")
var booktitle = document.getElementById("book-title-input")
var bookauthor=document.getElementById("book-author-input")
var description=document.getElementById("book-description-input")



addbtn.addEventListener("click",function(){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=` <h2>${booktitle.value}</h2>
            <h5>${bookauthor.value}</h5>
            <p>${description.value}</p>
            <button onclick="rem(event)">delete</button>`
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

function rem(event){
    event.target.parentElement.remove()
}
