// Short-link helper for softsoul.app/go, /ios and /android.
// ?c=<channel> (letters, digits, - _) tags the click for App Store campaign links
// and for the Google Play install referrer, e.g. softsoul.app/go?c=tiktok
(function () {
  var APPLE_ID = '6814629617';
  var APPLE_PROVIDER_TOKEN = ''; // set once App Store Connect gives us the 'pt' token (#700)
  var PLAY_ID = 'com.softsoul.mobile';
  var params = new URLSearchParams(location.search);
  var c = (params.get('c') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);

  var apple = 'https://apps.apple.com/app/id' + APPLE_ID;
  if (c && APPLE_PROVIDER_TOKEN) apple += '?pt=' + APPLE_PROVIDER_TOKEN + '&ct=' + c + '&mt=8';
  var play = 'https://play.google.com/store/apps/details?id=' + PLAY_ID;
  if (c) play += '&referrer=' + encodeURIComponent('utm_source=' + c + '&utm_medium=social&utm_campaign=softsoul');

  var a = document.getElementById('ios'), b = document.getElementById('android');
  if (a) a.href = apple;
  if (b) b.href = play;

  var want = document.body.getAttribute('data-target'); // 'ios', 'android' or empty (auto)
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  var dest = want === 'ios' ? apple : want === 'android' ? play : isIOS ? apple : isAndroid ? play : '';
  if (dest) location.replace(dest);
})();
