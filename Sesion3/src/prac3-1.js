import * as THREE from 'three';
import WEBGL from 'three/examples/jsm/capabilities/WebGL.js';
import { GUI } from 'dat.gui';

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
    camera.position.set(0, 0, 300);

    const geometry = new THREE.BoxGeometry(100, 100, 100);


    const textureLoader = new THREE.TextureLoader(); // The object used to load textures

    const material = new THREE.MeshPhongMaterial({
        map: textureLoader.load("../Texture/textura1.jpg"),
        bumpMap:  textureLoader.load("../Texture/textura2.jpg"),
        bumpScale: 0.2
    });


    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);


    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(0.2, 1, 1); 
    scene.add(light);


    const ambientLight = new THREE.AmbientLight(0x101010);
    scene.add(ambientLight);

    const gui = new GUI();

    const params = {
        bumpScale: 0.2
    };

    gui.add(params, 'bumpScale', 0, 7).onChange((value) => {
        material.bumpScale = value;
    });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }, false);

    
    function animate() {
        requestAnimationFrame(animate);

        cube.rotation.y += 0.01;

        renderer.render(scene, camera);
    }

    animate();

} else {

    document.body.appendChild(WEBGL.getWebGL2ErrorMessage());

}