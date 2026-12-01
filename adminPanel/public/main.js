console.log('main.js works');

document.querySelectorAll('.functionButtonLayout').forEach(group => {
  const boxes = group.querySelectorAll('input[type="checkbox"]');

  boxes.forEach(box => {
    box.addEventListener('change', () => {
      if (box.checked) {
        boxes.forEach(other => {
          if (other !== box) other.checked = false;
        });
      }
    });
  });
});

const searchButton = document.querySelector('.searchButton');
searchButton.addEventListener('click',function () {
  const searchBox = document.querySelector('[data-query="faqSearch"]');
  const text =  searchBox.value;
    console.log('User input ' + text);
});
