import {Page, Locator, expect, FrameLocator, Frame} from '@playwright/test'

export default class ProductListPage{
    readonly page:Page
    readonly addTocart:Locator
    readonly cntshopping:Locator
    readonly submitsearch:Locator
    readonly heading:Locator
    readonly PdtMenu:Locator
    readonly clsadd:Locator
    readonly viewpdt:Locator
    readonly searchitem:Locator

      constructor(page:Page)
    {
        this.page=page
        this.PdtMenu =this.page.getByRole('link', { name: 'Products' });
        this.heading=this.page.locator('h2.title.text-center');
        this.viewpdt=this.page.getByRole('link', { name: 'View Product' }).nth(0);
        this.addTocart=this.page.getByRole('button', { name: 'Add to cart' });
        this.cntshopping=this.page.getByRole('button', { name: 'Continue Shopping' });
        this.searchitem=this.page.getByRole('textbox', { name: 'Search Product' });
        this.submitsearch=this.page.locator('#submit_search');
       
    }

//Check Products page is Navigated

  async Products():Promise<Locator>
    {
        await this.PdtMenu.click()
        return this.heading
    }
    
//Add Item by Reading from JSON
 async AddItemtoCart(itemName:string)
    { 
    
        await this.searchitem.fill(`${itemName}`)
        await this.submitsearch.click()
        await this.viewpdt.click()
        await this.addTocart.click()
        await this.cntshopping.click()
        await this.PdtMenu.click()
      

    }

}