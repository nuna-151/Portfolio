//--Scroll reveal animation-- (uses IntersectionObserver to fade sections in as they enter the viewport)

//Select all elements you want to animate
const faders= document.querySelectorAll('.fade-in');

//Create the observer
const observer= new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting){
                //Element entered the viewport - make it visible
                entry.target.classList.add('visible');

                //Stop watching it once its visible (animation only plays once)
                observer.unobserve(entry.target);          
            }
        });
    },
{
    threshold: 0.15, // trigger when 15% of element is visible
}
);

// Tell the observer to watch each fader
faders.forEach((fader) => observer.observe(fader));

//Navbar highlight on scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50){
        navbar.classList.add('nav-scrolled');
    }else{
        navbar.classList.remove('nav-scrolled');
    }
});