import {Page, Locator, expect} from '@playwright/test'

export default class CheckoutPage{
    readonly page:Page
    readonly deliveryadd:Locator
    readonly billingadd:Locator
    readonly commentbx:Locator
    readonly placeordBtn:Locator
    readonly ptitle:Locator
    readonly item:Locator
    readonly itemtotal:Locator

    constructor(page:Page)
    {
         this.page=page
         this.ptitle=this.page.getByText('Checkout')
         this.deliveryadd= this.page.getByRole('heading', { name: 'Your delivery address' })
         this.billingadd= this.page.getByRole('heading', { name: 'Your billing address' })
         this.commentbx= this.page.locator('textarea[name="message"]');
         this.placeordBtn=this.page.getByRole('link', { name: 'Place Order' });
         this.item= this.page.locator('tbody tr');
         this.itemtotal=this.page.locator('td.cart_total_price');
    }

//Validate Checkout Page Header and Address
async chkoutpageTitle():Promise<Locator>
    {
        await expect(this.deliveryadd).toBeVisible()
        await expect(this.billingadd).toBeVisible()
        return this.ptitle
    }



//Validate the Price details and Place Order
async PlaceOrder(comment: string)
{   const itemrowcount= await this.item.count()
    let calculatedTotal=0
    for(let i=0; i< (itemrowcount-1); i++){ 
    const itemrow= this.item.nth(i)   
    const itemPriceText=await itemrow.locator('td.cart_price').textContent()
    const itemPrice=Number(itemPriceText?.replace('Rs. ','').trim())
    //console.log(itemPrice)
    const itemQuantityText=await itemrow.locator('td.cart_quantity').textContent()
    const itemQuantity=Number(itemQuantityText?.trim())
    //console.log(itemQuantity)
    const itemTotalText= await itemrow.locator('td.cart_total').textContent()
    const itemTotal= Number(itemTotalText?.replace('Rs. ','').trim())
    //console.log(itemTotal)
    expect(itemTotal).toBe(itemPrice*itemQuantity)
    //console.log('Item Total:'+ itemTotal)
    
    calculatedTotal +=itemPrice*itemQuantity
    }
    const cartTotalPrice=Number((await this.page.locator('.cart_total_price').last().textContent())?.replace('Rs. ','').trim())
    console.log('Cart Total Price:'+ cartTotalPrice)
    expect(cartTotalPrice).toBe(calculatedTotal)
    await this.commentbx.fill(comment)  
    await this.placeordBtn.click()
    
 }
}