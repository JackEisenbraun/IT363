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

// FAQ search box entry
const searchBtnFAQ = document.querySelector('[data-search = "faqSearchBtn"]');
searchBtnFAQ.addEventListener('click',async function () {
  const searchBox = document.querySelector('[data-query="faqSearch"]');
  const text =  searchBox.value;
  console.log('User input from FAQ search: ' + text);
  const response = await fetch('/faqSearch?q=' + encodeURIComponent(text));
  const data = await response.json();
  searchBox.value = "";
});


// Website Info search box entry
const searchBtnInfo = document.querySelector('[data-search = "infoSearchBtn"]');
searchBtnInfo.addEventListener('click',async function () {
  const searchBox = document.querySelector('[data-query="webInfoSearch"]');
  const text =  searchBox.value;
  console.log('User input from infoSearch: ' + text);
  const response = await fetch('/webInfoSearch?q=' + encodeURIComponent(text));
  const data = await response.json();
  searchBox.value = "";
});



// Image search box entry
const searchBtnImage = document.querySelector('[data-search = "imageSearchBtn"]')
searchBtnImage.addEventListener('click', async function () {
  const searchBox = document.querySelector('[data-query="imageSearch"]');
  const text =  searchBox.value;
  console.log('User input from image search: ' + text);
  const response = await fetch('/imageSearch?q=' + encodeURIComponent(text));
  const data = await response.json();
  searchBox.value = "";
});
