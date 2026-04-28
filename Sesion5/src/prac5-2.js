let video, imageContext, texture, wall, player;

function init() {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        1,
        2000
    );
    camera.position.z = 500;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    renderer.domElement.style.position = "fixed";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";

    document.body.appendChild(renderer.domElement);

    video = document.getElementById('video');

    const image = document.createElement('canvas');
    image.width = 480; 
    image.height = 204;

    imageContext = image.getContext('2d');
    imageContext.fillStyle = '#000000';
    imageContext.fillRect(0, 0, image.width, image.height);

    texture = new THREE.Texture(image);

    const material = new THREE.MeshBasicMaterial({
        map: texture
    });

    wall = new THREE.Mesh(
        new THREE.PlaneGeometry(image.width, image.height),
        material
    );

    scene.add(wall);

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animate() {
        requestAnimationFrame(animate);

        if (video.readyState >= video.HAVE_CURRENT_DATA) {
            imageContext.drawImage(video, 0, 0);
            texture.needsUpdate = true;
        }

        wall.rotation.y += 0.01;

        renderer.render(scene, camera);
    }

    animate();
}

const startButton = document.getElementById('startButton');

startButton.addEventListener('click', () => {

    const overlay = document.getElementById('overlay');
    if (overlay) overlay.remove();

    video = document.getElementById('video');

    const url = "http://localhost:60080/Sintelnuevo.mpd";

    player = dashjs.MediaPlayer().create();
    player.initialize(video, url, true);

    video.muted = false;

    let started = false;

    video.addEventListener("playing", () => {
        if (!started) {
            started = true;
            init();
        }
    });

});