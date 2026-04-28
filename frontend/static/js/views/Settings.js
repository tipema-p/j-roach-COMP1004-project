import AbstractView from "./AbstractView.js";
//Unused spare page for the settings, unfortunatly, the buttons for the settings (e.g., light and dark mode) doesn't seem to work on the page, it only seems to work in the navbar, so the settings will be located within the nav bar instead
  
export default class extends AbstractView{
    constructor(params) {
        super(params);
        this.setTitle("Settings");
    }
           
    async getHtml(){
        return `
        
        <h1>Settings</h1>
        
        <p style="
            margin-bottom: 50px;
        ">Tommorrw, try and get light and dark mode to work, or/and watch the rest of the video</p>

       
        <hr>

        `;
    }
}