/* SETTINGS 3 of 3: BUSINESS DETAILS (all from lifestreamspa.com, reviewed 2026-11-28) */
const SITE = {
  name:       'Lifestream Spa',
  tagline:    'Fort Lauderdale Day Spa',
  phone:      '(954) 567-8011',
  text:       '(954) 567-5884',           // "Send us a text" link on their site
  email:      '',
  address:    '3015 N Ocean Blvd. C119',
  city:       'Fort Lauderdale, FL 33308',
  hours: [                                // [day index 0=Sun, label, times]
    [2, 'Tuesday', '10 AM to 8 PM'],
    [3, 'Wednesday', '10 AM to 8 PM'],
    [4, 'Thursday', '10 AM to 8 PM'],
    [5, 'Friday', '10 AM to 8 PM'],
    [6, 'Saturday', '10 AM to 7 PM'],
    [0, 'Sunday', '11 AM to 5 PM'],
    [1, 'Monday', 'Closed'],
  ],
  bookingUrl: 'booking.html',             // demo booking-request page (their site has no online booking)
  mapsUrl:    'https://goo.gl/maps/8TyvnfUjqxdZycLE6',
  giftUrl:    'https://na0.meevo.com/EgiftApp/home?tenantId=102481',
  shopUrl:    'https://lifestream-spa-shop.myshopify.com/',
  reviewsUrl: 'reviews.html',            // demo reviews page (their live one: lifestreamspa.com/guestimonials/)
  socials: [
    ['Instagram', 'https://www.instagram.com/lifestreamspaftl/'],
    ['Facebook', 'https://www.facebook.com/LifestreamSpaFortLauderdale/'],
    ['Pinterest', 'https://www.pinterest.com/lifestreamspa/'],
    ['X (Twitter)', 'https://twitter.com/lifestreamspa'],
  ],
};
/* Photos are hotlinked from the current site for the demo only. */
const IMG = 'https://lifestreamspa.com/wp-content/uploads/';
/* ======================== END OF SETTINGS ========================= */

/* Full menu, copied from lifestreamspa.com service pages. p = [label, price, member price or ''] */
const MENU = {
  massage: {label:'Massage', items:[
    {n:'Custom Therapeutic Massage', d:'The choice is yours, from traditional Swedish to deep tissue, tailored by your therapist to relieve muscle aches and stiffness, improve circulation and flexibility, and promote relaxation. Aromatherapy included.',
     p:[['60 min','$120','$85'],['75 min','$140','$105'],['90 min','$160','$125'],['120 min','$210','$175']]},
    {n:'Custom Couples Therapeutic Massage', guests:2, d:'Share the experience with that special someone in one of our couples rooms.',
     p:[['60 min','$240'],['75 min','$280'],['90 min','$320']]},
    {n:'Sacred Nature Signature Massage', d:'A one-of-a-kind Comfort Zone ritual with organic jojoba oil, antioxidant buriti oil and butterfly bush extract. Includes a paraffin wrap for the feet.',
     p:[['60 min','$135']]},
    {n:'Hot Stone Massage', d:'Heated basalt stones relieve muscle pain, increase metabolism and relax the tissues.',
     p:[['60 min','$145','$110'],['75 min','$165','$130'],['90 min','$185','$150']]},
    {n:'Maternity Massage', d:'Designed for the mother to be (after the first trimester): a rebalancing and relieving treatment.',
     p:[['60 min','$130','$95']]},
    {n:'Neck and Back Massage', d:'Complete tension relief on the two areas that need it most.',
     p:[['30 min','$70','$55']]},
  ]},
  facials: {label:'Facials', items:[
    {n:'HydraFacial™', d:'The patented HydroPeel tip resurfaces while introducing serums. Recommended for fine lines, wrinkles and hyperpigmentation. Includes the GlySal Acid Peel and Red Light Therapy.', tag:'Call for member pricing',
     p:[['Face, 45 min','$179'],['Face & Neck, 45 min','$209'],['Face, Neck & Décolleté, 60 min','$239']]},
    {n:'U-Facial', d:'Completely customized for dry, oily or sensitive skin, with hydrating honey & hibiscus and deep-cleansing clays & fruit extracts.',
     p:[['60 min','$119','$94']]},
    {n:'O2 Lift Facial', d:'A luxurious oxygen treatment with plant-derived stem cells, peptides and enzymatic botanicals for luminous, refreshed skin.',
     p:[['60 min','$130','$110']]},
    {n:'Vitamin C Peel', d:'A non-irritating treatment that tones, lifts and firms, and brings back radiance to a dull complexion.',
     p:[['60 min','$140','$120']]},
    {n:'Mimosa, Caviar & Pearl', d:'An anti-age signature facial to restore suppleness and smooth texture. Includes an eye mask treatment and paraffin for the feet.',
     p:[['90 min','$185','$165']]},
    {n:'Nano Needling', d:'A pain-free, less invasive form of micro needling that boosts product absorption and stimulates collagen and elastin.',
     p:[['60 min','$140','$125'],['Add-on to a facial','$110']]},
    {n:'Dermaplaning', d:'A fine, surgical-grade blade gently removes peach fuzz and dead skin cells for a smooth, silky surface.',
     p:[['45 min','$90'],['Add-on to a facial','$60']]},
    {n:'Back facials', d:'Perfecting skin care for the back and shoulders.',
     p:[['Radiance, 45 min','$95'],['Purifying, 60 min','$110','$95'],['HydraFacial™ half back, 45 min','$215'],['HydraFacial™ full back, 60 min','$285']]},
    {n:'HydraFacial™ for the scalp', d:'A clean scalp means healthier hair. Keravive™ is 3 treatments, 30 days apart.',
     p:[['Scalp Cleaning','$198'],['Keravive™ Scalp Treatment','Call']]},
    {n:'HydraFacial™ boosters & Perks', d:'Omorovicza, HydraFillic with Pep9™, Hydralock HA, ReGen GF+™, Murad® Clarifying, Murad® Vita-C, DermaBuilder™ and Britenol™ boosters.',
     p:[['Each booster','$75'],['Eye Perk™','$47'],['Lip Perk™','$43'],['Eye & Lip combo','$80']]},
  ]},
  body: {label:'Body', items:[
    {n:'Tranquility™ Body Scrub', d:'Cedarwood, sweet orange, rose, sandalwood, geranium and vetiver soften the skin and leave it silky.', p:[['45 min','$100','$85']]},
    {n:'Breath of Clarity Body Scrub', d:'Eucalyptus, rosemary and sweet marjoram, uplifted by peppermint and lemon. Our yoga & meditation fragrance.', p:[['45 min','$100','$85']]},
    {n:'Euphoric Indulgence Body Scrub', d:'Grapefruit and lime, ylang ylang and geranium over a warm vanilla and amyris base.', p:[['45 min','$100','$85']]},
    {n:'Body Firming Mask', d:'An antioxidant mask with tamanu oil and green walnut to improve tone and elasticity. Suitable for new mothers and pregnant women.', p:[['60 min','$115','$100']]},
    {n:'Sweet Lullaby Body Wrap', d:'Evening primrose, lavender and vanilla soothe and moisturize dry skin. Suitable even for very sensitive skin.', p:[['60 min','$140','$125']]},
    {n:'Sedona Mud Wrap', d:'Sedona and French red clays, applied warm, to ease sore muscles and swollen joints and renew energy.', tag:'Not for pregnancy or seafood allergy', p:[['60 min','$130','$115']]},
    {n:'Body Strategist Anti-Cellulite Mud', d:'An intense treatment for resistant cellulite. Skin is visibly toned and compact.', tag:'Not for pregnancy or seafood allergy', p:[['60 min','$150','$130']]},
    {n:'D-Age Skin Repair', d:'Kamani oil and walnut extract for deep moisture and tone. Exceptional for sun-exposed skin and new moms.', tag:'Not for pregnancy', p:[['60 min','$135']]},
    {n:'Sun Soul Ritual', d:'Self-tanner, added to any body treatment.', p:[['Add-on','$30']]},
  ]},
  lymph: {label:'Lymphatic', items:[
    {n:'HydraFacial® Body Lymphatic', d:'Gentle suction helps cleanse and detoxify the lymphatic system, reduce swelling and support healing, especially after surgery.', p:[['30 min','$85'],['60 min','$160']]},
    {n:'Face Lymphatic Drainage', d:'Using the HydraFacial® machine, on its own or added to any facial.', p:[['Add-on, 30 min','$45'],['Stand alone','$60']]},
  ]},
  heat: {label:'Sauna & salt', items:[
    {n:'Infrared Sauna', d:'Private room with its own shower. Each additional person $15.', p:[['30 min','$35','$25'],['45 min','$45','$35'],['Add-on, 30 / 45 min','$25 / $35'],['Package of 10','$250']]},
    {n:'Salt Room (Halotherapy)', d:'99.9% pure pharmaceutical-grade salt in a relaxing room for up to six guests.', p:[['45 min','$30','$20'],['Add-on to any service','$20'],['Unlimited','$120 / month'],['Package of 10','$150']]},
  ]},
  waxing: {label:'Waxing & brows', items:[
    {n:'Tinting', d:'Lashes or eyebrows.', p:[['Lashes','$25'],['Eyebrows','$25']]},
    {n:'Waxing', d:'Not recommended for sensitive skin. Stop prescription skin medications 2 weeks before waxing.',
     p:[['Brow sculpting','$25'],['Brow maintenance','$18'],['Lip or chin','$10'],['Underarms','$25'],['Half-arm / full-arm','$25 / $45'],['Half-leg / full-leg','$35 / $65'],['Chest','$50'],['Back','$65']]},
  ]},
  addons: {label:'Add-ons', items:[
    {n:'Treat the Feet', d:'Organic scrub, hot towels, paraffin wax, warm booties and a foot massage. The owner’s favorite!', p:[['15 min, with a treatment','$35','$30']]},
    {n:'Hands and Feet Paraffin Wrap', d:'With other treatments.', p:[['15 min','$30']]},
    {n:'Eye Supreme Anti-age', d:'Active peptides, a firming mask and rich moisture cream for the delicate eye area.', p:[['With a treatment','$40']]},
    {n:'Eye and Lip Combo', d:'', p:[['With a treatment','$50']]},
    {n:'Lip Blooming', d:'Gentle exfoliation and an apricot & olive butter plumping mask.', p:[['With a facial','$20']]},
  ]},
};

/* First-time massage and facial offers: weekdays only (Tue to Fri; the site says both Tue-Thu and Tue-Fri, to confirm). */
const WEEKDAY_OFFER = [2, 3, 4, 5];

/* Booking-only categories. Same facts as the First-time offers and Packages
   sections of index.html: change both together. */
const BOOK_EXTRA = {
  offers: {label:'First-time offers', note:'Valid once, for first-time guests. Not on holidays or holiday weekends.', items:[
    {n:'Lifestream Therapeutic Massage (first time)', days:WEEKDAY_OFFER, d:'Swedish to deep tissue, tailored to you. Aromatherapy included.', p:[['60 min','$79'],['75 min','$99'],['90 min','$119']]},
    {n:'Lifestream Couples Therapeutic Massage (first time)', days:WEEKDAY_OFFER, d:'For two guests, side by side.', guests:2, p:[['60 min','$158'],['75 min','$198'],['90 min','$238']]},
    {n:'New U-Facial (first time)', days:WEEKDAY_OFFER, d:'Customized facial for all skin types.', p:[['60 min','$79']]},
    {n:'Lifestream Nano Needling (first time)', days:WEEKDAY_OFFER, d:'Pain-free nano needling for better product absorption.', p:[['45 min','$100']]},
    {n:'HydraFacial™ (first time)', d:'Includes GlySal Peel. Valid Tuesday through Sunday.', p:[['Face, 45 min','$139'],['Face & Neck, 45 min','$169'],['Face, Neck & Décolleté, 60 min','$199']]},
    {n:'Salt Room (first time)', d:'Your first halotherapy session.', p:[['45 min','$15']]},
    {n:'Infrared Sauna (first time)', d:'Your first sauna session.', p:[['30 min','$25']]},
  ]},
  packages: {label:'Packages', note:'All package services are scheduled the same day and can’t be split between guests.', items:[
    {n:'Renew & Reconnect', d:'Neck & back massage, paraffin for the feet and a Face HydraFacial™.', p:[['90 min','$225']]},
    {n:'Togetherness', d:'Two 60 min. massages and two Treat the Feet, for both of you.', guests:2, p:[['75 min','$264']]},
    {n:'Complete Body Wellness', d:'Tranquility Body Scrub, therapeutic massage and U-Facial.', p:[['165 min','$288']]},
    {n:'Lifestream Total Experience', d:'Sedona mud wrap, hot stone massage, fruit & cheese break and a Face, Neck & Décolleté HydraFacial™.', p:[['210 min','$449']]},
  ]},
};

/* Reviews, copied word for word (typos included) from the Yelp widget on
   https://lifestreamspa.com/guestimonials/ on 2026-11-28. Dates are shown as the widget shows
   them (no year). Bev F.'s review was left out because it makes a health claim (neuropathy). */
const REVIEW_SOURCES = {
  google:      {label:'Google', score:'4.8', count:'Over 500 reviews', url:'https://goo.gl/maps/8TyvnfUjqxdZycLE6'},
  yelp:        {label:'Yelp', score:'4.7', count:'463 reviews', url:'https://www.yelp.com/biz/lifestream-spa-fort-lauderdale'},
  tripadvisor: {label:'Tripadvisor', score:'#5', count:'of 154 Spas & Wellness in Fort Lauderdale', url:'https://www.tripadvisor.com/Attraction_Review-g34227-d4703362-Reviews-Lifestream_Spa-Fort_Lauderdale_Broward_County_Florida.html'},
};
const REVIEWS = [
  {name:'Pyolah S.', date:'April 17', src:'yelp', tags:['massage'], url:'https://www.yelp.com/biz/lifestream-spa-fort-lauderdale?hrid=czN3OeeZuid0oQcuXrC5hA',
   text:"I had a wonderful experience at Lifestream Spa. I was serviced by Amber for a one-hour hot stone massage, and from start to finish, everything was exceptional. She was professional, attentive, and made me feel completely comfortable right away. Her technique was amazing, the pressure was just right, and the hot stones added such a soothing, therapeutic touch that helped melt away all my stress and tension. Amber truly has a special gift; her hands felt like magic, and I could tell she genuinely cares about her clients' well-being. I left feeling deeply relaxed, refreshed, and completely satisfied with my service. This was exactly the kind of self-care experience I needed. I highly recommend Amber to anyone looking for a high-quality massage, and I will definitely be returning to see her again very soon."},
  {name:'Renee S.', date:'January 5', src:'yelp', tags:['facials','spaday'], url:'https://www.yelp.com/biz/lifestream-spa-fort-lauderdale?hrid=2BXOpysLH07Fdx0Gzay-Fg',
   text:"Great Price. Unbelievable a hidden gem. You must do yourself a huge favor and go to Lifestream Spa. Clean, friendly,professional and such a treat. Makes an amazing gift to someone. I treated my sissy and I to a day of amazing pampering! We had a full day, massage, salt room, cheesr/ fruit/spreads/crackers. New u Facials. Very reasonable priced, especially if your new to the spa. Great deals. TOTALLY AMZAZING. My sissy and I already recommend friends must go!"},
  {name:'Greg B.', date:'October 17', src:'yelp', tags:['massage','couples'], url:'https://www.yelp.com/biz/lifestream-spa-fort-lauderdale?hrid=Ki5zYsTuDMx6H2aMe-Wp_A',
   text:"Your full place to go for a couples massage my wife and I have been there a number of times and I've always enjoyed our visit very professional and very thorough"},
  {name:'Alison M.', date:'January 7', src:'yelp', tags:['massage'], url:'https://www.yelp.com/biz/lifestream-spa-fort-lauderdale?hrid=px0GqVFuT_GiTqSplkblqw',
   text:"Fantastic customer service, very welcoming location and staff. Got one of the best massages of my life. Looking forward to another visit!"},
  {name:'Dianna P.', date:'April 17', src:'yelp', tags:['massage','facials'], url:'https://www.yelp.com/biz/lifestream-spa-fort-lauderdale?hrid=4ka40Pz5WyLUvV0yLT3y_Q',
   text:"Love this Spa. I usually get a massage and facial. They never disappoint! The new location is not as convenient for me but it's a cute boutique spot. I will continue to come back."},
];
