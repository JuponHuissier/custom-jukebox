const songDropZone = document.getElementById("song-drop-zone");
songDropZone.value = 0;
function ToggleDropZone(){
    //console.log(songDropZone.value)
    if (songDropZone.value == 0){
        songDropZone.style.visibility = 'visible'; 
        songDropZone.value = 1;
    }
    else {
        songDropZone.style.visibility = 'hidden'; 
        songDropZone.value = 0;
    }
}