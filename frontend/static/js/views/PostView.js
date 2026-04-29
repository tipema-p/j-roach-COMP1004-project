import AbstractView from "./AbstractView.js";

export default class extends AbstractView{
    constructor(params) {
        super(params);
        this.setTitle("Improving Budgeting");
    }

    async getHtml(){
        console.log(this.params.id);
        return `
        

        <h1 style="
            margin-bottom: 50px;
        "><u>Tips to improve your Budgeting</u></h1>

       <p style="
            margin-bottom: 50px;
        ">Below are some of the main ways that have helped students with Budgeting and reducing their spending</p>

        <div class="container text-center">
        <div class="row">
            <div class="col">
               <div class="card" style="width: 25rem;">
                <div class="card-body">
                    <h5 class="card-title"><strong>Working out your income and you expenditure</strong></h5>
                    <p class="card-text">Check on where your income comes from, such as student loans or bursaries, and if you require it and are eligible for it,
                    apply for aditional funding.
                    <br>
                    To maximise your income, try to find a nearby part-time job, but make sure that it does not impact your studies. If you have things that you no longer use,
                    try to sell them online, with websites such as Vinted or Ebay.
                    <br>
                    Calculate how much you spend each month, to see if you are spending too much or if you are still saving money. You can use the <strong>Budget Tracker</strong>
                    below to help calculate your spendings and income.
                    </p>
                    
                </div>
               </div>
               <p></p>
            </div>
            <div class="col">
               <div class="card" style="width: 25rem;">
                <div class="card-body">
                    <h5 class="card-title"><strong>"The Three Cs:"</strong></h5>
                    <p class="card-text">
                    <ol>
                        <li><strong>Cut Costs</strong> - use discounts whenever you can, buy clubcards or railcards to give you discounts on food shopping an traveling,
                            buy things such as clothes and books second hand instead of full price.</li>
                        <li><strong>Cut Back</strong> - See what you spend weekly, and see if you can spend any less by cutting some things out,
                            for example, coffee trips of takeaway.</li>
                        <li><strong>Cut Out</strong> - If you don't use it, then stop paying for it. For example, Gym memberships or Streaming Service subscriptions.</li>
                    </ol></p>
                                                            
                </div>
               </div>
               <p></p>
            </div>
            <div class="col">
               <div class="card" style="width: 25rem;">
                <div class="card-body">
                    <h5 class="card-title"><strong>Managing your money day-to-day</strong></h5>
                    <p class="card-text">A great way to manage your budgeting is to use three bank accounts to seperate your spending and make it easier to manage.
                    <br>
                    <ul>
                        <li><strong>Account One:</strong> Regular payment account - Use this account to receive all of your income, such as any loans or work earnings, and use the account
                        to pay for any bills.</li>
                        <li><strong>Account Two:</strong> Weekly spending account - keep money here for your weekly expenditure, so that you can set yourself a limit and not spend more than
                        you can afford.</li>
                        <li><strong>Account Three:</strong> Savings account - to save up for bigger things such as social trips, or for any emergency funds, keep a seperate account so that
                        you have a financial safety net available.</li>
                    </ul>
                                        
                    
                    </p>
                    
                </div>
               </div>
               <p></p>
            </div>
        </div>
        </div>

        <p>Reference for more details: https://capuk.org/news-and-blog/the-ultimate-guide-to-student-budgeting</p>
     
        <hr>
        
        `;
    }
}