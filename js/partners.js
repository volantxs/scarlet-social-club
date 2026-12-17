// Brands and venues Scarlet has worked with. Logos are their Instagram profile pictures (img/logos/<handle>.jpg).
// To swap in a proper logo file, replace the image with the same file name.
window.PARTNERS = [
  ['penguinindia', 'Penguin India'],
  ['cafecoffeeday', 'Café Coffee Day'],
  ['honourmma', 'Honour MMA'],
  ['groverzampa', 'Grover Zampa'],
  ['fooindia', 'Foo'],
  ['biergartenbangalore', 'Biergarten'],
  ['brikovenblr', 'Brik Oven'],
  ['maimai.blr', 'Mai Mai'],
  ['mannheimcraftbrewery', 'Mannheim Craft Brewery'],
  ['manahpilatescafe', 'Manah Pilates Café'],
  ['kaykoy_official', 'Kay Koy'],
  ['kingsequestrianfoundation', 'Kings Equestrian Foundation'],
  ['faithbyakshata', 'Faith by Akshata'],
  ['localfermentco.in', 'Local Ferment Co.'],
  ['mollyscourtyard', "Molly's Courtyard"],
  ['thebangalorelocalofficial', 'The Bangalore Local'],
  ['justswishin', 'Swish'],
  ['offlyn.life', 'Offlyn'],
  ['feel.like.brb', 'BRB Popped Chips'],
  ['briyosupplements', 'Briyo'],
  ['rxnsports', 'RXN Sports'],
  ['peping.in', 'Peping'],
  ['letsdrickle', 'Drickle']
];
document.querySelectorAll('[data-logos]').forEach(el => {
  const max = +el.dataset.logos || PARTNERS.length;
  el.innerHTML = PARTNERS.slice(0, max).map(([h, n]) =>
    `<li><a href="https://www.instagram.com/${h}/"><img src="img/logos/${h}.jpg" alt="" width="88" height="88"><span>${n}</span></a></li>`).join('');
});
