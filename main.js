document.addEventListener('DOMContentLoaded', function() {
    const tombolUbah = document.createElement('button');
    tombolUbah.textContent = 'Ubah Teks';
    document.body.appendChild(tombolUbah);
    const paragraf = document.querySelector('p');
    
    tombolUbah.addEventListener('click', function() {
        paragraf.textContent = 'Teks laporan telah diubah!';
    });