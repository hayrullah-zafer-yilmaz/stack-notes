<template>
  <DiagramFrame caption="Aynı soruyu farklı yetkilerle soran iki kullanıcı. Solda önbellek anahtarı yalnızca sorudan oluşur: finans müdürünün gizli bütçe belgesine dayanan cevabı, aynı soruyu soran stajyere de döner. Sağda anahtar, kullanıcının kiracısından ve gruplarından hesaplanan bir yetki izini de içerir: iki kullanıcı farklı kayıtlara düşer ve stajyerin isteği modele, yani stajyerin yetkisiyle yapılan bir getirmeye gider.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r12m-title r12m-desc">
      <title id="r12m-title">Yetkiye duyarlı önbellek anahtarı</title>
      <desc id="r12m-desc">İki panel vardır. Sol panelde finans müdürü ve stajyer kutularından çıkan iki ok, önbellekteki tek bir kayda gider; stajyerin oku kırmızıdır ve altında stajyerin müdürün cevabını aldığı yazar. Sağ panelde her kullanıcının oku, başında farklı bir yetki izi olan ayrı bir kayda gider; stajyerin kaydı boştur ve istek modele gider.</desc>
      <defs>
        <marker id="r12m-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r12m-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-danger" x="185" y="22">Anahtar: yalnızca soru</text>
      <rect class="n" x="30" y="40" width="140" height="40" rx="8" />
      <text class="t-sm" x="100" y="60">Finans müdürü</text>
      <rect class="n" x="200" y="40" width="140" height="40" rx="8" />
      <text class="t-sm" x="270" y="60">Stajyer</text>

      <rect class="n-ghost" x="30" y="120" width="310" height="90" rx="8" />
      <text class="t-xs t-muted t-start" x="42" y="134">önbellek</text>
      <rect class="n-plain" x="50" y="150" width="270" height="40" rx="6" />
      <text class="t-xs t-mono" x="185" y="170">"zam oranı ne?" → %12 [butce-2027]</text>

      <path class="l" d="M100 80 V146" marker-end="url(#r12m-ah)" />
      <path class="l-danger" d="M270 80 V146" marker-end="url(#r12m-ahd)" />
      <text class="t-xs t-b t-danger" x="185" y="236">stajyer, müdürün gizli cevabını alır</text>

      <path class="l l-thin l-dash" d="M360 20 V240" />

      <text class="t-sm t-b t-tip" x="540" y="22">Anahtar: yetki izi + soru</text>
      <rect class="n" x="390" y="40" width="140" height="40" rx="8" />
      <text class="t-sm" x="460" y="60">Finans müdürü</text>
      <rect class="n" x="550" y="40" width="140" height="40" rx="8" />
      <text class="t-sm" x="620" y="60">Stajyer</text>

      <rect class="n-ghost" x="380" y="120" width="320" height="90" rx="8" />
      <text class="t-xs t-muted t-start" x="392" y="134">önbellek</text>
      <rect class="n-plain" x="390" y="150" width="140" height="44" rx="6" />
      <text class="t-xs t-mono" x="460" y="164">a1f3 | zam oranı</text>
      <text class="t-xs t-mono" x="460" y="182">→ %12</text>
      <rect class="n-plain" x="550" y="150" width="140" height="44" rx="6" />
      <text class="t-xs t-mono" x="620" y="164">9c07 | zam oranı</text>
      <text class="t-xs t-mono" x="620" y="182">→ kayıt yok</text>

      <path class="l" d="M460 80 V146" marker-end="url(#r12m-ah)" />
      <path class="l-tip" d="M620 80 V146" marker-end="url(#r12m-ah)" />
      <text class="t-xs t-b t-tip" x="540" y="236">her yetki kümesi kendi kaydını görür</text>
    </svg>
  </DiagramFrame>
</template>
