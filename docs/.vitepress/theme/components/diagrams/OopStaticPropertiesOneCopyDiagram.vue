<template>
  <DiagramFrame caption="Solda _sonNumara statik: Tek kopyası türde durur ve her yeni sipariş aynı sayacı artırır, numaralar 1, 2, 3 olur. Sağda static sözcüğü unutulmuş: Her nesne kendi sayacıyla doğar, sayacı 0'dan 1'e çıkarır ve bütün siparişler 1 numarasını alır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="c307a-title c307a-desc">
      <title id="c307a-title">Statik sayaç ve örnek sayacı</title>
      <desc id="c307a-desc">İki bölüm. Solda Siparis türünün içinde tek bir _sonNumara alanı var, değeri 3. Kitap, Kalem ve Defter siparişlerinden çıkan oklar bu tek alana gider; siparişlerin numaraları 1, 2 ve 3. Sağda aynı üç siparişin her biri kendi _sonNumara alanını taşır, hepsinin değeri 1, numaraları da 1.</desc>
      <defs>
        <marker id="c307a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-tip" x="180" y="22">static: tek kopya, türde</text>
      <text class="t-sm t-b t-danger" x="540" y="22">static yok: her nesnede bir kopya</text>
      <path class="l-dash" d="M358 34 V216" />

      <rect class="n-accent" x="70" y="40" width="220" height="54" rx="6" />
      <text class="t-xs t-b t-on-accent" x="180" y="60">Siparis türü</text>
      <text class="t-sm t-mono t-on-accent" x="180" y="80">_sonNumara = 3</text>

      <rect class="n" x="20" y="150" width="100" height="56" rx="6" />
      <text class="t-xs t-b" x="70" y="171">Kitap</text>
      <text class="t-xs t-mono" x="70" y="191">Numara = 1</text>
      <rect class="n" x="130" y="150" width="100" height="56" rx="6" />
      <text class="t-xs t-b" x="180" y="171">Kalem</text>
      <text class="t-xs t-mono" x="180" y="191">Numara = 2</text>
      <rect class="n" x="240" y="150" width="100" height="56" rx="6" />
      <text class="t-xs t-b" x="290" y="171">Defter</text>
      <text class="t-xs t-mono" x="290" y="191">Numara = 3</text>
      <path class="l-accent" d="M70 150 L124 98" marker-end="url(#c307a-ah)" />
      <path class="l-accent" d="M180 150 V98" marker-end="url(#c307a-ah)" />
      <path class="l-accent" d="M290 150 L236 98" marker-end="url(#c307a-ah)" />

      <rect class="n" x="375" y="110" width="105" height="96" rx="6" />
      <text class="t-xs t-b" x="427" y="134">Kitap</text>
      <text class="t-xs t-mono t-danger" x="427" y="160">_sonNumara = 1</text>
      <text class="t-xs t-mono" x="427" y="184">Numara = 1</text>
      <rect class="n" x="485" y="110" width="105" height="96" rx="6" />
      <text class="t-xs t-b" x="537" y="134">Kalem</text>
      <text class="t-xs t-mono t-danger" x="537" y="160">_sonNumara = 1</text>
      <text class="t-xs t-mono" x="537" y="184">Numara = 1</text>
      <rect class="n" x="595" y="110" width="105" height="96" rx="6" />
      <text class="t-xs t-b" x="647" y="134">Defter</text>
      <text class="t-xs t-mono t-danger" x="647" y="160">_sonNumara = 1</text>
      <text class="t-xs t-mono" x="647" y="184">Numara = 1</text>
      <text class="t-xs t-muted" x="537" y="66">her nesne sayacı 0'dan başlatır</text>
    </svg>
  </DiagramFrame>
</template>
