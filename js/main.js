/*=============== MENU SHOW Y HIDDEN ================== */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

/*============= MENU SHOW ============*/
/* validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*============== MENU HIDDEN ============== */
/* validate if constant exist */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=========== REMOVE MENU MOBILE ============== */
const navLink = document.querySelectorAll('.nav_link');

function linkAction(){
    const navMenu = document.getElementById('nav-menu');
    //when we click on each nav_link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction));


/*================ ACCORDTON SKILLS ============== */
const skillsContent = document.getElementsByClassName('skills_content');
const skillsHeader = document.querySelectorAll('.skills_header');

function toggleSkills(){
    let itemClass = this.parentNode.className

    for(i = 0; i < skillsContent.length; i++){
        skillsContent[i].className = 'skills_content skills_close'
    }

    if(itemClass === 'skills_content skills_close'){
        this.parentNode.className = 'skills_content skills_open'
    }
}

skillsHeader.forEach((el) =>{
    el.addEventListener('click', toggleSkills)
})

// QUALIFICATION TABS
const tabs = document.querySelectorAll('[data-target]');
const tabContents = document.querySelectorAll('[data-content]');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = document.querySelector(tab.dataset.target);
    tabContents.forEach((content) => {
      content.classList.remove('qualification_active');
    });
    target.classList.add('qualification_active');
    tabs.forEach((t) => {
      t.classList.remove('qualification_active');
    });
    tab.classList.add('qualification_active');
  });
});

// SERVICES MODAL
const modalViews = document.querySelectorAll('.services_modal');
const modalBtns = document.querySelectorAll('.services_button');
const modalCloses = document.querySelectorAll('.service_modal-close');

const modal = (index) => {
  modalViews[index].classList.add('active-modal');
};

modalBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    modal(index);
  });
});

modalCloses.forEach((close) => {
  close.addEventListener('click', () => {
    modalViews.forEach((view) => {
      view.classList.remove('active-modal');
    });
  });
});

// PORTFOLIO SWIPER
const swiper = new Swiper('.portfolio_container', {
  cssMode: true,
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});

// TESTIMONIAL
const swiperTestimonial = new Swiper('.testimonial_container', {
  loop: true,
  grabCursor: true,
  spaceBetween: 48,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },
  breakpoints: {
    568: {
      slidesPerView: 2,
    },
  },
});

// SCROLL SECTIONS ACTIVE LINK
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
  const scrollY = window.pageYOffset;
  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 50;
    const sectionId = section.getAttribute('id');
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector(`.nav_menu a[href*=${sectionId}]`).classList.add('active-link');
    } else {
      document.querySelector(`.nav_menu a[href*=${sectionId}]`).classList.remove('active-link');
    }
  });
};

window.addEventListener('scroll', scrollActive);

// CHANGE BACKGROUND HEADER
const nav = document.getElementById('header');

const scrollHeader = () => {
  if (window.scrollY >= 80) {
    nav.classList.add('scroll-header');
  } else {
    nav.classList.remove('scroll-header');
  }
};

window.addEventListener('scroll', scrollHeader);

// SHOW SCROLL
const scrollUp = document.getElementById('scroll-up');

const showScroll = () => {
  if (window.scrollY >= 560) {
    scrollUp.classList.add('show-scroll');
  } else {
    scrollUp.classList.remove('show-scroll');
  }
};

window.addEventListener('scroll', showScroll);



/*================= DARK LIGHT THEME ==================*/
const themeButton = document.getElementById('Theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'fa-sun';

// previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// we obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.classList.contains('fa-moon') ? 'fa-moon' : 'fa-sun';

// we validate if the user previously chose topic
if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
  themeButton.classList[selectedIcon === 'fa-sun' ? 'add' : 'remove']('fa-sun');
  themeButton.classList[selectedIcon === 'fa-moon' ? 'add' : 'remove']('fa-moon');
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
  // Add or remove the dark / icon theme
  document.body.classList.toggle(darkTheme);
  themeButton.classList.toggle('fa-moon');
  themeButton.classList.toggle('fa-sun');

  // we save the theme and the current icon that user chose
  localStorage.setItem('selected-theme', getCurrentTheme());
  localStorage.setItem('selected-icon', getCurrentIcon());
});




