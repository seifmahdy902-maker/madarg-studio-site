(function(){
  var c=document.getElementById('contact'),b=document.querySelector('.sticky-cta');
  if(c&&b&&'IntersectionObserver' in window){
    new IntersectionObserver(function(e){b.classList.toggle('hide',e[0].isIntersecting)},{threshold:.2}).observe(c);
  }
})();
