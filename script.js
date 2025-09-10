function scrollToContact(){
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
}

document.addEventListener('DOMContentLoaded',()=>{
  let testimonials=document.querySelectorAll('.testimonial');
  let index=0;
  setInterval(()=>{
    testimonials[index].classList.remove('active');
    index=(index+1)%testimonials.length;
    testimonials[index].classList.add('active');
  },4000);
});

document.querySelector('.contact-form form').addEventListener('submit',function(e){
  e.preventDefault();
  alert('Thank you for contacting OK7 EXCHANGE. We will get back to you shortly!');
});