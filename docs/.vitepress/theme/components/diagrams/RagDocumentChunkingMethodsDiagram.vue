<template>
  <DiagramFrame caption="Parçalama yöntemleri, sınırı neyin belirlediğine göre dört gruba ayrılır. Soldaki yöntemler yalnızca uzunluğa bakar; sağa gidildikçe dilin yapısı, anlam ve parçanın belgeyle ilişkisi işe karışır. Sağdaki yöntemler daha çok hesap ister ve kazançları ancak ölçülerek görülür. Parça boyutu ve örtüşme ise yöntem değil, her yöntemin ayarıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r05b-title r05b-desc">
      <title id="r05b-title">Parçalama yöntemlerinin haritası</title>
      <desc id="r05b-desc">Dört sütun. Uzunluk sütununda sabit boyut ve token tabanlı parçalama. Dil ve yapı sütununda cümle tabanlı, özyinelemeli ve hiyerarşik parçalama. Anlam sütununda anlamsal parçalama. Bağlam ve ilişki sütununda ebeveyn-çocuk, bağlamsal ve geç parçalama. Altta soldan sağa bir ok: daha basit ve ucuzdan, daha çok hesap isteyen ve ölçülmesi gerekene. En altta bütün yöntemlerin ayarı olarak parça boyutu ve örtüşme yazan bir şerit.</desc>
      <defs>
        <marker id="r05b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="16" width="155" height="44" rx="6" />
      <text class="t-sm t-b" x="97" y="32">Uzunluk</text>
      <text class="t-xs t-muted" x="97" y="48">karakter, sözcük, token</text>
      <rect class="n-strong" x="195" y="16" width="155" height="44" rx="6" />
      <text class="t-sm t-b" x="272" y="32">Dil ve yapı</text>
      <text class="t-xs t-muted" x="272" y="48">cümle, paragraf, başlık</text>
      <rect class="n-strong" x="370" y="16" width="155" height="44" rx="6" />
      <text class="t-sm t-b" x="447" y="32">Anlam</text>
      <text class="t-xs t-muted" x="447" y="48">cümle benzerliği</text>
      <rect class="n-strong" x="545" y="16" width="155" height="44" rx="6" />
      <text class="t-sm t-b" x="622" y="32">Bağlam ve ilişki</text>
      <text class="t-xs t-muted" x="622" y="48">belgeyle bağ</text>

      <rect class="n-info" x="20" y="72" width="155" height="36" rx="6" />
      <text class="t-sm t-on-info" x="97" y="84">Sabit boyut</text>
      <text class="t-xs t-on-info" x="97" y="99">Bölüm 16</text>
      <rect class="n-info" x="20" y="116" width="155" height="36" rx="6" />
      <text class="t-sm t-on-info" x="97" y="128">Token tabanlı</text>
      <text class="t-xs t-on-info" x="97" y="143">17.39</text>

      <rect class="n-tip" x="195" y="72" width="155" height="36" rx="6" />
      <text class="t-sm t-on-tip" x="272" y="84">Cümle tabanlı</text>
      <text class="t-xs t-on-tip" x="272" y="99">17.38</text>
      <rect class="n-tip" x="195" y="116" width="155" height="36" rx="6" />
      <text class="t-sm t-on-tip" x="272" y="128">Özyinelemeli</text>
      <text class="t-xs t-on-tip" x="272" y="143">17.36</text>
      <rect class="n-tip" x="195" y="160" width="155" height="36" rx="6" />
      <text class="t-sm t-on-tip" x="272" y="172">Hiyerarşik</text>
      <text class="t-xs t-on-tip" x="272" y="187">17.41</text>

      <rect class="n-warn" x="370" y="72" width="155" height="36" rx="6" />
      <text class="t-sm t-on-warn" x="447" y="84">Anlamsal</text>
      <text class="t-xs t-on-warn" x="447" y="99">17.37</text>

      <rect class="n-accent" x="545" y="72" width="155" height="36" rx="6" />
      <text class="t-sm t-on-accent" x="622" y="84">Ebeveyn-çocuk</text>
      <text class="t-xs t-on-accent" x="622" y="99">17.40</text>
      <rect class="n-accent" x="545" y="116" width="155" height="36" rx="6" />
      <text class="t-sm t-on-accent" x="622" y="128">Bağlamsal</text>
      <text class="t-xs t-on-accent" x="622" y="143">17.42</text>
      <rect class="n-accent" x="545" y="160" width="155" height="36" rx="6" />
      <text class="t-sm t-on-accent" x="622" y="172">Geç parçalama</text>
      <text class="t-xs t-on-accent" x="622" y="187">17.43</text>

      <path class="l" d="M30 222 H690" marker-end="url(#r05b-ah)" />
      <text class="t-xs t-muted t-start" x="30" y="238">daha basit, daha ucuz</text>
      <text class="t-xs t-muted t-end" x="690" y="238">daha çok hesap; kazancı ölçülmeli</text>

      <rect class="n-ghost" x="20" y="254" width="680" height="34" rx="6" />
      <text class="t-sm" x="360" y="271">Her yöntemin ayarları: parça boyutu (17.34) ve örtüşme (17.35)</text>
    </svg>
  </DiagramFrame>
</template>
