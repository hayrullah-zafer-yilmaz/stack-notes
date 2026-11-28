<template>
  <DiagramFrame caption="Metin tabanlı bir ReAct döngüsünü çalıştıran program. Model, gözlem etiketinde durdurulur. Program eylem satırını ayrıştırır: bitir eylemi cevabı döndürür, listedeki bir araç çalıştırılır, bilinmeyen araçlar ve biçim hataları hata gözlemine dönüşür. Gözlem prompt'a eklenir ve döngü, bir adım sınırına kadar sürer.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="ped16-title ped16-desc">
      <title id="ped16-title">ReAct döngüsü: model, ayrıştırıcı, araç, gözlem</title>
      <desc id="ped16-desc">Üst sırada soldan sağa: prompt (soru ve o ana kadarki iz), model (durdurma dizisi Gözlem), ayrıştırıcı (Eylem: araç[girdi]) ve cevap kutusu. Ayrıştırıcıdan cevaba giden ok "bitir" etiketli. Ayrıştırıcıdan aşağıdaki araç kutusuna inen ok: yalnızca listedeki araçlar, hata da gözlem olur. Araçtan gözlem kutusuna, gözlemden yukarı prompt'a ok. Altta not: en fazla N adım.</desc>
      <defs>
        <marker id="ped16-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="30" width="150" height="70" rx="6" />
      <text class="t-sm t-b" x="95" y="52">Prompt</text>
      <text class="t-xs t-muted" x="95" y="72">soru + o ana kadarki iz</text>

      <rect class="n-accent" x="210" y="30" width="150" height="70" rx="6" />
      <text class="t-sm t-b t-on-accent" x="285" y="52">Model</text>
      <text class="t-xs t-on-accent" x="285" y="72">Düşünce + Eylem</text>
      <text class="t-xs t-mono t-on-accent" x="285" y="88">dur: "\nGözlem:"</text>

      <rect class="n-info" x="400" y="30" width="160" height="70" rx="6" />
      <text class="t-sm t-b t-on-info" x="480" y="52">Ayrıştırıcı</text>
      <text class="t-xs t-mono t-on-info" x="480" y="74">Eylem: araç[girdi]</text>

      <rect class="n-tip" x="600" y="30" width="100" height="70" rx="6" />
      <text class="t-sm t-b t-on-tip" x="650" y="58">Cevap</text>
      <text class="t-xs t-on-tip" x="650" y="78">döngü biter</text>

      <path class="l" d="M170 65 H206" marker-end="url(#ped16-ah)" />
      <path class="l" d="M360 65 H396" marker-end="url(#ped16-ah)" />
      <path class="l-tip" d="M560 65 H596" marker-end="url(#ped16-ah)" />
      <text class="t-xs t-mono t-muted" x="578" y="54">bitir</text>

      <path class="l" d="M480 100 V168" marker-end="url(#ped16-ah)" />
      <text class="t-xs t-muted t-start" x="490" y="136">ara, hesapla, ...</text>

      <rect class="n" x="380" y="172" width="200" height="70" rx="6" />
      <text class="t-sm t-b" x="480" y="194">Araç</text>
      <text class="t-xs t-muted" x="480" y="214">yalnızca listedekiler</text>
      <text class="t-xs t-muted" x="480" y="230">hata da bir gözlemdir</text>

      <path class="l" d="M380 207 H174" marker-end="url(#ped16-ah)" />

      <rect class="n-tip" x="20" y="172" width="150" height="70" rx="6" />
      <text class="t-sm t-b t-on-tip" x="95" y="194">Gözlem</text>
      <text class="t-xs t-on-tip" x="95" y="214">program ekler</text>
      <text class="t-xs t-mono t-on-tip" x="95" y="230">Gözlem: ...</text>

      <path class="l" d="M95 172 V104" marker-end="url(#ped16-ah)" />

      <text class="t-xs t-muted" x="360" y="272">döngü en fazla N adım sürer; sınır aşılırsa cevap yok döner</text>
    </svg>
  </DiagramFrame>
</template>
