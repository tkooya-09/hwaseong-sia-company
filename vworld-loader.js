// Parser-blocking: the official SDK writes dependencies during document parsing.
(function(){
  var config=window.SIA_VWORLD_CONFIG||{},key='',source='none';
  try{key=sessionStorage.getItem('sia-vworld-key')||'';}catch(e){}
  if(/^[A-Za-z0-9_-]{16,200}$/.test(key))source='session';
  else if(location.hostname===config.hostname&&/^[A-Za-z0-9_-]{16,200}$/.test(config.apiKey||'')){
    key=config.apiKey;source='site';
  }else key='';
  window.SIA_VWORLD_CONNECTION={configured:Boolean(key),source:source,failed:false,expires:source==='site'?config.expires:null};
  if(key)document.write('<script src="https://map.vworld.kr/js/webglMapInit.js.do?version=3.0&amp;apiKey='+encodeURIComponent(key)+'" onerror="window.SIA_VWORLD_CONNECTION.failed=true"><\/script>');
})();
