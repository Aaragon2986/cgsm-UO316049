import * as THREE from 'three';
import WEBGL from 'three/examples/jsm/capabilities/WebGL.js';
import { ColladaLoader } from 'three/examples/jsm/loaders/ColladaLoader.js';

const vertexShader = require('../shaders/vertex.glsl');
const fragmentShader = require('../shaders/fragment.glsl');

if (WEBGL.isWebGL2Available()) {

    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth/window.innerHeight, 0.1, 4000);
    camera.position.set(0, 0, 8);

    const textureLoader = new THREE.TextureLoader();
    const clock = new THREE.Clock();

    const earthSystem = new THREE.Object3D();
    scene.add(earthSystem);


    const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1, 32, 32),
        new THREE.MeshPhongMaterial({
            map: textureLoader.load("../textures/mundo.gif")
        })
    );

    const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.02, 32, 32),
        new THREE.MeshLambertMaterial({
            map: textureLoader.load("../textures/atmosfera.gif"),
            transparent: true,
            opacity: 0.5,
            color: 0xffffff
        })
    );

    earthSystem.add(earth);
    earthSystem.add(atmosphere);
    earthSystem.rotation.z = 0.36;

    const moon = new THREE.Mesh(
        new THREE.SphereGeometry(0.27, 32, 32),
        new THREE.MeshLambertMaterial({
            map: textureLoader.load("../textures/luna.gif"),
            color: 0x888888
        })
    );

    const moonGroup = new THREE.Object3D();
    moon.position.set(Math.sqrt(3/2), 0, -Math.sqrt(3/2));
    moon.rotation.y = Math.PI;

    moonGroup.add(moon);
    moonGroup.rotation.x = 0.089;
    earthSystem.add(moonGroup);

    const issGroup = new THREE.Object3D();
    earthSystem.add(issGroup);

    const modelUrl = "../models/iss.dae";
    let iss;

    const loadingManager = new THREE.LoadingManager(() => {

        issGroup.add(iss);
        console.log('Model loaded');

    });

    const loader = new ColladaLoader(loadingManager);

    loader.load(modelUrl, (collada) => {

        iss = collada.scene;

       iss.scale.set(0.002, 0.002, 0.002);


        iss.rotation.set(Math.PI / 5, Math.PI / 5,0);

      
        iss.position.set(2.5, 0, 0);

        iss.updateMatrix();

    });

    const uniforms = {
        fogDensity: { value: 0 },
        fogColor: { value: new THREE.Vector3(0,0,0) },
        time: { value: 1.0 },
        uvScale: { value: new THREE.Vector2(3.0, 1.0) },
        texture1: { value: textureLoader.load("../textures/ruido.gif") },
        texture2: { value: textureLoader.load("../textures/sol.gif") }
    };

    uniforms.texture1.value.wrapS = uniforms.texture1.value.wrapT = THREE.RepeatWrapping;
    uniforms.texture2.value.wrapS = uniforms.texture2.value.wrapT = THREE.RepeatWrapping;

    const sun = new THREE.Mesh(
        new THREE.SphereGeometry(5, 64, 64),
        new THREE.ShaderMaterial({
            uniforms,
            vertexShader,
            fragmentShader
        })
    );

    const light = new THREE.PointLight(0xffffff, 3, 0);
    light.position.set(-5, 3, 5);

    sun.position.copy(light.position);

    scene.add(light);
    scene.add(sun);

    scene.add(new THREE.AmbientLight(0x404040, 1.5));

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth/window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animate() {

        requestAnimationFrame(animate);

        const delta = clock.getDelta();

        const earthRot = (delta * Math.PI * 2) / 24;
        earth.rotation.y += earthRot;
        atmosphere.rotation.y += earthRot * 0.95;

        const moonRot = (delta * Math.PI * 2) / 28;
        moonGroup.rotation.y += moonRot;

        issGroup.rotation.y += delta * 0.5;

        uniforms["time"].value += 0.2 * delta;

        renderer.render(scene, camera);
    }

    animate();

} else {

    document.body.appendChild(WEBGL.getWebGL2ErrorMessage());

}