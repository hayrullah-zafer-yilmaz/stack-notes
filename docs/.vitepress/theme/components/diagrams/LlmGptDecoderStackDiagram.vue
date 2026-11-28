<template>
  <DiagramFrame caption="Bir GPT modelinin içi, yukarıdan aşağıya. Girdi token'ları sayı vektörlerine çevrilir, aynı yapıdaki N blok üst üste uygulanır ve en sonda sözlükteki her token için bir olasılık çıkar. Bloklardaki dikkat maskelidir: her konum yalnızca kendisine ve soluna bakar. Seçilen token metnin sonuna eklenir ve döngü yeniden başlar. Olasılık değeri örnek amaçlıdır.">
    <svg viewBox="0 0 720 452" role="img" aria-labelledby="lmj4-title lmj4-desc">
      <title id="lmj4-title">GPT'nin yalnızca kod çözücüden oluşan yapısı</title>
      <desc id="lmj4-desc">Yukarıdan aşağıya: girdi metni, token ve konum gömmesi, N kez tekrarlanan blok (maskeli öz-dikkat ve ileri beslemeli ağ), çıktı katmanı ve softmax, sonraki token. Sağda GPT-1 için N 12, GPT-2 için 48, GPT-3 için 96 yazar. Solda kesikli bir ok, üretilen token'ın girdiye geri eklendiğini gösterir.</desc>
      <defs>
        <marker id="lmj4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmj4-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="200" y="16" width="260" height="46" rx="6" />
      <text class="t-b" x="330" y="32">Girdi metni</text>
      <text class="t-xs t-muted" x="330" y="50">Ali okula erken</text>

      <path class="l" d="M330 62 V78" marker-end="url(#lmj4-ah)" />

      <rect class="n-info" x="200" y="82" width="260" height="46" rx="6" />
      <text class="t-b t-on-info" x="330" y="98">Token + konum gömmesi</text>
      <text class="t-xs t-on-info" x="330" y="116">her token bir sayı vektörü olur</text>

      <path class="l" d="M330 128 V146" marker-end="url(#lmj4-ah)" />

      <rect class="n-ghost" x="184" y="150" width="292" height="150" rx="8" />
      <rect class="n-accent" x="200" y="164" width="260" height="50" rx="6" />
      <text class="t-b t-on-accent" x="330" y="181">Maskeli öz-dikkat</text>
      <text class="t-xs t-on-accent" x="330" y="200">her konum kendine ve soluna bakar</text>
      <path class="l" d="M330 214 V230" marker-end="url(#lmj4-ah)" />
      <rect class="n" x="200" y="234" width="260" height="50" rx="6" />
      <text class="t-b" x="330" y="251">İleri beslemeli ağ</text>
      <text class="t-xs t-muted" x="330" y="270">her konum için ayrı ayrı</text>

      <text class="t-lg t-start" x="492" y="182">× N blok</text>
      <text class="t-xs t-muted t-start" x="492" y="210">GPT-1: N = 12</text>
      <text class="t-xs t-muted t-start" x="492" y="228">GPT-2 (en büyük): N = 48</text>
      <text class="t-xs t-muted t-start" x="492" y="246">GPT-3 175B: N = 96</text>
      <text class="t-xs t-muted t-start" x="492" y="272">her alt katmanda artık</text>
      <text class="t-xs t-muted t-start" x="492" y="288">bağlantı ve normalleştirme</text>

      <path class="l" d="M330 300 V320" marker-end="url(#lmj4-ah)" />

      <rect class="n-info" x="200" y="324" width="260" height="46" rx="6" />
      <text class="t-b t-on-info" x="330" y="340">Çıktı katmanı + softmax</text>
      <text class="t-xs t-on-info" x="330" y="358">sözlükteki her token için olasılık</text>

      <path class="l" d="M330 370 V386" marker-end="url(#lmj4-ah)" />

      <rect class="n-tip" x="200" y="390" width="260" height="46" rx="6" />
      <text class="t-b t-on-tip" x="330" y="406">Sonraki token: gitti</text>
      <text class="t-xs t-on-tip" x="330" y="424">örnek olasılık %62</text>

      <path class="l-tip l-dash" d="M200 413 H150 V39 H196" marker-end="url(#lmj4-ah-tip)" />
      <text class="t-xs t-tip" x="136" y="226" transform="rotate(-90 136 226)">seçilen token metnin sonuna eklenir</text>
    </svg>
  </DiagramFrame>
</template>
