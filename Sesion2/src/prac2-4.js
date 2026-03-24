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

    const textureLoader = new THREE.TextureLoader();

    const earthSystem = new THREE.Object3D();
    scene.add(earthSystem);

    const earthGeometry = new THREE.SphereGeometry(80, 32, 32);

    const earthTexture = textureLoader.load(
        "../textures/mundo.gif",
        () => renderer.render(scene, camera)
    );

    const earthMaterial = new THREE.MeshPhongMaterial({
        map: earthTexture,
        shininess: 5
    });

    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earthSystem.add(earth);

    const atmosphereGeometry = new THREE.SphereGeometry(82, 32, 32);

    const atmosphereMap = textureLoader.load(
        "../textures/atmosfera.gif",
        () => renderer.render(scene, camera)
    );

    const atmosphereMaterial = new THREE.MeshLambertMaterial({
        color: 0xFFFFFF,
        map: atmosphereMap,
        transparent: true
    });

    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    earthSystem.add(atmosphere);

    earthSystem.rotation.z = 0.36;

    const light = new THREE.PointLight(0xffffff, 3, 0);
    light.position.set(-200, 100, 200);
    scene.add(light);

    const ambientLight = new THREE.AmbientLight(0x404040, 1.5);
    scene.add(ambientLight);

    window.addEventListener('resize', () => {

        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.render(scene, camera);

    });

    function animate() {

        requestAnimationFrame(animate);

        earth.rotation.y += 0.005;
        atmosphere.rotation.y += 0.006;

        renderer.render(scene, camera);
    }

    animate();

} else {

    document.body.appendChild(WEBGL.getWebGL2ErrorMessage());

}