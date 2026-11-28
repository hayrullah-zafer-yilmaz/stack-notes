<template>
  <DiagramFrame caption="Örnekteki biçimi tanıyan küçük durum makinesi. Her daire bir durumdur; oklar o durumdan çıkılabilecek token'ları gösterir. Kod çözme sırasında yalnızca bulunulan durumdan çıkan oklardaki token'lar izinlidir, geri kalan her token maskelenir. 3. durumda iki yol vardır, bu yüzden model iki seçenek arasında kendi olasılıklarına göre seçim yapar.">
    <svg viewBox="0 0 720 200" role="img" aria-labelledby="lmi4-title lmi4-desc">
      <title id="lmi4-title">Kısıtlı kod çözme için durum makinesi</title>
      <desc id="lmi4-desc">Yedi durum soldan sağa dizilidir: 0, 1, 2, 3, 4, 5 ve bitti. Oklar sırasıyla süslü parantez açma, "durum", iki nokta, "acik" ya da "kapali", süslü parantez kapama ve son token'ı ile etiketlidir. 3. durumdan aşağı inen kırmızı kesikli bir ok, "mavi" token'ının bu durumda maskelendiğini gösterir.</desc>
      <defs>
        <marker id="lmi4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmi4-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <circle class="n-accent" cx="45" cy="80" r="20" />
      <text class="t-b t-on-accent" x="45" y="80">0</text>
      <circle class="n" cx="145" cy="80" r="20" />
      <text class="t-b" x="145" y="80">1</text>
      <circle class="n" cx="245" cy="80" r="20" />
      <text class="t-b" x="245" y="80">2</text>
      <circle class="n" cx="345" cy="80" r="20" />
      <text class="t-b" x="345" y="80">3</text>
      <circle class="n" cx="475" cy="80" r="20" />
      <text class="t-b" x="475" y="80">4</text>
      <circle class="n" cx="575" cy="80" r="20" />
      <text class="t-b" x="575" y="80">5</text>
      <circle class="n-tip" cx="672" cy="80" r="26" />
      <circle class="n-tip" cx="672" cy="80" r="21" />
      <text class="t-sm t-b t-on-tip" x="672" y="80">bitti</text>

      <path class="l" d="M65 80 H121" marker-end="url(#lmi4-ah)" />
      <text class="t-sm t-mono" x="95" y="66">{</text>
      <path class="l" d="M165 80 H221" marker-end="url(#lmi4-ah)" />
      <text class="t-sm t-mono" x="195" y="66">"durum"</text>
      <path class="l" d="M265 80 H321" marker-end="url(#lmi4-ah)" />
      <text class="t-sm t-mono" x="295" y="66">:</text>

      <path class="l" d="M363 70 Q410 30 457 70" marker-end="url(#lmi4-ah)" />
      <text class="t-sm t-mono" x="410" y="36">"acik"</text>
      <path class="l" d="M363 90 Q410 130 457 90" marker-end="url(#lmi4-ah)" />
      <text class="t-sm t-mono" x="410" y="126">"kapali"</text>

      <path class="l" d="M495 80 H551" marker-end="url(#lmi4-ah)" />
      <text class="t-sm t-mono" x="525" y="66">}</text>
      <path class="l" d="M595 80 H642" marker-end="url(#lmi4-ah)" />
      <text class="t-xs t-mono" x="618" y="62">&lt;son&gt;</text>

      <path class="l-danger l-dash" d="M345 100 V140" marker-end="url(#lmi4-ah-danger)" />
      <text class="t-xs t-mono t-danger" x="345" y="156">"mavi" ✗</text>
      <text class="t-xs t-danger" x="345" y="172">maskelenir</text>

      <text class="t-xs t-muted" x="560" y="140">her adımda yalnızca bulunulan</text>
      <text class="t-xs t-muted" x="560" y="156">durumdan çıkan oklar izinlidir</text>
    </svg>
  </DiagramFrame>
</template>
