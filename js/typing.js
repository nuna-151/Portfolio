//--Typing Animation--

const typingElement= document.getElementById('typing-text');

//Customize these phrases !
const phrases= [
    'Software Engineering Undergraduate.',
    'Building things that matter.',
    'Always learning. Always growing.',
    'Looking for internship opportunities.',
];

let phraseIndex= 0;       //which phrase we are on
let charIndex= 0;         //which character within the phrase
let isDeleting= false;    //are we typing or deleting?

function type(){
    const currentPhrase= phrases[phraseIndex];

    if (isDeleting){
        //Remove one character
        typingElement.textContent= currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    }else{
        //Add one character
        typingElement.textContent= currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    //Finished typing the full phrase
    if (!isDeleting && charIndex === currentPhrase.length){
        isDeleting= true;
        setTimeout(type, 1500);  // pause before deleting
        return;
    }

    //Finished deleting
    if (isDeleting && charIndex === 0){
        isDeleting= false;
        phraseIndex= (phraseIndex + 1) % phrases.length; // move to next phrase
        setTimeout(type, 400); //pause before typing next
        return;
    }

    //Typing speed: lower = faster
    const speed= isDeleting ? 40: 80;
    setTimeout(type, speed);
}

//Start the animation
type();