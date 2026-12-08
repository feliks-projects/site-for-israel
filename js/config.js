export const business = {
  name: 'Michas Car Wash',
  address: {he:'אברבנאל 3 תל אביב',en:'3 Abarbanel Street, Tel Aviv, Israel'},
  whatsapp: '', // International digits only, without +, spaces or leading zero.
  phone: '', email: '', openingHours: null, social: {},
  timezone: 'Asia/Jerusalem',
  rating: 4.83,
  reviews: [
    {name:'אורי נ.',date:'28/06/2026',time:'11:03',stars:5},
    {name:'סטפי כ.',date:'09/06/2026',time:'18:35',stars:4},
    {name:'אורי נ.',date:'18/05/2026',time:'09:29',stars:5},
    {name:'אורי נ.',date:'12/05/2026',time:'11:00',stars:5},
    {name:'גלב ז.',date:'17/04/2026',time:'13:19',stars:5},
    {name:'omri F.',date:'10/04/2026',time:'01:07',stars:5,text:{he:'השטיפה הכי טובה שיש!',en:'The best car wash there is!'}}
  ]
};
export const validPhone = n => typeof n === 'string' && /^[1-9]\d{6,14}$/.test(n);
export const whatsappURL = (n, message='') => validPhone(n) ? `https://wa.me/${n}${message ? '?text='+encodeURIComponent(message) : ''}` : null;
