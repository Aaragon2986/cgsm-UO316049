import * as THREE from 'three';
import WEBGL from 'three/examples/jsm/capabilities/WebGL.js';
import { FirstPersonControls } from 'three/examples/jsm/controls/FirstPersonControls.js';

if (WEBGL.isWebGL2Available()) {

    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        1,
        4000
    );

    camera.position.set(0, 30, 200);

    const listener = new THREE.AudioListener();
    camera.add(listener);

    const rayCaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let intersectedObject = null;

    const movements = [
         new THREE.Vector3(0, 0, 1),   // Forward
         new THREE.Vector3(1, 0, 1),   // Forward-left
         new THREE.Vector3(1, 0, 0),   // Left
         new THREE.Vector3(1, 0, -1),  // Backward-left
         new THREE.Vector3(0, 0, -1),  // Backward
         new THREE.Vector3(-1, 0, -1), // Backward-right
         new THREE.Vector3(-1, 0, 0),  // Right
         new THREE.Vector3(-1, 0, 1)   // Forward-right
    ];

    document.body.addEventListener('mousemove', (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }, false);

    const helper = new THREE.GridHelper(800, 40, 0x444444, 0x444444);
    helper.position.y = 0.1;
    scene.add(helper);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(0, 0.5, 100);
    scene.add(light);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xf0f0f0, 0.6);
    hemiLight.position.set(0, 500, 0);
    scene.add(hemiLight);

    const textureLoader = new THREE.TextureLoader();

    const texturaBase = textureLoader.load("../Texture/textura1.jpg");
    const texturaEspecial = textureLoader.load("../Texture/textura3.jpg");
    const texturaBump = textureLoader.load("../Texture/textura4.jpg");

    const texturaOn = textureLoader.load("../Texture/textura5.jpg");
    const texturaOff = textureLoader.load("../Texture/textura6.jpg");

    const specialFaceMaterial = new THREE.MeshPhongMaterial({
        map: texturaEspecial,
        bumpMap: texturaBump,
        bumpScale: 1
    });

    const regularFaceMaterial = new THREE.MeshPhongMaterial({
        map: texturaBase
    });

    const materials = [
        specialFaceMaterial,
        regularFaceMaterial,
        regularFaceMaterial,
        regularFaceMaterial,
        regularFaceMaterial,
        regularFaceMaterial
    ];

    const geometry = new THREE.BoxGeometry(50, 50, 50);

    const cube1 = new THREE.Mesh(geometry, materials);
    cube1.position.set(-150, 25, 0);
    cube1.name = "cubo1";
    scene.add(cube1);

    const cube2 = new THREE.Mesh(geometry, materials);
    cube2.position.set(150, 25, 0);
    cube2.rotation.y = Math.PI;
    cube2.name = "cubo2";
    scene.add(cube2);

    const controls = new FirstPersonControls(camera, renderer.domElement);
    controls.movementSpeed = 70;
    controls.lookSpeed = 0.05;
    controls.noFly = false;
    controls.lookVertical = false;

    const clock = new THREE.Clock();

    const audioLoader = new THREE.AudioLoader();

    const sound1 = new THREE.PositionalAudio(listener);
    audioLoader.load('../Sounds/sound1.ogg', (buffer) => {
        sound1.setBuffer(buffer);
        sound1.setRefDistance(20);
        sound1.setLoop(true);
        sound1.setRolloffFactor(1);
        //sound.play(); // Modern browsers do not allow sound to start without user interaction
    });
    cube1.add(sound1);

    const sound2 = new THREE.PositionalAudio(listener);
    audioLoader.load('../Sounds/dog.ogg', (buffer) => {
        sound2.setBuffer(buffer);
        sound2.setRefDistance(20);
        sound2.setLoop(true);
        sound2.setRolloffFactor(1);
        //sound.play(); // Modern browsers do not allow sound to start without user interaction
    });
    cube2.add(sound2);

    document.body.addEventListener( 'keydown', ( event ) => {

        // Space key code
        const spaceKeyCode = "Space";

        // Space pressed and intersected object
        if ( event.code == spaceKeyCode && intersectedObject ) {

            let sound;
            let box;

            if (intersectedObject.name === "cubo1") {
                sound = sound1;
                box = cube1;
            } else if (intersectedObject.name === "cubo2") {
                sound = sound2;
                box = cube2;
            }

            if (!sound) return;

            if ( sound.isPlaying === true )
                sound.pause();
            else
                sound.play();

            // The first face is the one with the button
            if (sound.isPlaying)
                box.material[ 0 ] = new THREE.MeshPhongMaterial({ map: texturaOn });
            else
                box.material[ 0 ] = new THREE.MeshPhongMaterial({ map: texturaOff });

            box.material.needsUpdate = true;
        }
    }, false );

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animate() {
        requestAnimationFrame(animate);

        var delta = clock.getDelta();
        controls.update( delta );

        let COLLISION = false;
        let collisions;
        const distance = 20; // Maximum distance of a collision

        for (let i = 0; i < movements.length; i++) {

            const direction = movements[i].clone().applyQuaternion(camera.quaternion).normalize();

            rayCaster.set( camera.position, direction );
            collisions = rayCaster.intersectObjects( scene.children );

            if ( collisions.length > 0 && collisions[0].distance <= distance ) {
                COLLISION = true;
                break;
            }
        }

        if ( COLLISION ) {
            controls.update( -delta );
        }

        rayCaster.setFromCamera(mouse, camera);
        // Look for all the intersected objects
        const intersects = rayCaster.intersectObjects([cube1, cube2]);
        if (intersects.length > 0) {
            // Sorted by Z (close to the camera)
            if (intersectedObject != intersects[0].object) {

                intersectedObject = intersects[0].object;
                console.log('New intersected object: ' + intersectedObject.name);
            }

        } else {
            intersectedObject = null;
        }

        renderer.render(scene, camera);
    }

    animate();

} else {
    document.body.appendChild(WEBGL.getWebGL2ErrorMessage());
}