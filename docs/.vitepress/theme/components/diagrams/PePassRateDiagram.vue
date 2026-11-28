<template>
  <DiagramFrame caption="Sayfadaki test çalıştırıcısının gerçek sonuçları. Her test 20 kez çalıştırıldı; dolu daire bütün denetimlerden geçen bir çalıştırmayı, boş daire en az bir denetimden kalan bir çalıştırmayı gösterir. Prompt 1.0.0'da cevapların bir kısmı JSON'un önüne &quot;Elbette!&quot; ekliyor ve geçme oranı eşiğin altında kalıyor. Prompt 1.1.0 iki testte de 0,90 eşiğini geçiyor, ama arada bir eksik alanlı cevap hala çıkıyor.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="peg12-title peg12-desc">
      <title id="peg12-title">Tekrarlı çalıştırmada geçme oranları</title>
      <desc id="peg12-desc">Dört satır, her satırda 20 daire. Prompt 1.0.0, iade isteği: 20 çalıştırmanın 12'si geçti, oran 0,60, kaldı. Prompt 1.0.0, uygulama hatası: 14'ü geçti, oran 0,70, kaldı. Prompt 1.1.0, iade isteği: 18'i geçti, oran 0,90, geçti. Prompt 1.1.0, uygulama hatası: 19'u geçti, oran 0,95, geçti. Eşik 0,90.</desc>

      <text class="t-xs t-b t-start" x="20" y="50">1.0.0</text>
      <text class="t-xs t-start" x="66" y="50">iade isteği</text>
      <circle class="dot-accent" cx="190" cy="50" r="6" />
      <circle class="dot-accent" cx="208" cy="50" r="6" />
      <circle class="dot-accent" cx="226" cy="50" r="6" />
      <circle class="dot-accent" cx="244" cy="50" r="6" />
      <circle class="dot" cx="262" cy="50" r="6" />
      <circle class="dot" cx="280" cy="50" r="6" />
      <circle class="dot" cx="298" cy="50" r="6" />
      <circle class="dot" cx="316" cy="50" r="6" />
      <circle class="dot-accent" cx="334" cy="50" r="6" />
      <circle class="dot-accent" cx="352" cy="50" r="6" />
      <circle class="dot" cx="370" cy="50" r="6" />
      <circle class="dot-accent" cx="388" cy="50" r="6" />
      <circle class="dot" cx="406" cy="50" r="6" />
      <circle class="dot" cx="424" cy="50" r="6" />
      <circle class="dot-accent" cx="442" cy="50" r="6" />
      <circle class="dot" cx="460" cy="50" r="6" />
      <circle class="dot-accent" cx="478" cy="50" r="6" />
      <circle class="dot-accent" cx="496" cy="50" r="6" />
      <circle class="dot-accent" cx="514" cy="50" r="6" />
      <circle class="dot-accent" cx="532" cy="50" r="6" />
      <text class="t-xs t-start" x="560" y="50">12/20 = 0,60</text>
      <text class="t-xs t-b t-start t-danger" x="650" y="50">KALDI</text>

      <text class="t-xs t-b t-start" x="20" y="90">1.0.0</text>
      <text class="t-xs t-start" x="66" y="90">uygulama hatası</text>
      <circle class="dot-accent" cx="190" cy="90" r="6" />
      <circle class="dot-accent" cx="208" cy="90" r="6" />
      <circle class="dot-accent" cx="226" cy="90" r="6" />
      <circle class="dot-accent" cx="244" cy="90" r="6" />
      <circle class="dot" cx="262" cy="90" r="6" />
      <circle class="dot-accent" cx="280" cy="90" r="6" />
      <circle class="dot" cx="298" cy="90" r="6" />
      <circle class="dot-accent" cx="316" cy="90" r="6" />
      <circle class="dot-accent" cx="334" cy="90" r="6" />
      <circle class="dot" cx="352" cy="90" r="6" />
      <circle class="dot" cx="370" cy="90" r="6" />
      <circle class="dot-accent" cx="388" cy="90" r="6" />
      <circle class="dot-accent" cx="406" cy="90" r="6" />
      <circle class="dot-accent" cx="424" cy="90" r="6" />
      <circle class="dot-accent" cx="442" cy="90" r="6" />
      <circle class="dot" cx="460" cy="90" r="6" />
      <circle class="dot-accent" cx="478" cy="90" r="6" />
      <circle class="dot-accent" cx="496" cy="90" r="6" />
      <circle class="dot" cx="514" cy="90" r="6" />
      <circle class="dot-accent" cx="532" cy="90" r="6" />
      <text class="t-xs t-start" x="560" y="90">14/20 = 0,70</text>
      <text class="t-xs t-b t-start t-danger" x="650" y="90">KALDI</text>

      <text class="t-xs t-b t-start" x="20" y="150">1.1.0</text>
      <text class="t-xs t-start" x="66" y="150">iade isteği</text>
      <circle class="dot-accent" cx="190" cy="150" r="6" />
      <circle class="dot" cx="208" cy="150" r="6" />
      <circle class="dot-accent" cx="226" cy="150" r="6" />
      <circle class="dot-accent" cx="244" cy="150" r="6" />
      <circle class="dot-accent" cx="262" cy="150" r="6" />
      <circle class="dot-accent" cx="280" cy="150" r="6" />
      <circle class="dot-accent" cx="298" cy="150" r="6" />
      <circle class="dot-accent" cx="316" cy="150" r="6" />
      <circle class="dot-accent" cx="334" cy="150" r="6" />
      <circle class="dot-accent" cx="352" cy="150" r="6" />
      <circle class="dot-accent" cx="370" cy="150" r="6" />
      <circle class="dot-accent" cx="388" cy="150" r="6" />
      <circle class="dot-accent" cx="406" cy="150" r="6" />
      <circle class="dot-accent" cx="424" cy="150" r="6" />
      <circle class="dot-accent" cx="442" cy="150" r="6" />
      <circle class="dot" cx="460" cy="150" r="6" />
      <circle class="dot-accent" cx="478" cy="150" r="6" />
      <circle class="dot-accent" cx="496" cy="150" r="6" />
      <circle class="dot-accent" cx="514" cy="150" r="6" />
      <circle class="dot-accent" cx="532" cy="150" r="6" />
      <text class="t-xs t-start" x="560" y="150">18/20 = 0,90</text>
      <text class="t-xs t-b t-start t-tip" x="650" y="150">GEÇTİ</text>

      <text class="t-xs t-b t-start" x="20" y="190">1.1.0</text>
      <text class="t-xs t-start" x="66" y="190">uygulama hatası</text>
      <circle class="dot" cx="190" cy="190" r="6" />
      <circle class="dot-accent" cx="208" cy="190" r="6" />
      <circle class="dot-accent" cx="226" cy="190" r="6" />
      <circle class="dot-accent" cx="244" cy="190" r="6" />
      <circle class="dot-accent" cx="262" cy="190" r="6" />
      <circle class="dot-accent" cx="280" cy="190" r="6" />
      <circle class="dot-accent" cx="298" cy="190" r="6" />
      <circle class="dot-accent" cx="316" cy="190" r="6" />
      <circle class="dot-accent" cx="334" cy="190" r="6" />
      <circle class="dot-accent" cx="352" cy="190" r="6" />
      <circle class="dot-accent" cx="370" cy="190" r="6" />
      <circle class="dot-accent" cx="388" cy="190" r="6" />
      <circle class="dot-accent" cx="406" cy="190" r="6" />
      <circle class="dot-accent" cx="424" cy="190" r="6" />
      <circle class="dot-accent" cx="442" cy="190" r="6" />
      <circle class="dot-accent" cx="460" cy="190" r="6" />
      <circle class="dot-accent" cx="478" cy="190" r="6" />
      <circle class="dot-accent" cx="496" cy="190" r="6" />
      <circle class="dot-accent" cx="514" cy="190" r="6" />
      <circle class="dot-accent" cx="532" cy="190" r="6" />
      <text class="t-xs t-start" x="560" y="190">19/20 = 0,95</text>
      <text class="t-xs t-b t-start t-tip" x="650" y="190">GEÇTİ</text>

      <path class="l l-thin l-dash" d="M20 120 H700" />
      <circle class="dot-accent" cx="196" cy="234" r="6" />
      <text class="t-xs t-start" x="208" y="234">bütün denetimlerden geçti</text>
      <circle class="dot" cx="380" cy="234" r="6" />
      <text class="t-xs t-start" x="392" y="234">en az bir denetimden kaldı</text>
      <text class="t-xs t-muted t-start" x="560" y="234">eşik: 0,90</text>
    </svg>
  </DiagramFrame>
</template>
