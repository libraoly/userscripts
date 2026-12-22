const css = String.raw
GM_addStyle(css`
  .subscription-watermark {
    display: none !important;
  }

  #map-container:has(.subscription-watermark) #leaflet-map {
    filter: none !important;
  }
`)
