---
layout: default
title: Weather station
description: "Live weather data from the BlueGovLab and Aula IbizaPreservation de Criminalidad Azul station at the Club Náutico de Santa Eulalia"
permalink: /weather/
---

<div class="weather-page outreach-page">

  <article class="weather-content outreach-content">

    <header class="weather-intro outreach-intro">
      <h1>Weather station</h1>

      <p>
        Weather station installed at the Club Náutico de Santa Eulalia
        (Santa Eulària des Riu, Ibiza) by the
        <a href="https://bluegovlab.uji.es/">Blue Governance Laboratory (BlueGovLab)</a>
        of Universitat Jaume I and the
        <a href="https://aulacriminalidadazul.uji.es/">Aula IbizaPreservation de Criminalidad Azul</a>.
      </p>

      <p>
        The panel below shows the data recorded by the station in real time,
        including current conditions and recent records from its sensors.
        The readings update automatically.
      </p>
    </header>

    <section id="live-data">
      <h2>Live data</h2>

      <iframe
        class="weather-frame"
        src="https://www.ecowitt.net/home/share?authorize=720GPX"
        title="Live weather data, Club Náutico de Santa Eulalia"
        loading="lazy">
      </iframe>

      <div class="weather-actions">
        <a href="https://www.ecowitt.net/home/share?authorize=720GPX" target="_blank" rel="noopener noreferrer">
          Open the data in a new tab
        </a>
      </div>
    </section>

    <section id="now" data-wx hidden>
      <h2>Current conditions</h2>

      <p id="wx-status" class="wx-status" aria-live="polite"></p>

      <div id="wx-tiles" class="wx-grid"></div>

      <div id="wx-wind" class="wx-wind" hidden>
        <svg id="wx-compass" viewBox="-60 -60 120 120" role="img" aria-label="Wind direction compass">
          <circle r="52" class="wx-ring"></circle>
          <text y="-40" class="wx-cardinal" text-anchor="middle">N</text>
          <text x="44" y="4" class="wx-cardinal" text-anchor="middle">E</text>
          <text y="48" class="wx-cardinal" text-anchor="middle">S</text>
          <text x="-44" y="4" class="wx-cardinal" text-anchor="middle">W</text>
          <g id="wx-needle">
            <polygon points="0,-30 7,10 0,4 -7,10" class="wx-arrow"></polygon>
          </g>
        </svg>

        <div>
          <p class="wx-label">Wind</p>
          <p id="wx-wind-main" class="wx-value"></p>
          <p id="wx-wind-sub" class="wx-sub"></p>
          <p id="wx-beaufort" class="wx-sub"></p>
        </div>
      </div>
    </section>

    <section id="last-24h" data-wx hidden>
      <h2>Last 24 hours</h2>

      <div class="wx-chart">
        <p class="wx-label">Air temperature</p>
        <div id="wx-chart-temp"></div>
      </div>

      <div class="wx-chart">
        <p class="wx-label">Wind speed</p>
        <div id="wx-chart-wind"></div>
      </div>

      <div class="wx-chart">
        <p class="wx-label">Pressure</p>
        <div id="wx-chart-pressure"></div>
      </div>
    </section>

    <section id="about-data">
      <h2>About the data</h2>

      <p>
        The readings are provided for research and public information purposes
        and do not replace the forecasts or warnings of the official
        meteorological service.
      </p>

      <pre id="wx-debug" class="wx-debug" hidden></pre>
    </section>

  </article>

  <aside class="weather-toc outreach-toc" aria-label="On this page">
    <p>On this page</p>

    <nav aria-label="Weather page sections">
      <a href="#live-data">Live data</a>
      <a href="#about-data">About the data</a>
    </nav>
  </aside>

</div>

<script src="{{ '/assets/js/weather.js' | relative_url }}" defer></script>
