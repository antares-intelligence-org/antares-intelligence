// Cloudflare Web Analytics for antares-intelligence.org.
// Every page loads this file. The beacon token lives here only, so turning analytics on
// means replacing the placeholder below with the site token from the Cloudflare dashboard
// (Analytics & Logs, Web Analytics, the antares-intelligence.org site, JS snippet token).
// The token is public: it is visible in the page source of every site that uses the beacon.
// While the placeholder is in place, no beacon loads and nothing is sent.
(function () {
	var token = 'CLOUDFLARE_WEB_ANALYTICS_TOKEN_PLACEHOLDER';
	if (!/^[0-9a-f]{32}$/.test(token)) return;
	var beacon = document.createElement('script');
	beacon.defer = true;
	beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
	beacon.setAttribute('data-cf-beacon', JSON.stringify({ token: token }));
	document.head.appendChild(beacon);
})();
