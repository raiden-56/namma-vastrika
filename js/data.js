/* Namma Vastrika — all the content of the site lives here.
   Change a name, a price or a photo in this file and the page follows.

   PHOTOS: the demo uses free Unsplash photos, referenced by their photo id.
   To use your own picture, put the file in assets/ and write its path
   (for example 'assets/my-saree.jpg') where a photo id is used now. */
(function () {
  'use strict';

  var NV = window.NV = window.NV || {};

  /* Turn a photo id (or your own file path) into an image address. */
  NV.img = function (ref, w, h) {
    if (/[\/.]/.test(ref)) return ref;                     // your own file or a full URL
    return 'https://images.unsplash.com/photo-' + ref + '?auto=format&fit=crop&q=75&w=' + w + (h ? '&h=' + h : '');
  };

  NV.rupee = function (n) { return '\u20B9' + Number(n).toLocaleString('en-IN'); };

  NV.data = {

    brand: { name: 'Namma Vastrika', tag: 'Handloom Silk House', short: 'Vastrika' },

    /* ------------------------------------------------------------ landing */
    hero: {
      main: '1679006831648-7c9ea12e5807',
      left: '1615555896813-401d84a0d737',
      right: '1659293554631-d7a38642c5e3',
      silk: '1676696706907-0e04665b80bd'
    },

    ticker: [
      ['Try the Look', 'Eight silk looks, styled head to toe'],
      ['Pure Zari', 'Silver-core zari woven into every temple border'],
      ['The Rack', 'Browse the full rail of silks'],
      ['Bridal', 'Heirloom bridal silks for the day that matters'],
      ['The Looms', 'Handwoven, one saree at a time']
    ],

    /* -------------------------------------------------------- six moods */
    moods: [
      { label: 'Wedding Edit', photo: '1678705730064-a7ecbab4b3fb' },
      { label: 'Kanchipuram Icons', photo: '1727430228383-aa1fb59db8bf' },
      { label: 'Banarasi Heirlooms', photo: '1641699862936-be9f49b1c38d' },
      { label: 'Festive Radiance', photo: '1619516388835-2b60acc4049e' },
      { label: 'Zari Signatures', photo: '1614881064213-180b1c28f743' },
      { label: 'Bridal \u00C9lan', photo: '1769500802903-bf725cc1efbd' }
    ],

    /* ------------------------------------------------------ try the look
       file   : the model already cut out, on a transparent background (WebP or PNG)
       photo  : the Unsplash picture it was cut from (used only if `file` is missing; the browser
                then removes a flat studio backdrop itself, which is slower and rougher)
       tones  : [saree, border, blouse] colours used for the small piece thumbnails */
    looks: [
      { name: 'Pista Temple', file: 'assets/looks/pista-temple.webp', photo: '1609748340041-f5d61e061ebc',
        tones: ['#a9cdbd', '#c9a85a', '#6d6a1f'],
        pieces: [
          ['Saree', 'Pista Kanjivaram with Temple Border', 28500],
          ['Blouse', 'Olive Raw Silk Blouse', 3600],
          ['Choker', 'Emerald Stone Temple Choker', 8900],
          ['Jhumkas', 'Jhumkas with Green Drops', 4200],
          ['Ottiyanam', 'Lakshmi Coin Ottiyanam', 14500],
          ['Bangles', 'Gold and Pista Bangle Stack', 3400]
        ] },
      { name: 'Jamun Zari', file: 'assets/looks/jamun-zari.webp', photo: '1610030469983-98e550d6193c',
        tones: ['#3d2054', '#c9a25a', '#16141c'],
        pieces: [
          ['Saree', 'Jamun Purple Silk with Broad Zari Border', 34800],
          ['Blouse', 'Black Velvet Elbow-Sleeve Blouse', 4400],
          ['Choker', 'Antique Gold Lakshmi Choker', 11200],
          ['Jhumkas', 'Temple Jhumkas with Ruby Drops', 5100],
          ['Ottiyanam', 'Peacock Motif Ottiyanam', 16200],
          ['Bangles', 'Gold and Jamun Bangle Stack', 3900]
        ] },
      { name: 'Midnight Silver', file: 'assets/looks/midnight-silver.webp', photo: '1610030469668-8e9f641aaf27',
        tones: ['#1c1b1f', '#b9bcc2', '#1c1b1f'],
        pieces: [
          ['Saree', 'Black Kanjivaram with Silver Zari', 30200],
          ['Blouse', 'Black Silk Full-Sleeve Blouse', 4600],
          ['Choker', 'Oxidised Silver Coin Choker', 6800],
          ['Jhumkas', 'Silver Jhumkas with Pearl Drops', 3700],
          ['Ottiyanam', 'Silver Filigree Ottiyanam', 12900],
          ['Bangles', 'Oxidised Silver Bangle Stack', 2900]
        ] },
      { name: 'Kesari Flame', file: 'assets/looks/kesari-flame.webp', photo: '1610030468706-9a6dbad49b0a',
        tones: ['#d8591f', '#d9bd8a', '#c4471a'],
        pieces: [
          ['Saree', 'Kesari Orange Silk with Tissue Pallu', 26900],
          ['Blouse', 'Burnt Orange Silk Blouse', 3800],
          ['Choker', 'Kemp Stone Temple Choker', 9800],
          ['Jhumkas', 'Kemp Jhumkas with Gold Drops', 4400],
          ['Ottiyanam', 'Mango Motif Ottiyanam', 15400],
          ['Bangles', 'Gold and Kesari Bangle Stack', 3600]
        ] },
      { name: 'Elaichi Sunrise', file: 'assets/looks/elaichi-sunrise.webp', photo: '1609748341932-f0206c09412b',
        tones: ['#cfe4a8', '#f0a21c', '#f3ecd6'],
        pieces: [
          ['Saree', 'Elaichi Green Silk with Marigold Border', 24600],
          ['Blouse', 'Ivory Brocade Blouse', 3900],
          ['Choker', 'Pearl and Gold Temple Choker', 8400],
          ['Jhumkas', 'Jhumkas with Pearl Clusters', 4100],
          ['Ottiyanam', 'Floral Vine Ottiyanam', 13800],
          ['Bangles', 'Gold and Marigold Bangle Stack', 3300]
        ] },
      { name: 'Rose Petal', file: 'assets/looks/rose-petal.webp', photo: '1609748340756-aeb8223d6c64',
        tones: ['#f3b6bf', '#f6e3d2', '#b8323f'],
        pieces: [
          ['Saree', 'Rose Pink Soft Silk with Ivory Border', 22800],
          ['Blouse', 'Crimson Silk Blouse', 3700],
          ['Choker', 'Ruby Stone Temple Choker', 9200],
          ['Jhumkas', 'Jhumkas with Ruby Drops', 4300],
          ['Ottiyanam', 'Lotus Motif Ottiyanam', 14200],
          ['Bangles', 'Gold and Rose Bangle Stack', 3500]
        ] },
      { name: 'Ivory Elephant', file: 'assets/looks/ivory-elephant.webp', photo: '1609748340878-c690e3e4706b',
        tones: ['#efe1c6', '#c9a25a', '#c2566b'],
        pieces: [
          ['Saree', 'Ivory Kanjivaram with Elephant Border', 32000],
          ['Blouse', 'Dusty Rose Silk Blouse', 4200],
          ['Choker', 'Pink Stone Temple Choker', 9400],
          ['Jhumkas', 'Jhumkas with Pearl Drops', 4600],
          ['Ottiyanam', 'Elephant Motif Ottiyanam', 15000],
          ['Bangles', 'Gold and Dusty Rose Bangle Stack', 3800]
        ] },
      { name: 'Neela Mayil', file: 'assets/looks/neela-mayil.webp', photo: '1609748513078-9ff6232781c5',
        tones: ['#27307f', '#d9b24a', '#e9e3d8'],
        pieces: [
          ['Saree', 'Peacock Blue Kanjivaram with Zari Butta', 36400],
          ['Blouse', 'Ivory Silk Elbow-Sleeve Blouse', 4100],
          ['Choker', 'Sapphire Stone Temple Choker', 10400],
          ['Jhumkas', 'Peacock Jhumkas with Blue Drops', 4800],
          ['Ottiyanam', 'Twin Peacock Ottiyanam', 16800],
          ['Bangles', 'Gold and Peacock Blue Bangle Stack', 3700]
        ] }
    ],
    lookStart: 6,          // which look is in the middle when the page opens (0 = first)

    /* ------------------------------------------------------ pick a silk
       card : card colour      ink : colour of the big title */
    silks: [
      { title: 'Jamun Butta', price: 26400, card: '#f08a24', ink: '#3a1c05',
        file: 'assets/silks/jamun-butta.webp', photo: '1610189025857-f42fe6e8dd91' },
      { title: 'Manjal Gold', price: 29800, card: '#6a2c9c', ink: '#fbefd6',
        file: 'assets/silks/manjal-gold.webp', photo: '1609748341642-ae4c6562bf3d' },
      { title: 'Black Lotus', price: 19900, card: '#13895a', ink: '#f4f1dc',
        file: 'assets/silks/black-lotus.webp', photo: '1610030469839-f909584b43f1' },
      { title: 'Mayil Neela', price: 24600, card: '#f3b431', ink: '#3b2204',
        file: 'assets/silks/mayil-neela.webp', photo: '1610189013429-a703f4b245cf' },
      { title: 'Pista Tissue', price: 32400, card: '#c2185b', ink: '#fdebd3',
        file: 'assets/silks/pista-tissue.webp', photo: '1609748341651-42920e667214' },
      { title: 'Benares Gold', price: 41800, card: '#0e6f69', ink: '#f6ecd0',
        file: 'assets/silks/benares-gold.webp', photo: '1609748341859-b75967ead013' },
      { title: 'Orchid Ikat', price: 18600, card: '#e8573c', ink: '#fff0da',
        file: 'assets/silks/orchid-ikat.webp', photo: '1610189026297-df356264479c' }
    ],

    /* --------------------------------------------------------- the rack
       kind  : saree | half | blouse-full | blouse-half
       tags  : extra filters a piece also belongs to
       art   : how the piece is drawn  (weave, colours) */
    rackFilters: [
      { id: 'all', label: 'All pieces' },
      { id: 'saree', label: 'Silk Sarees' },
      { id: 'half', label: 'Half Sarees' },
      { id: 'blouse-full', label: 'Full-Sleeve Blouses' },
      { id: 'blouse-half', label: 'Half-Sleeve Blouses' },
      { id: 'check', label: 'Checked Sarees' },
      { id: 'zari', label: 'Zari & Brocade' }
    ],
    rackStart: 'saree',
    rack: [
      { name: 'Madras Check Pattu', price: 18400, kind: 'saree', tags: ['check'],
        art: { weave: 'check', body: '#b3306e', alt: '#e7b53a', line: '#5a2a80', border: '#d8a93c' } },
      { name: 'Royal Blue Zari Stripe', price: 27600, kind: 'saree', tags: ['zari'],
        art: { weave: 'stripe', body: '#1a3fa0', alt: '#d9b65a', line: '#0e2a73', border: '#d2ab4a' } },
      { name: 'Ivory Butta Kanjivaram', price: 30900, kind: 'saree', tags: ['zari'],
        art: { weave: 'butta', body: '#efe6d2', alt: '#c7a155', line: '#d8ccb0', border: '#cdb27a' } },
      { name: 'Kovai Multi Check', price: 16800, kind: 'saree', tags: ['check'],
        art: { weave: 'check', body: '#d9c9a0', alt: '#2d6f6a', line: '#b4532a', border: '#c9a651' } },
      { name: 'Magenta Temple Border', price: 29800, kind: 'saree', tags: ['zari'],
        art: { weave: 'temple', body: '#c22a8a', alt: '#8e2fa8', line: '#e7c46a', border: '#dcb352' } },
      { name: 'Temple Gold Brocade', price: 32000, kind: 'saree', tags: ['zari'],
        art: { weave: 'brocade', body: '#b9982f', alt: '#8f7420', line: '#e3c765', border: '#a8861f' } },
      { name: 'Elaichi Stripe Check', price: 17200, kind: 'saree', tags: ['check'],
        art: { weave: 'check', body: '#e6d36a', alt: '#5f7d3a', line: '#b98a2a', border: '#d8b84a' } },
      { name: 'Forest Palace Check', price: 19600, kind: 'saree', tags: ['check'],
        art: { weave: 'check', body: '#2f6b4b', alt: '#d5852e', line: '#1f3f6b', border: '#d6ad45' } },
      { name: 'Rani Gingham Check', price: 15900, kind: 'saree', tags: ['check'],
        art: { weave: 'gingham', body: '#c9306f', alt: '#fbeef2', line: '#2f7a55', border: '#d9b859' } },

      { name: 'Parrot Green Half Saree', price: 21400, kind: 'half', tags: [],
        art: { body: '#3f9a4a', alt: '#d6336c', border: '#dcb44e' } },
      { name: 'Mango Yellow Half Saree', price: 19800, kind: 'half', tags: [],
        art: { body: '#eeb62b', alt: '#6c2f9a', border: '#c8922a' } },
      { name: 'Lotus Pink Half Saree', price: 22600, kind: 'half', tags: [],
        art: { body: '#e2689a', alt: '#12766f', border: '#e0bd5d' } },
      { name: 'Peacock Blue Half Saree', price: 23900, kind: 'half', tags: [],
        art: { body: '#1b6fa8', alt: '#e57a25', border: '#d9b450' } },

      { name: 'Emerald Velvet Full-Sleeve Blouse', price: 5200, kind: 'blouse-full', tags: [],
        art: { body: '#0f5e4a', trim: '#d9b65a', neck: 'round' } },
      { name: 'Wine Brocade Full-Sleeve Blouse', price: 5600, kind: 'blouse-full', tags: [],
        art: { body: '#6d1836', trim: '#e0bd62', neck: 'boat' } },
      { name: 'Ivory Zardozi Full-Sleeve Blouse', price: 6400, kind: 'blouse-full', tags: [],
        art: { body: '#efe4cf', trim: '#b98f3a', neck: 'square' } },
      { name: 'Black Kalamkari Full-Sleeve Blouse', price: 4900, kind: 'blouse-full', tags: [],
        art: { body: '#1d1b1e', trim: '#c9a257', neck: 'round' } },

      { name: 'Sage Green Silk Blouse', price: 3400, kind: 'blouse-half', tags: [],
        art: { body: '#8fae9a', trim: '#e3cf9a', neck: 'round' } },
      { name: 'Rose Pink Silk Blouse', price: 3500, kind: 'blouse-half', tags: [],
        art: { body: '#e0699f', trim: '#f0d58c', neck: 'square' } },
      { name: 'Lavender Raw Silk Blouse', price: 3300, kind: 'blouse-half', tags: [],
        art: { body: '#8d83b8', trim: '#e6d2a0', neck: 'boat' } },
      { name: 'Saffron Raw Silk Blouse', price: 3600, kind: 'blouse-half', tags: [],
        art: { body: '#d9790f', trim: '#f1dca2', neck: 'square' } },
      { name: 'Blush Tissue Blouse', price: 3200, kind: 'blouse-half', tags: [],
        art: { body: '#efb0bd', trim: '#f4e2b0', neck: 'round' } },
      { name: 'Teal Brocade Blouse', price: 3900, kind: 'blouse-half', tags: [],
        art: { body: '#3f93a3', trim: '#e8d08a', neck: 'boat' } },
      { name: 'Mustard Boat-Neck Blouse', price: 3400, kind: 'blouse-half', tags: [],
        art: { body: '#c99a1e', trim: '#7b1f3a', neck: 'boat' } },
      { name: 'Crimson Temple Blouse', price: 3800, kind: 'blouse-half', tags: [],
        art: { body: '#b3202e', trim: '#e7c768', neck: 'square' } }
    ],
    sizes: [34, 36, 38, 40, 42],

    /* -------------------------------------------------------- muse film
       video : leave empty to play the photo film; or 'assets/film.mp4' for your own */
    film: {
      video: '',
      frames: [
        '1618901185975-d59f7091bcfe',
        '1659293554631-d7a38642c5e3',
        '1787295779612-b3182bea0a81',
        '1769500811478-f7d0f896d1a2',
        '1739429942851-9083ee185d3d'
      ],
      left: ['1617627143750-d86bc21e42bb', '1634715400668-2be61c363042', '1739429942851-9083ee185d3d',
             '1692992193981-d3d92fabd9cb', '1769275061202-cf3ef67d7279'],
      right: ['1776005395798-9fc7c1c50e95', '1787295779612-b3182bea0a81', '1729101143873-d80050bae219',
              '1572470176170-98fa8abcb741', '1758119461027-44f323ed6b4c']
    },

    /* ------------------------------------------------------- muse reels */
    reels: [
      { no: '01', time: '0:16', fabric: 'Tissue Kanjivaram', title: 'Ponni Kanjivaram', place: 'Lamp room, Kanchipuram',
        photo: '1776005395798-9fc7c1c50e95' },
      { no: '02', time: '0:31', fabric: 'Hand-block Cotton', title: 'Marina Morning', place: 'Mylapore to the sea',
        photo: '1634715400668-2be61c363042' },
      { no: '03', time: '0:17', fabric: 'Banarasi Katan', title: 'Kaali Banarasi', place: 'Studio, Varanasi red',
        photo: '1716504628105-bd76d91e85f2' },
      { no: '04', time: '0:15', fabric: 'Kanjivaram Silk', title: 'Pachai Pattu', place: 'The bride\u2019s chamber',
        photo: '1756483527259-8017fa38b947' },
      { no: '05', time: '0:38', fabric: 'Georgette Silk', title: 'Galli Sindoor', place: 'Old-city lanes',
        photo: '1654764746106-452788e6aea7' }
    ],
    reelStart: 3,

    /* ----------------------------------------------------------- bridal */
    bridal: [
      { name: 'Kumkum Banarasi', note: 'Banarasi \u00B7 Ivory-zari pallu', price: 38500, off: 8,
        photo: '1769500801406-d5abac0429c3' },
      { name: 'Sindoora Temple Silk', note: 'Kanjivaram \u00B7 Gold-border pallu', price: 31600, off: 0,
        photo: '1618901185975-d59f7091bcfe' },
      { name: 'Rani Pink Muhurtham', note: 'Katan silk \u00B7 Silver-zari pallu', price: 42900, off: 8,
        photo: '1769500802040-528612c67eed' },
      { name: 'Arakku Kalyanam Pattu', note: 'Pattu \u00B7 Rose-gold pallu', price: 27300, off: 0,
        photo: '1617627143750-d86bc21e42bb' },
      { name: 'Mangalya Brocade', note: 'Brocade \u00B7 Ivory-zari pallu', price: 35800, off: 10,
        photo: '1769500811478-f7d0f896d1a2' },
      { name: 'Gulabi Vow Banarasi', note: 'Banarasi \u00B7 Rose pallu', price: 33400, off: 0,
        photo: '1769500809146-953b80aaa98e' },
      { name: 'Sumangali Zardozi', note: 'Zardozi \u00B7 Hand-embroidered pallu', price: 46200, off: 12,
        photo: '1654764746225-e63f5e90facd' }
    ],
    bridalStart: 3,

    /* -------------------------------------------------------- the weave */
    weave: {
      photo: '1710440189404-e95fabead2a3',
      steps: [
        ['The yarn', 'Mulberry silk, dyed in small lots so every colour stays deep and even.'],
        ['The zari', 'Silver-core thread wound with gold, woven into the border, never printed on.'],
        ['The loom', 'Body, border and pallu are woven apart and joined by hand, one saree at a time.']
      ]
    },

    /* DUMMY store details: replace all four before the site goes live. */
    store: {
      address: ['No. 12, Silk Bazaar Road, 1st Floor', 'Bengaluru, Karnataka 560001'],
      hours: 'Open every day \u00B7 10 am to 9 pm',
      phone: '+91 98765 43210',
      email: 'hello@nammavastrika.example',

      /* The WhatsApp number that receives bookings: country code first, for
         example '919876543210' for an Indian number. It is left empty on
         purpose: a made-up number here would send your customers' messages to
         whoever owns it. While it is empty, the booking buttons still open
         WhatsApp and the sender chooses the chat, so you can try them on
         yourself. */
      whatsapp: ''
    },

    /* --------------------------------------------------- book on WhatsApp */
    booking: {
      slots: ['10 am to 12 noon', '12 noon to 3 pm', '3 pm to 6 pm', '6 pm to 9 pm'],   // visit times offered
      occasions: ['A wedding', 'A festival', 'A gift', 'Myself', 'Just looking'],
      freeDeliveryFrom: 5000,     // bag total, in rupees, from which delivery is free
      delivery: 250               // delivery charge below that
    }
  };
})();
