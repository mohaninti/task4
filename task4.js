function changeColor(){

var colors = [
"#0f172a",
"#1e293b",
"#334155",
"#111827",
"#1f2937",
"#374151"
];

var random = Math.floor(Math.random()*colors.length);

document.body.style.backgroundColor = colors[random];

}