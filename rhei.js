/*!
 * Rhei - everything flows.
 * Type arrows, get a living diagram. One file, no dependencies, no build step.
 * MIT License - https://github.com/nxdpro/rhei
 * Icons are from Lucide (ISC), see THIRD-PARTY.md
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Rhei = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const VERSION = '1.0.0';

  /* ------------------------------------------------------------------ *
   * 1. Words → icons
   *
   * Nobody should have to look up an icon name, so the name of a box picks
   * its icon. Groups are ordered by how much they say: "Customer DB" is a
   * database, "Payment API" is about payments, "User service" is a service.
   * ------------------------------------------------------------------ */

  const ICONS = {
    user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
    bot: 'M12 8V4H8M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2zM2 14h2M20 14h2M15 13v2M9 13v2',
    phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2zM12 18h.01',
    laptop: 'M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2zM20.054 15.987H3.946',
    screen: 'M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2zM8 21L16 21M12 17L12 21',
    web: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20',
    printer: 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6M7 14h10a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z',
    camera: 'M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4zM9 13a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
    tv: 'M17 2l-5 5-5-5M4 7h16a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2z',
    game: 'M6 11L10 11M8 9L8 13M15 12L15.01 12M18 10L18.01 10M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5',
    router: 'M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM6.01 18H6M10.01 18H10M15 10v4M17.84 7.17a4 4 0 0 0-5.66 0M20.66 4.34a8 8 0 0 0-11.31 0',
    wifi: 'M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0M8.5 16.429a5 5 0 0 1 7 0',
    sensor: 'M16.247 7.761a6 6 0 0 1 0 8.478M19.075 4.933a10 10 0 0 1 0 14.134M4.925 19.067a10 10 0 0 1 0-14.134M7.753 16.239a6 6 0 0 1 0-8.478M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    chip: 'M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2zM9 8h6a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z',
    server: 'M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM6 6L6.01 6M6 18L6.01 18',
    cloud: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9',
    box: 'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16ZM3.3 7l8.7 5 8.7-5M12 22V12',
    boxes: 'M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3zM7 16.5l-4.74-2.85M7 16.5l5-3M7 16.5v5.17M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5zM17 16.5l-5-3M17 16.5l4.74-2.85M17 16.5v5.17M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0zM12 8 7.26 5.15M12 8l4.74-2.85M12 13.5V8',
    gear: 'M11 10.27 7 3.34M11 13.73l-4 6.93M12 22v-2M12 2v2M14 12h8M17 20.66l-1-1.73M17 3.34l-1 1.73M2 12h2M20.66 17l-1.73-1M20.66 7l-1.73 1M3.34 17l1.73-1M3.34 7l1.73 1M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0',
    bolt: 'M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z',
    webhook: 'M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2M6 17l3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06M12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8',
    plugin: 'M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z',
    flow: 'M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM7 11v4a2 2 0 0 0 2 2h4M15 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2z',
    db: 'M3 5a9 3 0 1 0 18 0a9 3 0 1 0 -18 0M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0',
    disk: 'M10 16h.01M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM21.946 12.013H2.054M6 16h.01',
    folder: 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
    file: 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zM14 2v5a1 1 0 0 0 1 1h5M10 9H8M16 13H8M16 17H8',
    table: 'M12 3v18M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM3 9h18M3 15h18',
    layers: 'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83zM2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17',
    chart: 'M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3',
    pulse: 'M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2',
    search: 'M21 21l-4.34-4.34M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0',
    filter: 'M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z',
    gauge: 'M12 14l4-4M3.34 19a10 10 0 1 1 17.32 0',
    eye: 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
    mail: 'M22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2z',
    chat: 'M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719',
    call: 'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
    bell: 'M10.268 21a2 2 0 0 0 3.464 0M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326',
    send: 'M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04zM20.7 3.3 9.34 14.66',
    megaphone: 'M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14M8 6v8',
    mic: 'M12 19v3M19 10v2a7 7 0 0 1-14 0v-2M12 2h0a3 3 0 0 1 3 3v7a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3v-7a3 3 0 0 1 3 -3z',
    cart: 'M2.05 2.05l1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25M16 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M6 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    shop: 'M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05',
    card: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2zM2 10L22 10M6 14h2',
    cash: 'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2zM10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M6 12h.01M18 12h.01',
    bank: 'M10 18v-7M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949zM14 18v-7M18 18v-7M3 22h18M6 18v-7',
    receipt: 'M13 16H8M14 8H8M16 12H8M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z',
    package: 'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zM12 22V12M3.29 7L12 12 20.71 7M7.5 4.27l9 5.15',
    truck: 'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    warehouse: 'M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8zM6 13h12M6 17h12',
    factory: 'M12 16h.01M16 16h.01M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2zM8 16h.01',
    tag: 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42zM7 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0',
    gift: 'M12 7v14M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5M4 7h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z',
    lock: 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-7a2 2 0 0 1 2 -2zM7 11V7a5 5 0 0 1 10 0v4',
    key: 'M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4zM16 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0',
    shield: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
    scale: 'M12 3v18M19 8l3 8a5 5 0 0 1-6 0zV7M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1M5 8l3 8a5 5 0 0 1-6 0zV7M7 21h10',
    git: 'M15 6a9 9 0 0 0-9 9V3M15 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M3 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
    code: 'M18 16l4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16',
    terminal: 'M12 19h8M4 17l6-6-6-6',
    bug: 'M12 20v-9M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4zM14.12 3.88 16 2M21 21a4 4 0 0 0-3.81-4M21 5a4 4 0 0 1-3.55 3.97M22 13h-4M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 1 1 6 0v1.13',
    test: 'M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2M6.453 15h11.094M8.5 2h7',
    rocket: 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05',
    build: 'M15 12l-9.373 9.373a1 1 0 0 1-3.001-3L12 9M18 15l4-4M21.5 11.5l-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5',
    wrench: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z',
    pencil: 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4',
    clipboard: 'M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01',
    ai: 'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4M22 4h-4M2 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    brain: 'M12 18V5M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294M17.996 5.125a4 4 0 0 1 2.526 5.77M18 18a4 4 0 0 0 2-7.465M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517M6 18a4 4 0 0 1-2-7.465M6.004 5.125a4 4 0 0 0-2.526 5.77',
    idea: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4',
    clock: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 6v6l4 2',
    calendar: 'M8 2v3M16 2v3M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM3 9h18',
    home: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    office: 'M10 12h4M10 8h4M14 21v-3a2 2 0 0 0-4 0v3M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16',
    school: 'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5',
    health: 'M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3M18 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    pin: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
    plane: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2',
    car: 'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M9 17h6M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    food: 'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7',
    coffee: 'M10 2v2M14 2v2M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2',
    image: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM7 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21',
    video: 'M16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2z',
    music: 'M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19M15 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M3 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
    book: 'M12 5v16M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z',
    leaf: 'M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13',
    sun: 'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41',
    water: 'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7',
    fire: 'M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4',
    plug: 'M12 22v-5M15 8V2M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1zM9 8V2',
    star: 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z',
    flag: 'M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528',
    trophy: 'M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3M4 22h16M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zM6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3',
    heart: 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
    yes: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M16 9l-5.5 5.5L8 12',
    no: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M15 9l-6 6M9 9l6 6',
    question: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5M12 17h.01',
    trash: 'M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
    download: 'M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5',
    upload: 'M12 3v12M17 8l-5-5-5 5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4',
    link: 'M11 6l1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13M13 18l-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11M9 15l6-6',
  };

  const WORDS = [
    { // what a thing holds or carries always wins
      db: 'db database postgres postgresql mysql mariadb mongo mongodb sqlite oracle redshift snowflake bigquery dynamodb dynamo supabase firestore cassandra clickhouse neo4j pinecone weaviate qdrant chroma pgvector planetscale neon vector vectors sql nosql datastore datalake lakehouse data_warehouse data_store data_lake vector_store vector_db vector_index feature_store knowledge_graph βαση δεδομενα datos datenbank dados dati donnees',
      layers: 'queue queues kafka rabbitmq sqs sns nats pubsub broker stream streams topic bus event_bus message_queue dead_letter backlog ουρα cola warteschlange fila',
      bolt: 'cache redis memcached valkey varnish lambda serverless edge function functions event events realtime kv',
      disk: 's3 r2 bucket storage blob disk volume backup backups archive ssd object_store object_storage κρυφο αντιγραφο αντιγραφα speicher almacenamiento armazenamento',
      folder: 'folder drive directory nas dropbox gdrive onedrive filesystem φακελος carpeta ordner pasta dossier cartella',
      table: 'spreadsheet excel sheet sheets csv table airtable xlsx πινακας tabla tabelle tabela tableau tabella',
    },
    { // what a thing is about
      mail: 'email e-mail emails mail gmail inbox smtp newsletter resend sendgrid mailchimp mailgun postmark brevo outlook post letter γραμμα ταχυδρομειο αλληλογραφια correo courriel posta',
      chat: 'chat message messages sms slack discord teams whatsapp viber messenger comment comments conversation support helpdesk reply answer response prompt intercom zendesk μηνυμα μηνυματα απαντηση υποστηριξη συνομιλια mensaje nachricht mensagem messaggio',
      send: 'telegram send sender submit dispatch αποστολη envio',
      call: 'call calls hotline voip twilio telephony callcenter call_center κληση τηλεφωνημα llamada anruf appel',
      bell: 'notification notifications alert alerts push alarm reminder pager pagerduty subscribe ειδοποιηση ειδοποιησεις υπενθυμιση συναγερμος aviso benachrichtigung notificacion siren σειρηνα sirena sirene',
      megaphone: 'marketing campaign ad ads advert advertising social announcement influencer promotion διαφημιση ανακοινωση campana werbung',
      card: 'stripe paypal payment payments checkout billing card visa mastercard klarna adyen square pos credit_card subscription πληρωμη πληρωμες καρτα pago zahlung paiement pagamento',
      cash: 'cash money refund payout payroll salary commission budget income fee deposit wallet χρηματα μετρητα μισθος αμοιβη επιστροφη dinero geld argent dinheiro',
      bank: 'bank banking loan treasury government ministry museum irs authority τραπεζα δανειο εφορια ααδε υπουργειο δημος banco banque banca behorde',
      receipt: 'invoice invoices receipt bill quote tax accounting accountant ledger τιμολογιο αποδειξη λογιστης λογιστηριο φπα factura rechnung facture fatura fattura',
      cart: 'cart basket shopping order orders purchase buy παραγγελια παραγγελιες καλαθι αγορα pedido bestellung commande ordine warenkorb',
      shop: 'shop store ecommerce e-commerce eshop e-shop shopify woocommerce marketplace merchant seller retailer market boutique καταστημα μαγαζι εμπορος πωλητης tienda laden geschaft loja negozio magasin',
      package: 'package packages parcel product products item items stock inventory goods npm pypi registry artifact δεμα προιον προιοντα αποθεμα συσκευασια producto produkt produit prodotto paquete paket',
      truck: 'delivery shipping shipment courier driver truck logistics carrier supplier vendor dhl fedex transport μεταφορα μεταφορικη παραδοση κουριερ οδηγος προμηθευτης entrega lieferung livraison consegna lieferant proveedor',
      warehouse: 'warehouse depot fulfillment fulfilment garage αποθηκη almacen lager entrepot magazzino armazem',
      factory: 'factory manufacturer manufacturing production_line εργοστασιο παραγωγη fabrica fabrik usine fabbrica',
      tag: 'price prices pricing discount sale sales offer category label deal τιμη τιμες εκπτωση προσφορα πωλησεις precio preis prix preco prezzo',
      gift: 'gift bonus reward rewards coupon voucher loyalty present referral δωρο κουπονι regalo geschenk cadeau',
      lock: 'auth authentication authorization login signin sign-in signup logout oauth sso auth0 okta keycloak password session identity clerk encryption encrypt vault lock private συνδεση κωδικος κλειδαρια contrasena anmeldung passwort connexion',
      key: 'token tokens jwt key keys apikey secret secrets certificate credential credentials otp 2fa mfa ssl tls license κλειδι αδεια llave schlussel cle chave',
      shield: 'firewall waf security antivirus guard guardrail guardrails protection policy insurance moderation vpn ασφαλεια προστασια ασφαλιστικη seguridad sicherheit securite sicurezza seguranca',
      scale: 'legal lawyer court law compliance judge attorney gdpr notary δικηγορος νομος δικαστηριο συμβολαιογραφος abogado anwalt avocat',
      git: 'git github gitlab bitbucket repo repository branch merge commit pr pull_request',
      flow: 'pipeline workflow ci cd ci/cd actions jenkins airflow n8n zapier make orchestrator orchestration gateway api_gateway load_balancer balancer ingress router_agent dispatcher queue_manager proxy reverse_proxy nginx mcp ροη διαδικασια',
      build: 'build builder compile compiler construction bundler webpack vite hammer κατασκευη χτισιμο',
      test: 'test tests testing qa staging lab experiment sandbox analysis τεστ δοκιμη δοκιμες εργαστηριο prueba',
      rocket: 'deploy deployment release launch production prod ship startup rollout κυκλοφορια εκκινηση',
      boxes: 'kubernetes k8s cluster pods pod microservices microservice services containers fleet nodes',
      box: 'docker container dockerfile image_registry',
      terminal: 'terminal cli shell ssh bash console command script powershell τερματικο',
      bug: 'bug bugs issue issues crash debugger debug malware virus exception βλαβη σφαλμα προβλημα',
      ai: 'ai llm gpt chatgpt claude gemini openai anthropic llama mistral model models copilot genai inference grok deepseek τεχνητη_νοημοσυνη ki ia',
      brain: 'embedding embeddings neural memory brain knowledge thinking reasoning training μνημη',
      chart: 'analytics metrics dashboard statistics stats grafana kpi bi datadog report reports reporting forecast στατιστικα αναφορα αναφορες informe bericht rapport',
      pulse: 'monitoring logs logging log telemetry trace tracing uptime prometheus sentry observability healthcheck παρακολουθηση',
      search: 'search elastic elasticsearch opensearch algolia google bing lookup finder crawler scraper retriever retrieval seo index research αναζητηση ερευνα busqueda suche recherche',
      filter: 'filter rules funnel validation validate validator spam triage parser transform transformer etl φιλτρο κανονες',
      gauge: 'performance speed benchmark limit limiter rate_limiter throttle quota ταχυτητα',
      eye: 'review reviewer lint linter preview viewer observer inspection inspector audit auditor check ελεγχος επιθεωρηση revision prufung',
      file: 'file files document documents doc docs pdf form markdown readme word contract cv resume article paper αρχειο εγγραφο εγγραφα συμβολαιο αιτηση documento dokument fichier vertrag contrato',
      book: 'wiki manual notion confluence book library guide knowledge_base documentation handbook βιβλιο οδηγιες εγχειριδιο libro buch livre livro',
      clock: 'cron scheduler schedule timer clock time timeout delay wait waiting hourly daily χρονος αναμονη ρολοι reloj uhr',
      calendar: 'calendar appointment booking meeting reservation date calendly ημερολογιο ραντεβου κρατηση συναντηση reserva termin cita rendezvous',
      home: 'home house homepage apartment σπιτι κατοικια διαμερισμα casa haus maison',
      office: 'office company business enterprise hq hotel building organization agency corporate headquarters firm partner εταιρεια εταιρια γραφειο ξενοδοχειο κτιριο επιχειρηση oficina empresa buro firma unternehmen bureau entreprise ufficio azienda escritorio',
      school: 'school university student students teacher course class academy learning education σχολειο πανεπιστημιο μαθητης φοιτητης δασκαλος μαθημα escuela schule ecole escola scuola',
      health: 'doctor hospital clinic medical nurse pharmacy health dentist vet γιατρος νοσοκομειο ιατρος κλινικη φαρμακειο medico arzt medecin krankenhaus',
      pin: 'location map maps gps address place geo geocoder τοποθεσια χαρτης διευθυνση ubicacion standort adresse mapa',
      plane: 'flight airline airport travel trip plane drone πτηση ταξιδι αεροπλανο αεροδρομιο vuelo flug vol volo',
      car: 'car vehicle taxi uber ride tesla parking auto αυτοκινητο ταξι οχημα coche voiture carro macchina',
      food: 'restaurant food kitchen chef cook meal dinner lunch menu recipe waiter pizza φαγητο κουζινα εστιατοριο σερβιτορος μαγειρας restaurante kuche cuisine cocina cucina',
      coffee: 'coffee cafe barista cup mug latte milk tea breakfast espresso καφες καφετερια kaffee',
      image: 'image images photo photos picture gallery thumbnail design figma canva εικονα εικονες φωτογραφια imagen bild foto',
      video: 'video videos youtube movie film netflix zoom webcam tiktok βιντεο ταινια',
      music: 'music song audio spotify sound playlist μουσικη τραγουδι musica musik musique',
      mic: 'microphone podcast speech voice whisper transcription siri alexa recorder mic φωνη μικροφωνο',
      camera: 'camera photographer scan scanner instagram cctv καμερα φωτογραφος σαρωση kamera',
      tv: 'tv television chromecast τηλεοραση',
      printer: 'printer print printing εκτυπωτης εκτυπωση drucker impresora imprimante',
      game: 'game games gaming xbox playstation steam nintendo unity unreal controller gamepad παιχνιδι spiel juego jeu',
      router: 'router modem switch access_point ρουτερ',
      wifi: 'wifi wi-fi network lan wlan δικτυο red netzwerk reseau',
      sensor: 'sensor sensors iot antenna beacon radio rfid nfc bluetooth thermostat αισθητηρας',
      chip: 'chip cpu gpu processor hardware firmware arduino raspberry esp32 device devices plc συσκευη',
      idea: 'idea inspiration light lamp bulb insight brainstorm smart ιδεα φως λαμπα idee luz',
      leaf: 'plant garden nature eco farm farmer tree olive olives environment κηπος φυτο δεντρο αγροτης ελια ελιες',
      sun: 'sun solar weather morning summer photovoltaic ηλιος καιρος φωτοβολταικα sol sonne soleil',
      water: 'water rain river sea pump pool irrigation leak νερο βροχη θαλασσα αντλια ποταμι agua wasser eau',
      fire: 'fire heat boiler heating burner gas φωτια λεβητας θερμανση καλοριφερ fuego feuer feu',
      plug: 'power electricity energy charger socket battery plug grid adapter connector ρευμα ενεργεια φορτιστης μπαταρια πριζα energia strom',
      star: 'star stars rating ratings favorite feedback testimonial αξιολογηση κριτικη αστερια αστερι',
      flag: 'goal milestone start finish end begin target objective αρχη τελος στοχος',
      trophy: 'win winner award prize champion leaderboard competition contest νικητης βραβειο',
      heart: 'heart like likes love donation care charity wellness αγαπη καρδια δωρεα',
      yes: 'yes ok done approved approve approval accept accepted complete completed confirmed confirmation paid valid pass passed success ναι εγκριση εγκριθηκε ολοκληρωθηκε ετοιμο επιβεβαιωση si ja oui',
      no: 'no error failed fail failure reject rejected denied cancel cancelled canceled declined blocked invalid οχι απορριψη ακυρωση απορριφθηκε nein non',
      question: 'decision choice question faq if unknown αποφαση ερωτηση',
      trash: 'trash delete bin garbage recycle recycling cleanup σκουπιδια διαγραφη ανακυκλωση',
      download: 'download import input ingest ingestion install installer εισαγωγη ληψη',
      upload: 'upload export output publish εξαγωγη δημοσιευση',
      link: 'link url redirect share hyperlink συνδεσμος',
      webhook: 'webhook webhooks callback',
      plugin: 'plugin extension addon add-on module component integration προσθετο',
      pencil: 'write writer editor author sign signature draft blog edit note notes content designer copywriter υπογραφη σχεδιο συντακτης γραφω',
      clipboard: 'list task tasks todo checklist survey questionnaire ticket tickets jira trello request requirements plan λιστα εργασια εργασιες αιτημα σχεδιασμος tarea aufgabe tache',
      wrench: 'technician repair fix maintenance mechanic tool tools plumber setup config configuration τεχνικος επισκευη συντηρηση υδραυλικος ηλεκτρολογος εργαλεια εργαλειο tecnico techniker werkzeug',
      cloud: 'cloud aws azure gcp cloudflare vercel netlify heroku render cdn hosting saas fastly akamai νεφος nube wolke nuage',
      web: 'web website site browser frontend front-end internet dns domain page landing landing_page wordpress portal webapp nextjs react ιστοσελιδα σελιδα ιντερνετ διαδικτυο navegador webseite pagina',
    },
    { // what kind of machine it is
      phone: 'phone mobile app smartphone ios android iphone κινητο εφαρμογη τηλεφωνο movil handy telefon telephone telefono celular',
      laptop: 'laptop macbook notebook workstation',
      screen: 'desktop pc computer screen monitor display panel ui kiosk υπολογιστης οθονη ordenador rechner ordinateur computador',
      server: 'server servers backend back-end host vm vps machine ec2 origin mainframe apache διακομιστης εξυπηρετητης servidor serveur',
      code: 'api apis sdk endpoint rest graphql grpc library code codebase source κωδικας codigo',
      gear: 'service worker workers engine job jobs process processing system automation daemon handler controller scheduler_service settings cms crm erp υπηρεσια συστημα αυτοματισμος servicio dienst sistema systeme',
    },
    { // who does it
      bot: 'bot chatbot robot agent agents assistant subagent βοηθος ρομποτ πρακτορας',
      users: 'users customers clients team people group community staff crew audience family followers hr public everyone crowd members visitors developers πελατες χρηστες ομαδα κοινο προσωπικο οικογενεια clientes usuarios kunden nutzer equipe utilisateurs equipo',
      user: 'user customer client person visitor buyer guest member admin administrator me you human subscriber employee manager owner applicant patient passenger friend reader operator developer dev engineer programmer player boss recipient freelancer secretary tenant πελατης χρηστης εγω εσυ διαχειριστης υπαλληλος επισκεπτης αγοραστης ιδιοκτητης παραληπτης γραμματεια cliente usuario kunde benutzer utilisateur usuario utente',
    },
  ];

  // Drops accents and case, so "Πελάτης", "πελατης" and "ΠΕΛΑΤΗΣ" are the same word.
  const fold = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ς/g, 'σ');

  const LOOKUP = new Map();
  WORDS.forEach((group, level) => {
    for (const icon in group) for (const word of group[icon].split(' ')) {
      const key = fold(word);
      if (!LOOKUP.has(key)) LOOKUP.set(key, { icon, level });
    }
  });

  function guessIcon(name) {
    if (/[?;\u037E]\s*$/.test(name)) return 'question';
    const words = fold(name.replace(/([a-z])([A-Z])/g, '$1 $2')).split(/[^\p{L}\p{N}/-]+/u).filter(Boolean);
    const tries = [];
    words.forEach((word, i) => {
      if (i) tries.push(words[i - 1] + '_' + word);
      tries.push(word);
      if (/[/-]/.test(word)) tries.push(...word.split(/[/-]+/));
    });
    let best = null;
    for (const word of tries) {
      const hit = LOOKUP.get(word) || (word.length > 3 && word.endsWith('s') && LOOKUP.get(word.slice(0, -1)));
      if (hit && (!best || hit.level <= best.level)) best = hit; // on a tie the later word wins: "Email queue"
    }
    return best ? best.icon : '';
  }

  // Four looks are enough to read a diagram at a glance: people, places where
  // things rest, the outside world, and everything that does the work.
  const ROLE = {};
  'user users'.split(' ').forEach(i => ROLE[i] = 'person');
  'db layers bolt disk folder table file warehouse book'.split(' ').forEach(i => ROLE[i] = 'store');
  ('cloud mail chat send call bell card bank truck shop web phone laptop screen tv printer megaphone search git ai ' +
   'home office school health pin plane car food coffee calendar yes no question').split(' ').forEach(i => ROLE[i] = 'outside');
  const roleOf = node => node.emoji ? 'outside' : ROLE[node.icon] || 'work';

  /* ------------------------------------------------------------------ *
   * 2. Text → model
   * ------------------------------------------------------------------ */

  const ARROW = /<-+>|<[—–]>|-+>|[—–]>|<-+|<[—–]|<=+>|=+>|[→➜➔➡⇒⟶⇢⤏←⬅⇐⟵↔⇄⇆⟷⇔]\uFE0F?/y; // sticky: it is asked at one spot at a time
  const EMOJI = /^(?:\p{Regional_Indicator}{2}|[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*)/u;
  const QUOTES = { '"': '"', '“': '”', '«': '»', '„': '“' };
  const LIMIT = { nodes: 200, edges: 400 };

  const SETTINGS = {
    theme: ['auto', 'cyclades', 'aegean', 'attic', 'olive', 'marble', 'obsidian'],
    direction: ['auto', 'right', 'down'],
    play: ['story', 'flow', 'off'],
    speed: ['slow', 'normal', 'fast'],
    numbers: ['auto', 'on', 'off'],
    icons: ['on', 'off'],
  };

  function readArrow(token) {
    const both = /^<.*>$|[↔⇄⇆⟷⇔]/.test(token);
    return {
      both,
      back: !both && /^<|[←⬅⇐⟵]/.test(token),
      dashed: /--|[—–⇢⤏]/.test(token), // phones turn "--" into a long dash, so that counts too
    };
  }

  // Cuts a line into names, arrows, commas and the text after the colon,
  // leaving anything inside quotes alone.
  function cut(line) {
    const parts = [];
    let text = '', i = 0, start = 0, seenArrow = false;
    const push = () => {
      const lead = text.length - text.trimStart().length;
      parts.push({ text: text.trim(), from: start + lead, to: start + lead + text.trim().length });
      text = '';
    };
    while (i < line.length) {
      const close = QUOTES[line[i]];
      const end = close && /^\s*(\[[^\]]*\]\s*)?$/.test(text) ? line.indexOf(close, i + 1) : -1;
      if (end > 0) { text += line.slice(i, end + 1); i = end + 1; continue; }
      ARROW.lastIndex = i;
      const arrow = ARROW.exec(line);
      if (arrow) {
        push(); parts.push({ arrow: readArrow(arrow[0]), from: i, to: i + arrow[0].length });
        start = i += arrow[0].length; seenArrow = true; continue;
      }
      if (line[i] === ',') { push(); start = ++i; continue; }
      const after = line[i] === ':' ? line.slice(i + 1, i + 3) : null; // "host:3000" and "http://" are not labels
      if (after !== null && (/^(\s|$)/.test(after) || (seenArrow && !/^(\d|\/\/)/.test(after)))) {
        push(); parts.push({ label: line.slice(i + 1).trim(), from: i, to: line.length });
        return { parts, seenArrow };
      }
      text += line[i++];
    }
    push();
    return { parts, seenArrow };
  }

  const BULLET = /^\s*(?:[-*•]\s+|\d+[.)]\s+)?/; // lists pasted from a note or a chat

  // What the parts of a line mean, as [from, to, kind, arrow], so an editor can colour them.
  function marks(line) {
    const text = line.trim(), from = line.indexOf(text);
    if (/^(\/\/|%%|```|~~~)/.test(text)) return [[from, line.length, 'comment']];
    if (/^#+\s/.test(text)) return [[from, line.length, 'title']];
    if (/^@/.test(text)) return [[from, line.length, 'setting']];
    const skip = line.match(BULLET)[0].length, out = [];
    for (const p of cut(line.slice(skip)).parts) {
      const tag = p.text && p.text.match(/^\[[^\]]*\]/);
      if (p.arrow) out.push([skip + p.from, skip + p.to, 'arrow', p.arrow]);
      else if (p.label !== undefined) out.push([skip + p.from, skip + p.to, 'label']);
      else if (tag) out.push([skip + p.from, skip + p.from + tag[0].length, 'icon']);
    }
    return out;
  }

  // A name that the reader above will take back unchanged.
  const quote = s => /[,:<>=→➜➔➡⇒⟶⇢⤏←⬅⇐⟵↔⇄⇆⟷⇔\[\]“”«»„"]|-[->]|[—–]>|^[#@*•-]|^\/\/|^%%|^\d+[.)]\s/.test(s) ? `"${s.replace(/"/g, "'")}"` : s;

  const unquote = s => (QUOTES[s[0]] && s.length > 1 && s.endsWith(QUOTES[s[0]]) ? s.slice(1, -1) : s);
  const tidy = s => String(s)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
    .replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/g, '\uFFFD')
    .replace(/(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '$1\uFFFD');

  function parse(source) {
    if (isMermaid(source)) source = fromMermaid(source);
    const model = { title: '', nodes: [], edges: [], steps: [], settings: {}, issues: [] };
    const known = new Map();
    let full = false;
    const complain = (line, message) => { if (model.issues.length < 50) model.issues.push({ line, message }); };

    function node(raw, line, from) {
      let icon = null, emoji = '', name = raw.trim();
      const all = name.length;
      let own = 0; // how much of it is the name itself, the rest is the icon
      const tagged = name.match(/^\[([^\]]*)\]\s*/);
      if (tagged) {
        const wanted = tagged[1].trim().toLowerCase();
        name = name.slice(tagged[0].length);
        if (EMOJI.test(tagged[1].trim())) emoji = tagged[1].trim().match(EMOJI)[0];
        else if (ICONS[wanted]) icon = wanted;
        else if (/^(none|no|-|)$/.test(wanted)) icon = '';
        else {
          icon = guessIcon(wanted) || null;
          if (!icon) complain(line, `There is no icon called “${wanted}”`);
        }
        own = name.length;
        if (!name) name = wanted;
      }
      const smile = !tagged && name.match(EMOJI);
      if (smile) { emoji = smile[0]; name = name.slice(smile[0].length).trim(); }
      if (!tagged) own = name.length;
      name = unquote(name).replace(/\\n|\s+/g, ' ').trim();
      const key = fold(name) || emoji;
      if (!key) return null;
      let found = known.get(key);
      if (!found) {
        if (model.nodes.length >= LIMIT.nodes) { full = true; return null; }
        found = { id: model.nodes.length, name, icon: null, emoji: '', note: '', line, mentions: [] };
        known.set(key, found);
        model.nodes.push(found);
      }
      if (icon !== null) found.icon = icon;
      if (emoji) found.emoji = emoji;
      found.mentions.push({ line, from, to: from + all, tag: all - own });
      return found;
    }

    tidy(source).replace(/^\uFEFF/, '').split(/\r\n?|\n/).forEach((raw, index) => {
      const line = index + 1;
      let text = raw.trim();
      if (!text || /^(\/\/|%%|```|~~~)/.test(text)) return;

      const heading = text.match(/^#+\s+(.*)$/);
      if (heading) { if (!model.title) model.title = heading[1].trim(); return; }

      const setting = text.match(/^@\s*(\w+)[\s:=]*(.*)$/);
      if (setting) {
        const key = setting[1].toLowerCase(), value = setting[2].trim().toLowerCase();
        if (!SETTINGS[key]) complain(line, `Unknown setting “@${key}”. Try ${Object.keys(SETTINGS).map(k => '@' + k).join(', ')}`);
        else if (!SETTINGS[key].includes(value)) complain(line, `@${key} can be ${SETTINGS[key].join(', ')}`);
        else model.settings[key] = value;
        return;
      }

      const skip = raw.match(BULLET)[0].length;
      text = raw.slice(skip).trim();
      if (!text) return;
      const { parts, seenArrow } = cut(text);
      const label = parts.length && parts[parts.length - 1].label !== undefined ? parts.pop().label : '';

      if (!seenArrow) {
        const name = text.slice(0, label || /:\s*$/.test(text) ? text.length - label.length : text.length).replace(/:\s*$/, '');
        if (/\s>\s/.test(name)) { complain(line, 'An arrow is written ->'); return; }
        const it = node(name, line, skip);
        if (it && label) it.note = label;
        return;
      }

      // Groups of names between arrows: A, B -> C
      const groups = [[]], arrows = [];
      for (const part of parts) {
        if (part.arrow) { arrows.push(part.arrow); groups.push([]); }
        else if (part.text) {
          const it = node(part.text, line, skip + part.from);
          if (it && !groups[groups.length - 1].includes(it)) groups[groups.length - 1].push(it);
        }
      }
      arrows.forEach((arrow, i) => {
        const [left, right] = [groups[i], groups[i + 1]];
        if (!left.length || !right.length) {
          if (!full) complain(line, `The arrow needs a name on ${left.length ? 'its right' : right.length ? 'its left' : 'both sides'}`);
          return;
        }
        const step = { line, edges: [] };
        for (const a of left) for (const b of right) {
          if (model.edges.length >= LIMIT.edges) { full = true; continue; }
          const edge = {
            id: model.edges.length, from: arrow.back ? b.id : a.id, to: arrow.back ? a.id : b.id,
            label: i === arrows.length - 1 ? label : '', dashed: arrow.dashed, both: arrow.both,
            line, step: model.steps.length,
          };
          model.edges.push(edge);
          step.edges.push(edge.id);
        }
        if (step.edges.length) model.steps.push(step);
      });
    });

    if (full) model.issues.unshift({ line: 1, message: `Only the first ${LIMIT.nodes} boxes and ${LIMIT.edges} arrows are drawn` });
    for (const n of model.nodes) {
      if (n.icon === null) n.icon = n.emoji || model.settings.icons === 'off' ? '' : guessIcon(n.name);
      n.role = roleOf(n);
    }
    return model;
  }

  // The same text with one box renamed or given another icon. An icon can be a
  // name, '' for none, or null to go back to the one the words suggest.
  function edit(source, id, change) {
    const lines = linesOf(source), node = parse(lines.join('\n')).nodes[id];
    if (!node) return lines.join('\n');
    const name = change.name && change.name.replace(/\s+/g, ' ').trim(), mentions = node.mentions;
    for (let i = mentions.length - 1; i >= 0; i--) { // from the end, so earlier places stay where they were
      const { line, from, to, tag } = mentions[i], text = lines[line - 1];
      let mark = text.slice(from, from + tag), word = text.slice(from + tag, to);
      if (change.icon !== undefined && node.name) mark = i || change.icon === null ? '' : `[${change.icon || 'none'}]`;
      if (name || !word) word = quote(name || node.name);
      lines[line - 1] = text.slice(0, from) + (mark && word ? mark.trim() + ' ' : mark) + word + text.slice(to);
    }
    return lines.join('\n');
  }

  const linesOf = source => (isMermaid(source) ? fromMermaid(source).trimEnd() : tidy(source).replace(/^\uFEFF/, '')).split(/\r\n?|\n/);

  // The same text with a setting changed. The usual value needs no line of its own.
  const USUAL = { theme: 'auto', direction: 'auto', play: 'story', speed: 'normal', numbers: 'auto', icons: 'on' };
  function set(source, key, value) {
    const lines = linesOf(source), is = l => new RegExp(`^\\s*@\\s*${key}\\b`, 'i').test(l);
    const at = lines.findIndex(is), rest = lines.filter(l => !is(l));
    if (value === USUAL[key]) return rest.join('\n');
    const title = rest.findIndex(l => /^\s*#+\s/.test(l)), top = rest.findIndex(l => l.trim());
    rest.splice(at >= 0 ? at : title >= 0 && title === top ? title + 1 : 0, 0, `@${key} ${value}`);
    return rest.join('\n');
  }

  /* ------------------------------------------------------------------ *
   * 2b. Mermaid → Rhei
   *
   * People already have flowcharts, sequence and state diagrams. This turns
   * the text of one into the text of the other; styling is left behind.
   * ------------------------------------------------------------------ */

  // Reads past whatever may stand first (a code fence, front matter, comments)
  // to the line that says which kind of diagram follows.
  function openMermaid(source) {
    const lines = String(source).split(/\r\n?|\n/);
    let i = 0, title = '';
    const skip = () => {
      for (; i < lines.length && /^\s*(%%.*)?$/.test(lines[i]); i++) {
        if (/^\s*%%\{/.test(lines[i])) while (i < lines.length && !lines[i].includes('}%%')) i++;
      }
    };
    skip();
    if (/^\s*(```|~~~)\s*mermaid\b/.test(lines[i])) { i++; skip(); }
    if (/^\s*---\s*$/.test(lines[i])) {
      for (i++; i < lines.length && !/^\s*---\s*$/.test(lines[i]); i++) if (/^\s*title:/.test(lines[i])) title = lines[i].replace(/^\s*title:/, '').trim().replace(/^(["'])(.*)\1$/, '$2');
      i++; skip();
    }
    const head = (lines[i] || '').match(/^\s*(?:(graph|flowchart)(?=\s+(?:TB|TD|BT|LR|RL)\b|\s*;|\s*$)|(sequenceDiagram|stateDiagram(?:-v2)?)(?=\s|;|$))[ \t]*(TB|TD|BT|LR|RL)?/);
    return head && { title, kind: head[1] || head[2], way: head[3], lines: [lines[i].slice(head[0].length)].concat(lines.slice(i + 1)) };
  }
  const isMermaid = text => Boolean(openMermaid(text));

  function fromMermaid(source) {
    const opened = openMermaid(source);
    if (!opened) return null;
    const { kind, way } = opened, chart = /^(graph|flowchart)$/.test(kind);
    const out = [], names = new Map(), given = new Set();
    const clean = s => s.trim().replace(/^"([^]*)"$/, '$1').replace(/^`([^]*)`$/, '$1').replace(/<br\s*\/?>/gi, ' ').replace(/<\/?[a-z][^>]*>/gi, '')
      .replace(/\bfa[bsrl]?:fa-[\w-]+\s*/g, '').replace(/\*\*|__/g, '').replace(/#quot;/g, '"').replace(/#(\d+);/g, (_, n) => String.fromCodePoint(Math.min(+n, 0x10FFFF)))
      .replace(/&(amp|lt|gt|quot);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"' })[e]).replace(/\\n|\s+/g, ' ').trim();
    const rows = [];
    for (let i = 0; i < opened.lines.length; i++) {
      let row = opened.lines[i].replace(/%%.*$/, '').replace(/\s+/g, ' ').trim();
      if (/^(```|~~~)/.test(row)) break; // the end of the code fence
      if (/^accDescr ?\{/.test(row)) { while (i < opened.lines.length && !opened.lines[i].includes('}')) i++; continue; }
      if (/"`[^`]*$/.test(row)) for (let k = 0; k < 9 && i + 1 < opened.lines.length && !/`"/.test(row); k++) row += ' ' + opened.lines[++i].trim(); // text over several lines
      if (row) rows.push(row);
    }
    const named = rows.map(row => row.match(chart ? /^accTitle ?: ?(.+)$/ : /^(?:accTitle|title) ?:? (.+)$/)).find(Boolean);
    if (opened.title || named) out.push('# ' + clean(opened.title || named[1]));
    if (way) out.push('@direction ' + (/LR|RL/.test(way) ? 'right' : 'down'));
    if (out.length) out.push('');

    // The name a person should see for a Mermaid id, with its icon the first time.
    const show = id => {
      const known = names.get(id) || { name: id };
      const first = !given.has(id);
      given.add(id);
      return (first && known.icon ? `[${known.icon}] ` : '') + quote(known.name || id);
    };
    const line = (a, b, label, dashed, both, back) => out.push(`${a} ${both ? (dashed ? '<-->' : '<->') : back ? (dashed ? '<--' : '<-') : dashed ? '-->' : '->'} ${b}${label ? ': ' + label : ''}`);

    if (kind === 'sequenceDiagram') {
      for (const row of rows) {
        const who = row.match(/^(?:create\s+)?(participant|actor)\s+(.+?)(?:\s+as\s+(.+))?$/);
        if (who) { names.set(who[2].trim(), { name: clean(who[3] || who[2]), icon: who[1] === 'actor' && !ROLE[guessIcon(who[3] || who[2])] ? 'user' : '' }); continue; }
        const say = row.match(/^(.+?)\s*(<<-->>|<<->>|--?>>?|--?[x)])\s*[+-]?\s*([^:]+?)\s*(?::\s*(.*))?$/);
        if (say && !/^(note|loop|alt|else|opt|par|and|rect|end|activate|deactivate|autonumber|box|critical|option|break|links?|title|destroy)\b/i.test(row)) {
          line(show(say[1].trim()), show(say[3].trim()), clean(say[4] || ''), say[2].includes('--'), say[2].startsWith('<<'));
        }
      }
      return out.join('\n') + '\n';
    }

    if (kind.startsWith('stateDiagram')) {
      for (const row of rows) {
        const named = row.match(/^state\s+"([^"]+)"\s+as\s+(\S+)/) || (/-->/.test(row) ? null : (m => m && [0, m[2], m[1]])(row.match(/^([\w-]+)\s*:\s*(.+)$/)));
        if (named) { names.set(named[2], { name: clean(named[1]) }); continue; }
        const go = row.match(/^(\[\*\]|[^\s:]+)\s*-->\s*(\[\*\]|[^\s:]+)\s*(?::\s*(.*))?$/);
        if (go) line(go[1] === '[*]' ? 'Start' : show(go[1]), go[2] === '[*]' ? 'End' : show(go[2]), clean(go[3] || ''));
      }
      return out.join('\n') + '\n';
    }

    // Flowcharts: walk each line, box by box and arrow by arrow.
    const SHAPES = [['(((', ')))'], ['((', '))'], ['([', '])'], ['[[', ']]'], ['[(', ')]', 'db'], ['[/', '/]'], ['[/', '\\]'], ['[\\', '\\]'], ['[\\', '/]'], ['{{', '}}'], ['{', '}', 'question'], ['[', ']'], ['(', ')'], ['>', ']']];
    const LINK = /^\s*(?:[\w-]+@)?([<ox]?)(--+|==+|-\.+-?|~~~+)([>ox]?)(?![-=.])/;
    const OPEN = /^\s*(?:[\w-]+@)?([<ox]?)(--|==|-\.)\s*(?![->=.])([^]+?)\s*(--+|==+|\.+-)([>ox]?)/;
    for (const whole of rows.flatMap(row => row.split(/;(?=(?:[^"]*"[^"]*")*[^"]*$)/))) {
      let rest = whole.trim();
      const group = rest.match(/^subgraph\s+([\w-]+)\s*\[(.+)\]$/) || rest.match(/^subgraph\s+(.+)$/);
      if (group) { names.set(group[1].trim(), { name: clean(group[2] || group[1]) }); continue; }
      if (!rest || /^(end|direction|classDef|class|style|linkStyle|click|accTitle|accDescr)\b/.test(rest)) continue;
      const box = () => {
        const id = rest.match(/^\s*([^\s[\](){}<>|&;:"@=~-](?:[^\s[\](){}<>|&;:"@=~-]|-(?![-.>]))*)/);
        if (!id) return null;
        rest = rest.slice(id[0].length);
        for (const [open, close, icon] of SHAPES) if (rest.startsWith(open)) {
          const quoted = rest.slice(open.length).match(/^\s*"([^"]*)"\s*/);
          const stop = quoted ? open.length + quoted[0].length : rest.indexOf(close, open.length);
          if (stop < 0 || !rest.startsWith(close, stop)) continue;
          const name = clean(quoted ? quoted[1] : rest.slice(open.length, stop));
          names.set(id[1], { name: name || id[1], icon: icon === 'question' && guessIcon(name) === 'question' ? '' : icon });
          rest = rest.slice(stop + close.length);
          break;
        }
        const modern = rest.match(/^@\{([^}]*)\}/);
        if (modern) {
          const label = modern[1].match(/label:\s*"([^"]*)"/), shape = (modern[1].match(/shape:\s*([\w-]+)/) || [])[1];
          names.set(id[1], { name: clean(label ? label[1] : id[1]), icon: /^(cyl|cylinder|db|database)$/.test(shape) ? 'db' : /^(diam|diamond|decision|question)$/.test(shape) ? 'question' : '' });
          rest = rest.slice(modern[0].length);
        }
        rest = rest.replace(/^:::[\w-]+/, '');
        return id[1];
      };
      const several = () => {
        const list = [];
        do { const id = box(); if (!id) break; list.push(id); } while (/^\s*&/.test(rest) && (rest = rest.replace(/^\s*&/, '')));
        return list;
      };
      let from = several();
      if (from.length && !rest.trim() && !given.has(from[0])) { if (names.has(from[0])) out.push(show(from[0])); continue; }
      while (from.length && rest.trim()) {
        const open = rest.match(OPEN), link = open || rest.match(LINK);
        if (!link) break;
        rest = rest.slice(link[0].length);
        let label = open ? open[3] : '';
        const tip = open ? open[5] : link[3], body = link[2];
        const piped = rest.match(/^\s*\|([^|]*)\|/);
        if (piped) { label = piped[1]; rest = rest.slice(piped[0].length); }
        const to = several();
        if (!to.length) break;
        if (!body.startsWith('~')) line(from.map(show).join(', '), to.map(show).join(', '), clean(label), body.includes('.'), Boolean(link[1] && tip), Boolean(link[1] && !tip));
        from = to;
      }
    }
    return out.join('\n') + '\n';
  }

  /* ------------------------------------------------------------------ *
   * 3. Measuring text without a browser
   *
   * Widths of a Helvetica-like face in 1/1000 em. The boxes carry enough
   * padding to absorb the difference between system fonts.
   * ------------------------------------------------------------------ */

  const WIDTHS = {};
  [[230, "ijl'|"], [290, ' !,./:;I[]\\ftιΙ'], [345, '()-r`"'], [400, '*{}'], [510, 'ckszJvxy^τζξεςгтзс'],
   [545, 'γνκэхчьук'], [565, '0123456789Labdeghnopqu_#$?λχΓ'], [600, '+<=>~αβδηθμορσυΓабвеийлнопрця'],
   [620, 'FTZΕΖΞΡΣΤΥΧ'], [650, 'πдъБВЕЗКРТУХЧЬ'], [680, '&ABEKPSVXYΑΒΔΚΛАЛСЯЭ'], [740, 'CDHNRUwφψΗΝΠΩмыИЙНПЦД'], [790, 'GOQωΘΟО'],
   [860, 'MmΜΦΨшщюжфМЫЪФ'], [900, '%'], [960, 'W'], [1020, '@ЖШЩЮ']]
    .forEach(([w, chars]) => { for (const c of chars) WIDTHS[c] = w; });

  function textWidth(text, size, bold) {
    let sum = 0;
    for (const c of text.normalize('NFD')) {
      const code = c.codePointAt(0);
      sum += WIDTHS[c] !== undefined ? WIDTHS[c]
        : /[\p{M}\u200B-\u200F\uFE00-\uFE0F]/u.test(c) ? 0
        : /\p{Extended_Pictographic}/u.test(c) ? 1300
        : (code >= 0x1100 && code <= 0x11FF) || (code >= 0x2E80 && code <= 0xD7FF) || (code >= 0xF900 && code <= 0xFAFF) || (code >= 0xFF00 && code <= 0xFF60) || code >= 0x20000 ? 1000
        : /\p{Script=Greek}/u.test(c) ? (/\p{Lu}/u.test(c) ? 670 : 550)
        : /\p{Lu}/u.test(c) ? 730 : 590;
    }
    return sum * size / 1000 * (bold ? 1.06 : 1);
  }

  function wrap(text, size, bold, max, lines) {
    text = [...text].slice(0, lines * 80).join(''); // more than this can never be shown
    const fits = limit => {
      const out = [''];
      for (const word of text.split(' ')) {
        const last = out[out.length - 1];
        if (last && textWidth(last + ' ' + word, size, bold) <= limit) { out[out.length - 1] = last + ' ' + word; continue; }
        if (last) out.push('');
        let piece = '';
        for (const c of word) { // a word wider than the box is broken where it has to be
          if (piece && textWidth(piece + c, size, bold) > limit) { out[out.length - 1] = piece; out.push(''); piece = ''; }
          piece += c;
        }
        out[out.length - 1] = piece;
      }
      return out;
    };
    let best = fits(max);
    if (best.length > lines) {
      best = best.slice(0, lines);
      let last = [...best[lines - 1]];
      while (last.length > 1 && textWidth(last.join('') + '…', size, bold) > max) last.pop();
      best[lines - 1] = last.join('').trimEnd() + '…';
      return best;
    }
    // Narrow the block while it keeps its line count, so lines come out even.
    for (let limit = max - 6; best.length > 1 && limit > 40; limit -= 6) {
      const next = fits(limit);
      if (next.length > best.length || next.some(l => textWidth(l, size, bold) > limit)) break;
      best = next;
    }
    return best;
  }

  /* ------------------------------------------------------------------ *
   * 4. Model → positions
   *
   * A layered layout in the tradition of Sugiyama and Graphviz: break the
   * cycles, give every box a rank, order each rank to avoid crossings, then
   * pull connected things into line. Work happens in two abstract axes, r
   * (along the ranks) and o (across them), so "right" and "down" share it.
   * ------------------------------------------------------------------ */

  const NAME = 14, NOTE = 11.5, LABEL = 12.5, TITLE = 19;

  function nodeBox(node) {
    const art = node.icon || node.emoji;
    const name = node.name ? wrap(node.name, NAME, true, 136, 3) : [];
    const note = node.note ? wrap(node.note, NOTE, false, 150, 3) : [];
    const wide = Math.max(0, ...name.map(l => textWidth(l, NAME, true)), ...note.map(l => textWidth(l, NOTE, false)));
    const w = Math.max(art ? 96 : 72, Math.round(wide + 34));
    const h = (art ? 14 + 26 + (name.length ? 7 : 0) : 14) + name.length * 18 + (note.length ? 2 + note.length * 15 : 0) + (art && !name.length ? 14 : 13);
    return { w, h, body: h, name, note, art };
  }

  function labelBox(text, number, max) {
    const lines = text ? wrap(text, LABEL, false, max, 4) : [];
    if (!lines.length && !number) return { w: 0, h: 0, lines, number };
    const wide = Math.max(0, ...lines.map(l => textWidth(l, LABEL, false)));
    const digits = number ? Math.max(18, textWidth(String(number), 11, true) + 9) : 0;
    const w = lines.length ? wide + (number ? digits + 5 + 4 : 9) + 9 : digits + 6;
    return { w: Math.round(w), h: Math.max(number ? 24 : 21, lines.length * 16 + 6), lines, number, digits };
  }

  // Shortest total arrow length: the network simplex method of Gansner et al.
  function assignRanks(count, edges) {
    const rank = new Array(count).fill(0);
    const waiting = new Array(count).fill(0);
    edges.forEach(e => waiting[e.b]++);
    const ready = [];
    for (let v = 0; v < count; v++) if (!waiting[v]) ready.push(v);
    for (let i = 0; i < ready.length; i++) for (const e of edges) if (e.a === ready[i]) {
      rank[e.b] = Math.max(rank[e.b], rank[e.a] + 2);
      if (!--waiting[e.b]) ready.push(e.b);
    }
    const slack = e => rank[e.b] - rank[e.a] - 2;
    const inside = new Array(count).fill(false), tree = [];
    inside[0] = true;
    for (let size = 1; size < count;) {
      let best = null;
      for (const e of edges) if (inside[e.a] !== inside[e.b] && (!best || slack(e) < slack(best))) best = e;
      if (!best) break;
      const move = inside[best.a] ? slack(best) : -slack(best);
      if (move) for (let v = 0; v < count; v++) if (inside[v]) rank[v] += move;
      inside[best.a] = inside[best.b] = true;
      tree.push(best); size++;
    }
    for (let round = 0, swapped = true; swapped && round < 60; round++) {
      swapped = false;
      for (let i = 0; i < tree.length; i++) {
        const near = new Array(count).fill(false), stack = [tree[i].a];
        near[tree[i].a] = true;
        while (stack.length) {
          const v = stack.pop();
          tree.forEach((e, j) => {
            if (j === i) return;
            const w = e.a === v ? e.b : e.b === v ? e.a : -1;
            if (w >= 0 && !near[w]) { near[w] = true; stack.push(w); }
          });
        }
        let value = 0, enter = null;
        for (const e of edges) {
          if (near[e.a] && !near[e.b]) value++;
          else if (!near[e.a] && near[e.b]) { value--; if (!enter || slack(e) < slack(enter)) enter = e; }
        }
        if (value < 0 && enter) {
          const move = slack(enter);
          if (move) for (let v = 0; v < count; v++) if (!near[v]) rank[v] += move;
          tree[i] = enter; swapped = true;
        }
      }
    }
    const low = Math.min(...rank);
    return rank.map(r => r - low);
  }

  // Least-squares positions for a row whose order and minimum gaps are fixed
  // (pool-adjacent-violators, exact in one pass).
  function settle(want, weight, gaps) {
    const blocks = [];
    let shift = 0;
    const offset = want.map((_, i) => (shift += i ? gaps[i - 1] : 0));
    want.forEach((value, i) => {
      let block = { sum: (value - offset[i]) * weight[i], weight: weight[i], count: 1 };
      while (blocks.length && blocks[blocks.length - 1].sum / blocks[blocks.length - 1].weight > block.sum / block.weight) {
        const last = blocks.pop();
        block = { sum: last.sum + block.sum, weight: last.weight + block.weight, count: last.count + block.count };
      }
      blocks.push(block);
    });
    const out = [];
    for (const b of blocks) for (let k = 0; k < b.count; k++) out.push(b.sum / b.weight + offset[out.length]);
    return out;
  }

  function crossings(upper, lower, pos, down) {
    const ends = [];
    upper.forEach(v => down[v].map(w => pos[w]).sort((a, b) => a - b).forEach(p => ends.push(p)));
    const size = lower.length + 1, tree = new Array(size + 1).fill(0);
    let count = 0;
    ends.forEach((p, i) => {
      let seen = 0;
      for (let k = p + 1; k > 0; k -= k & -k) seen += tree[k];
      count += i - seen;
      for (let k = p + 1; k <= size; k += k & -k) tree[k]++;
    });
    return count;
  }

  function orderRanks(ranks, up, down, count, effort) {
    const pos = new Array(count).fill(0);
    const place = row => row.forEach((v, i) => { pos[v] = i; });
    const total = () => { let c = 0; for (let r = 1; r < ranks.length; r++) c += crossings(ranks[r - 1], ranks[r], pos, down); return c; };
    ranks.forEach(place);
    let best = ranks.map(row => row.slice()), least = total();
    const pair = (a, b, side) => { let c = 0; for (const x of side[a]) for (const y of side[b]) c += (pos[x] > pos[y]) - (pos[x] < pos[y]); return c; };
    for (let round = 0; round < 4 + 24 * effort && least; round++) {
      const forward = round % 2 === 0, side = forward ? up : down;
      for (let k = 0; k < ranks.length; k++) {
        const row = ranks[forward ? k : ranks.length - 1 - k];
        const mean = new Map(row.map(v => [v, side[v].length ? side[v].reduce((s, w) => s + pos[w], 0) / side[v].length : null]));
        const moving = row.filter(v => mean.get(v) !== null).sort((a, b) => mean.get(a) - mean.get(b) || (round % 4 > 1 ? pos[b] - pos[a] : pos[a] - pos[b]));
        for (let i = 0, m = 0; i < row.length; i++) if (mean.get(row[i]) !== null) row[i] = moving[m++];
        place(row);
      }
      for (let again = true, guard = 0; again && guard < 8; guard++) { // swap neighbours while it helps
        again = false;
        for (const row of ranks) for (let i = 1; i < row.length; i++) {
          if (pair(row[i - 1], row[i], up) + pair(row[i - 1], row[i], down) > 0) {
            [row[i - 1], row[i]] = [row[i], row[i - 1]];
            place(row); again = true;
          }
        }
      }
      const now = total();
      if (now < least) { least = now; best = ranks.map(row => row.slice()); }
    }
    return best;
  }

  function layoutPart(ids, edges, boxes, labels, right) {
    const local = new Map(ids.map((id, i) => [id, i]));
    const along = id => right ? boxes[id].w : boxes[id].h;
    const across = id => right ? boxes[id].h : boxes[id].w;

    // Arrows are taken in the order they were written; one that would close a
    // circle is laid out backwards. That is how a reply finds its way home.
    const loops = edges.filter(e => e.from === e.to), links = [];
    const next = ids.map(() => []);
    const reaches = (from, to) => {
      const seen = new Set([from]), stack = [from];
      while (stack.length) {
        const v = stack.pop();
        if (v === to) return true;
        for (const w of next[v]) if (!seen.has(w)) { seen.add(w); stack.push(w); }
      }
      return false;
    };
    for (const e of edges) if (e.from !== e.to) {
      const a = local.get(e.from), b = local.get(e.to), back = reaches(b, a);
      const link = back ? { a: b, b: a, edge: e, back } : { a, b, edge: e, back };
      next[link.a].push(link.b);
      links.push(link);
    }
    const rank = assignRanks(ids.length, links);

    // Every item that takes room: boxes, labels, and the bends of long arrows.
    ids.forEach((id, i) => {
      const busy = Math.max(links.filter(l => l.a === i).length, links.filter(l => l.b === i).length);
      const side = right ? 'h' : 'w';
      boxes[id][side] = Math.max(boxes[id][side], (busy - 1) * 18 + 36);
    });
    const items = ids.map((id, i) => {
      const own = loops.filter(e => e.from === id);
      const extra = own.reduce((s, e) => s + 30 + (right ? labels[e.id].h : labels[e.id].w), 0);
      const wide = Math.max(along(id), ...own.map(e => right ? labels[e.id].w : labels[e.id].h)); // a loop's label may be wider than its box
      return { kind: 'box', id, rank: rank[i], along: wide, across: across(id) + 2 * extra, loops: own };
    });
    const up = ids.map(() => []), down = ids.map(() => []);
    const join = (a, b) => { down[a].push(b); up[b].push(a); };
    for (const link of links) {
      const from = rank[link.a], span = rank[link.b] - from;
      const middle = from + 1 + 2 * Math.floor((span / 2 - 1) / 2 + (link.back ? 0.5 : 0));
      const label = labels[link.edge.id];
      let prev = link.a;
      link.via = [];
      for (let r = from + 1; r < rank[link.b]; r++) {
        const v = items.length, here = r === middle && label.w;
        items.push(here ? { kind: 'label', rank: r, along: right ? label.w : label.h, across: right ? label.h : label.w }
                        : { kind: 'bend', rank: r, along: 0, across: 2 });
        up.push([]); down.push([]);
        join(prev, v); link.via.push(v); prev = v;
        if (r === middle) link.label = v;
      }
      join(prev, link.b);
    }

    // First order: walk the story from its beginning.
    const ranks = Array.from({ length: Math.max(...items.map(i => i.rank)) + 1 }, () => []);
    const seen = new Array(items.length).fill(false);
    const visit = start => {
      const stack = [start];
      while (stack.length) {
        const v = stack.pop();
        if (seen[v]) continue;
        seen[v] = true;
        ranks[items[v].rank].push(v);
        for (let i = down[v].length - 1; i >= 0; i--) stack.push(down[v][i]);
      }
    };
    ids.map((_, i) => i).sort((a, b) => rank[a] - rank[b] || a - b).forEach(visit);
    const effort = Math.min(1, 1000 / items.length); // very large diagrams get a little less polish
    const rows = orderRanks(ranks, up, down, items.length, effort);

    // Across: pull neighbours into line, keeping the order and the gaps.
    const gap = (a, b) => {
      const kinds = a.kind + b.kind;
      return (a.across + b.across) / 2 + (kinds === 'boxbox' ? 34 : kinds.includes('box') ? 22 : kinds === 'labellabel' ? 10 : 16);
    };
    const gaps = rows.map(row => row.slice(1).map((v, i) => gap(items[row[i]], items[v])));
    const o = new Array(items.length).fill(0);
    rows.forEach((row, r) => {
      let at = 0;
      row.forEach((v, i) => { o[v] = (at += i ? gaps[r][i - 1] : 0); });
      row.forEach(v => { o[v] -= at / 2; });
    });
    const pull = (v, w) => (items[v].kind === 'box') + (items[w].kind === 'box') === 2 ? 1 : items[v].kind === 'box' || items[w].kind === 'box' ? 2 : 6;
    const relax = target => {
      let moved = 0;
      rows.forEach((row, r) => {
        const want = [], weight = [];
        for (const v of row) { const t = target(v); want.push(t[0]); weight.push(t[1]); }
        settle(want, weight, gaps[r]).forEach((x, i) => { moved = Math.max(moved, Math.abs(x - o[row[i]])); o[row[i]] = x; });
      });
      return moved;
    };
    const mean = v => {
      let sum = 0, weight = 0;
      for (const w of up[v].concat(down[v])) { const p = pull(v, w); sum += o[w] * p; weight += p; }
      return weight ? [sum / weight, weight] : [o[v], 0.01];
    };
    for (let i = 0; i < 30 + 270 * effort && relax(mean) > 0.05; i++);
    // Nearly straight is worse than straight.
    for (let i = 0; i < 6; i++) relax(v => {
      const near = up[v].concat(down[v]).map(w => o[w]).filter(x => Math.abs(x - o[v]) < 16);
      if (!near.length) return [o[v], 4];
      near.sort((a, b) => Math.abs(a - o[v]) - Math.abs(b - o[v]));
      return [near[0], 1];
    });

    // Along: a gap grows when arrows have to climb far, so curves stay gentle.
    const thick = rows.map(row => Math.max(0, ...row.map(v => items[v].along)));
    const climb = rows.map(() => 0);
    down.forEach((list, v) => list.forEach(w => { climb[items[v].rank] = Math.max(climb[items[v].rank], Math.abs(o[v] - o[w])); }));
    const start = [], end = [];
    rows.forEach((_, r) => {
      start[r] = r ? end[r - 1] + 27 + Math.min(46, Math.max(0, climb[r - 1] - 24) * 0.26) : 0;
      end[r] = start[r] + thick[r];
    });
    const mid = v => (start[items[v].rank] + end[items[v].rank]) / 2;

    // Ports: where arrows touch a box. Each slides toward the thing it is
    // connected to, but keeps its distance from the others.
    const dock = () => ids.forEach((id, v) => {
      for (const side of ['a', 'b']) {
        const ends = links.filter(l => l[side] === v)
          .map(l => ({ l, to: o[side === 'a' ? l.via[0] : l.via[l.via.length - 1]] }))
          .sort((x, y) => x.to - y.to);
        if (!ends.length) continue;
        const reach = Math.max(0, across(id) / 2 - 18);
        const apart = ends.length > 1 ? Math.min(20, 2 * reach / (ends.length - 1)) : 0;
        const want = ends.map(e => Math.max(o[v] - reach, Math.min(o[v] + reach, e.to)));
        const at = settle(want, want.map(() => 1), ends.slice(1).map(() => apart));
        for (let i = at.length - 1, top = o[v] + reach; i >= 0; i--, top -= apart) at[i] = Math.min(at[i], top);
        for (let i = 0, low = o[v] - reach; i < at.length; i++, low += apart) at[i] = Math.max(at[i], low);
        ends.forEach((e, i) => { e.l[side + 'Port'] = at[i]; });
      }
    });
    dock();
    // With the ports known, labels and bends slide until their arrow is as straight as it can be.
    const between = new Map();
    links.forEach(l => l.via.forEach((v, i) => between.set(v, () =>
      ((i ? o[l.via[i - 1]] : l.aPort) + (i < l.via.length - 1 ? o[l.via[i + 1]] : l.bPort)) / 2)));
    for (let i = 0; i < 12; i++) {
      relax(v => between.has(v) ? [between.get(v)(), 1] : [o[v], 1e7]);
      dock();
    }

    const HIDE = 9; // arrows start and end a little under the boxes, so drops slip in and out
    const wires = links.map(link => {
      const from = mid(link.a) + along(ids[link.a]) / 2, to = mid(link.b) - along(ids[link.b]) / 2;
      const oa = link.aPort, ob = link.bPort;
      // Long labels and boxes are passed in a straight line; small things on a slope are passed on that slope.
      const stops = [{ r0: from - HIDE, r1: end[rank[link.a]], o: oa, m: 0 }];
      const only = link.via.length === 1 && link.via[0];
      const sweep = only && thick[items[only].rank] <= 26 && Math.abs(o[only] - (oa + ob) / 2) < 1.5; // nothing in the way: one clean curve
      if (!sweep) link.via.forEach((v, i) => {
        const r = items[v].rank;
        const drift = Math.max(Math.abs(o[v] - (i ? o[link.via[i - 1]] : oa)), Math.abs(o[v] - (i < link.via.length - 1 ? o[link.via[i + 1]] : ob)));
        const soft = items[v].along <= 26 && (thick[r] <= 26 || drift <= 14);
        const steep = Math.min(1.2, 14 / (thick[r] / 2 || 1));
        stops.push(soft ? { r0: mid(v), r1: mid(v), o: o[v], steep } : { r0: start[r], r1: end[r], o: o[v], m: 0 });
      });
      stops.push({ r0: start[rank[link.b]], r1: to + HIDE, o: ob, m: 0 });
      stops.forEach((s, i) => {
        if (s.m === 0) return;
        const before = (s.o - stops[i - 1].o) / (s.r0 - stops[i - 1].r1), after = (stops[i + 1].o - s.o) / (stops[i + 1].r0 - s.r1);
        s.m = before * after > 0 ? Math.sign(before) * Math.min(s.steep, 2 * before * after / Math.abs(before + after)) : 0;
      });
      const points = [[stops[0].r0, oa]]; // one start, then curves of three points each
      stops.forEach((s, i) => {
        if (i) {
          const p = stops[i - 1], reach = (s.r0 - p.r1) * (s.m || p.m ? 0.42 : 0.5);
          points.push([p.r1 + reach, p.o + p.m * reach], [s.r0 - reach, s.o - s.m * reach], [s.r0, s.o]);
        }
        const run = s.r1 - points[points.length - 1][0];
        if (run > 0.01) points.push([s.r1 - run * 2 / 3, s.o], [s.r1 - run / 3, s.o], [s.r1, s.o]);
      });
      if (link.back) points.reverse();
      return {
        edge: link.edge.id, points, rank: items[link.back ? link.b : link.a].rank,
        tips: [{ r: link.back ? from : to, o: link.back ? oa : ob, dir: link.back ? 'back' : 'ahead' }]
          .concat(link.edge.both ? { r: link.back ? to : from, o: link.back ? ob : oa, dir: link.back ? 'ahead' : 'back' } : []),
        label: !labels[link.edge.id].w ? null
          : sweep ? { r: (end[rank[link.a]] + start[rank[link.b]]) / 2, o: (oa + ob) / 2 } : { r: mid(link.label), o: o[link.label] },
      };
    });
    items.forEach((item, v) => {
      let edgeO = item.kind === 'box' && o[v] - across(item.id) / 2;
      let reach = 0;
      for (const e of item.loops || []) {
        const size = right ? labels[e.id].h : labels[e.id].w, r = mid(v), high = 30 + reach + size / 2;
        const lift = high / 0.75;
        wires.push({
          edge: e.id, rank: item.rank,
          points: [[r - 15, edgeO + HIDE], [r - 32, edgeO - lift + HIDE], [r + 32, edgeO - lift + HIDE], [r + 15, edgeO + HIDE]],
          tips: [{ r: r + 15, o: edgeO, dir: 'side' }].concat(e.both ? { r: r - 15, o: edgeO, dir: 'side' } : []),
          label: size ? { r, o: edgeO - high + HIDE / 2 } : null,
        });
        reach += 30 + size;
      }
    });
    return { spots: ids.map((id, v) => ({ id, r: mid(v), o: o[v] })), wires };
  }

  function layout(model, right, numbered) {
    const boxes = model.nodes.map(nodeBox);
    const labels = model.edges.map(e => labelBox(e.label, numbered ? e.step + 1 : 0, right ? 128 : 170));

    // Islands that share no arrow are laid out alone and stacked.
    const home = model.nodes.map((_, i) => i);
    const find = i => { while (home[i] !== i) i = home[i] = home[home[i]]; return i; };
    model.edges.forEach(e => { const a = find(e.from), b = find(e.to); home[Math.max(a, b)] = Math.min(a, b); });
    const parts = new Map(), alone = [];
    const linked = new Set(model.edges.flatMap(e => [e.from, e.to]));
    model.nodes.forEach(n => {
      if (!linked.has(n.id)) { alone.push(n.id); return; }
      const key = find(n.id);
      if (!parts.has(key)) parts.set(key, []);
      parts.get(key).push(n.id);
    });

    const placed = { boxes, labels, spots: [], wires: [] };
    let floor = 0;
    const add = part => {
      const low = Math.min(...part.reach.map(p => p[0])), high = Math.max(...part.reach.map(p => p[1]));
      const shift = floor - low;
      part.spots.forEach(s => placed.spots.push({ id: s.id, r: s.r, o: s.o + shift }));
      part.wires.forEach(w => placed.wires.push(Object.assign(w, {
        points: w.points.map(p => [p[0], p[1] + shift]),
        tips: w.tips.map(t => Object.assign(t, { o: t.o + shift })),
        label: w.label && { r: w.label.r, o: w.label.o + shift },
      })));
      floor += high - low + 44;
    };
    const span = (id, o) => { const half = (right ? boxes[id].h : boxes[id].w) / 2; return [o - half, o + half]; };
    for (const ids of parts.values()) {
      const inside = new Set(ids);
      const part = layoutPart(ids, model.edges.filter(e => inside.has(e.from)), boxes, labels, right);
      part.reach = part.spots.map(s => span(s.id, s.o)).concat(part.wires.flatMap(w => w.points.map(p => [p[1], p[1]])
        .concat(w.label ? [[w.label.o - (right ? labels[w.edge].h : labels[w.edge].w) / 2, w.label.o + (right ? labels[w.edge].h : labels[w.edge].w) / 2]] : [])));
      add(part);
    }
    if (alone.length) { // boxes without arrows stand in rows
      const perRow = right ? 6 : 1;
      for (let i = 0; i < alone.length; i += perRow) {
        let at = 0;
        const spots = alone.slice(i, i + perRow).map(id => {
          const size = right ? boxes[id].w : boxes[id].h, r = at + size / 2;
          at += size + 30;
          return { id, r, o: 0 };
        });
        add({ spots, wires: [], reach: spots.map(s => span(s.id, 0)) });
        floor -= 14;
      }
    }

    // From (r, o) to the page.
    const xy = (r, o) => right ? [r, o] : [o, r];
    const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    const grow = (x, y, w, h) => { box.x0 = Math.min(box.x0, x - w / 2); box.x1 = Math.max(box.x1, x + w / 2); box.y0 = Math.min(box.y0, y - h / 2); box.y1 = Math.max(box.y1, y + h / 2); };
    const nodes = [];
    placed.spots.forEach(s => { const [x, y] = xy(s.r, s.o); nodes[s.id] = Object.assign({ x, y }, boxes[s.id]); grow(x, y, boxes[s.id].w, boxes[s.id].h); });
    const edges = [];
    placed.wires.forEach(w => {
      const label = w.label && (([x, y]) => Object.assign({ x, y }, labels[w.edge]))(xy(w.label.r, w.label.o));
      if (label) grow(label.x, label.y, label.w, label.h);
      const points = w.points.map(p => xy(p[0], p[1]));
      trace(points).forEach(p => grow(p[0], p[1], 4, 4));
      const turn = { ahead: right ? 0 : 90, back: right ? 180 : 270, side: right ? 90 : 0 };
      edges[w.edge] = { points, label, rank: w.rank, tips: w.tips.map(t => { const [x, y] = xy(t.r, t.o); return { x, y, turn: turn[t.dir] }; }) };
    });
    if (!nodes.length) Object.assign(box, { x0: 0, y0: 0, x1: 320, y1: 120 });
    const title = model.title ? wrap(model.title, TITLE, true, Math.max(300, box.x1 - box.x0 + 20), 2) : [];
    const pad = 30, head = title.length ? title.length * 25 + 14 : 0;
    const wide = Math.max(box.x1 - box.x0, ...title.map(l => textWidth(l, TITLE, true)));
    const width = Math.ceil(wide + 2 * pad), height = Math.ceil(box.y1 - box.y0 + 2 * pad + head);
    const dx = (width - (box.x1 - box.x0)) / 2 - box.x0, dy = pad + head - box.y0;
    nodes.forEach(n => { n.x += dx; n.y += dy; });
    edges.forEach(e => {
      e.points = e.points.map(p => [p[0] + dx, p[1] + dy]);
      e.tips.forEach(t => { t.x += dx; t.y += dy; });
      if (e.label) { e.label.x += dx; e.label.y += dy; }
      e.length = trace(e.points).reduce((s, p, i, all) => s + (i ? Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) : 0), 0);
    });
    return { nodes, edges, title, width, height, right };
  }

  // Points along a chain of cubic curves.
  function trace(points) {
    const out = [points[0]];
    for (let i = 0; i + 3 < points.length; i += 3) {
      const [a, b, c, d] = points.slice(i, i + 4);
      for (let k = 1; k <= 24; k++) {
        const t = k / 24, u = 1 - t;
        out.push([0, 1].map(j => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j]));
      }
    }
    return out;
  }

  // Which way reads better in a page column about 880 pixels wide?
  function arrange(model, direction, numbered) {
    if (direction !== 'auto') return layout(model, direction === 'right', numbered);
    const across = layout(model, true, numbered), down = layout(model, false, numbered);
    const zoom = l => Math.min(1, 880 / l.width, 1150 / l.height);
    return zoom(across) >= zoom(down) * 0.7 ? across : down;
  }

  /* ------------------------------------------------------------------ *
   * 5. Looks
   * ------------------------------------------------------------------ */

  // fill, border, text for: people, work, stores, outside world
  const THEMES = {
    cyclades: { // whitewash, cobalt shutters, bougainvillea
      bg: '#ffffff', edge: '#d9e1f2', ink: '#0b1f52', line: '#a9b6d3', text: '#3b4a70', drop: '#db1e7a', on: '#ffffff', core: '#ffffff',
      person: ['#fff0f7', '#db1e7a', '#9c0f55'], work: ['#1f4fd8', '#1f4fd8', '#ffffff'], store: ['#0b1f52', '#0b1f52', '#ffffff'], outside: ['#e6edff', '#b9caf8', '#143a9e'],
    },
    aegean: { // the same sea at night
      bg: '#081230', edge: '#1c2b5c', ink: '#eef3ff', line: '#4a5e9c', text: '#b7c4ea', drop: '#ff5fa8', on: '#2a0418', core: '#ffffff',
      person: ['#3a1236', '#ff5fa8', '#ffd3e6'], work: ['#2f62f0', '#2f62f0', '#ffffff'], store: ['#dfe8ff', '#dfe8ff', '#0b1f52'], outside: ['#14234f', '#3a529c', '#cfdcff'],
    },
    attic: { // red-figure pottery
      bg: '#cf6234', edge: '#b24d22', ink: '#170b06', line: '#87330f', text: '#170b06', drop: '#fff3e0', on: '#5a1f0a', core: '#cf6234',
      person: ['#fff3e0', '#170b06', '#170b06'], work: ['#170b06', '#170b06', '#ffe3c2'], store: ['#5a1f0a', '#170b06', '#ffe3c2'], outside: ['#e8976a', '#170b06', '#170b06'],
    },
    olive: { // a grove in the afternoon
      bg: '#eef0dc', edge: '#d5d9b8', ink: '#28301a', line: '#a5ad80', text: '#4c5733', drop: '#b8461b', on: '#ffffff', core: '#ffffff',
      person: ['#ffffff', '#5f6f2e', '#3c4a18'], work: ['#5f6f2e', '#5f6f2e', '#ffffff'], store: ['#2f3a17', '#2f3a17', '#f3f5e4'], outside: ['#dce1b9', '#b3bb85', '#38431b'],
    },
    marble: { // for papers and print
      bg: '#ffffff', edge: '#e3e3e3', ink: '#111111', line: '#b4b4b4', text: '#4a4a4a', drop: '#111111', on: '#ffffff', core: '#ffffff',
      person: ['#ffffff', '#111111', '#111111'], work: ['#f1f1f1', '#d2d2d2', '#111111'], store: ['#111111', '#111111', '#ffffff'], outside: ['#ffffff', '#c9c9c9', '#3a3a3a'],
    },
    obsidian: { // sits quietly on GitHub's dark page
      bg: '#0d1117', edge: '#262d37', ink: '#f0f3f7', line: '#4a5462', text: '#aeb8c5', drop: '#ffffff', on: '#0d1117', core: '#0d1117',
      person: ['#0d1117', '#f0f3f7', '#f0f3f7'], work: ['#262d37', '#3a4350', '#f0f3f7'], store: ['#e6eaef', '#e6eaef', '#0d1117'], outside: ['#161b22', '#39424e', '#c6ced8'],
    },
  };

  function css(scope, theme) {
    const t = THEMES[theme], s = `#${scope} `;
    const role = (name, [fill, border, text]) => `${s}.${name}{fill:${fill};stroke:${border}}${s}.${name}-t{fill:${text}}${s}.${name}-i{stroke:${text}}`;
    return `${s}.bg{fill:${t.bg};stroke:${t.edge}}${s}.title{fill:${t.ink}}${s}.line{stroke:${t.line}}${s}.tip{fill:${t.line}}` +
      `${s}.lit{stroke:${t.drop}}${s}.lit-tip,${s}.now{fill:${t.drop}}${s}.now-t{fill:${t.on}}${s}.core{stroke:${t.core}}` +
      `${s}.plate{fill:${t.bg}}${s}.text{fill:${t.text}}${s}.dot{fill:${t.bg};stroke:${t.line}}` +
      ['person', 'work', 'store', 'outside'].map(r => role(r, t[r])).join('');
  }

  /* ------------------------------------------------------------------ *
   * 6. Time
   *
   * Every moving attribute is one list of [second, value] pairs. The SVG gets
   * them as <animate>; a still at second t gets the value itself. So a GIF
   * frame and the live picture can never disagree.
   * ------------------------------------------------------------------ */

  const num = v => String(Math.round(v * 100) / 100);
  const PACE = { slow: 0.62, normal: 1, fast: 1.6 };

  function schedule(model, plan, settings) {
    const pace = PACE[settings.speed] || 1;
    const steps = [];
    let now = 0.5 / pace;
    model.steps.forEach((step, i) => {
      const shapes = step.edges.map(id => ({ id, edge: model.edges[id], length: plan.edges[id].length }));
      const travel = Math.max(...shapes.map(s => Math.min(1.5, Math.max(0.62, s.length / 250)))) / pace;
      const both = shapes.some(s => s.edge.both);
      const read = (0.55 + 0.032 * Math.max(...shapes.map(s => s.edge.label.length))) / pace; // time to read the label
      const length = Math.max(travel * (both ? 2 : 1) + 0.12 / pace, Math.min(2.8 / pace, read));
      steps.push({ index: i, line: step.line, edges: step.edges, start: now, travel, end: now + length });
      now += length;
    });
    return { steps, end: now, duration: now + 2.1 / pace };
  }

  function valueAt(frames, t) {
    if (t <= frames[0][0]) return frames[0][1];
    for (let i = 1; i < frames.length; i++) {
      const [t1, v1] = frames[i], [t0, v0] = frames[i - 1];
      if (t < t1) return v0 + (v1 - v0) * (t - t0) / (t1 - t0);
    }
    return frames[frames.length - 1][1];
  }

  /* ------------------------------------------------------------------ *
   * 7. Positions + time → SVG
   * ------------------------------------------------------------------ */

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const unesc = s => s.replace(/&(amp|lt|gt|quot|#39|#x27|apos);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"' })[e] || "'");
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };

  // What the picture says, for screen readers and alt text.
  function describe(model) {
    const name = id => model.nodes[id].name || model.nodes[id].emoji;
    const list = ids => { const all = [...new Set(ids)].map(name); return all.length > 1 ? all.slice(0, -1).join(', ') + ' and ' + all[all.length - 1] : all[0]; };
    return model.steps.map((step, i) => {
      const edges = step.edges.map(id => model.edges[id]);
      return `${i + 1}. ${list(edges.map(e => e.from))} ${edges[0].both ? 'to and from' : 'to'} ${list(edges.map(e => e.to))}${edges[0].label ? ': ' + edges[0].label : ''}`;
    }).join('. ').replace(/([.!?])\. /g, '$1 ');
  }

  function render(source, options) {
    options = options || {};
    const model = typeof source === 'string' ? parse(source) : source;
    const settings = Object.assign({}, USUAL, model.settings);
    for (const key in SETTINGS) if (SETTINGS[key].includes(options[key])) settings[key] = options[key];
    const numbered = settings.numbers === 'on' ||
      (settings.numbers === 'auto' && settings.play !== 'flow' && model.steps.length > 2 && model.edges.some(e => e.label));
    const plan = arrange(model, settings.direction, numbered);
    const still = typeof options.at === 'number';
    const story = settings.play === 'story' && model.steps.length > 0, flow = settings.play === 'flow' && model.steps.length > 0;
    const time = schedule(model, plan, settings);
    const FLOW = 2.8 / PACE[settings.speed];
    const duration = story ? time.duration : flow ? FLOW : 0;
    const scope = options.id || 'rhei-' + hash(JSON.stringify([typeof source === 'string' ? tidy(source) : [model.title, model.nodes, model.edges], settings]));
    const at = still && duration ? ((options.at % duration) + duration) % duration : 0;

    // Returns [attribute, child]: a moving attribute, or its value in a still.
    const move = (name, rest, frames) => {
      if (!duration) return [` ${name}="${num(rest)}"`, ''];
      if (still) return [` ${name}="${num(valueAt(frames, at))}"`, ''];
      const all = frames.slice();
      if (all[0][0] > 0) all.unshift([0, all[0][1]]);
      if (all[all.length - 1][0] < duration) all.push([duration, all[all.length - 1][1]]);
      const key = v => String(Math.round(Math.min(1, v / duration) * 1e4) / 1e4);
      return [` ${name}="${num(rest)}"`, `<animate attributeName="${name}" dur="${num(duration)}s" repeatCount="indefinite" values="${all.map(f => num(f[1])).join(';')}" keyTimes="${all.map(f => key(f[0])).join(';')}"/>`];
    };
    const fade = 0.45, reset = duration - 0.55; // the lit path fades just before the story starts again

    const defs = [], lines = [], lit = [], halos = [], boxes = [], tags = [], drops = [];
    const arrow = (tip, name, extra) => `<path class="${name}" d="M0 0L-9 -5L-6.8 0L-9 5Z" transform="translate(${num(tip.x)} ${num(tip.y)}) rotate(${tip.turn})"${extra ? extra[0] + '>' + extra[1] + '</path>' : '/>'}`;
    const arrivals = model.nodes.map(() => []);

    model.edges.forEach(edge => {
      const e = plan.edges[edge.id], id = `${scope}-${edge.id}`, step = time.steps[edge.step];
      const d = 'M' + e.points[0].map(num).join(' ') + e.points.slice(1).map((p, i) => (i % 3 ? ' ' : 'C') + p.map(num).join(' ')).join('');
      defs.push(`<path id="${id}" d="${d}"/>`);
      lines.push(`<use href="#${id}" class="line"${edge.dashed ? ' stroke-dasharray="6 5"' : ''}/>` + e.tips.map(t => arrow(t, 'tip')).join(''));

      // A drop is a bright bead with a fading tail. All of it is dashes sliding
      // along the arrow, which every browser draws the same way.
      const L = e.length, tail = Math.min(64, L * 0.55);
      const drop = (frames, back) => {
        [[tail, 2.4, 0.3], [tail * 0.68, 2.8, 0.4], [tail * 0.36, 3.4, 0.6]].forEach(([size, width, opacity]) => {
          const [attr, kid] = move('stroke-dashoffset', 9000, frames(size));
          drops.push(`<use href="#${id}" class="lit" stroke-width="${width}" stroke-opacity="${opacity}" stroke-dasharray="${num(size)} 9999"${attr}>${kid}</use>`);
        });
        [['lit', 9], ['core', 3.4]].forEach(([name, width]) => {
          const [attr, kid] = move('stroke-dashoffset', 9000, frames(0.01));
          drops.push(`<use href="#${id}" class="${name}" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="0.01 9999"${attr}>${kid}</use>`);
        });
      };
      // Head at distance p with a tail of the given size behind it.
      const ahead = (size, p) => size - p, behind = (_, p) => -p;

      if (story) {
        const t0 = step.start, t1 = t0 + step.travel, t2 = t1 + step.travel;
        // Position runs a little past both ends, so the bead lands at "to" and the tail drains in after it.
        const run = (from, to, back) => size => {
          const spot = back ? behind : ahead, late = to + (to - from) * tail / L;
          const a = spot(size, back ? L + 1 : -1), b = spot(size, back ? -tail - 1 : L + tail + 1);
          return [[0, a], [from, a], [late, b], [duration, b]];
        };
        drop(run(t0, t1));
        if (edge.both) drop(run(t1, t2, true));
        const [attr, kid] = move('stroke-dashoffset', L, [[0, L], [t0, L], [t1, 0], [duration, 0]]);
        const [seen, seenKid] = move('opacity', 0, [[0, 1], [reset, 1], [reset + fade, 0], [duration, 0]]);
        lit.push(edge.dashed
          ? `<use href="#${id}" class="lit" stroke-width="2" stroke-dasharray="6 5"${dim()[0]}>${dim()[1]}</use>`
          : `<g${seen}>${seenKid}<use href="#${id}" class="lit" stroke-width="2" stroke-dasharray="${num(L)} 9999"${attr}>${kid}</use></g>`);
        e.tips.forEach((tip, i) => lit.push(arrow(tip, 'lit-tip', move('opacity', 0, i ? glow(t2 - 0.08) : glow(t1 - 0.08)))));
        arrivals[edge.to].push(t1 - 0.05);
        if (edge.both) arrivals[edge.from].push(t2 - 0.05);
        function dim() { return move('opacity', 0, [[0, 0], [t0, 0], [t1, 1], [reset, 1], [reset + fade, 0], [duration, 0]]); }
        function glow(t) { return [[0, 0], [t, 0], [t + 0.12, 1], [reset, 1], [reset + fade, 0], [duration, 0]]; }
      }
      if (flow) {
        const travel = Math.min(FLOW * 0.96, Math.max(0.5, L / 190) / PACE[settings.speed]);
        const phase = ((e.rank / 2) * 0.62 + (edge.id % 3) * 0.09) / PACE[settings.speed] % FLOW;
        const loop = (from, back) => size => {
          const spot = back ? behind : ahead;
          const a = spot(size, back ? L + 1 : -1), b = spot(size, back ? -tail - 1 : L + tail + 1);
          const to = from + travel;
          if (to <= duration) return [[0, a], [from, a], [to, b], [duration, b]];
          const mid = a + (b - a) * (duration - from) / travel;
          return [[0, mid], [to - duration, b], [to - duration, a], [from, a], [duration, mid]];
        };
        drop(loop(phase));
        if (edge.both) drop(loop((phase + FLOW / 2) % FLOW, true));
      }

      if (e.label) {
        const l = e.label, x = l.x - l.w / 2, y = l.y - l.h / 2, badge = l.number ? l.digits : 0;
        const cx = x + 3 + badge / 2, tx = badge ? x + badge + 7 : l.x;
        const words = name => l.lines.map((line, i) => `<text class="${name}${badge ? ' by' : ''}" x="${num(tx)}" y="${num(l.y + (i - (l.lines.length - 1) / 2) * 16 + 4.4)}">${esc(line)}</text>`).join('');
        const pill = name => `<rect class="${name}" x="${num(x)}" y="${num(y)}" width="${num(l.w)}" height="${num(l.h)}" rx="${l.lines.length > 1 ? 10 : num(l.h / 2)}"/>`;
        const digit = name => badge ? `<text class="${name} no" x="${num(cx)}" y="${num(l.y + 3.9)}">${l.number}</text>` : '';
        const dot = name => badge ? `<rect class="${name}" x="${num(x + 3)}" y="${num(l.y - 9)}" width="${num(badge)}" height="18" rx="9"/>` : '';
        let out = pill('plate') + dot('dot') + digit('text') + words('text');
        if (story) {
          const t0 = step.start;
          const [a, ak] = move('opacity', 0, [[0, 0], [t0 - 0.1, 0], [t0 + 0.08, 1], [step.end, 1], [step.end + 0.25, 0], [duration, 0]]);
          if (badge) {
            const [b, bk] = move('opacity', 0, [[0, 0], [t0 - 0.1, 0], [t0 + 0.08, 1], [reset, 1], [reset + fade, 0], [duration, 0]]);
            out += `<g class="motion"${b}>${bk}${dot('now')}${digit('now-t')}</g>`;
          }
          out += `<g class="motion"${a}>${ak}${pill('now')}${digit('now-t')}${words('now-t')}</g>`;
        }
        tags.push(out);
      }
    });

    model.nodes.forEach(node => {
      const n = plan.nodes[node.id], x = n.x - n.w / 2, y = n.y - n.h / 2, round = 14;
      if (story && arrivals[node.id].length) { // a ring on the water when a drop lands
        const times = [...new Set(arrivals[node.id])].sort((a, b) => a - b);
        const wide = [[0, 0]], pale = [[0, 0]];
        times.forEach((t, i) => {
          const stop = Math.min(t + 0.75, (times[i + 1] || duration) - 0.02);
          wide.push([t, 0], [stop, 22]); pale.push([t, 0], [t + 0.02, 0.55], [stop, 0]);
          if (i < times.length - 1) wide.push([stop, 0]);
        });
        const [a, ak] = move('stroke-width', 0, wide), [b, bk] = move('stroke-opacity', 0, pale);
        halos.push(`<rect class="lit" x="${num(x)}" y="${num(y)}" width="${num(n.w)}" height="${num(n.h)}" rx="${round}"${a}${b}>${ak}${bk}</rect>`);
      }
      let top = y + (n.h - n.body) / 2 + 14, out = `<rect class="${node.role}" x="${num(x)}" y="${num(y)}" width="${num(n.w)}" height="${num(n.h)}" rx="${round}" stroke-width="1.5"/>`;
      if (node.emoji) out += `<text class="emoji" x="${num(n.x)}" y="${num(top + 21)}">${esc(node.emoji)}</text>`;
      else if (node.icon) out += `<path class="${node.role}-i icon" transform="translate(${num(n.x - 13)} ${num(top)}) scale(1.083)" d="${ICONS[node.icon]}"/>`;
      if (n.art) top += 33;
      n.name.forEach((line, i) => { out += `<text class="${node.role}-t name" x="${num(n.x)}" y="${num(top + 13.5 + i * 18)}">${esc(line)}</text>`; });
      top += n.name.length * 18 + 2;
      n.note.forEach((line, i) => { out += `<text class="${node.role}-t note" x="${num(n.x)}" y="${num(top + 11 + i * 15)}">${esc(line)}</text>`; });
      boxes.push(options.hooks ? `<g data-box="${node.id}">${out}</g>` : out);
    });

    const theme = settings.theme === 'auto' ? css(scope, 'cyclades') + `@media(prefers-color-scheme:dark){${css(scope, 'aegean')}}` : css(scope, settings.theme);
    const base = `#${scope}{font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif}#${scope} text{text-anchor:middle;font-size:${LABEL}px}` +
      `#${scope} .title{font-size:${TITLE}px;font-weight:700}#${scope} .name{font-size:${NAME}px;font-weight:600}#${scope} .note{font-size:${NOTE}px;opacity:.8}#${scope} .no{font-size:11px;font-weight:700}#${scope} .emoji{font-size:24px}#${scope} .by{text-anchor:start}` +
      `#${scope} use,#${scope} .icon{fill:none}#${scope} .icon{stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}#${scope} .line{stroke-width:1.8}#${scope} rect.lit{fill:none}` +
      (duration && !still ? `@media(prefers-reduced-motion:reduce){#${scope} .motion{display:none}}` : '');
    const about = describe(model), title = model.title || (model.nodes.length ? 'Diagram' : 'Empty diagram');
    const keep = options.source === false || typeof source !== 'string' ? '' : `<metadata class="rhei-source">${esc(tidy(source))}</metadata>`;
    const size = options.scale || 1;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" id="${scope}" width="${num(plan.width * size)}" height="${num(plan.height * size)}" viewBox="0 0 ${plan.width} ${plan.height}" role="img" aria-labelledby="${scope}-t ${scope}-d">` +
      `<title id="${scope}-t">${esc(title)}</title><desc id="${scope}-d">${esc(about)}</desc>${keep}<style>${theme}${base}</style>` +
      `<rect class="bg" x="0.5" y="0.5" width="${plan.width - 1}" height="${plan.height - 1}" rx="${options.square ? 0 : 18}"/>` +
      plan.title.map((line, i) => `<text class="title" x="${num(plan.width / 2)}" y="${num(30 + 17 + i * 25)}">${esc(line)}</text>`).join('') +
      `<defs>${defs.join('')}</defs><g>${lines.join('')}</g>` +
      (lit.length ? `<g class="motion">${lit.join('')}${halos.join('')}</g>` : '') +
      (drops.length ? `<g class="motion">${drops.join('')}</g>` : '') +
      `<g>${boxes.join('')}</g><g>${tags.join('')}</g></svg>`;

    return {
      svg, width: plan.width, height: plan.height, duration,
      steps: story ? time.steps.map(s => ({ line: s.line, start: s.start, end: s.end })) : [],
      title, description: about, issues: model.issues, settings, model, plan,
    };
  }

  // The text a Rhei picture was made from, or null for any other SVG.
  function sourceOf(svg) {
    const found = String(svg).match(/<metadata class="rhei-source">([\s\S]*?)<\/metadata>/);
    return found ? unesc(found[1]) : null;
  }

  // On a web page, <script src="rhei.js" data-run></script> turns every
  // <pre class="rhei"> into its picture.
  function run(selector) {
    document.querySelectorAll(selector || 'pre.rhei, code.language-rhei').forEach((block, i) => {
      const holder = document.createElement('div');
      holder.className = 'rhei-picture';
      holder.innerHTML = render(block.textContent, { id: 'rhei-' + (i + 1) }).svg;
      holder.firstChild.style.cssText = 'max-width:100%;height:auto';
      (block.parentNode.tagName === 'PRE' ? block.parentNode : block).replaceWith(holder);
    });
  }
  if (typeof document !== 'undefined' && document.currentScript && document.currentScript.hasAttribute('data-run')) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => run());
    else run();
  }

  return {
    version: VERSION, parse, render, run, marks, quote, edit, set, sourceOf, guessIcon, isMermaid, fromMermaid,
    svg: (source, options) => render(source, options).svg,
    icons: Object.keys(ICONS), iconPath: name => ICONS[name] || '',
    themes: Object.keys(THEMES), palette: name => THEMES[name], settings: SETTINGS,
  };
});
