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
        0.1,
        4000
    );

    camera.position.set(0, 0, 5);

    const textureLoader = new THREE.TextureLoader();

    const clock = new THREE.Clock();

    const earthSystem = new THREE.Object3D();
    scene.add(earthSystem);

    const earthGeometry = new THREE.SphereGeometry(1, 32, 32);

    const earthTexture = textureLoader.load(
        "../textures/mundo.gif",
        () => renderer.render(scene, camera)
    );

    const earthMaterial = new THREE.MeshPhongMaterial({
        map: earthTexture,
        shininess: 5
    });

    const earthGlobe = new THREE.Mesh(earthGeometry, earthMaterial);
    earthSystem.add(earthGlobe);

    const atmosphereGeometry = new THREE.SphereGeometry(1.02, 32, 32);

    const atmosphereTexture = textureLoader.load(
        "../textures/atmosfera.gif",
        () => renderer.render(scene, camera)
    );

    const atmosphereMaterial = new THREE.MeshLambertMaterial({
        color: 0xFFFFFF,
        map: atmosphereTexture,
        transparent: true,
        opacity: 0.5
    });

    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    earthSystem.add(atmosphere);

    earthSystem.rotation.z = 0.36;

    const moonGeometry = new THREE.SphereGeometry(0.27, 32, 32);

    const moonTexture = textureLoader.load(
        "../textures/luna.gif",
        () => renderer.render(scene, camera)
    );

    const moonMaterial = new THREE.MeshLambertMaterial({
        map: moonTexture,
        color: 0x888888
    });

    const moon = new THREE.Mesh(moonGeometry, moonMaterial);

    const distance = 3;

    moon.position.set(
        Math.sqrt(distance / 2),
        0,
        -Math.sqrt(distance / 2)
    );

    moon.rotation.y = Math.PI;

    const moonGroup = new THREE.Object3D();
    moonGroup.add(moon);
    moonGroup.rotation.x = 0.089;

    earthSystem.add(moonGroup);

    const light = new THREE.PointLight(0xffffff, 3, 0);
    light.position.set(-5, 3, 5);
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

        const delta = clock.getDelta();

        const rotation = (delta * Math.PI * 2) / 24;

        earthGlobe.rotation.y += rotation;
        atmosphere.rotation.y += rotation * 0.95;

        const moonRotation = (delta * Math.PI * 2) / 28;
        moonGroup.rotation.y += moonRotation;

        renderer.render(scene, camera);
    }

    animate();

} else {

    document.body.appendChild(WEBGL.getWebGL2ErrorMessage());

}