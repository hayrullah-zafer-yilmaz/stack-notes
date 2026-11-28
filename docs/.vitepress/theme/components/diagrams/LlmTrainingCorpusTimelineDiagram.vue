<template>
  <DiagramFrame caption="Açıklaması yayımlanmış bazı büyük ön eğitim veri kümeleri ve yayımlandıkları dönem. Boyutlar her veri kümesinin kendi raporundaki birimle verilmiştir (GB, GiB, TB ya da token), bu yüzden doğrudan karşılaştırılamaz. Vurgulu kutular, token sayısıyla raporlanan 2023 sonrası web veri kümeleridir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lmn10-title lmn10-desc">
      <title id="lmn10-title">Ön eğitim veri kümelerinin zaman çizelgesi</title>
      <desc id="lmn10-desc">2019'dan 2025'e uzanan yatay bir zaman ekseni. Üstte C4 (2019, yaklaşık 750 GB), MassiveText (2021, 10,5 TB) ve Dolma (2024, 3 trilyon token); altta The Pile (2020, 825 GiB, 22 parça), RefinedWeb (2023, 5 trilyon token, 600 milyarı açık) ve FineWeb (2024, 15 trilyon token, Edu alt kümesi 1,3 trilyon) kutuları vardır.</desc>

      <path class="l-axis" d="M60 150 H700" />
      <path class="l l-thin" d="M160 104 L160 146" />
      <circle class="dot-accent" cx="160" cy="150" r="5" />
      <rect class="n" x="88" y="40" width="144" height="64" rx="6" />
      <text class="t-sm t-b" x="160" y="56">C4</text>
      <text class="t-xs t-muted" x="160" y="74">≈ 750 GB metin</text>
      <text class="t-xs t-muted" x="160" y="90">T5 için, İngilizce</text>

      <path class="l l-thin" d="M279 154 L279 196" />
      <circle class="dot-accent" cx="279" cy="150" r="5" />
      <rect class="n" x="207" y="196" width="144" height="64" rx="6" />
      <text class="t-sm t-b" x="279" y="212">The Pile</text>
      <text class="t-xs t-muted" x="279" y="230">825 GiB, 22 parça</text>
      <text class="t-xs t-muted" x="279" y="246">açık, karma kaynak</text>

      <path class="l l-thin" d="M375 104 L375 146" />
      <circle class="dot-accent" cx="375" cy="150" r="5" />
      <rect class="n" x="303" y="40" width="144" height="64" rx="6" />
      <text class="t-sm t-b" x="375" y="56">MassiveText</text>
      <text class="t-xs t-muted" x="375" y="74">10,5 TB, 6 kaynak</text>
      <text class="t-xs t-muted" x="375" y="90">Gopher için</text>

      <path class="l l-thin" d="M522 154 L490 196" />
      <circle class="dot-accent" cx="522" cy="150" r="5" />
      <rect class="n-accent" x="418" y="196" width="144" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="490" y="212">RefinedWeb</text>
      <text class="t-xs t-on-accent" x="490" y="230">5 trilyon token</text>
      <text class="t-xs t-on-accent" x="490" y="246">600 milyar token açık</text>

      <path class="l l-thin" d="M588 104 L588 146" />
      <circle class="dot-accent" cx="588" cy="150" r="5" />
      <rect class="n-accent" x="516" y="40" width="144" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="588" y="56">Dolma</text>
      <text class="t-xs t-on-accent" x="588" y="74">3 trilyon token</text>
      <text class="t-xs t-on-accent" x="588" y="90">açık, 6 kaynak türü</text>

      <path class="l l-thin" d="M628 154 L641 196" />
      <circle class="dot-accent" cx="628" cy="150" r="5" />
      <rect class="n-accent" x="569" y="196" width="144" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="641" y="212">FineWeb</text>
      <text class="t-xs t-on-accent" x="641" y="230">15 trilyon token</text>
      <text class="t-xs t-on-accent" x="641" y="246">Edu: 1,3 trilyon</text>

      <path class="l l-thin" d="M80 146 V154" />
      <text class="t-xs t-muted" x="80" y="170">2019</text>
      <path class="l l-thin" d="M180 146 V154" />
      <text class="t-xs t-muted" x="180" y="170">2020</text>
      <path class="l l-thin" d="M280 146 V154" />
      <text class="t-xs t-muted" x="280" y="134">2021</text>
      <path class="l l-thin" d="M380 146 V154" />
      <text class="t-xs t-muted" x="380" y="170">2022</text>
      <path class="l l-thin" d="M480 146 V154" />
      <text class="t-xs t-muted" x="480" y="170">2023</text>
      <path class="l l-thin" d="M580 146 V154" />
      <text class="t-xs t-muted" x="580" y="170">2024</text>
      <path class="l l-thin" d="M680 146 V154" />
      <text class="t-xs t-muted" x="680" y="170">2025</text>
    </svg>
  </DiagramFrame>
</template>
