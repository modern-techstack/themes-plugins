/**
 * Listingslab Sidebar Map (Mapbox GL JS)
 *
 * Initialises a 240px-tall Mapbox map centred on the United Kingdom
 * in the left-hand sidebar above the category menu.
 */
(function () {
	'use strict';

	function initSidebarMap() {
		var container = document.getElementById('ll-sidebar-map');
		if (!container) {
			return;
		}

		var config = window.listingslabMapConfig || {};
		if (!config.accessToken || typeof window.mapboxgl === 'undefined') {
			return;
		}

		window.mapboxgl.accessToken = config.accessToken;

		var map = new window.mapboxgl.Map({
			container: container,
			style: config.style || 'mapbox://styles/mapbox/light-v11',
			center: config.center || [-2.5, 54.4],
			zoom: typeof config.zoom === 'number' ? config.zoom : 4.2,
			interactive: false,
			attributionControl: true
		});

		window.listingslabSidebarMap = map;

		var flyOptions = {
			duration: 2400,
			curve: 1.4,
			essential: true
		};

		function flyToBounds(bounds, fitOptions) {
			var camera = typeof map.cameraForBounds === 'function'
				? map.cameraForBounds(bounds, fitOptions)
				: null;

			if (camera) {
				map.flyTo(Object.assign({}, flyOptions, {
					center: camera.center,
					zoom: camera.zoom,
					bearing: camera.bearing || 0
				}));
				return;
			}

			map.fitBounds(bounds, Object.assign({}, fitOptions, flyOptions));
		}

		map.on('load', function () {
			var points = Array.isArray(window.listingslabMapPoints)
				? window.listingslabMapPoints
				: [];

			if (points.length > 0) {
				var bounds = new window.mapboxgl.LngLatBounds();

				points.forEach(function (point) {
					if (typeof point.lng !== 'number' || typeof point.lat !== 'number') {
						return;
					}
					new window.mapboxgl.Marker({ color: '#1d70b8', scale: 0.75 })
						.setLngLat([point.lng, point.lat])
						.addTo(map);
					bounds.extend([point.lng, point.lat]);
				});

				if (!bounds.isEmpty()) {
					if (points.length === 1) {
						map.flyTo(Object.assign({}, flyOptions, {
							center: [points[0].lng, points[0].lat],
							zoom: 9
						}));
					} else {
						flyToBounds(bounds, {
							padding: 32,
							maxZoom: 11
						});
					}
					return;
				}
			}

			if (Array.isArray(config.bounds) && config.bounds.length === 2) {
				flyToBounds(config.bounds, { padding: 10 });
			}
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initSidebarMap);
	} else {
		initSidebarMap();
	}
})();
