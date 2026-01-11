import Dashboard from "./views/Dashboard.js";
import Posts from "./views/Posts.js";
import Settings from "./views/Settings.js";

//function to make use of the History API, so that it can redirect back to a page without loading a new resource
const navigateTo = url => { 
    history.pushState(null, null, url);
    router();
};



const router = async () =>{
    const routes = [ //whenever the user goes to the root path, this function will run
        { path: "/", view: Dashboard },
        { path: "/posts", view: Posts },
        { path: "/settings", view: Settings },
    ]; 

    //Test eachroute for potential match
    const potentialMatches = routes.map(route => {
        return{
            route: route,
            isMatch: location.pathname === route.path
        };
    });

    let match = potentialMatches.find(potentialMatch => potentialMatch.isMatch);
    // function will return true if it is a match

    if(!match){
        match = {
            route: routes[0],
            isMatch: true
        }; // if not matches, default to routes index 0
    }

    const view = new match.route.view();

    document.querySelector("#app").innerHTML = await view.getHtml();

    console.log(match.route.view());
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

