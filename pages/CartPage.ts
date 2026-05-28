import {Page, Locator, expect} from '@playwright/test'

export default class CartPage{
    readonly page:Page
    readonly viewcart:Locator
    readonly cartheading:Locator
    readonly item:Locator
    readonly iteminCart:Locator
    readonly chkoutBtn:Locator
  
    constructor(page:Page)
    {
         this.page=page
         this.viewcart= this.page.getByRole('link', { name: ' Cart' });
         this.cartheading=this.page.locator('li.active');
         this.item= this.page.locator('tbody tr');
         this.chkoutBtn=this.page.getByText('Proceed To Checkout'); 
         this.iteminCart= this.item.locator('td.cart_description' );

    }
    
//View Cart and Page Title
async viewCart():Promise<Locator>
{   
    await this.viewcart.click()
    return this.cartheading

 }

 //Check Items in Cart
async itemsAdded(pdtadded:string):Promise<Locator>
{   
    const itemrow= this.item.filter({hasText:pdtadded});
    return itemrow
   
   
 }

//Remove Item and Continue Shopping 
async removeItemfromCart(pdttoDelete:string)
{   
    const itemCount= await this.item.count()
    console.log('No of Items in Cart:'+ itemCount)
    console.log('Product to be Deleted:'+ pdttoDelete)
    const itemrow=this.item.filter({hasText:pdttoDelete}).first()
    await itemrow.locator('.cart_quantity_delete' ).click();
    console.log(itemrow)
    await expect(itemrow).not.toBeVisible()
    
 }


//CheckOut the Order
async checkOut()
{   
    await this.chkoutBtn.click()
 }


}