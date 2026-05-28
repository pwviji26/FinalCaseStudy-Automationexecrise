import {test,expect} from '@playwright/test'
import ProductListPage from '../pages/ProductListPage'
import CartPage from '../pages/CartPage'
import CheckoutPage  from '../pages/CheckoutPage'
import PaymentPage from '../pages/PaymentPage'
import {products} from '../testData/products.json'
import {carddetails} from '../testData/products.json'

test.describe('Place Order:',()=>
{
    let pdtlistPage: ProductListPage
    let cartordPage: CartPage
    let chkoutPage:CheckoutPage
    let paymentPage:PaymentPage
   
    test.beforeEach(async({page})=>
    {
        await page.route(/googlesyndication\.com|doubleclick\.net|googleadservices\.com|adservice\.goole\.com|pagead2|adtrafficquality\.goole/,route=>route.abort())
        await page.goto('https://automationexercise.com/',{
  waitUntil: 'load',timeout:60000,
})
        await page.waitForLoadState();
        pdtlistPage= new ProductListPage(page)
        cartordPage= new CartPage(page)
        chkoutPage= new CheckoutPage(page)
        paymentPage=new PaymentPage(page)
  
       
    })

//Adding products from JSON
products.forEach((product,index) => {
test(`Add Products to Cart ${product.productName}`, async ({page})=>
        { 
                
        await expect(await pdtlistPage.Products()).toHaveText('All Products')
        await pdtlistPage.AddItemtoCart(products[index].productName)
        
      })
})

//View Cart and Delete 2nd Product from JSON
test(`View Cart and Delete Product ${products[1].productName} from cart`, async ({page})=>
        { 
        
        await expect(await cartordPage.viewCart()).toHaveText('Shopping Cart')
        await expect(await cartordPage.itemsAdded(products[0].productName)).toBeVisible()    
        await expect(await cartordPage.itemsAdded(products[1].productName)).toBeVisible()   
        await expect(await cartordPage.itemsAdded(products[2].productName)).toBeVisible()             
        await cartordPage.removeItemfromCart(products[1].productName)
        await expect(await cartordPage.itemsAdded(products[1].productName)).not.toBeVisible() 
        })

//Adding deleted product again and Checkout
test(`Add product ${products[1].productName} back and Checkout from cart`, async ({page})=>
        { 

        await expect(await pdtlistPage.Products()).toHaveText('All Products')
//Adding products back to Cart
        await pdtlistPage.AddItemtoCart(products[1].productName)
        console.log('Item added to cart Back:', products[1].productName)
        await expect(await cartordPage.viewCart()).toHaveText('Shopping Cart')
        await expect(await cartordPage.itemsAdded(products[1].productName)).toBeVisible() 
        await cartordPage.checkOut()
        await expect(await chkoutPage.chkoutpageTitle()).toHaveText('Checkout')

      })

//Review the cart and Place Order
test('Place and Confirm Order', async ({page})=>
        { 
            await expect(await cartordPage.viewCart()).toHaveText('Shopping Cart')
            await cartordPage.checkOut()
            await expect(await chkoutPage.chkoutpageTitle()).toHaveText('Checkout')
            await chkoutPage.PlaceOrder('Process the Order to Delivery Addrss')
            await expect(await paymentPage.paymentpageTitle()).toHaveText('Payment')
            await paymentPage.PlaceOrderandConfirm(carddetails.Name,carddetails.CreditCard,carddetails.cvc,carddetails.Month,carddetails.Year)
            await expect(await paymentPage.OderConfirmation()).toHaveText('Home')
            
        }

)
})
