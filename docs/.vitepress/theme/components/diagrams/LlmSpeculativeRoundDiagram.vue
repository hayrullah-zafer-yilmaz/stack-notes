<template>
  <DiagramFrame caption="Spekülatif kod çözmenin bir turu, sayfadaki Python örneğinin ilk turu. Küçük taslak model dört token önerir. Büyük hedef model bu dört konumun hepsini tek bir geçişte denetler. İlk üç öneri kabul edilir, dördüncüsü reddedilir ve yerine hedef modelin kendi seçimi yazılır. Sonuç: bir hedef geçişiyle dört token.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmi8-title lmi8-desc">
      <title id="lmi8-title">Taslak önerileri ve hedef modelin doğrulaması</title>
      <desc id="lmi8-desc">Üst sırada taslak modelin önerdiği dört token vardır: bugün, hava, çok, sıcak. Alt sırada hedef modelin kararları vardır: bugün, hava ve çok kabul edilmiş, yeşil gösterilir; sıcak reddedilmiş, kırmızı gösterilir ve yerine güzel yazılmıştır. En altta bu turda bir hedef geçişiyle dört token eklendiği yazar.</desc>
      <defs>
        <marker id="lmi8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-start" x="10" y="44">Taslak model</text>
      <text class="t-xs t-muted t-start" x="10" y="62">küçük, hızlı; sırayla önerir</text>

      <rect class="n" x="200" y="30" width="110" height="46" rx="6" />
      <text class="t-b" x="255" y="53">bugün</text>
      <rect class="n" x="324" y="30" width="110" height="46" rx="6" />
      <text class="t-b" x="379" y="53">hava</text>
      <rect class="n" x="448" y="30" width="110" height="46" rx="6" />
      <text class="t-b" x="503" y="53">çok</text>
      <rect class="n" x="572" y="30" width="110" height="46" rx="6" />
      <text class="t-b" x="627" y="53">sıcak</text>

      <path class="l" d="M255 76 V106" marker-end="url(#lmi8-ah)" />
      <path class="l" d="M379 76 V106" marker-end="url(#lmi8-ah)" />
      <path class="l" d="M503 76 V106" marker-end="url(#lmi8-ah)" />
      <path class="l" d="M627 76 V106" marker-end="url(#lmi8-ah)" />

      <text class="t-b t-start" x="10" y="124">Hedef model</text>
      <text class="t-xs t-muted t-start" x="10" y="142">büyük; dört konumu tek</text>
      <text class="t-xs t-muted t-start" x="10" y="158">geçişte birlikte denetler</text>

      <rect class="n-tip" x="200" y="110" width="110" height="56" rx="6" />
      <text class="t-b t-on-tip" x="255" y="130">✓ bugün</text>
      <text class="t-xs t-on-tip" x="255" y="150">kabul</text>
      <rect class="n-tip" x="324" y="110" width="110" height="56" rx="6" />
      <text class="t-b t-on-tip" x="379" y="130">✓ hava</text>
      <text class="t-xs t-on-tip" x="379" y="150">kabul</text>
      <rect class="n-tip" x="448" y="110" width="110" height="56" rx="6" />
      <text class="t-b t-on-tip" x="503" y="130">✓ çok</text>
      <text class="t-xs t-on-tip" x="503" y="150">kabul</text>
      <rect class="n-danger" x="572" y="110" width="110" height="56" rx="6" />
      <text class="t-b t-on-danger" x="627" y="130">✗ sıcak</text>
      <text class="t-xs t-on-danger" x="627" y="150">yerine: güzel</text>

      <rect class="n-info" x="200" y="196" width="482" height="50" rx="6" />
      <text class="t-b t-on-info" x="441" y="214">Bu tur: bugün hava çok güzel</text>
      <text class="t-xs t-on-info" x="441" y="233">1 hedef geçişi, 4 yeni token (düz üretimde 4 geçiş gerekirdi)</text>

      <text class="t-xs t-muted" x="441" y="272">reddedilen konumdan sonraki öneriler atılır; sonraki tur “güzel”den başlar</text>
    </svg>
  </DiagramFrame>
</template>
