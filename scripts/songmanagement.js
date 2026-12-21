function ToggleSongOption(songID) {
    const optionsbar = document.getElementById(songID + "_options");

    optionsbar.classList.toggle("visible");
}