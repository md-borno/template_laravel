@php
    $gaId = config('services.ga_measurement_id');
@endphp
@if(!empty($gaId) && !request()->is('dashboard*', 'settings*', 'login', 'register', 'user-messages') && http_response_code() !== 404)
<!-- Consent-gated Google tag (gtag.js) -->
<script>
    (function () {
        var gaId = @json($gaId);
        function loadGtag() {
            if (window.__codlexaGaLoaded) return;
            window.__codlexaGaLoaded = true;
            var s = document.createElement('script');
            s.async = true;
            s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
            document.head.appendChild(s);
            window.dataLayer = window.dataLayer || [];
            window.gtag = function () { window.dataLayer.push(arguments); };
            window.gtag('js', new Date());
            window.gtag('config', gaId, { anonymize_ip: true });
        }
        try {
            if (localStorage.getItem('codlexa_cookie_consent') === 'accepted') {
                loadGtag();
            }
        } catch (e) {}
        window.addEventListener('codlexa:cookie-consent-accepted', loadGtag);
    })();
</script>
@endif
