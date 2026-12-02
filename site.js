(function(){var b=document.querySelector('.menubtn'),n=document.getElementById('navlinks');if(!b||!n)return;
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';});
var dd=n.querySelectorAll('button.dd');for(var i=0;i<dd.length;i++){dd[i].addEventListener('click',function(e){var li=e.currentTarget.parentNode;li.classList.toggle('open');});}
})();
