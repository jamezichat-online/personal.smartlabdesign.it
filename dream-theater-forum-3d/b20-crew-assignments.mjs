// Public commemorative cards. No personal data, seat assignments or entry credentials.
export const ASSIGNMENTS=Object.freeze(Array.from({length:7},(_,i)=>{
 const n=String(i+1).padStart(2,'0');
 return Object.freeze([n,'Souvenir '+n,null,null]);
}));
export const seatLabel=()=> 'Settore B20 · Assago';
