// 근무달력 화면(구글시트판/index.html)을 깃허브용 페이지로 만든다. 화면을 고치면 이 파일을 다시 돌리고 올린다.
const fs = require('fs'), path = require('path');
const EXEC = 'https://script.google.com/macros/s/AKfycbzV1He0toCOjvRKgrN4oUppHXGpVB6SQDrcOiNwpmn1TtpnNLZxdbcDPnfT84lDzCYi/exec';
let h = fs.readFileSync(path.join(__dirname, '../구글시트판/index.html'), 'utf8').replace(/^﻿/, '');
const once = (a, b) => { if (h.split(a).length !== 2) throw new Error('못 찾음: ' + a); h = h.replace(a, () => b); };
once('<title>근무달력</title>', `<title>라츠오브 근무달력</title>
<meta name="theme-color" content="#0d0e10">
<meta name="robots" content="noindex, nofollow">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="라츠오브">`);
once('</head>', `<script>
/* 구글 페이지를 열지 않고 자료만 주고받는다. 브라우저의 구글 로그인 상태와 상관없이 동작한다. */
var google={script:{run:(function(){
  var URL_='${EXEC}';
  function make(ok,fail){
    return new Proxy({},{get:function(_,fn){
      if(fn==='withSuccessHandler')return function(f){return make(f,fail)};
      if(fn==='withFailureHandler')return function(f){return make(ok,f)};
      return function(){
        fetch(URL_,{method:'POST',credentials:'omit',redirect:'follow',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:fn,args:[].slice.call(arguments)})})
          .then(function(r){return r.json()})
          .then(function(o){if(o&&o.ok){if(ok)ok(o.result)}else if(fail)fail(new Error((o&&o.error)||'요청을 처리하지 못했습니다.'))},
                function(){if(fail)fail(new Error('연결하지 못했습니다. 인터넷을 확인하고 다시 해 주세요.'))});
      };
    }});
  }
  return make(null,null);
})()}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
</script>
</head>`);
fs.writeFileSync(path.join(__dirname, 'index.html'), h);
console.log('껍데기 index.html 만들었습니다');
