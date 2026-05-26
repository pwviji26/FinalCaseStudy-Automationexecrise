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
        
        await pdtlistPage.closeAddPopup()
        await expect(await pdtlistPage.Products()).toBeVisible()
        await pdtlistPage.AddItemtoCart(products[index].productName)
        await pdtlistPage.closeAddPopup()
      })
})

//View Cart and Delete 2nd Product from JSON
test(`View Cart and Delete Product ${products[1].productName} from cart`, async ({page})=>
        { 
        
        await pdtlistPage.closeAddPopup()
        await cartordPage.viewCart()               
        await cartordPage.itemsAdded(products[0].productName)
        await cartordPage.itemsAdded(products[1].productName) 
        await cartordPage.itemsAdded(products[2].productName)         
        await cartordPage.removeItemfromCart(products[1].productName)
        })

//Adding deleted product again and Checkout
test(`Add product ${products[1].productName} back and Checkout from cart`, async ({page})=>
        { 

        await pdtlistPage.closeAddPopup()
        await expect(await pdtlistPage.Products()).toBeVisible()
//Adding products back to Cart
        await pdtlistPage.AddItemtoCart(products[1].productName)
        console.log('Item added to cart Back:', products[1].productName)
        await cartordPage.viewCart()
        await cartordPage.checkOut()
        await expect(await chkoutPage.chkoutpageTitle()).toBeVisible()

      })

//Review the cart and Place Order
test('Place and Confirm Order', async ({page})=>
        { 
            await pdtlistPage.closeAddPopup()
            await cartordPage.viewCart()
            await cartordPage.checkOut()
            await chkoutPage.PlaceOrder('Process the Order to Delivery Addrss')
            await paymentPage.paymentpageTitle()
            await paymentPage.PlaceOrderandConfirm(carddetails.Name,carddetails.CreditCard,carddetails.cvc,carddetails.Month,carddetails.Year)
            await paymentPage.OderConfirmation()
        }

)
})
