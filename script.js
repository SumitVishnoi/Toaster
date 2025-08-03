const btn = document.querySelector("button");
const parent = document.querySelector(".parent");

function createToaster(config) {
    return function (str) {
        let div = document.createElement('div');
        div.textContent = str;
        div.className = `inline-block ${config.theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-black bg-gray-200'} px-4 py-2 rounded shadow-lg  pointer-events-none transition-opacity duration-300`;

        parent.appendChild(div);
        if(config.positionY !== 'bottom' || config.positionY !== 'top') {
        parent.className += ` ${config.positionY === 'bottom' ? 'bottom-5' : 'top-5'} ${config.positionX === 'right' ? 'right-5' : 'left-5'}`;
        }
        setTimeout(() => {
            parent.removeChild(div);
        }, config.duration * 1000);
    }
}

let toaster = createToaster({
    positionX: 'right',
    positionY: 'top',
    theme: 'light',
    duration: 3,
});

btn.addEventListener("click", () => {
toaster("Download Done");
setTimeout(() => {
    toaster("This is a delayed message");
}, 2000)

})
