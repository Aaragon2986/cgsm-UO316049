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


camera.position.set(0,0,500);


const houseGeometry = new THREE.BufferGeometry();

const vertices = new Float32Array([
-100,-100,0,   
100,-100,0,    
100,100,0,     
-100,100,0,    
0,200,0        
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

const houseMaterial = new THREE.MeshBasicMaterial({
color:0xffffff,
side: THREE.DoubleSide
});

const house = new THREE.Mesh(houseGeometry, houseMaterial);


house.position.set(0,0,0);

scene.add(house);



window.addEventListener('resize', () => {

camera.aspect = window.innerWidth / window.innerHeight;
camera.updateProjectionMatrix();

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.render(scene, camera);

}, false);


renderer.render(scene, camera);

} else {

document.body.appendChild(WEBGL.getWebGL2ErrorMessage());

}