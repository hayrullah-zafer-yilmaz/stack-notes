<template>
  <DiagramFrame caption="Sert kısıtları üretimden sonra kodla denetleyen döngü. Model bir cevap üretir, denetleyici kısıtlara bakar. Cevap uygunsa kullanılır. Değilse ihlaller modele geri bildirim olarak yazılır ve yeniden denenir. Deneme hakkı biterse önceden hazırlanmış güvenli bir cevaba düşülür; ihlal eden cevap asla kullanıcıya gitmez.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pec4-title pec4-desc">
      <title id="pec4-title">Üret, denetle, yeniden dene döngüsü</title>
      <desc id="pec4-desc">Soldan sağa: prompt kutusu, model kutusu, kısıt denetimi kutusu. Denetimden sağa "uygun" okuyla yeşil "kullan" kutusu. Denetimden aşağı "ihlal" okuyla turuncu "geri bildirim ekle" kutusu; oradan modele geri dönen ok. Geri bildirim kutusundan sağa "hak bitti" okuyla kırmızı "güvenli yedek cevap" kutusu.</desc>
      <defs>
        <marker id="pec4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="120" height="52" rx="6" />
      <text class="t-sm t-b" x="80" y="60">Prompt</text>
      <text class="t-xs t-muted" x="80" y="78">talimat + kısıtlar</text>

      <rect class="n-accent" x="190" y="40" width="120" height="52" rx="6" />
      <text class="t-sm t-b t-on-accent" x="250" y="66">Model</text>

      <rect class="n-strong" x="360" y="40" width="150" height="52" rx="6" />
      <text class="t-sm t-b" x="435" y="60">Kısıt denetimi</text>
      <text class="t-xs t-muted" x="435" y="78">kod, model değil</text>

      <rect class="n-tip" x="570" y="40" width="130" height="52" rx="6" />
      <text class="t-sm t-b t-on-tip" x="635" y="66">Kullan</text>

      <path class="l" d="M140 66 H186" marker-end="url(#pec4-ah)" />
      <path class="l" d="M310 66 H356" marker-end="url(#pec4-ah)" />
      <path class="l" d="M510 66 H566" marker-end="url(#pec4-ah)" />
      <text class="t-xs t-tip" x="538" y="54">uygun</text>

      <rect class="n-warn" x="360" y="160" width="150" height="52" rx="6" />
      <text class="t-sm t-b t-on-warn" x="435" y="180">Geri bildirim</text>
      <text class="t-xs t-on-warn" x="435" y="198">ihlalleri yaz, yeniden iste</text>
      <path class="l" d="M435 92 V156" marker-end="url(#pec4-ah)" />
      <text class="t-xs t-warn t-start" x="443" y="126">ihlal</text>
      <path class="l l-dash" d="M360 186 H250 V96" marker-end="url(#pec4-ah)" />
      <text class="t-xs t-muted" x="300" y="174">yeniden dene</text>

      <rect class="n-danger" x="570" y="160" width="130" height="52" rx="6" />
      <text class="t-sm t-b t-on-danger" x="635" y="180">Güvenli yedek</text>
      <text class="t-xs t-on-danger" x="635" y="198">hazır cevap</text>
      <path class="l" d="M510 186 H566" marker-end="url(#pec4-ah)" />
      <text class="t-xs t-danger" x="538" y="174">hak bitti</text>
    </svg>
  </DiagramFrame>
</template>
