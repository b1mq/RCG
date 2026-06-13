const content = document.getElementById("content")
for (let i = 0; i < 10; i++) {
    const box = document.createElement("box");
    box.classList("box");
    box.id = 'color-box-${i}';
    content.appendChild(box);
}