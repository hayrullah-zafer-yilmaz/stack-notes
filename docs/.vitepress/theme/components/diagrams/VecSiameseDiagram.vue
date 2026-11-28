<template>
  <DiagramFrame caption="Çapraz kodlayıcı ile Sentence-BERT'in ikiz ağı. Solda iki cümle birlikte modele girer ve her çift için model yeniden çalışır: 10.000 cümlede yaklaşık 50 milyon çalıştırma, V100 GPU'da yaklaşık 65 saat. Sağda her cümle aynı ağırlıkları paylaşan BERT'ten ayrı ayrı geçer ve ortalama havuzlamayla bir vektöre dönüşür; benzerlik vektörler arasında hesaplanır. Aynı arama yaklaşık 5 saniye sürer. Süreler Sentence-BERT makalesinden (2019).">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca20-title vca20-desc">
      <title id="vca20-title">Çapraz kodlayıcı ve ikiz ağ (Sentence-BERT)</title>
      <desc id="vca20-desc">Sol panel: A cümlesi ve B cümlesi SEP ile birleşip tek bir BERT kutusuna girer; çıkışta bir benzerlik puanı vardır; altında 50 milyon çalıştırma, yaklaşık 65 saat yazar. Sağ panel: A ve B cümleleri ayrı ayrı iki BERT kutusuna girer; iki kutu arasında ağırlıklar ortak notu var. Her birinden ortalama havuzlama ile u ve v vektörleri çıkar ve bir kosinüs benzerliği kutusunda birleşir; altında 10.000 çalıştırma, yaklaşık 5 saniye yazar.</desc>
      <defs>
        <marker id="vca20-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="160" y="22">Çapraz kodlayıcı (ham BERT)</text>
      <rect class="n" x="30" y="44" width="260" height="34" rx="4" />
      <text class="t-xs t-mono" x="160" y="61">[CLS] A cümlesi [SEP] B cümlesi</text>
      <path class="l" d="M160 78 V100" marker-end="url(#vca20-ah)" />
      <rect class="n-strong" x="100" y="104" width="120" height="44" rx="6" />
      <text class="t-sm t-b" x="160" y="126">BERT</text>
      <path class="l" d="M160 148 V170" marker-end="url(#vca20-ah)" />
      <rect class="n-info" x="100" y="174" width="120" height="34" rx="4" />
      <text class="t-sm t-on-info" x="160" y="191">benzerlik puanı</text>
      <rect class="n-warn" x="40" y="228" width="240" height="50" rx="6" />
      <text class="t-xs t-b t-on-warn" x="160" y="245">her çift için yeniden çalışır</text>
      <text class="t-xs t-on-warn" x="160" y="262">≈ 50 milyon çalıştırma, ≈ 65 saat</text>

      <path class="l l-thin l-dash" d="M320 16 V290" />

      <text class="t-sm t-b" x="520" y="22">İkiz ağ (Sentence-BERT)</text>
      <rect class="n" x="350" y="44" width="130" height="34" rx="4" />
      <text class="t-xs" x="415" y="61">A cümlesi</text>
      <rect class="n" x="560" y="44" width="130" height="34" rx="4" />
      <text class="t-xs" x="625" y="61">B cümlesi</text>
      <path class="l" d="M415 78 V92" marker-end="url(#vca20-ah)" />
      <path class="l" d="M625 78 V92" marker-end="url(#vca20-ah)" />
      <rect class="n-strong" x="355" y="96" width="120" height="40" rx="6" />
      <text class="t-sm t-b" x="415" y="116">BERT</text>
      <rect class="n-strong" x="565" y="96" width="120" height="40" rx="6" />
      <text class="t-sm t-b" x="625" y="116">BERT</text>
      <path class="l l-dash l-thin" d="M475 116 H565" />
      <text class="t-xs t-muted" x="520" y="106">ağırlıklar</text>
      <text class="t-xs t-muted" x="520" y="128">ortak</text>
      <path class="l" d="M415 136 V150" marker-end="url(#vca20-ah)" />
      <path class="l" d="M625 136 V150" marker-end="url(#vca20-ah)" />
      <rect class="n-accent" x="365" y="154" width="100" height="32" rx="4" />
      <text class="t-xs t-on-accent" x="415" y="170">ortalama → u</text>
      <rect class="n-accent" x="575" y="154" width="100" height="32" rx="4" />
      <text class="t-xs t-on-accent" x="625" y="170">ortalama → v</text>
      <path class="l" d="M415 186 V198 H470" marker-end="url(#vca20-ah)" />
      <path class="l" d="M625 186 V198 H570" marker-end="url(#vca20-ah)" />
      <rect class="n-info" x="474" y="184" width="92" height="30" rx="4" />
      <text class="t-xs t-on-info" x="520" y="199">cos(u, v)</text>
      <rect class="n-tip" x="380" y="228" width="280" height="50" rx="6" />
      <text class="t-xs t-b t-on-tip" x="520" y="245">her cümle bir kez kodlanır</text>
      <text class="t-xs t-on-tip" x="520" y="262">10.000 çalıştırma, ≈ 5 saniye</text>
    </svg>
  </DiagramFrame>
</template>
