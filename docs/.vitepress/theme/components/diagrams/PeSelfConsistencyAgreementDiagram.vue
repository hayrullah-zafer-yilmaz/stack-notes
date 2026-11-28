<template>
  <DiagramFrame caption="Uyum oranını bir güven ölçüsü olarak kullanmak. Her satır bir sorunun yedi örneğini gösterir; kazanan cevabın oy payı uyum oranıdır. Eşik burada örnek olarak 0,6 seçildi. A ve B sorularında cevap kabul edilir; C sorusunda örnekler dağınık olduğu için cevap otomatik verilmez, başka bir kontrole gönderilir. Eşik, doğru cevabı bilinen bir test kümesiyle ayarlanmalıdır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="ped5-title ped5-desc">
      <title id="ped5-title">Uyum oranı ve karar</title>
      <desc id="ped5-desc">Üç satır. Soru A: yedi örneğin hepsi 18, uyum 1,00, kabul. Soru B: beş örnek 18, birer örnek 25 ve 24, uyum 0,71, kabul. Soru C: üç örnek 42, iki örnek 40, birer örnek 38 ve 36, uyum 0,43, eşiğin altında, insana ya da daha güçlü bir modele gönderilir.</desc>

      <text class="t-xs t-muted" x="264" y="20">yedi örneğin son cevapları</text>
      <text class="t-xs t-muted" x="520" y="20">uyum</text>
      <text class="t-xs t-muted" x="640" y="20">karar (eşik 0,6)</text>

      <text class="t-sm t-b t-start" x="20" y="60">Soru A</text>
      <rect class="n-tip" x="100" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="120" y="60">18</text>
      <rect class="n-tip" x="148" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="168" y="60">18</text>
      <rect class="n-tip" x="196" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="216" y="60">18</text>
      <rect class="n-tip" x="244" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="264" y="60">18</text>
      <rect class="n-tip" x="292" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="312" y="60">18</text>
      <rect class="n-tip" x="340" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="360" y="60">18</text>
      <rect class="n-tip" x="388" y="40" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="408" y="60">18</text>
      <text class="t-sm t-b" x="520" y="60">7/7 = 1,00</text>
      <rect class="n-tip" x="580" y="44" width="120" height="32" rx="5" />
      <text class="t-xs t-on-tip" x="640" y="60">kabul: 18</text>

      <text class="t-sm t-b t-start" x="20" y="130">Soru B</text>
      <rect class="n-tip" x="100" y="110" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="120" y="130">18</text>
      <rect class="n-tip" x="148" y="110" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="168" y="130">18</text>
      <rect class="n-tip" x="196" y="110" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="216" y="130">18</text>
      <rect class="n-warn" x="244" y="110" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="264" y="130">25</text>
      <rect class="n-tip" x="292" y="110" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="312" y="130">18</text>
      <rect class="n-warn" x="340" y="110" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="360" y="130">24</text>
      <rect class="n-tip" x="388" y="110" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="408" y="130">18</text>
      <text class="t-sm t-b" x="520" y="130">5/7 = 0,71</text>
      <rect class="n-tip" x="580" y="114" width="120" height="32" rx="5" />
      <text class="t-xs t-on-tip" x="640" y="130">kabul: 18</text>

      <text class="t-sm t-b t-start" x="20" y="200">Soru C</text>
      <rect class="n-info" x="100" y="180" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-info" x="120" y="200">42</text>
      <rect class="n-warn" x="148" y="180" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="168" y="200">40</text>
      <rect class="n-info" x="196" y="180" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-info" x="216" y="200">42</text>
      <rect class="n-warn" x="244" y="180" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="264" y="200">38</text>
      <rect class="n-warn" x="292" y="180" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="312" y="200">40</text>
      <rect class="n-info" x="340" y="180" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-info" x="360" y="200">42</text>
      <rect class="n-warn" x="388" y="180" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="408" y="200">36</text>
      <text class="t-sm t-b" x="520" y="200">3/7 = 0,43</text>
      <rect class="n-danger" x="580" y="184" width="120" height="32" rx="5" />
      <text class="t-xs t-on-danger" x="640" y="200">başka kontrole</text>

      <text class="t-xs t-muted" x="360" y="240">uyum oranı = kazanan cevabın oyu / bütün örnekler</text>
    </svg>
  </DiagramFrame>
</template>
