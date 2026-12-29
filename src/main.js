import kaplay from "kaplay";
// import "kaplay/global"; // uncomment if you want to use without the k. prefix

const k = kaplay({
    width: 144,
    height:256,
    scale:2,
});
k.loadRoot("./");
k.setGravity(100);


let speed = 60;
let speedIncrement = 2;
const minY = 20;
const maxY = 215;
let isRunning = true;
let score = 0;

const bg1 = k.add([
   k.rect(144, 256), 
   k.color(12, 16, 36),
   k.pos(0, 0),
]);

const bg2 = k.add([
   k.rect(144, 256), 
   k.color(18, 22, 48),
   k.pos(144, 0),
]);

const g1 = k.add([
   k.rect(144, 26),
   k.color(85, 90, 110),
   k.pos(0, 230),
   k.body({ isStatic: true}),
   k.z(2),
   k.area(),
   "OOF"
])

const g2 = k.add([
   k.rect(144, 26),
   k.color(75, 80, 100),
   k.pos(144, 230),
   k.body({ isStatic: true}),
   k.z(2),
   k.area(),
   "OOF"
])