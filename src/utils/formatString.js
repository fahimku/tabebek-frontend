export const fCapitalize = (str) => {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export function fSplitString(str, t) {
  return str
    .split(t)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function extractContent(s, space) {
  var span = document.createElement('span');
  span.innerHTML = s;
  if (space) {
    var children = span.querySelectorAll('*');
    for (var i = 0; i < children.length; i++) {
      if (children[i].textContent) children[i].textContent += ' ';
      else children[i].innerText += ' ';
    }
  }
  return [span.textContent || span.innerText].toString().replace(/ +/g, ' ');
}
