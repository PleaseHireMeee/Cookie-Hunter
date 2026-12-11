/** CSS to hide everything on the page, except for elemnts that have the .beastify-image class. */

const hidePage = 'body > :not(.beastify-image){ display: none !important;}';

/** this function listen for clicks on the buttons,
 *  and send the appropriate message to the content script in the page. */

function ListenForClicks(){
    document.addEventListener("click", async (e) => {
        /** we will use switch case in this function so we can give the useer the corresponding image.*/
        function beastNameToURL(beastName){
            switch(beastName) {
                case "Frog":
                    return browser.runtime.getURL("beasts/frog.jpg");
                case "Snake":
                    return browser.runtime.getURL("beasts/Snake.jpg");
                case "Turtle":
                    return browser.runtime.getURl("beasts/Turtle.jpg");
            }
        }

        
    })
}