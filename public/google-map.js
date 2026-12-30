/* =========================================================
   Pure Google Maps Controller
   - With API Key: Official Google Maps JS API + Directions API
   - Without API Key: Real Google Maps Embed (Route + Per-Stop View)
   ========================================================= */

(function () {
  "use strict";

  const DARK_GMAP_STYLES = [
    { elementType: "geometry", stylers: [{ color: "#1d2c4d" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#8ec3b9" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#1a3646" }] },
    { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ color: "#4b6878" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#304a7d" }] },
    { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#2c6675" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#0e1626" }] },
    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#6f9ba5" }] }
  ];

  let gmapsLoadPromise = null;
  let loadedApiKey = null;

  function escapeHTML(str) {
    if (!str && str !== 0) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isValidCoord(lat, lng) {
    const la = Number(lat);
    const ln = Number(lng);
    return Number.isFinite(la) && Number.isFinite(ln) && la >= -90 && la <= 90 && ln >= -180 && ln <= 180 && !(la === 0 && ln === 0);
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDurationSec(sec) {
    const mins = Math.round(Number(sec || 0) / 60);
    if (mins < 60) return `${mins} mnt`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m ? `${h} jam ${m} mnt` : `${h} jam`;
  }

  function makePinDataURI(seq, color) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <circle cx="18" cy="18" r="14" fill="${color}" stroke="#ffffff" stroke-width="3"/>
      <text x="18" y="22.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">${seq}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function splitStopsIntoSegments(validStops) {
    const landChains = [];
    const specialLegs = [];
    if (validStops.length < 2) return { landChains, specialLegs };

    let currentChain = [validStops[0]];
    for (let i = 0; i < validStops.length - 1; i++) {
      const a = validStops[i];
      const b = validStops[i + 1];
      const tType = (a.transportToNext && a.transportToNext.type) || "drive";
      const dist = haversineKm(a.lat, a.lng, b.lat, b.lng);
      const isSpecial = tType === "ferry" || (tType === "train" && dist > 40) || tType === "cablecar" || dist > 140;

      if (isSpecial) {
        if (currentChain.length >= 2) landChains.push(currentChain);
        specialLegs.push({ a, b, tType, dist });
        currentChain = [b];
      } else {
        currentChain.push(b);
      }
    }
    if (currentChain.length >= 2) landChains.push(currentChain);
    return { landChains, specialLegs };
  }

  function loadGoogleMapsScript(apiKey) {
    if (!apiKey) return Promise.reject(new Error("NO_API_KEY"));
    if (window.google && window.google.maps && loadedApiKey === apiKey) {
      return Promise.resolve(window.google.maps);
    }
    if (gmapsLoadPromise && loadedApiKey === apiKey) return gmapsLoadPromise;

    loadedApiKey = apiKey;
    gmapsLoadPromise = new Promise((resolve, reject) => {
      const cbName = "__gmapsReady_" + Date.now();
      window[cbName] = () => {
        delete window[cbName];
        if (window.google && window.google.maps) resolve(window.google.maps);
        else reject(new Error("Google Maps gagal diinisialisasi."));
      };

      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&language=id&region=MY&callback=${cbName}`;
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        delete window[cbName];
        gmapsLoadPromise = null;
        reject(new Error("Gagal memuat Google Maps API."));
      };
      document.head.appendChild(script);
    });
    return gmapsLoadPromise;
  }

  class GoogleRouteMap {
    constructor(containerEl, callbacks = {}) {
      this.container = containerEl;
      this.callbacks = callbacks;
      this.apiKey = "";
      this.theme = "light";
      this.mode = "embed"; // "api" | "embed"
      this.embedView = "route"; // "route" | "stop"
      this.authFailed = false;
      this.day = null;
      this.activeStopId = null;

      // Google Maps JS API state
      this.gmap = null;
      this.infoWindow = null;
      this.markers = [];
      this.markersById = {};
      this.renderers = [];
      this.polylines = [];
      this.routeToken = 0;

      // Google Maps Embed iframe
      this.iframeEl = null;

      window.gm_authFailure = () => {
        this.authFailed = true;
        this.mode = "embed";
        this.gmap = null;
        if (this.callbacks.onStatusChange) {
          this.callbacks.onStatusChange({
            mode: "embed",
            embedView: this.embedView,
            error: "Google Maps API Key ditolak (cek key / billing). Beralih ke Google Maps standar."
          });
        }
        if (this.day) this.renderDay(this.day, this.activeStopId);
      };
    }

    setApiKey(apiKey) {
      const clean = String(apiKey || "").trim();
      if (clean !== this.apiKey) {
        this.apiKey = clean;
        this.authFailed = false;
      }
    }

    setTheme(theme) {
      this.theme = theme;
      if (this.mode === "api" && this.gmap) {
        this.gmap.setOptions({ styles: theme === "dark" ? DARK_GMAP_STYLES : [] });
      }
    }

    invalidateSize() {
      if (this.mode === "api" && this.gmap && window.google && window.google.maps) {
        setTimeout(() => {
          if (this.gmap) window.google.maps.event.trigger(this.gmap, "resize");
        }, 220);
      }
    }

    async renderDay(day, activeStopId = null) {
      this.day = day;
      const validStops = (day && day.stops ? day.stops : []).filter((s) => isValidCoord(s.lat, s.lng));
      this.activeStopId = activeStopId && validStops.some((s) => s.id === activeStopId) ? activeStopId : null;
      this.embedView = this.activeStopId ? "stop" : "route";

      if (this.apiKey && !this.authFailed) {
        try {
          await loadGoogleMapsScript(this.apiKey);
          this.mode = "api";
          this._renderApiMode(day, validStops);
          return;
        } catch (err) {
          this.mode = "embed";
          if (this.callbacks.onStatusChange) {
            this.callbacks.onStatusChange({ mode: "embed", embedView: this.embedView, error: err.message });
          }
        }
      }

      this.mode = "embed";
      this._renderEmbedMode(day, validStops);
    }

    /* -------------------- MODE 1: OFFICIAL GOOGLE MAPS JS API + DIRECTIONS -------------------- */
    _clearApiOverlays() {
      this.markers.forEach((m) => m.setMap(null));
      this.markers = [];
      this.markersById = {};
      this.renderers.forEach((r) => r.setMap(null));
      this.renderers = [];
      this.polylines.forEach((p) => p.setMap(null));
      this.polylines = [];
      if (this.infoWindow) this.infoWindow.close();
    }

    _ensureGoogleMapInstance() {
      if (this.gmap && this.container.contains(this.gmap.getDiv())) return;
      this.container.innerHTML = "";
      this.iframeEl = null;

      const mapDiv = document.createElement("div");
      mapDiv.className = "gmap-canvas";
      this.container.appendChild(mapDiv);

      this.gmap = new window.google.maps.Map(mapDiv, {
        center: { lat: 3.1416, lng: 101.7005 },
        zoom: 12,
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true,
        gestureHandling: "greedy",
        styles: this.theme === "dark" ? DARK_GMAP_STYLES : []
      });

      this.infoWindow = new window.google.maps.InfoWindow();
    }

    _buildInfoWindowHTML(stop) {
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.mapsQuery || stop.placeName)}`;
      const foodQ = (stop.food && stop.food.searchQuery) || `halal food near ${stop.placeName}`;
      const foodUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(foodQ)}`;

      return `
        <div class="gm-iw">
          <div class="gm-iw-kicker">Titik #${stop.seq} · ${escapeHTML(stop.time)}</div>
          <div class="gm-iw-title">${escapeHTML(stop.placeName)}</div>
          <div class="gm-iw-sub">${escapeHTML(stop.title)}${stop.area ? ` — ${escapeHTML(stop.area)}` : ""}</div>
          <div class="gm-iw-actions">
            <a class="gm-iw-btn primary" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Buka Maps</a>
            <a class="gm-iw-btn" href="${foodUrl}" target="_blank" rel="noopener noreferrer">Cari Makan</a>
            <button type="button" class="gm-iw-btn" data-gm-edit="${stop.id}">Edit</button>
          </div>
        </div>
      `;
    }

    _openStopInfoWindow(stop) {
      if (!this.gmap || !this.infoWindow) return;
      const marker = this.markersById[stop.id];
      if (!marker) return;
      this.infoWindow.setContent(this._buildInfoWindowHTML(stop));
      this.infoWindow.open({ map: this.gmap, anchor: marker });

      window.google.maps.event.addListenerOnce(this.infoWindow, "domready", () => {
        const btn = document.querySelector(`[data-gm-edit="${stop.id}"]`);
        if (btn) {
          btn.addEventListener("click", () => {
            if (this.callbacks.onEditStop) this.callbacks.onEditStop(stop.id);
          });
        }
      });
    }

    async _renderApiMode(day, validStops) {
      this._ensureGoogleMapInstance();
      this._clearApiOverlays();
      const token = ++this.routeToken;
      const gm = window.google.maps;

      validStops.forEach((stop) => {
        const pinColor = stop.visited ? "#059669" : day.color || "#0284C7";
        const marker = new gm.Marker({
          map: this.gmap,
          position: { lat: Number(stop.lat), lng: Number(stop.lng) },
          title: `${stop.seq}. ${stop.placeName} (${stop.time})`,
          icon: {
            url: makePinDataURI(stop.seq, pinColor),
            scaledSize: new gm.Size(34, 34),
            anchor: new gm.Point(17, 17)
          },
          zIndex: stop.labels.includes("priority") ? 500 : 100 + stop.seq
        });

        marker.addListener("click", () => {
          this.activeStopId = stop.id;
          this._openStopInfoWindow(stop);
          if (this.callbacks.onSelectStop) this.callbacks.onSelectStop(stop.id);
        });

        this.markers.push(marker);
        this.markersById[stop.id] = marker;
      });

      this.fitAll();

      if (this.callbacks.onStatusChange) {
        this.callbacks.onStatusChange({ mode: "api", summary: "Memuat rute Google Directions..." });
      }

      if (validStops.length < 2) {
        if (this.callbacks.onStatusChange) {
          this.callbacks.onStatusChange({ mode: "api", summary: "Google Maps API aktif" });
        }
        return;
      }

      const { landChains, specialLegs } = splitStopsIntoSegments(validStops);
      const dashSymbol = { path: "M 0,-1 0,1", strokeOpacity: 0.9, scale: 3 };

      specialLegs.forEach(({ a, b }) => {
        const poly = new gm.Polyline({
          map: this.gmap,
          geodesic: true,
          path: [
            { lat: Number(a.lat), lng: Number(a.lng) },
            { lat: Number(b.lat), lng: Number(b.lng) }
          ],
          strokeColor: day.color || "#0284C7",
          strokeOpacity: 0,
          icons: [{ icon: dashSymbol, offset: "0", repeat: "14px" }]
        });
        this.polylines.push(poly);
      });

      const directionsService = new gm.DirectionsService();
      let totalMeters = 0;
      let totalSeconds = 0;
      let denied = false;

      for (const chain of landChains) {
        if (token !== this.routeToken) return;
        const origin = { lat: Number(chain[0].lat), lng: Number(chain[0].lng) };
        const destination = { lat: Number(chain[chain.length - 1].lat), lng: Number(chain[chain.length - 1].lng) };
        const waypoints = chain.slice(1, -1).slice(0, 23).map((s) => ({
          location: { lat: Number(s.lat), lng: Number(s.lng) },
          stopover: true
        }));

        try {
          const result = await new Promise((resolve, reject) => {
            directionsService.route(
              { origin, destination, waypoints, travelMode: gm.TravelMode.DRIVING },
              (res, status) => (status === "OK" && res ? resolve(res) : reject(new Error(status)))
            );
          });
          if (token !== this.routeToken) return;

          const renderer = new gm.DirectionsRenderer({
            map: this.gmap,
            suppressMarkers: true,
            preserveViewport: true,
            polylineOptions: { strokeColor: day.color || "#0284C7", strokeWeight: 5, strokeOpacity: 0.88 }
          });
          renderer.setDirections(result);
          this.renderers.push(renderer);

          const route = result.routes && result.routes[0];
          if (route && route.legs) {
            route.legs.forEach((leg) => {
              if (leg.distance && leg.distance.value) totalMeters += leg.distance.value;
              if (leg.duration && leg.duration.value) totalSeconds += leg.duration.value;
            });
          }
        } catch (err) {
          if (token !== this.routeToken) return;
          if (String(err.message).includes("REQUEST_DENIED")) denied = true;
          const poly = new gm.Polyline({
            map: this.gmap,
            path: chain.map((s) => ({ lat: Number(s.lat), lng: Number(s.lng) })),
            strokeColor: day.color || "#0284C7",
            strokeWeight: 4,
            strokeOpacity: 0.85
          });
          this.polylines.push(poly);
        }
      }

      if (token !== this.routeToken) return;
      if (this.callbacks.onStatusChange) {
        if (totalMeters > 0) {
          this.callbacks.onStatusChange({
            mode: "api",
            summary: `Rute darat ${(totalMeters / 1000).toFixed(1)} km · estimasi ${formatDurationSec(totalSeconds)}`
          });
        } else if (denied) {
          this.callbacks.onStatusChange({
            mode: "api",
            summary: "Aktifkan Directions API di Google Cloud untuk rute jalan otomatis"
          });
        } else {
          this.callbacks.onStatusChange({ mode: "api", summary: "Google Maps API aktif" });
        }
      }
    }

    /* -------------------- MODE 2: REAL GOOGLE MAPS EMBED (ROUTE + STOP) -------------------- */
    _buildRouteEmbedURL(validStops) {
      const { landChains } = splitStopsIntoSegments(validStops);
      // Pick the primary (longest) contiguous land route of the day for Google Maps directions embed
      const mainChain = landChains.length
        ? landChains.slice().sort((a, b) => b.length - a.length)[0]
        : validStops;

      if (mainChain.length < 2) {
        return { url: this._buildStopEmbedURL(mainChain[0]), label: mainChain[0] ? mainChain[0].placeName : "Malaysia" };
      }

      const fmt = (s) => `${Number(s.lat).toFixed(5)},${Number(s.lng).toFixed(5)}`;
      const origin = fmt(mainChain[0]);
      // Classic Google Maps embed accepts saddr + daddr with "+to:" waypoints
      const rest = mainChain.slice(1, 10).map(fmt);
      const daddr = rest.map(encodeURIComponent).join("+to:");
      const url = `https://maps.google.com/maps?saddr=${encodeURIComponent(origin)}&daddr=${daddr}&dirflg=d&hl=id&output=embed`;
      const label = `Rute ${mainChain[0].placeName} → ${mainChain[mainChain.length - 1].placeName} (${mainChain.length} titik)`;
      return { url, label };
    }

    _buildStopEmbedURL(stop) {
      if (!stop || !isValidCoord(stop.lat, stop.lng)) {
        return "https://maps.google.com/maps?q=Kuala+Lumpur,Malaysia&hl=id&z=12&output=embed";
      }
      const q = `${Number(stop.lat).toFixed(5)},${Number(stop.lng).toFixed(5)} (${stop.placeName})`;
      return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&hl=id&z=15&output=embed`;
    }

    _renderEmbedMode(day, validStops) {
      this.gmap = null;

      let src = "";
      let summary = "";
      if (this.embedView === "route" && validStops.length >= 2) {
        const built = this._buildRouteEmbedURL(validStops);
        src = built.url;
        summary = built.label;
      } else {
        const activeStop = validStops.find((s) => s.id === this.activeStopId) || validStops[0] || null;
        src = this._buildStopEmbedURL(activeStop);
        summary = activeStop ? `Titik #${activeStop.seq}: ${activeStop.placeName}` : "Google Maps";
      }

      if (!this.iframeEl || !this.container.contains(this.iframeEl)) {
        this.container.innerHTML = "";
        const iframe = document.createElement("iframe");
        iframe.className = "gmap-iframe";
        iframe.loading = "lazy";
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        iframe.allowFullscreen = true;
        iframe.title = "Google Maps Rute Perjalanan";
        this.container.appendChild(iframe);
        this.iframeEl = iframe;
      }

      if (this.iframeEl.src !== src) {
        this.iframeEl.src = src;
      }

      if (this.callbacks.onStatusChange) {
        this.callbacks.onStatusChange({
          mode: "embed",
          embedView: this.embedView,
          summary
        });
      }
    }

    /* -------------------- Shared Public Actions -------------------- */
    showRoute() {
      if (!this.day) return;
      this.activeStopId = null;
      this.embedView = "route";
      if (this.mode === "api") {
        if (this.infoWindow) this.infoWindow.close();
        this.fitAll();
      } else {
        const validStops = (this.day.stops || []).filter((s) => isValidCoord(s.lat, s.lng));
        this._renderEmbedMode(this.day, validStops);
      }
    }

    fitAll() {
      if (!this.day) return;
      const valid = (this.day.stops || []).filter((s) => isValidCoord(s.lat, s.lng));
      if (this.mode === "api" && this.gmap && valid.length) {
        if (valid.length === 1) {
          this.gmap.setCenter({ lat: Number(valid[0].lat), lng: Number(valid[0].lng) });
          this.gmap.setZoom(15);
        } else {
          const bounds = new window.google.maps.LatLngBounds();
          valid.forEach((s) => bounds.extend({ lat: Number(s.lat), lng: Number(s.lng) }));
          this.gmap.fitBounds(bounds, 48);
        }
      } else {
        this.showRoute();
      }
    }

    fitCity() {
      if (!this.day || !this.day.cityFocusIndices) return;
      const pts = this.day.cityFocusIndices.map((i) => this.day.stops[i]).filter((s) => s && isValidCoord(s.lat, s.lng));
      if (!pts.length) return;
      if (this.mode === "api" && this.gmap) {
        const bounds = new window.google.maps.LatLngBounds();
        pts.forEach((s) => bounds.extend({ lat: Number(s.lat), lng: Number(s.lng) }));
        this.gmap.fitBounds(bounds, 48);
      } else {
        this.embedView = "route";
        const built = this._buildRouteEmbedURL(pts);
        if (this.iframeEl) this.iframeEl.src = built.url;
        if (this.callbacks.onStatusChange) {
          this.callbacks.onStatusChange({ mode: "embed", embedView: "route", summary: built.label });
        }
      }
    }

    focusStop(stopId) {
      if (!this.day) return;
      const stop = this.day.stops.find((s) => s.id === stopId);
      if (!stop || !isValidCoord(stop.lat, stop.lng)) return;
      this.activeStopId = stopId;
      this.embedView = "stop";

      if (this.mode === "api" && this.gmap) {
        this.gmap.panTo({ lat: Number(stop.lat), lng: Number(stop.lng) });
        this.gmap.setZoom(15);
        this._openStopInfoWindow(stop);
      } else {
        this._renderEmbedMode(this.day, this.day.stops.filter((s) => isValidCoord(s.lat, s.lng)));
      }
    }
  }

  window.GoogleRouteMap = GoogleRouteMap;
})();
