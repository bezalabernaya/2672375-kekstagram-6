function checkLen (str='', len=1) {
  return str.length<=len;

}


function checkPalindrom (str='') {
  str=str.replaceAll().toLowerCase();
  let reversStr='';
  for(let i=str.length-1; i>=0; i--) {
    reversStr+=str[i];
  }
  return str===reversStr;
}

function checkDidgit (str='') {
  let cleanStr='';
  let symbol='';
  for(let i=0; i<str.length; i++) {
    symbol=str[i];
    if(!isNaN(parseInt(symbol,10))){
      cleanStr+=symbol;
    }
  }
  return parseInt(cleanStr,10);///..toString();
}


// eslint-disable-next-line no-console
console.log(checkDidgit('2023 год'));
// eslint-disable-next-line no-console
console.log(checkDidgit('ECMAScript 2022'));
// eslint-disable-next-line no-console
console.log(checkDidgit('1 кефир, 0.5 батона'));
// eslint-disable-next-line no-console
console.log(checkDidgit('агент 007'));
// eslint-disable-next-line no-console
console.log(checkDidgit('а я томат'));
