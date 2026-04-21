const surenJuz30 = [
  "An-Naba",
  "An-Nazi'at",
  "Abasa",
  "At-Takwir",
  "Al-Infitar",
  "Al-Mutaffifin",
  "Al-Inshiqaq",
  "Al-Buruj",
  "At-Tariq",
  "Al-A'la",
  "Al-Ghashiyah",
  "Al-Fajr",
  "Al-Balad",
  "Ash-Shams",
  "Al-Layl",
  "Ad-Duha",
  "Ash-Sharh",
  "At-Tin",
  "Al-Alaq",
  "Al-Qadr",
  "Al-Bayyinah",
  "Az-Zalzalah",
  "Al-Adiyat",
  "Al-Qari'ah",
  "At-Takathur",
  "Al-Asr",
  "Al-Humazah",
  "Al-Fil",
  "Quraysh",
  "Al-Ma'un",
  "Al-Kawthar",
  "Al-Kafirun",
  "An-Nasr",
  "Al-Masad",
  "Al-Ikhlas",
  "Al-Falaq",
  "An-Nas"
];

function generateSurahs() {
  const output = document.getElementById("output");
  const prayer = document.getElementById("prayerInput").value.trim();

  if (!prayer) {
    output.innerHTML = `
      <div class="surah-card">
        <div class="surah-name">Bitte ein Gebet eingeben.</div>
      </div>
    `;
    return;
  }

  const index1 = Math.floor(Math.random() * surenJuz30.length);

  let index2;
  do {
    index2 = Math.floor(Math.random() * surenJuz30.length);
  } while (index1 === index2);

  const surah1 = surenJuz30[index1];
  const surah2 = surenJuz30[index2];

  output.innerHTML = `
    <div class="output-title">Suren für ${prayer}</div>

    <div class="surah-card">
      <div class="surah-number">Sure 1</div>
      <div class="surah-name">${surah1}</div>
    </div>

    <div class="surah-card">
      <div class="surah-number">Sure 2</div>
      <div class="surah-name">${surah2}</div>
    </div>
  `;
}