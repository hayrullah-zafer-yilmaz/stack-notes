<template>
  <DiagramFrame caption="Gömme vektörleri, “anlamca benzer mi?” sorusunu “konumları yakın mı?” sorusuna çevirir. Arama, kümeleme, sınıflandırma, öneri ve RAG aynı iki adımı kullanır: verileri bir kez vektöre çevirip saklamak, sonra bir sorguya en yakın vektörleri bulmak.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca3-title vca3-desc">
      <title id="vca3-title">Gömme vektörlerinin kullanım alanları</title>
      <desc id="vca3-desc">Ortada gömme vektörleri yazan bir kutu ve altında yakın olanları bul notu. Kutudan beş kutuya çizgiler gider: anlamsal arama, kümeleme, sınıflandırma, öneri ve RAG. Her kutunun altında kısa bir açıklama vardır.</desc>

      <rect class="n-accent" x="250" y="118" width="220" height="64" rx="8" />
      <text class="t-b t-on-accent" x="360" y="140">Gömme vektörleri</text>
      <text class="t-xs t-on-accent" x="360" y="162">"yakın olanları bul"</text>

      <path class="l" d="M300 118 L160 66" />
      <path class="l" d="M420 118 L560 66" />
      <path class="l" d="M250 150 L210 150" />
      <path class="l" d="M470 150 L510 150" />
      <path class="l" d="M360 182 V218" />

      <rect class="n-info" x="40" y="22" width="230" height="44" rx="6" />
      <text class="t-sm t-b t-on-info" x="155" y="38">Anlamsal arama</text>
      <text class="t-xs t-on-info" x="155" y="55">soruya anlamca yakın belgeler</text>

      <rect class="n-info" x="450" y="22" width="230" height="44" rx="6" />
      <text class="t-sm t-b t-on-info" x="565" y="38">Kümeleme</text>
      <text class="t-xs t-on-info" x="565" y="55">yakın yorumları konu gruplarına ayır</text>

      <rect class="n-info" x="10" y="128" width="200" height="44" rx="6" />
      <text class="t-sm t-b t-on-info" x="110" y="144">Sınıflandırma</text>
      <text class="t-xs t-on-info" x="110" y="161">en yakın örneklerin etiketi</text>

      <rect class="n-info" x="510" y="128" width="200" height="44" rx="6" />
      <text class="t-sm t-b t-on-info" x="610" y="144">Öneri</text>
      <text class="t-xs t-on-info" x="610" y="161">beğenilenlere yakın içerik</text>

      <rect class="n-tip" x="220" y="222" width="280" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="360" y="240">RAG (Bölüm 17)</text>
      <text class="t-xs t-on-tip" x="360" y="259">ilgili belgeleri bul, LLM'in prompt'una ekle</text>
    </svg>
  </DiagramFrame>
</template>
