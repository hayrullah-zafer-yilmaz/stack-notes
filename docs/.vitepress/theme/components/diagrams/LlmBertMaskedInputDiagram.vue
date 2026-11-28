<template>
  <DiagramFrame caption="BERT'in girdisi ve iki tür çıktısı. Cümlenin başına [CLS], sonuna [SEP] eklenir; bir kelime [MASK] ile gizlenir. Kodlayıcı her token için bir vektör üretir. Ön eğitimde [MASK] konumundaki vektörden gizlenen kelime tahmin edilir; ince ayarda [CLS] konumundaki vektör bütün cümlenin özeti gibi kullanılır ve üzerine küçük bir sınıflandırıcı eklenir.">
    <svg viewBox="0 0 720 272" role="img" aria-labelledby="lmj5-title lmj5-desc">
      <title id="lmj5-title">BERT'te maskeli girdi, [CLS] ve [MASK] çıktıları</title>
      <desc id="lmj5-desc">Üstte beş token kutusu: [CLS], kedi, süt, [MASK], [SEP]. Hepsi aşağıdaki kodlayıcı kutusuna girer. Kodlayıcının altında [CLS] konumundan sınıf tahmini, [MASK] konumundan içti tahmini çıkar; diğer konumlardan yalnızca vektör çıkar.</desc>
      <defs>
        <marker id="lmj5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="68" y="20" width="104" height="38" rx="6" />
      <text class="t-b t-mono" x="120" y="39">[CLS]</text>
      <rect class="n" x="188" y="20" width="104" height="38" rx="6" />
      <text class="t-b" x="240" y="39">kedi</text>
      <rect class="n" x="308" y="20" width="104" height="38" rx="6" />
      <text class="t-b" x="360" y="39">süt</text>
      <rect class="n-warn" x="428" y="20" width="104" height="38" rx="6" />
      <text class="t-b t-mono t-on-warn" x="480" y="39">[MASK]</text>
      <rect class="n-strong" x="548" y="20" width="104" height="38" rx="6" />
      <text class="t-b t-mono" x="600" y="39">[SEP]</text>

      <path class="l" d="M120 58 V92" marker-end="url(#lmj5-ah)" />
      <path class="l" d="M240 58 V92" marker-end="url(#lmj5-ah)" />
      <path class="l" d="M360 58 V92" marker-end="url(#lmj5-ah)" />
      <path class="l" d="M480 58 V92" marker-end="url(#lmj5-ah)" />
      <path class="l" d="M600 58 V92" marker-end="url(#lmj5-ah)" />

      <rect class="n-info" x="68" y="96" width="584" height="64" rx="6" />
      <text class="t-b t-on-info" x="360" y="118">Kodlayıcı: 12 ya da 24 blok</text>
      <text class="t-xs t-on-info" x="360" y="140">sağ taraf gizlenmez: her token soldaki ve sağdaki bütün token'lara bakar</text>

      <path class="l" d="M120 160 V194" marker-end="url(#lmj5-ah)" />
      <path class="l l-thin" d="M240 160 V180" />
      <path class="l l-thin" d="M360 160 V180" />
      <path class="l" d="M480 160 V194" marker-end="url(#lmj5-ah)" />
      <path class="l l-thin" d="M600 160 V180" />
      <text class="t-xs t-muted" x="240" y="194">vektör</text>
      <text class="t-xs t-muted" x="360" y="194">vektör</text>
      <text class="t-xs t-muted" x="600" y="194">vektör</text>

      <rect class="n-tip" x="40" y="198" width="160" height="56" rx="6" />
      <text class="t-b t-on-tip" x="120" y="217">Sınıf tahmini</text>
      <text class="t-xs t-on-tip" x="120" y="237">ince ayarda: olumlu mu?</text>

      <rect class="n-accent" x="400" y="198" width="160" height="56" rx="6" />
      <text class="t-b t-on-accent" x="480" y="217">Tahmin: içti</text>
      <text class="t-xs t-on-accent" x="480" y="237">ön eğitimde: gizli kelime</text>
    </svg>
  </DiagramFrame>
</template>
