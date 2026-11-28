const TOTAL_VAGA_LUMES = 30;

for (let i = 0; i < TOTAL_VAGA_LUMES; i++) {
    const vagaLume = document.createElement("div");
    
    vagaLume.classList.add("vaga-lume");

    vagaLume.style.left = Math.random() * 100 + "vw";
    vagaLume.style.top = Math.random() * 100 + "vh";
    vagaLume.style.animationDelay = Math.random() * 3 + "s";

    document.body.appendChild(vagaLume);
}

