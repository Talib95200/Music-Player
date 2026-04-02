let song = document.getElementById('song')
let img = document.getElementById('img')
let title = document.getElementById('title')
let singer = document.getElementById('singer')
let progress = document.getElementById('progress')
let back = document.getElementById('back')
let pause = document.getElementById('pause')
let for_ward = document.getElementById('for')
count = 0
let index = 0
let d = 0
let i = 0


let music = [
    {
        src: "assiets/song4.mp3",
        imgs: "assiets/img5.webp",
        title: "Dhun",
        singer: "Arijit Singh Ft.Pritiam"
    },
    {
        src: "assiets/song6.mp3",
        imgs: "assiets/img6.jpg",
        title: "Starboy",
        singer: "Weekend ft.daft punk"
    },
    {
        src: "assiets/song3.mp3",
        imgs: "assiets/img3.jpg",
        title: "Gata only",
        singer: "Cris MJ and FloyyMenor"
    },
    {
        src: "assiets/song7.mp3",
        imgs: "assiets/img7.avif",
        title: "Shape of You",
        singer: "Ed Sheeran"
    }
]
song.src = music[0].src
img.src = music[0].imgs
title.innerText = music[0].title
singer.innerText = music[0].singer


function forward() {
    if (i < music.length - 1) {
        i++
        song.src = music[i].src
        img.src = music[i].imgs
        title.innerText = music[i].title
        singer.innerText = music[i].singer

        song.play()
        pause.className = "fa fa-pause"
        count = 1
    }
}
function previous() {
    if (i > 0) {
        i--
        song.src = music[i].src
        img.src = music[i].imgs
        title.innerText = music[i].title
        singer.innerText = music[i].singer

        song.play()
        pause.className = "fa fa-pause"
        count = 1
    }
    
}

if (song) {
    setInterval(() => {
        progress.value = song.currentTime
    }, 500);
}
function play() {
    if (count == 0) {
        pause.setAttribute("class", "fa fa-pause")
        count++
        song.play()
    }
    else {
        pause.setAttribute("class", "fa fa-play")
        count = 0
        song.pause()
    }
}

