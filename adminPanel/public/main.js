console.log('main.js works');


// Only allow one button to be clicked at a time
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




// image search box entry
const searchBtnFAQ = document.querySelector('[data-search = "faqSearchBtn"]');
searchBtnFAQ.addEventListener('click',async function () {
  const searchBox = document.querySelector('[data-query="faqSearch"]');
  const text =  searchBox.value;
  console.log('User input from FAQ search: ' + text);
  const response = await fetch('/faqSearch?q=' + encodeURIComponent(text));
  const data = await response.json();
});

// Website Info search box entry
const searchBtnInfo = document.querySelector('[data-search = "infoSearchBtn"]');
searchBtnInfo.addEventListener('click',async function () {
  const searchBox = document.querySelector('[data-query="webInfoSearch"]');
  const text =  searchBox.value;
  console.log('User input from infoSearch: ' + text);
  const response = await fetch('/webInfoSearch?q=' + encodeURIComponent(text));
  const data = await response.json();
});

// Image search box entry
const searchBtnImage = document.querySelector('[data-search = "imageSearchBtn"]')
searchBtnImage.addEventListener('click', async function () {
  const searchBox = document.querySelector('[data-query="imageSearch"]');
  const text =  searchBox.value;
  console.log('User input from image search: ' + text);
  const response = await fetch('/imageSearch?q=' + encodeURIComponent(text));
  const data = await response.json();
});



// Mode selector buttons
const faqAddCheckbox = document.querySelector('[data-mode = "addButtonFAQ"]');
faqAddCheckbox.addEventListener('change', function () {
  const isChecked = faqAddCheckbox.checked;
  if (isChecked == true) {
    console.log('FAQ add value is: ' + isChecked);
  }
  else {
  };
});
const faqEditCheckbox = document.querySelector('[data-mode = "editButtonFAQ"]');
faqEditCheckbox.addEventListener('change', function () {
  const isChecked = faqEditCheckbox.checked;
  if (isChecked == true) {
    console.log('FAQ edit value is: ' + isChecked);
  }
  else {
  };
});
const faqDeleteCheckbox = document.querySelector('[data-mode = "deleteButtonFAQ"]');
faqDeleteCheckbox.addEventListener('change', function () {
  const isChecked = faqDeleteCheckbox.checked;
  if (isChecked == true) {
    console.log('FAQ delete value is: ' + isChecked);
  }
  else {
  };
});


const infoAddCheckbox = document.querySelector('[data-mode = "addButtonWebInfo"]');
infoAddCheckbox.addEventListener('change', function () {
  const isChecked = infoAddCheckbox.checked;
  if (isChecked == true) {
    console.log('Web info add value is: ' + isChecked);
  }
  else {
  };
});
const infoEditCheckbox = document.querySelector('[data-mode = "editButtonWebInfo"]');
infoEditCheckbox.addEventListener('change', function () {
  const isChecked = infoEditCheckbox.checked;
  if (isChecked == true) {
    console.log('Web info edit value is: ' + isChecked);
  }
  else {
  };
});
const infoDeleteCheckbox = document.querySelector('[data-mode = "deleteButtonWebInfo"]');
infoDeleteCheckbox.addEventListener('change', function () {
  const isChecked = infoDeleteCheckbox.checked;
  if (isChecked == true) {
    console.log('Web info delete value is: ' + isChecked);
  }
  else {
  };
});


const imageAddCheckbox = document.querySelector('[data-mode = "addButtonImage"]');
imageAddCheckbox.addEventListener('change', function () {
  const isChecked = imageAddCheckbox.checked;
  if (isChecked == true) {
    console.log('Image add value is: ' + isChecked);
  }
  else {
  };
});
const imageEditCheckbox = document.querySelector('[data-mode = "editButtonImage"]');
imageEditCheckbox.addEventListener('change', function () {
  const isChecked = imageEditCheckbox.checked;
  if (isChecked == true) {
    console.log('Image edit value is: ' + isChecked);
  }
  else {
  };
});
const imageDeleteCheckbox = document.querySelector('[data-mode = "deleteButtonImage"]');
imageDeleteCheckbox.addEventListener('change', function () {
  const isChecked = imageDeleteCheckbox.checked;
  if (isChecked == true) {
    console.log('Image delete value is: ' + isChecked);
  }
  else {
  };
});



// Submit change buttons

const faqSubmitChangeBtn = document.querySelector('[data-submitbtn="submitBtnFAQ"]');
faqSubmitChangeBtn.addEventListener('click', function () {
  const searchBox = document.querySelector('[data-query="faqSearch"]');

  if (faqAddCheckbox.checked) {



    searchBox.value = "";
    faqAddCheckbox.checked = false;
  } else if (faqEditCheckbox.checked) {


    searchBox.value = "";
    faqEditCheckbox.checked = false;
  } else if (faqDeleteCheckbox.checked) {


    searchBox.value = "";
    faqDeleteCheckbox.checked = false;
  } else {
     alert("Please select a mode");
 }

});

const infoSubmitChangeBtn = document.querySelector('[data-submitbtn="submitBtnWebInfo"]');
infoSubmitChangeBtn.addEventListener('click', function () {
const searchBox = document.querySelector('[data-query="webInfoSearch"]');

  if (infoAddCheckbox.checked) {


    const searchBox = document.querySelector('[data-query="webInfoSearch"]');
    searchBox.value = "";
    infoAddCheckbox.checked = false;
  } else if (infoEditCheckbox.checked) {


    searchBox.value = "";
    infoEditCheckbox.checked = false;
  } else if (infoDeleteCheckbox.checked) {


    searchBox.value = "";
    infoDeleteCheckbox.checked = false;
  } else {
    alert("Please select a mode");
  }
});

  const imageSubmitChangeBtn = document.querySelector('[data-submitbtn="submitBtnImage"]');
imageSubmitChangeBtn.addEventListener('click', function () {
const searchBox = document.querySelector('[data-query="imageSearch"]');

  if (imageAddCheckbox.checked) {


    const searchBox = document.querySelector('[data-query="imageSearch"]');
    searchBox.value = "";
    imageAddCheckbox.checked = false;
  } else if (imageEditCheckbox.checked) {


    searchBox.value = "";
    imageEditCheckbox.checked = false;
  } else if (imageDeleteCheckbox.checked) {


    searchBox.value = "";
    imageDeleteCheckbox.checked = false;
  } else {
    alert("Please select a mode");
  }
});
