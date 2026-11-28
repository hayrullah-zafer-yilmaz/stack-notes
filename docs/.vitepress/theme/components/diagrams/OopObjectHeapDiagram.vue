<template>
  <DiagramFrame caption="Değişkenler nesnelerin kendisini değil, onlara giden referansı tutar. Sınıf nesneleri yönetilen heap'te durur. salon ile ayni aynı nesneyi gösterir; birinin üzerinden yapılan değişiklik ötekinden de görünür. termostat değişkeni null'dır, yani hiçbir nesneyi göstermez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opd2-title opd2-desc">
      <title id="opd2-title">Değişkenler ve yönetilen heap'teki nesneler</title>
      <desc id="opd2-desc">Solda dört değişken var: salon, ayni, yatakOdasi ve termostat. Sağda yönetilen heap bölgesinde iki Termostat nesnesi var. salon ve ayni değişkenlerinden çıkan iki ok Salon nesnesine, yatakOdasi değişkeninden çıkan ok Yatak odası nesnesine gidiyor. termostat değişkeninin değeri null ve hiçbir oka sahip değil.</desc>
      <defs>
        <marker id="opd2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="24" width="220" height="256" rx="8" />
      <text class="t-xs t-muted" x="130" y="44">değişkenler: referans tutar</text>

      <rect class="n" x="40" y="62" width="180" height="40" rx="6" />
      <text class="t-sm t-mono" x="130" y="86">salon</text>
      <rect class="n" x="40" y="118" width="180" height="40" rx="6" />
      <text class="t-sm t-mono" x="130" y="142">ayni</text>
      <rect class="n" x="40" y="174" width="180" height="40" rx="6" />
      <text class="t-sm t-mono" x="130" y="198">yatakOdasi</text>
      <rect class="n-warn" x="40" y="226" width="180" height="40" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="130" y="250">termostat = null</text>

      <rect class="n-ghost" x="330" y="24" width="370" height="256" rx="8" />
      <text class="t-xs t-muted" x="515" y="44">yönetilen heap: nesneler</text>

      <rect class="n-accent" x="380" y="66" width="280" height="76" rx="6" />
      <text class="t-sm t-b t-on-accent" x="520" y="92">Termostat nesnesi</text>
      <text class="t-xs t-mono t-on-accent" x="520" y="118">Oda = Salon, hedef = 23</text>

      <rect class="n-info" x="380" y="172" width="280" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="520" y="198">Termostat nesnesi</text>
      <text class="t-xs t-mono t-on-info" x="520" y="224">Oda = Yatak odası, kapalı</text>

      <path class="l-accent" d="M220 82 C300 82 300 92 376 92" marker-end="url(#opd2-ah)" />
      <path class="l-accent" d="M220 138 C300 138 300 118 376 118" marker-end="url(#opd2-ah)" />
      <path class="l-accent" d="M220 194 C300 194 300 210 376 210" marker-end="url(#opd2-ah)" />
    </svg>
  </DiagramFrame>
</template>
