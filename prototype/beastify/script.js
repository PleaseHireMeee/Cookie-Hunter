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

        //**we will use the async and await keywords to make a promise-based code easier to read
        // the async keyworkd before a function like we did makes the function return a promise 
        // and the await waits for a promise to settle 
        // in our code we declared an asynchronous function named beastify that accepts a browser tab
        // we will pause the function with the await so the sytles are completely applied before moving to the send messages
        // so the await matters a lot here so we dont fire the sendMessage before the insertCSS finishes
        // okay so the sendmessage here will send data object to a content script running inside the tab.id */
        async function beastify(tab){
            await browser.scripting.insertCSS({
                target: {tabID: tab.id},
                css:hidePage,
            });
            const url = beastNameToURL(e.target.textContent);
            await browser.tabs.sendMessage(tab.id,{
                command: "beastify",
                beastURL: url,
            });
        }

        //** this asynchronous function removes the page-hiding CSS from the active tab and sends 
        // a "reset" message to the content script in the active tab*/
        async function reset(tab){
            await browser.scripting.removeCSS({
                target: { tabId: tab.id},
                css: hidePage,
            });
            await browser.tabs.sendMessage(tab.id, {command: "reset"});
        }

        /** this function to display the error in the console */
        function reportError(error){
            console.error(`Could not beastify: ${error}`);
        }

        /** okay okay this function will igonre when click is not a button within popup-content */
        if(e.taregt.tagName !== "BUTTON" || !e.target.closest("#popup-content")) {
            return;
        }

        try{
            const [tab] = await browser.tabs.query({
                active: true,
                currentWindow: true,
            });

            if (e.target.type == "reset"){
                await reset(tab);
            }else{
                await beastify(tab);
            }
        } catch (error) {
            reportError(error);
        }
    });

}