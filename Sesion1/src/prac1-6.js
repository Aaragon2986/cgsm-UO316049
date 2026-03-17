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

camera.position.set(0,0,700);


const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(200,200,200);
scene.add(directionalLight);


const boxGeometry = new THREE.BoxGeometry(80,80,80);
const boxMaterial = new THREE.MeshBasicMaterial({color:0xff0000});
const cube = new THREE.Mesh(boxGeometry, boxMaterial);

cube.position.set(-200,200,0);

scene.add(cube);


const cylinderGeometry = new THREE.CylinderGeometry(40,40,100,32);
const cylinderMaterial = new THREE.MeshLambertMaterial({color:0x0000ff});
const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);

cylinder.position.set(-370,200,0);

scene.add(cylinder);


const sphereGeometry = new THREE.SphereGeometry(50,32,16);
const sphereMaterial = new THREE.MeshPhongMaterial({color:0x00ff00});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);

sphere.position.set(250,200,0);

scene.add(sphere);


const houseGeometry = new THREE.BufferGeometry();

const vertices = new Float32Array([
-80,-80,0,
80,-80,0,
80,80,0,
-80,80,0,
0,160,0
]);

const indices = [
0,1,2,
0,2,3,
3,2,4
];

houseGeometry.setIndex(indices);

houseGeometry.setAttribute(
'position',
new THREE.BufferAttribute(vertices,3)
);

const houseMaterial = new THREE.MeshBasicMaterial({color:0xffffff});

const house = new THREE.Mesh(houseGeometry, houseMaterial);

house.position.set(0,0,0);

scene.add(house);


window.addEventListener('resize', () => {

camera.aspect = window.innerWidth / window.innerHeight;
camera.updateProjectionMatrix();

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.render(scene, camera);

}, false);


function animate(){

requestAnimationFrame(animate);

cube.rotation.x += 0.01;
cube.rotation.y += 0.01;

sphere.rotation.y += 0.01;

cylinder.rotation.x += 0.01;

renderer.render(scene, camera);

}

animate();

} else {

document.body.appendChild(WEBGL.getWebGL2ErrorMessage());

}