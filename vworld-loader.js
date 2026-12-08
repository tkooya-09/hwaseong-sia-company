// Parser-blocking loader: VWorld's SDK loads its dependencies during document parsing.
// The user supplies a key registered for this host. No key is shipped with this project.
(function(){
  try {
    var key=sessionStorage.getItem('sia-vworld-key')||'';
    if(/^[A-Za-z0-9_-]{16,200}$/.test(key)){
      document.write('<script src="https://map.vworld.kr/js/webglMapInit.js.do?version=3.0&amp;apiKey='+encodeURIComponent(key)+'"><\/script>');
    }
  }catch(e){ /* The connection form explains unavailable tab storage. */ }
})();
