import * as THREE from 'three';
import WEBGL from 'three/examples/jsm/capabilities/WebGL.js';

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

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(
        "../textures/crate.gif",
        () => {
            renderer.render(scene, camera);
        }
    );

    const material = new THREE.MeshBasicMaterial({
        map: texture
    });

    const box = new THREE.Mesh(geometry, material);

    box.rotation.set(Math.PI / 5, Math.PI / 5, 0);

    scene.add(box);

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.render(scene, camera);
    });

    function animate() {
        requestAnimationFrame(animate);

        box.rotation.x += 0.01;
        box.rotation.y += 0.01;

        renderer.render(scene, camera);
    }

    animate();

} else {

    document.body.appendChild(WEBGL.getWebGL2ErrorMessage());

}