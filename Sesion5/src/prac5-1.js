window.addEventListener("DOMContentLoaded", () => {

    const url = "http://localhost:60080/Sintelnuevo.mpd";

    const player = dashjs.MediaPlayer().create();

    player.initialize(
        document.querySelector("#player"),
        url,
        true
    );

});