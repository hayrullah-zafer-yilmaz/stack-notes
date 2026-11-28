<template>
  <DiagramFrame caption="Kanarya token'ı ile sızıntı tespiti. Uygulama her dağıtımda rastgele bir işaret üretip sistem prompt'unun içine koyar. Bu işaret normal bir cevapta asla geçmez; modelin cevabında görünüyorsa prompt dışarı kopyalanıyor demektir. Kanarya sızıntıyı önlemez, yalnızca fark etmenizi sağlar ve başka sözcüklerle anlatılan bir sızıntıyı yakalamaz.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="peh5-title peh5-desc">
      <title id="peh5-title">Kanarya token'ı ile prompt sızıntısını fark etmek</title>
      <desc id="peh5-desc">Soldan sağa dört adım: kanarya üretilir, sistem prompt'una eklenir, model cevap verir, çıktı denetimi cevapta kanaryayı arar. Denetimden iki yol çıkar: kanarya varsa cevap engellenir ve uyarı üretilir, yoksa cevap kullanıcıya gönderilir. Solda alttaki not, kanaryanın başka sözcüklerle yapılan sızıntıyı yakalayamadığını söyler.</desc>
      <defs>
        <marker id="peh5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="150" height="60" rx="6" />
      <text class="t-sm t-b" x="95" y="50">Kanarya üret</text>
      <text class="t-xs t-mono" x="95" y="72">KNR-a981cb13...</text>

      <path class="l" d="M170 60 H198" marker-end="url(#peh5-ah)" />

      <rect class="n" x="200" y="30" width="150" height="60" rx="6" />
      <text class="t-sm t-b" x="275" y="50">Prompt'a ekle</text>
      <text class="t-xs" x="275" y="72">sistem prompt'unun başı</text>

      <path class="l" d="M350 60 H378" marker-end="url(#peh5-ah)" />

      <rect class="n" x="380" y="30" width="150" height="60" rx="6" />
      <text class="t-sm t-b" x="455" y="50">Model</text>
      <text class="t-xs" x="455" y="72">cevabı üretir</text>

      <path class="l" d="M530 60 H558" marker-end="url(#peh5-ah)" />

      <rect class="n-accent" x="560" y="30" width="140" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="630" y="50">Çıktı denetimi</text>
      <text class="t-xs t-on-accent" x="630" y="72">kanarya geçiyor mu?</text>

      <path class="l" d="M630 90 V114 H455 V146" marker-end="url(#peh5-ah)" />
      <path class="l" d="M630 90 V146" marker-end="url(#peh5-ah)" />
      <text class="t-xs t-muted" x="540" y="104">evet</text>
      <text class="t-xs t-muted t-start" x="638" y="130">hayır</text>

      <rect class="n-danger" x="380" y="150" width="150" height="60" rx="6" />
      <text class="t-sm t-b t-on-danger" x="455" y="170">Engelle</text>
      <text class="t-xs t-on-danger" x="455" y="192">uyarı üret, günlüğe yaz</text>

      <rect class="n-tip" x="560" y="150" width="140" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="630" y="170">Gönder</text>
      <text class="t-xs t-on-tip" x="630" y="192">cevap kullanıcıya</text>

      <rect class="n-warn" x="20" y="150" width="330" height="60" rx="6" />
      <text class="t-sm t-b t-on-warn" x="185" y="170">Sınır</text>
      <text class="t-xs t-on-warn" x="185" y="192">Başka sözcüklerle anlatılan sızıntıyı yakalamaz.</text>
    </svg>
  </DiagramFrame>
</template>
