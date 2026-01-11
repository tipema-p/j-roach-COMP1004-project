const router = async () =>{
    const routes = [ //whenever the user goes to the root path, this function will run
        { path: "/", view: () => console.log("Viewing Dashboard") },
        { path: "/posts", view: () => console.log("Viewing Posts") },
        { path: "/settings", view: () => console.log("Viewing Settings") },
    ]; 

    //Test eachroute for potential match
    const potentialMatches = routes.map(route => {
        return{
            route: route,
            isMatch: location.pathname === route.path
        };
    });

    let match = potentialMatches.find(potentialMatch => potentialMatch.isMatch);
    // function will returen true if it is a match

    if(!match){
        match = {
            route: routes[0],
            isMatch: true
        }; // if not matches, default to routes index 0
    }

    console.log(match.isMatch.route.view());
    //prints the result of the functions, that proves that the current path on the website matches one of the paths in the routes array
};

document.addEventListener("DOMContentLoaded", () => {
    router(); //runs the function once "DOMContentLoaded" is outputted
});

