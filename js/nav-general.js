// Function definitions

const openMobileMenu = (event) => {
    event.currentTarget.style.display = 'none';

    const mobileMenu = document.querySelector("nav.general .menu-items");
    mobileMenu.style.left = '0';

    const closeButton = document.querySelector("button.close");
    closeButton.style.display = 'inline';
}

const closeMobileMenu = (event) => {
    event.currentTarget.style.display = 'none';

    const mobileMenu = document.querySelector("nav.general .menu-items");
    mobileMenu.style.left = '-100vw';

    const openButton = document.querySelector("button.open");
    openButton.style.display = 'inline';
}

// Code execution

const openButton = document.querySelector("button.open");
openButton.addEventListener('click', openMobileMenu);

const closeButton = document.querySelector("button.close");
closeButton.addEventListener('click', closeMobileMenu);
