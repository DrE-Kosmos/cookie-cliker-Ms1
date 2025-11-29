// ==CookieClickerMod==
// @name AutoClicker - 1ms (simple)
// @version 1.0
// @author Vous
// @description Clique automatiquement le cookie principal à très haute fréquence.
// ==/CookieClickerMod==

(function(){
  'use strict';

  function init(){
    if(window.__autoClicker1msInterval) clearInterval(window.__autoClicker1msInterval);

    function start(){
      window.__autoClicker1msInterval = setInterval(function(){
        try{ Game.ClickCookie(); }catch(e){}
      }, 1);
    }

    if(typeof Game === 'undefined' || !Game.ready){
      const wait = setInterval(() => {
        if(typeof Game !== 'undefined' && Game.ready){
          clearInterval(wait);
          start();
        }
      }, 100);
    } else {
      start();
    }
  }

  if(typeof Game !== 'undefined' && Game.registerMod){
    Game.registerMod('AutoClicker1ms', { init });
  } else {
    init();
  }
})();
