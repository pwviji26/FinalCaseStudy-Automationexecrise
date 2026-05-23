import {Page, Locator, expect} from '@playwright/test'

export default class PaymentPage{
    readonly page:Page
    readonly ptitle:Locator
    readonly pheading:Locator
    readonly nameoncard:Locator
    readonly cardnum:Locator
    readonly cvc:Locator
    readonly month:Locator
    readonly year:Locator
    readonly placencnfordBtn:Locator
    readonly ordrtitle:Locator
    readonly confirmmsg:Locator
    readonly downloadinvoicebtn:Locator
    readonly continueBtn:Locator
    readonly homepage:Locator


    constructor(page:Page)
    {
         this.page=page
         this.ptitle=this.page.getByText('Payment')
         this.pheading=this.page.getByRole('heading', { name: 'Payment' });
         this.nameoncard=this.page.locator('input[name="name_on_card"]');
         this.cardnum=this.page.locator('input[name="card_number"]');
         this.cvc=this.page.getByRole('textbox', { name: 'ex.' });
         this.month=this.page.getByRole('textbox', { name: 'MM' });
         this.year=this.page.getByRole('textbox', { name: 'YYYY' });
         this.placencnfordBtn=this.page.getByRole('button', { name: 'Pay and Confirm Order' });
         this.ordrtitle=this.page.getByText('Order Placed!');
         this.confirmmsg=this.page.getByText('Congratulations! Your order');
        //const downloadPromise = page.waitForEvent('download');
        this.downloadinvoicebtn=this.page.getByRole('link', { name: 'Download Invoice' });
        //const download = await downloadPromise;
        this.continueBtn=this.page.getByRole('link', { name: 'Continue' });
        this.homepage=this.page.getByRole('link', { name: ' Home' });

    }

//Validate Checkout Page Header and Address
async paymentpageTitle():Promise<Locator>
    { 
        return this.ptitle
    }



//Submit the Order with Card details from JSON
async PlaceOrderandConfirm(Cname: string,Cnum:string,Ccvc:string,Cmonth:string,Cyear:string)
{   
    // await expect(this.ptitle).toBeVisible()
    // await expect(this.pheading).toBeVisible()
    await this.nameoncard.fill(Cname)  
    await this.cardnum.fill(Cnum) 
    await this.cvc.fill(Ccvc) 
    await this.month.fill(Cmonth)  
    await this.year.fill(Cyear) 
    await this.placencnfordBtn.click()

 }

 async OderConfirmation()
{   
   
    await expect(this.ordrtitle).toBeVisible()
    await expect(this.confirmmsg).toBeVisible() 
    await this.continueBtn.click()
    await expect(this.homepage).toBeVisible()

 }
}