// The full displayed nickname, including an optional suffix, is reserved atomically.
export function checkNickname(value,appendBeaver=false){
 if(typeof value!=='string'||typeof appendBeaver!=='boolean')return {error:'Введи игровой ник'};
 const base=value.normalize('NFKC').trim().replace(/ +/g,' ');
 if([...base].length<2||[...base].length>20)return {error:'Ник должен содержать от 2 до 20 символов'};
 if(!/^[\p{L}\p{N}][\p{L}\p{N} _-]*$/u.test(base))return {error:'Можно использовать буквы, цифры, пробел, дефис и подчёркивание'};
 if(/\d{6}/u.test(base))return {error:'Не используй номера телефона и другие личные данные'};
 if(/^(admin|administrator|moderator|beaverscoot|админ|администратор|модератор)( |$)/iu.test(base))return {error:'Это служебное имя. Выбери другой ник'};
 const nickname=appendBeaver&&!/ beaver$/i.test(base)?base+' Beaver':base;
 return {nickname,key:nickname.toLowerCase().normalize('NFKC')};
}
