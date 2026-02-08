const form = document.getElementById('form');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const activityValue = parseFloat(document.getElementById('activity').value);
    const activityText = document.getElementById('activity').options[document.getElementById('activity').selectedIndex].text;

    const bmi = (weight / (height * height)).toFixed(2);
    document.getElementById('bmi-value').textContent = bmi.replace('.', ',');

    let status = "";
    const feedbackMsg = document.getElementById('feedback-message');
    const mapsLink = document.getElementById('maps-link');

    if (bmi < 18.5) status = "Abaixo do peso";
    else if (bmi <= 24.9) status = "Peso normal";
    else if (bmi <= 29.9) status = "Sobrepeso";
    else status = "Obesidade";

    document.getElementById('description').textContent = status;

    if (bmi >= 18.5 && bmi <= 24.9) {
        feedbackMsg.innerHTML = '<span class="congrats">🥳 Parabéns! Seus índices estão excelentes. Continue assim!</span>';
        mapsLink.classList.add('hidden');
    } else {
        feedbackMsg.innerHTML = '<span class="warning">⚠️ Atenção: Seus resultados sugerem necessidade de cuidado.</span>';
        mapsLink.href = "https://www.google.com/maps/search/nutricionista+perto+de+mim";
        mapsLink.classList.remove('hidden');
    }

    const ideal = (22 * (height * height)).toFixed(1);
    document.getElementById('ideal-value').textContent = `${ideal.replace('.', ',')}kg`;

    let tmb = (gender === 'male')
        ? 66.5 + (13.75 * weight) + (5.003 * (height * 100)) - (6.75 * age)
        : 655.1 + (9.563 * weight) + (1.85 * (height * 100)) - (4.676 * age);

    document.getElementById('get-value').textContent = Math.round(tmb * activityValue);
    document.getElementById('activity-text').textContent = activityText;

    document.getElementById('img-container').classList.add('slide-away');

    setTimeout(() => {
        document.getElementById('calculator').classList.add('hidden');
        document.getElementById('results-wrapper').classList.remove('hidden');
    }, 450);
});

function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Relatório Corporal Pro", 20, 20);
    doc.setFontSize(12);
    doc.text(`IMC: ${document.getElementById('bmi-value').textContent} (${document.getElementById('description').textContent})`, 20, 40);
    doc.text(`GET/VET: ${document.getElementById('get-value').textContent} Kcal/dia`, 20, 50);
    doc.text(`Meta de Peso: ${document.getElementById('ideal-value').textContent}`, 20, 60);
    doc.save("meu-resultado-corporal.pdf");
}

function resetPage() {
    window.location.reload();
}