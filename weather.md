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
        Live data from the station installed at the Club Náutico de Santa
        Eulalia by the
        <a href="https://bluegovlab.uji.es/">Blue Governance Laboratory (BlueGovLab)</a>
        of Universitat Jaume I and the
        <a href="https://aulacriminalidadazul.uji.es/">Aula IbizaPreservation de Criminalidad Azul</a>.
      </p>
    </header>

    <section id="now">
      <h2>Current conditions</h2>

      <p id="wx-status" class="wx-status" aria-live="polite">Loading data…</p>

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

    <section id="last-24h">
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

    <section id="ecowitt">
      <h2>Ecowitt dashboard</h2>

      <p>
        The station publishes its full public dashboard on Ecowitt.
      </p>

      <div class="weather-actions">
        <a href="https://www.ecowitt.net/home/share?authorize=720GPX" target="_blank" rel="noopener noreferrer">
          Open the station on Ecowitt
        </a>
      </div>

      <details class="wx-embed">
        <summary>Show the Ecowitt dashboard on this page</summary>
        <iframe
          class="weather-frame"
          src="https://www.ecowitt.net/home/share?authorize=720GPX"
          title="Ecowitt dashboard, Club Náutico de Santa Eulalia"
          loading="lazy">
        </iframe>
      </details>

      <pre id="wx-debug" class="wx-debug" hidden></pre>
    </section>

    <section id="about-station">
      <h2>About the station</h2>

      <p>
        The station is located at the Club Náutico de Santa Eulalia
        (Santa Eulària des Riu, Ibiza). It was installed by BlueGovLab and the
        Aula IbizaPreservation de Criminalidad Azul.
      </p>

      <p>
        The readings are provided for research and public information purposes
        and do not replace the forecasts or warnings of the official
        meteorological service.
      </p>
    </section>

  </article>

  <aside class="weather-toc outreach-toc" aria-label="On this page">
    <p>On this page</p>

    <nav aria-label="Weather page sections">
      <a href="#now">Current conditions</a>
      <a href="#last-24h">Last 24 hours</a>
      <a href="#ecowitt">Ecowitt dashboard</a>
      <a href="#about-station">About the station</a>
    </nav>
  </aside>

</div>

<script src="{{ '/assets/js/weather.js' | relative_url }}" defer></script>
