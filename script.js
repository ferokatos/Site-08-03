const heartsContainer = document.querySelector(".hearts")

function createHeart(){

    const heart = document.createElement("div")

    heart.classList.add("heart")

    heart.innerHTML = "❤️"

    heart.style.left = Math.random() * 100 + "vw"

    heart.style.fontSize = (Math.random()*20 + 10) + "px"

    heart.style.animationDuration = (Math.random()*5 + 5) + "s"

    heartsContainer.appendChild(heart)

    setTimeout(()=>{
        heart.remove()
    },10000)

}

setInterval(createHeart,100)

const musica = new Audio("ari---karaokê-violão.mp3")
musica.loop = true

document.addEventListener("click",() => {
    musica.play()
},{once:true})