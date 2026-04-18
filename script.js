console.log("Welcome to Spotify.");
let songIndex = 0;
let masterplay = document.getElementById("masterPlay");
let AudioEl = new Audio("song/1.mp3");
let barstatus = document.querySelector("#MyProgressBar");
let SongsItems = Array.from(document.querySelectorAll(".songItem"));
let playbtn = Array.from(document.querySelectorAll(".playcircle"));
let Time = Array.from(document.querySelectorAll('#Timeduration'));
let next = document.querySelector(".forward")
let previous = document.querySelector(".backward");
let maintext = document.querySelector(".text");
let songs = [
    {songName: "End of Beginning - Joe Kerrey", filepath: "song/1.mp3", Coverpath: "url(Cover.png)", Time:"2:39"},
    {songName: "Dandelions", filepath: "song/2.mp3", Coverpath: "url(Covers/Cover1.jfif)", Time:"3:48"},
    {songName: "Let The World Burn", filepath: "song/3.mp3", Coverpath: "url(Covers/Cover2.jfif)", Time:"2:43"},
    {songName: "Bite Me", filepath: "song/4.mp3", Coverpath: "url(Covers/Cover3.jfif)", Time:"3:02"},
    {songName: "Bloody Mary", filepath: "song/5.mp3", Coverpath: "url(Covers/Cover4.jfif)", Time:"4:04"},
    {songName: "Blue", filepath: "song/6.mp3", Coverpath: "url(Covers/Cover5.jfif)", Time:"4:30"},
    {songName: "Stay With Me", filepath: "song/7.mp3", Coverpath: "url(Covers/Cover6.jfif)", Time:"2:52"},
    {songName: "On The Floor", filepath: "song/8.mp3", Coverpath: "url(Covers/Cover7.jfif)", Time:"4:26"},
]
masterplay.addEventListener('click', ()=>{
    if(AudioEl.paused || AudioEl.currentTime<=0){
        AudioEl.play();
        document.querySelector("#masterPlay").style.background = "url(pause.svg)";
        document.querySelector("#visualizer").style.opacity = "1";
    }
    else{
        AudioEl.pause();
                document.querySelector("#masterPlay").style.background = "url(circle-play-solid-white.svg)";
                document.querySelector("#visualizer").style.opacity = "0";


    }
});
Time.forEach((element, i)=>{
    element.innerText = songs[i].Time
})
AudioEl.addEventListener('timeupdate', ()=>{
    progress = parseInt((AudioEl.currentTime/AudioEl.duration)*100 );
    barstatus.value = progress;
});
barstatus.addEventListener('change', ()=>{
    AudioEl.currentTime = (AudioEl.duration*barstatus.value)/100;
})
SongsItems.forEach((element, i)=>{
    element.querySelector(".songCover").style.background = songs[i].Coverpath;
    element.querySelector(".songCover").style.backgroundPosition = "center";
    element.querySelector(".songCover").style.backgroundSize = "cover";
    element.querySelector(".SongName").innerText = songs[i].songName;
    
})
makeallplay=()=>{
    playbtn.forEach((element)=>{
        element.style.background = "url(blackplay.svg)";
    })
}
playbtn.forEach((element, i)=>{
    element.addEventListener('click', ()=>{ 
    makeallplay();
    playbtn[i].style.background = "url(blackpause.svg)";
    songIndex = parseInt(element.id);
    AudioEl.src = `song/${songIndex}.mp3`;
    AudioEl.currentTime = 0;
    AudioEl.play();
    if(AudioEl.paused || AudioEl.currentTime<=0){
    document.querySelector("#masterPlay").style.background = "url(pause.svg)";
    document.querySelector("#visualizer").style.opacity = "1";
    maintext.innerText = songs[songIndex-1].songName
}
else{
    AudioEl.pause();
    document.querySelector("#masterPlay").style.background = "url(circle-play-solid-white.svg)";
    document.querySelector("#visualizer").style.opacity = "0";   
}
element.addEventListener('dblclick', ()=>{
    AudioEl.pause();
    document.querySelector("#masterPlay").style.background = "url(circle-play-solid-white.svg)";
    document.querySelector("#visualizer").style.opacity = "0"; 
})
})}
)
previous.addEventListener('click', ()=>{
    if(songIndex == 1){
        songIndex = 8;
    }
    else{
        songIndex -=1;
    }
     AudioEl.src = `song/${songIndex}.mp3`;
    AudioEl.currentTime = 0;
    AudioEl.play();
    document.querySelector("#masterPlay").style.background = "url(pause.svg)";
    document.querySelector("#visualizer").style.opacity = "1";
    makeallplay();
    playbtn[songIndex-1].style.background = "url(blackpause.svg)";
    maintext.innerText = songs[songIndex-1].songName
    
})
next.addEventListener('click', ()=>{
    if(songIndex == 8){
        songIndex = 1;
    }
    else{
        songIndex +=1;
    }
     AudioEl.src = `song/${songIndex}.mp3`;
    AudioEl.currentTime = 0;
    AudioEl.play();
    document.querySelector("#masterPlay").style.background = "url(pause.svg)";
    document.querySelector("#visualizer").style.opacity = "1";
    makeallplay();
    playbtn[songIndex-1].style.background = "url(blackpause.svg)";
    
    maintext.innerText = songs[songIndex-1].songName
})

