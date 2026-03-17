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

camera.position.set(0,0,400);

const boxGeometry = new THREE.BoxGeometry(80,80,80);
const boxMaterial = new THREE.MeshBasicMaterial({color:0xff0000});
const cube = new THREE.Mesh(boxGeometry, boxMaterial);

cube.position.x = -150;

scene.add(cube);


const sphereGeometry = new THREE.SphereGeometry(50,32,16);
const sphereMaterial = new THREE.MeshBasicMaterial({color:0x00ff00});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);

sphere.position.x = 150;

scene.add(sphere);



const cylinderGeometry = new THREE.CylinderGeometry(40,40,100,32);
const cylinderMaterial = new THREE.MeshBasicMaterial({color:0x0000ff});
const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);

cylinder.position.x = 0;

scene.add(cylinder);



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