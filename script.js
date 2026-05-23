const text = "Feliz Cumpleaños, Mi Niña ❤️";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing-text").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 120);
    }
}

window.onload = () => {
    typing();
};

const mainImage = document.getElementById("mainImage");
const paperMessage = document.getElementById("paperMessage");
const normalImg = "imagenes/MiBebeSentada.png";
const paperImg = "imagenes/MiChicaLeyendo.png";

const giftBox = document.getElementById("giftBox");
const adventureBtn = document.getElementById("adventureBtn");
const balloonScene = document.getElementById("balloonScene");
const heroSection = document.getElementById("heroSection");

adventureBtn.addEventListener("click", () => {
    giftBox.classList.add("open");

    setTimeout(() => {
        heroSection.style.display = "none";
        balloonScene.classList.remove("hidden");
    }, 1800);
});

const balloons = document.querySelectorAll(".balloon");

let activeBalloon = null;

//  MENSAJES SEPARADOS
const messages = {
    Globo1: `
     <h3>  ¡Felices 20 años, mi amor!💖 </h3>
        Feliz cumple mi amor, este dia es muy importante para mí 
        porque aunque no tuve el placer de conocerte desde pequeña
        verte crecer, reir y llorar agradezco que me permitas acompañarte 
        en tu presente y espero que me permitas hacerlo en tu futuro y 
        que formemos una familia. Quiero despertar contigo cada mañana de mi vida.<br><br>
        <img src="imagenes/MiBebedeBebe.jpeg" class="inside-photo">
    `,


    Globo2: `
       <h3>La niña de mis ojos ✨</h3>
        Si tuviera que describirte, diría que eres la combinación perfecta de dulzura, fuerza y alegría. 
        Me encanta tu sonrisa, la forma en que ves la vida y la increíble capacidad que tienes para salir adelante ante cualquier reto. 
        Eres arte ante mis ojos, hermosa por fuera pero muchísimo más hermosa por dentro.❤️<br><br>
        <img src="imagenes/EllaSolita.jpg" class="inside-photo">
    `,
    Globo3: `
       <h3>Nuestro Comienzo 👩🏾‍❤️‍💋‍👨🏻</h3>
        Aún recuerdo cómo empezó nuestra historia y no puedo evitar sonreír, fue tan única 
        e inesperadada pero a la vez es lo más hermoso que he vivido. 
        Quiero agradecerte desde el fondo de mi corazón por abrirme las puertas de tu vida y sobre todo, por darme el honor y el privilegio de ser tu novio. 
        Cuidar de ti y hacerte feliz es mi parte favorita de cada día.<br><br>
        <img src="imagenes/MiBebeCorriendo.png" class="inside-photo">
    `,
    Globo4: `
       <h3>Nuestras Aventuras y Nuestra Familia 🐕👩🏾‍❤️‍💋‍👨🏻 </h3>
        Hemos compartido momentos inolvidables, risas infinitas, lagrimas y retos que nos han hecho más fuertes. 
        Pero sin duda alguna, la aventura más hermosa y el regalo más grande que me has regalado es el tener una familia
        contigo, aún recuerdo tus lagrimas de felicidad cuando conociste a nuestra hija y la madre tan increible que eres
        Tú y esa negra uapa son mi mayor regalo, son mi tesoro. 
        Verte en tu faceta de mamá me enamora mil veces más de ti.<br><br>
        <img src="imagenes/TrioPoderoso.jpg" class="inside-photo">
    `,
    Globo5: `
       <h3>Nuestro Futuro Juntos 👵💖👴</h3>
        Cuando miro al futuro, te veo en él. Sueño con seguir creciendo a tu lado, tomados de la mano, construyendo nuestro hogar y viendo crecer a nuestra pequeña y por supuesto luego crear otra jijiji. 
        Te prometo amor, respeto y mi apoyo incondicional en cada meta que te propongas. 
        ¡Por muchísimos años más construyendo sueños juntos!<br><br>
        <img src="imagenes/Juntitos.jpg" class="inside-photo">
    `,
    Globo6: `
        <h3>Nuestro Tiempo Juntos ⏳</h3>
        <p>Cada segundo a tu lado ha valido la pena. Desde aquel 31 de marzo de 2023, hemos compartido:</p>
        <div id="counter-display" style="font-weight: bold; font-size: 16px; color: #ff4d6d; margin: 10px 0;"></div>
        <p>Y este amor no para de crecer jajajaja es un amor que no se para. ❤️</p>
        <img src="imagenes/UnaMas.jpg" class="inside-photo">
    `
};


function resetState() {
    mainImage.src = normalImg;
    paperMessage.classList.remove("show");
    setTimeout(() => {
        paperMessage.classList.add("hidden");
    }, 300);
    mainImage.classList.remove("dimmed");
    balloons.forEach(balloon => {
        balloon.classList.remove("active");
        balloon.style.opacity = "1";
    });
    activeBalloon = null;
}


balloons.forEach(balloon => {
    balloon.addEventListener("click", (e) => {
        e.stopPropagation();
        if (activeBalloon) {
            resetState();
        }
        activeBalloon = balloon;
        balloon.classList.add("active");
        balloon.style.opacity = "0";
        setTimeout(() => {
            mainImage.src = paperImg;
            paperMessage.innerHTML = messages[balloon.id] || "Sin mensaje";
            paperMessage.classList.remove("hidden");
            setTimeout(() => {
                paperMessage.classList.add("show");
            }, 10);
            mainImage.classList.add("dimmed");
        }, 800);
    });
});


document.addEventListener("click", (e) => {
    if (!activeBalloon) return;
    if (paperMessage.contains(e.target)) return;
    if (e.target.closest(".balloon")) return;
    resetState();
});


paperMessage.addEventListener("click", (e) => {
    e.stopPropagation();
});



function updateCounter() {
    const counterDisplay = document.getElementById("counter-display");
    if (!counterDisplay) return;
    const startDate = new Date("2023-03-31T00:00:00");
    const now = new Date();
    let diffInMs = now - startDate;

    const msInSecond = 1000;
    const msInMinute = msInSecond * 60;
    const msInHour = msInMinute * 60;
    const msInDay = msInHour * 24;
    
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    
    if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += prevMonth;
    }
    
    if (months < 0) {
        years--;
        months += 12;
    }
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    counterDisplay.innerHTML = `
        ${years} Años, ${months} Meses, ${days} Días<br>
        ${hours} Horas, ${minutes} Minutos y ${seconds} Segundos
    `;
}
setInterval(updateCounter, 1000);