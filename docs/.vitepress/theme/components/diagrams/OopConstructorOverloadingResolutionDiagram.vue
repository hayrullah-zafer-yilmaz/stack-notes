<template>
  <DiagramFrame caption="Derleyicinin yapıcı seçimi. new ile yazılan her çağrıda sınıfın bütün yapıcıları aday olur; argümanların örtük dönüşebildiği yapıcılar uygulanabilir sayılır ve aralarından daha iyi dönüşümü sağlayan seçilir. Hiç aday kalmazsa CS1503 ya da CS1729, eşit iki aday kalırsa CS0121 gelir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="c503a-title c503a-desc">
      <title id="c503a-title">Aşırı yüklenmiş yapıcılar arasında seçim</title>
      <desc id="c503a-desc">Solda yukarıdan aşağı üç adım: adayları topla, uygulanabilir olanları ayır, en iyisini seç. Sağda üç sonuç: ikinci adımdan çıkan "hiç aday kalmadı" kutusu, üçüncü adımdan çıkan "tek en iyi aday seçilir" ve "eşit iki aday, belirsiz" kutuları.</desc>
      <defs>
        <marker id="c503a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c503a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c503a-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c503a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted" x="180" y="16">derleyicinin adımları</text>
      <text class="t-sm t-b t-muted" x="540" y="16">sonuç</text>

      <rect class="n" x="20" y="34" width="320" height="56" rx="6" />
      <text class="t-sm t-b" x="180" y="54">1. Adayları topla</text>
      <text class="t-xs t-muted" x="180" y="74">sınıfın bütün yapıcıları</text>

      <path class="l" d="M180 90 V116" marker-end="url(#c503a-ah)" />

      <rect class="n" x="20" y="120" width="320" height="56" rx="6" />
      <text class="t-sm t-b" x="180" y="140">2. Uygulanabilir olanları ayır</text>
      <text class="t-xs t-muted" x="180" y="160">her argüman parametreye örtük dönüşebilmeli</text>

      <path class="l" d="M180 176 V202" marker-end="url(#c503a-ah)" />

      <rect class="n-accent" x="20" y="206" width="320" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="180" y="226">3. En iyisini seç</text>
      <text class="t-xs t-on-accent" x="180" y="246">daha iyi dönüşüm hedefi: int, double'dan iyi</text>

      <path class="l-warn" d="M340 148 H376" marker-end="url(#c503a-ahw)" />
      <rect class="n-warn" x="380" y="120" width="320" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="540" y="140">Hiç aday kalmadı</text>
      <text class="t-xs t-mono t-on-warn" x="540" y="160">CS1503 (tür) · CS1729 (sayı)</text>

      <path class="l-tip" d="M340 226 H376" marker-end="url(#c503a-aht)" />
      <rect class="n-tip" x="380" y="200" width="320" height="52" rx="6" />
      <text class="t-sm t-b t-on-tip" x="540" y="218">Tek en iyi aday: seçilir</text>
      <text class="t-xs t-mono t-on-tip" x="540" y="238">new Olcu('A') → Olcu(int)</text>

      <path class="l-danger" d="M340 248 C 358 248, 360 290, 376 290" marker-end="url(#c503a-ahd)" />
      <rect class="n-danger" x="380" y="264" width="320" height="52" rx="6" />
      <text class="t-sm t-b t-on-danger" x="540" y="282">Eşit iki aday: belirsiz</text>
      <text class="t-xs t-mono t-on-danger" x="540" y="302">new Rapor(null) → CS0121</text>
    </svg>
  </DiagramFrame>
</template>
