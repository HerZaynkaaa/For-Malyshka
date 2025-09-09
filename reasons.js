const dl = document.getElementById('list-group');
const modal = document.getElementById('modal');

const reasons = [
  "When I look at Your eyes. No explanation",
  "Youre so adorable",
  "Youre so cute",
  "Your voice. again, no explanation needed.",
  "Your pretty smile",
  "You inspire me",
  "Your cute laughs and giggles",
  "Your beautiful hair",
  "You make me stay sane",
  "You also make me insane ",
  " We had an unforgettable summer",
  "You are the chill to my madness",
  "You are also the madness to my chill",
  "You get me so jealous",
  "You also make me feel I need not to be jealous",
   " And when you sing. It's the cutest",
  "Your calm voice, I'd fall asleep instantly",
  "You always have me worried ",
  "Youre my chronically online headache ",
  "You yapping for hours, its so cute",
  "The way you have me smiling",
  "for dragging me out of miserability",
  "Yet putting me miserable ",
  "The happiness when I'm with you",
  "The sorrow when you're not with me",
  "Bliss when you talk to me",
  "Agony when you dont",
  "You laugh at my corny jokes",
  "All the nicknames youve given me",
  " The way you call me your babe",
  "When you call me your zaika",
  "Youre my favorite, will always be",
  "Youre smart, more intelligent than i could ever be",
  "Youre wise, a really wise lady",
  "Youre pretty, I'll be willing to have you tattooed on each mucle",
  "Because you're almost never mad at me, thats kinda bad",
  " and when youre really scary when youre mad at me",
  " When we have crazy times together",
  " and when we just hang out really chill",
  " The way you say you love me",
  "and the way you say you love me more, when I clearly love you more",
  "When you fight me over who loves you more, i hope neither of us wins",
  "And I can be myself around you",
  "The way you insult me",
  "the way you call me a slave",
  " youre so funny",
  "a little freaky too.",
  "the way even a second of your presence is a lot",
  "youre nearly perfect for me",
  " your questionable choices to make me read bl",
  "The way i would do anything for you",
  "And i just do, i love you alot. Do you still need these reasons?",
  "The way i'm afraid of you, a little hard to explain",
  " Bringing me back on discord, meh",
  "When you make me smile, out of the blue",
  "And when i'm obsessed to you the most",
  " I love myself when I love you",
  "When you do the puppy eyes",
  "To kiss you",
  " To cuddle when its cold",
  "You get me all love sick",
  "And stir every emotion in my mind",
  " to experience love with you, is to be blessed by god",
  " When you once taught me ",
  " and when I try to teach you too",
  "Youre not cheap",
  " Nice boobs. ",
  "Yummy thighs.",
  "69.",
  
];

function populateList() {
  let output = '';
  reasons.forEach((reason, i) => {
    output += `<div class="item" tabindex="0"><dt>${i+1}. ${reason}</dt><dd>Reason</dd></div>`;
  });
  dl.innerHTML = output;
}

dl.addEventListener('click', function(e){
  if(!e.target.closest('.item')) return;
  const item = e.target.closest('.item');
  modal.classList.add('active');
  modal.innerHTML = `<button id="modal-close-btn" onclick="closeModal()">X</button>
                     <h1>${item.children[0].innerText}</h1>
                     <p>Reason</p>`;
});

function closeModal() {
  modal.classList.remove('active');
  modal.innerHTML = '';
}

populateList();
