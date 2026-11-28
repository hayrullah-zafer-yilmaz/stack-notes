<template>
  <DiagramFrame caption="Anlamsal getirmenin temsili bir resmi. Her parça ve her soru anlam uzayında bir noktadır ve soruya en yakın noktalar getirilir. Konular birbirinden iyi ayrılır: arıza sorusu BT kümesine düşer. Ama aynı konudaki parçaları ayıran şey bir kod, bir olumsuzluk eki ya da bir sayıysa, parçalar neredeyse aynı noktaya düşer ve soru ikisine de aynı uzaklıkta kalır. Noktaların yerleri elle çizildi.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r02m-title r02m-desc">
      <title id="r02m-title">Anlam uzayında konular ayrılır, ayrıntılar ayrılmaz</title>
      <desc id="r02m-desc">Solda anlam uzayını gösteren bir alan ve içinde dört küme: BT desteği, VPN hataları, uzaktan çalışma ve yıllık izin. BT kümesinde iki parça ayrı noktalarda, dizüstü bozuldu sorusu birinci parçanın yanında. VPN kümesinde vpn#1 ve vpn#2 neredeyse üst üste, VPN-4021 sorusu ikisine aynı uzaklıkta. Uzaktan çalışma kümesinde çalışamaz ve çalışabilir diyen iki parça üst üste. İzin kümesinde 14, 20 ve 26 gün diyen üç parça üst üste. Sağda iki kutu: konu iyi ayrılır, ayrıntı ayrılmaz.</desc>

      <rect class="n-plain" x="10" y="10" width="470" height="300" rx="8" />
      <text class="t-xs t-muted t-start" x="22" y="30">Anlam uzayı (temsili, elle yerleştirildi)</text>

      <text class="t-xs t-b" x="120" y="50">BT desteği</text>
      <circle class="n-ghost" cx="120" cy="104" r="46" />
      <circle class="dot" cx="104" cy="96" r="5" />
      <text class="t-xs" x="104" y="84">bt#1</text>
      <circle class="dot" cx="146" cy="118" r="5" />
      <text class="t-xs" x="146" y="136">bt#2</text>
      <circle class="dot-accent" cx="86" cy="112" r="5" />
      <text class="t-xs t-accent" x="120" y="168">soru: dizüstü bozuldu</text>

      <text class="t-xs t-b" x="350" y="50">VPN hataları</text>
      <circle class="n-ghost" cx="350" cy="104" r="46" />
      <circle class="dot" cx="344" cy="96" r="5" />
      <circle class="dot" cx="356" cy="99" r="5" />
      <text class="t-xs" x="350" y="84">vpn#1, vpn#2</text>
      <circle class="dot-accent" cx="350" cy="126" r="5" />
      <text class="t-xs t-accent" x="350" y="168">soru: VPN-4021 ne demek?</text>

      <text class="t-xs t-b" x="120" y="196">Uzaktan çalışma</text>
      <circle class="n-ghost" cx="120" cy="244" r="38" />
      <circle class="dot" cx="114" cy="248" r="5" />
      <circle class="dot" cx="126" cy="251" r="5" />
      <text class="t-xs" x="120" y="234">uzak#1, uzak#2</text>
      <text class="t-xs t-muted" x="120" y="298">"çalışamaz" ve "çalışabilir"</text>

      <text class="t-xs t-b" x="350" y="196">Yıllık izin</text>
      <circle class="n-ghost" cx="350" cy="244" r="38" />
      <circle class="dot" cx="342" cy="248" r="5" />
      <circle class="dot" cx="352" cy="252" r="5" />
      <circle class="dot" cx="347" cy="258" r="5" />
      <text class="t-xs" x="350" y="234">izin#1, #2, #3</text>
      <text class="t-xs t-muted" x="350" y="298">14, 20 ve 26 gün</text>

      <rect class="n-tip" x="500" y="40" width="210" height="96" rx="8" />
      <text class="t-sm t-b t-on-tip" x="605" y="66">Konu iyi ayrılır</text>
      <text class="t-xs t-on-tip" x="605" y="90">Arıza sorusu BT kümesine,</text>
      <text class="t-xs t-on-tip" x="605" y="108">VPN sorusu VPN kümesine</text>
      <text class="t-xs t-on-tip" x="605" y="126">düşer.</text>

      <rect class="n-warn" x="500" y="176" width="210" height="114" rx="8" />
      <text class="t-sm t-b t-on-warn" x="605" y="202">Ayrıntı ayrılmaz</text>
      <text class="t-xs t-on-warn" x="605" y="226">Kod, olumsuzluk ya da sayı</text>
      <text class="t-xs t-on-warn" x="605" y="244">farklı olan parçalar</text>
      <text class="t-xs t-on-warn" x="605" y="262">neredeyse aynı noktaya</text>
      <text class="t-xs t-on-warn" x="605" y="280">düşer.</text>
    </svg>
  </DiagramFrame>
</template>
