let myInput = document.getElementById("myInput")
let myBtn = document.getElementById("myBtn")
const toggleListBtn = document.getElementById("toggleList");
const characterList = document.getElementById("characterList");

let image = document.querySelector(".img")
let charaName = document.querySelector(".name")
let species = document.querySelector(".species")
let gender = document.querySelector(".gender")
let house = document.querySelector(".house")
let actor = document.querySelector(".actor")
let year = document.querySelector(".year")
let wizard = document.querySelector(".wizard")




const myAPI = "https://hp-api.onrender.com/api/characters"

myBtn.addEventListener("click", function () {
    fetch(myAPI)
        .then(response => response.json())
        .then(data => {
            for (characters of data) {
                if (myInput.value.toLowerCase() == characters.name.toLowerCase()) {
                    image.src = characters.image
                    charaName.innerHTML = characters.name
                    species.innerHTML = characters.species
                    gender.innerHTML = characters.gender
                    house.innerHTML = characters.house
                    year.innerHTML = characters.yearOfBirth
                    wizard.innerHTML = characters.wizard
                    actor.innerHTML = characters.actor
                    student.innerHTML = characters.actor
                    
                }
            }
        })
})

document.getElementById("myInput").addEventListener("keypress", function (event) {
    if (event.key == "Enter") {
        document.getElementById("myBtn").click()
    }
})







