import Dashboard from "./views/Dashboard.js";
import Posts from "./views/Posts.js";
import PostView from "./views/PostView.js";
import Calculator from "./views/Calculator.js";
import Settings from "./views/Settings.js";
import BudgetTracker from "./views/BudgetTracker.js";

const pathToRegex = path => new RegExp("^" + path.replace(/\//g, "\\/").replace(/:\w+/g, "(.+)") + "$");

const getParams = match =>{
    const values = match.result.slice(1)
    const keys = Array.from(match.route.path.matchAll(/:(\w+)/g)).map(result => result[1]);
    //Array.from will take the result from matchAll


    //looping through each one of the keys and return the key in an array and then the values at index of the key
    return Object.fromEntries(keys.map((key, i) => {
        return [key, values[i]];
        //Object.fromEntries will take the multi-dimensional array and convert it into an object 
    }));
}; 


//function to make use of the History API, so that it can redirect back to a page without loading a new resource
const navigateTo = url => { 
    history.pushState(null, null, url);
    router();
};



const router = async () =>{


    const routes = [ //whenever the user goes to the root path, this function will run
        { path: "/", view: Dashboard },
        { path: "/posts", view: Posts },
        { path: "/posts/:id", view: PostView },
        { path: "/settings", view: Settings },
        { path: "/calculator", view: Calculator },
    ]; 

    //Test eachroute for potential match
    const potentialMatches = routes.map(route => {
        return{
            route: route,
            result: location.pathname.match(pathToRegex(route.path))
        };
    });

    let match = potentialMatches.find(potentialMatch => potentialMatch.result !== null);
    // function will return true if it is a match

    if(!match){
        match = {
            route: routes[0],
            result: [location.pathname]
        }; // if not matches, default to routes index 0
    }

    const view = new match.route.view(getParams(match));

    document.querySelector("#app").innerHTML = await view.getHtml();

    //console.log(match.route.view());
    //prints the result of the functions, that proves that the current path on the website matches one of the paths in the routes array
};


window.addEventListener("popstate", router);

document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener("click", e => {
        if (e.target.matches("[data-link")){
            e.preventDefault(); //prevents default behaviour
            navigateTo(e.target.href);
        } //if a link (e.g., settings or path) has data-link, it prevents its default behaviour, and instead run navigateTo()
    })
    
    
    router(); //runs the function once "DOMContentLoaded" is outputted
});


//Below if the function that enables the button that switches between the light and dark themes work


// Check if dark mode preference is stored in localStorage
if (localStorage.getItem('theme') === 'dark')
{
 document.body.classList.add('dark-mode');
 document.getElementById('themeToggle').textContent = "Toggle Dark Mode -> Light Mode"
}
document.getElementById('themeToggle').addEventListener('click', function() {
 document.body.classList.toggle('dark-mode');
 // Save the user's theme preference to localStorage
 if (document.body.classList.contains('dark-mode'))
 {
 localStorage.setItem('theme', 'dark');
 document.getElementById('themeToggle').textContent = "Toggle Dark Mode -> Light Mode"
 }
 else
 {
 localStorage.setItem('theme', 'light');
 document.getElementById('themeToggle').textContent = "Toggle Light Mode -> Dark Mode"
 }
});




//calls the budget tracker calculator, and allows it to be outputted on teh webpage
new BudgetTracker("#track");

//used to allow the user of popovers through bootstrap
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))

const popover = new bootstrap.Popover('.popover-dismiss', {
  trigger: 'focus'
}) //Dimisses the popover message on the next click, users don't have to click the button again to get rid of it