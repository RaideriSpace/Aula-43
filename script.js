//------------------------------------------------------
// 1. Jackie + Talismã do Coelho (setTimeout)
//------------------------------------------------------
function talismaCoelho() {
	const out = document.getElementById("output1");
	const jackie = document.getElementById("jackie");

	out.textContent = "Jackie encontrou o Talismã do Coelho...\nPreparando para correr...";

	jackie.style.transform = "translateX(0px)";

	setTimeout(() => {
		out.textContent += "\n💨 Jackie dispara em super velocidade!";
		jackie.style.transform = "translateX(1000px)";
	}, 3000);
}

//------------------------------------------------------
// 2. Encantamento do Tio (setInterval)
//------------------------------------------------------
function encantamentoTio() {
	const out = document.getElementById("output2");
	const circle = document.getElementById("chi-circle");

	out.textContent = "";
	let contador = 0;
	let escala = 1;

	const intervalo = setInterval(() => {
		contador++;
		escala += 0.3;
		circle.style.transform = `scale(${escala})`;

		out.textContent += `Tio: "Aiyaaa! Mais uma coisa!"\n`;

		if (contador === 5) {
			clearInterval(intervalo);
			out.textContent += "✨ Tio: Feitiço completo!";
			circle.style.boxShadow = "0 0 20px #00ffff";
		}
	}, 1000);
}

//------------------------------------------------------
// 3. Ritual de Shendu (setInterval)
//------------------------------------------------------
function ritualShendu() {
	const out = document.getElementById("output3");
	const bar = document.getElementById("energia-bar");

	out.textContent = "Shendu inicia seu retorno...\n";
	let energia = 0;

	const ritual = setInterval(() => {
		energia += 20;
		bar.style.width = energia + "%";
		out.textContent += `Energia sombria: ${energia}%\n`;

		if (energia >= 100) {
			clearInterval(ritual);
			out.textContent += "🔥 Shendu: 'Eu… renasci!' 🔥";
			bar.style.boxShadow = "0 0 15px #ff6600";
		}
	}, 1000);
}


