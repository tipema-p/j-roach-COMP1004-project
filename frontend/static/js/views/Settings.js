import AbstractView from "./AbstractView.js";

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