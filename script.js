function copyMessage() {
    const teks = document.getElementById('pesan').innerText.trim();

navigator.clipboard?.writeText(teks).then(()=>alert('Tersalin✅')).catch(()=>ptompt('Salin manual:', teks));
}

function downloadCard() {
    const html = '<!doctype html>'+document.documentElement.outerHTML;
    const blob = new Blob([html], {type:'text/html'});
    const a = document.createElement('a');
a.href = URL.createObjectURL(blob);
a.download='pesan.html';
document.body.appendChild(a);
a.click();
a.remove();
}