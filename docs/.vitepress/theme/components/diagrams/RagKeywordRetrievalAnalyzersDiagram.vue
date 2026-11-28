<template>
  <DiagramFrame caption="Aynı ekli sözcüğün üç çözümleyicide aldığı biçim. Ham terimlerde soru ile parça eşleşmez. Önek-5 ve 3-gram eşleştirir, ama ikisinin de yan etkisi vardır: önek-5 ilgisiz sözcükleri aynı öneke indirebilir, 3-gram ise tek bir ortak parça yüzünden ilgisiz parçaları getirebilir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r07g-title r07g-desc">
      <title id="r07g-title">Faturalarımı ile faturaları üç çözümleyicide</title>
      <desc id="r07g-desc">Üç satırlı bir tablo. Ham satırında soru terimi faturalarımı, parça terimi faturaları ve eşleşme yok. Önek-5 satırında ikisi de fatur oluyor ve eşleşiyor; yan etki olarak iletişim ile iletilmelidir de ileti terimine iniyor. 3-gram satırında soru on, parça sekiz üçlü parçaya bölünüyor ve sekiz ortak parça var; yan etki olarak otoparka ile parola par parçası yüzünden eşleşiyor.</desc>

      <text class="t-sm t-b" x="220" y="26">Soru terimi</text>
      <text class="t-sm t-b" x="470" y="26">Parça terimi</text>
      <text class="t-sm t-b" x="650" y="26">Eşleşme</text>

      <rect class="n" x="15" y="44" width="690" height="56" rx="8" />
      <text class="t-sm t-b t-start" x="25" y="62">ham</text>
      <text class="t-xs t-mono" x="220" y="62">faturalarımı</text>
      <text class="t-xs t-mono" x="470" y="62">faturaları</text>
      <rect class="n-danger" x="600" y="50" width="100" height="24" rx="5" />
      <text class="t-xs t-on-danger" x="650" y="62">✗ yok</text>
      <text class="t-xs t-muted t-start" x="95" y="86">Ek farklı olunca terim de farklıdır: ekli beş sorunun dördü kaçtı.</text>

      <rect class="n" x="15" y="108" width="690" height="56" rx="8" />
      <text class="t-sm t-b t-start" x="25" y="126">önek-5</text>
      <text class="t-xs t-mono" x="220" y="126">fatur</text>
      <text class="t-xs t-mono" x="470" y="126">fatur</text>
      <rect class="n-tip" x="600" y="114" width="100" height="24" rx="5" />
      <text class="t-xs t-on-tip" x="650" y="126">✓ aynı terim</text>
      <text class="t-xs t-warn t-start" x="95" y="150">Yan etki: iletişim ve iletilmelidir aynı terime iner (ileti).</text>

      <rect class="n" x="15" y="172" width="690" height="56" rx="8" />
      <text class="t-sm t-b t-start" x="25" y="190">3-gram</text>
      <text class="t-xs t-mono" x="220" y="190">fat atu tur ura ral ala lar arı rım ımı</text>
      <text class="t-xs t-mono" x="470" y="190">fat atu tur ura ral ala lar arı</text>
      <rect class="n-tip" x="600" y="178" width="100" height="24" rx="5" />
      <text class="t-xs t-on-tip" x="650" y="190">✓ 8 ortak</text>
      <text class="t-xs t-warn t-start" x="95" y="214">Yan etki: otoparka ile parola, ortak "par" parçası yüzünden eşleşir.</text>
    </svg>
  </DiagramFrame>
</template>
