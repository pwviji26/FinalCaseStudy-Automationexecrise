import {Page, Locator, expect} from '@playwright/test'

export default class ProductListPage{
    readonly page:Page
    readonly addTocart:Locator
    readonly cntshopping:Locator
    readonly submitsearch:Locator
    readonly heading:Locator
    readonly PdtMenu:Locator
    // readonly Womenctg:Locator
    // readonly Womentopctg:Locator
    readonly clsadd:Locator
    readonly viewpdt:Locator
    readonly searchitem:Locator

      constructor(page:Page)
    {
        this.page=page
        this.PdtMenu =this.page.getByRole('link', { name: ' Products' });
        this.heading=this.page.getByRole('heading', { name: 'All Products' });
        // this.Womenctg= this.page.getByRole('link', { name: ' Women' });
        // this.Womentopctg=this.page.getByRole('link', { name: 'Tops' });
        this.viewpdt=this.page.getByRole('link', { name: ' View Product' }).nth(0);
        this.addTocart=this.page.getByRole('button', { name: ' Add to cart' });
        this.cntshopping=this.page.getByRole('button', { name: 'Continue Shopping' });
        this.searchitem=this.page.getByRole('textbox', { name: 'Search Product' });
        this.submitsearch=this.page.locator('#submit_search');
        this.clsadd=this.page.locator('iframe[name="aswift_3"]').contentFrame().getByRole('button', { name: 'Close ad' });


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