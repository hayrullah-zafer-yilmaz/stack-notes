<template>
  <DiagramFrame caption="Dört temsil, her adımda bir yetenek ekler. One-hot sözcükleri yalnızca ayırt eder. Sayım vektörü sıklığı, TF-IDF önem ağırlığını ekler; üçü de sözlük boyutunda ve çoğu sıfır olan seyrek vektörlerdir. Öğrenilmiş vektör kısa ve doludur, anlam yakınlığını taşır. Hücreler temsilidir: dolu hücreler sıfır olmayan değerlerdir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vca6-title vca6-desc">
      <title id="vca6-title">One-hot, sayım, TF-IDF ve öğrenilmiş vektör</title>
      <desc id="vca6-desc">Soldan sağa dört kutu oklarla bağlı: one-hot, sayım, TF-IDF, öğrenilmiş vektör. Her kutunun altında küçük hücrelerden bir vektör çizimi vardır. İlk üçünde uzun bir şeritte yalnızca birkaç hücre dolu, altlarında seyrek yazar. Sonuncusunda kısa bir şeridin bütün hücreleri dolu, altında yoğun yazar. En altta her adımın eklediği yetenek yazar.</desc>
      <defs>
        <marker id="vca6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="24" width="150" height="44" rx="6" />
      <text class="t-b" x="91" y="46">One-hot</text>
      <rect class="n" x="196" y="24" width="150" height="44" rx="6" />
      <text class="t-b" x="271" y="46">Sayım</text>
      <rect class="n" x="376" y="24" width="150" height="44" rx="6" />
      <text class="t-b" x="451" y="46">TF-IDF</text>
      <rect class="n-accent" x="556" y="24" width="150" height="44" rx="6" />
      <text class="t-b t-on-accent" x="631" y="46">Öğrenilmiş</text>
      <path class="l" d="M166 46 H192" marker-end="url(#vca6-ah)" />
      <path class="l" d="M346 46 H372" marker-end="url(#vca6-ah)" />
      <path class="l" d="M526 46 H552" marker-end="url(#vca6-ah)" />

      <rect class="n" x="21" y="92" width="14" height="22" />
      <rect class="n" x="35" y="92" width="14" height="22" />
      <rect class="n" x="49" y="92" width="14" height="22" />
      <rect class="n-info" x="63" y="92" width="14" height="22" />
      <rect class="n" x="77" y="92" width="14" height="22" />
      <rect class="n" x="91" y="92" width="14" height="22" />
      <rect class="n" x="105" y="92" width="14" height="22" />
      <rect class="n" x="119" y="92" width="14" height="22" />
      <rect class="n" x="133" y="92" width="14" height="22" />
      <rect class="n" x="147" y="92" width="14" height="22" />
      <text class="t-xs t-mono" x="91" y="130">tek bir 1</text>

      <rect class="n-info" x="201" y="92" width="14" height="22" />
      <rect class="n" x="215" y="92" width="14" height="22" />
      <rect class="n-info" x="229" y="92" width="14" height="22" />
      <rect class="n" x="243" y="92" width="14" height="22" />
      <rect class="n" x="257" y="92" width="14" height="22" />
      <rect class="n-info" x="271" y="92" width="14" height="22" />
      <rect class="n" x="285" y="92" width="14" height="22" />
      <rect class="n" x="299" y="92" width="14" height="22" />
      <rect class="n" x="313" y="92" width="14" height="22" />
      <rect class="n" x="327" y="92" width="14" height="22" />
      <text class="t-xs t-mono" x="271" y="130">tam sayılar: 1, 2, 1</text>

      <rect class="n-info" x="381" y="92" width="14" height="22" />
      <rect class="n" x="395" y="92" width="14" height="22" />
      <rect class="n-tip" x="409" y="92" width="14" height="22" />
      <rect class="n" x="423" y="92" width="14" height="22" />
      <rect class="n" x="437" y="92" width="14" height="22" />
      <rect class="n-info" x="451" y="92" width="14" height="22" />
      <rect class="n" x="465" y="92" width="14" height="22" />
      <rect class="n" x="479" y="92" width="14" height="22" />
      <rect class="n" x="493" y="92" width="14" height="22" />
      <rect class="n" x="507" y="92" width="14" height="22" />
      <text class="t-xs t-mono" x="451" y="130">ondalıklı ağırlıklar</text>

      <rect class="n-accent" x="596" y="92" width="14" height="22" />
      <rect class="n-accent" x="610" y="92" width="14" height="22" />
      <rect class="n-accent" x="624" y="92" width="14" height="22" />
      <rect class="n-accent" x="638" y="92" width="14" height="22" />
      <rect class="n-accent" x="652" y="92" width="14" height="22" />
      <text class="t-xs t-mono" x="631" y="130">hepsi dolu</text>

      <path class="l l-thin" d="M21 150 V158 H521 V150" />
      <text class="t-sm t-b" x="271" y="174">seyrek: sözlük boyutunda, çoğu sıfır</text>
      <path class="l l-thin" d="M566 150 V158 H696 V150" />
      <text class="t-sm t-b" x="631" y="174">yoğun: kısa</text>

      <text class="t-xs t-muted" x="91" y="214">sözcükleri ayırt eder</text>
      <text class="t-xs t-muted" x="271" y="214">+ sıklık</text>
      <text class="t-xs t-muted" x="451" y="214">+ önem ağırlığı</text>
      <text class="t-xs t-muted" x="631" y="214">+ anlam yakınlığı</text>

      <text class="t-xs t-warn" x="271" y="250">ilk üçü: eşanlamlılar ayrı boyutlarda, benzerlik yalnızca ortak sözcükten</text>
    </svg>
  </DiagramFrame>
</template>
