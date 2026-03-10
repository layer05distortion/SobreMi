function ocultar(cadena) {
    const listaDiv = [
        "cSobreMi",
        "cCarrera",
        "cHobbies",
        "cContacto"
    ]

    const listaHtit = [
        "Sobre mi",
        "Mi carrera profesional",
        "Mis pasatiempos",
        "Donde encontrarme?"
    ]
    
    for (let i = 0; i < 4; i++)
        if (cadena == listaDiv[i]) {
            document.getElementById("htit").innerText = listaHtit[i];
            if (cadena == "cSobreMi") {
                document.getElementById(listaDiv[i]).style.display = "flex";
            }
            else {
                document.getElementById(listaDiv[i]).style.display = "inline-block";
            }
        }
        else {
            document.getElementById(listaDiv[i]).style.display = "none";
        }
}

function redi(cadBot) {
    const enlaces = [
        "https://wa.me/528712025631",
        "mailto:negevop_2708@outlook.com",
        "https://www.facebook.com/negev.ov/",
        "https://www.instagram.com/negev_ov/"
    ]

    window.open(enlaces[cadBot]);
}

const mDivs = document.getElementsByClassName("rep");
const mPrevs = document.getElementsByClassName("mPrev");

function pMus(num) {
    mPrevs[num].play();
}

function mSto() {
    for (i = 0; i < mPrevs.length; i++) {
        mPrevs[i].pause();
        mPrevs[i].currentTime = 0;
    }
}

/*
    NUNCA NUNCA NUNCA DEJES UN NUMERO SIN SER DECLARADO
    TIENES QUE PONERLE let O const !!!
    Estuve batallando por tanto tiempo por esa razon...
*/

for (let i = 0; i < mDivs.length; i++) {
    mDivs[i].addEventListener("mouseenter", () => { pMus(i); });
    mDivs[i].addEventListener("mouseleave", mSto);
}

/*
    Tienes que usar el metodo de la flecha () => cuando tengas que 
    crear un addEventListener que invoque un metodo que necesita 
    una variable. 
*/

 