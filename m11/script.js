console.log("Halo! script.js berhasil dijalankan.");

const githubText = document.getElementById("github");

if (githubText) {
  githubText.style.cursor = "pointer";
  githubText.title = "Klik untuk ubah warna";

  githubText.addEventListener("click", () => {
    githubText.style.color =
      githubText.style.color === "blue" ? "yellow" : "blue";
    alert("Halo dari modul GitHub matkul WSOJ!");
  });
}
