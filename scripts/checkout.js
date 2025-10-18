import {renderOrederSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import { loadProducts,loadProductsFetch } from '../data/products.js';
import { loadCart } from '../data/cart.js';
// import '../data/cart-class.js';
// import '../data/backend-practice.js';

import { cart } from '../data/cart.js';


//this is my method using reduce
const cartQuantity = cart.reduce((accumulator, currentValue)=>{
  return accumulator + currentValue.quantity;
},0)

// const cartQuantity = cart.reduce((total, item) => total + item.quantity, 0);

const homeLink = document.querySelector('.js-return-to-home-link');
if (homeLink) {
  homeLink.innerHTML = `${cartQuantity} items`;
}
async function loadPage(){

  try{
    //throw 'error1';

    await loadProductsFetch();

    const value = await new Promise((resolve, reject)=>{
      // throw 'error2';
      loadCart(()=>{
        // reject('error3');
        resolve('value 3');
      });
    });
  } catch(error){
    console.log('Unexpected error, Please try again later.');
  };
  
  renderOrederSummary();
  renderPaymentSummary();


}
loadPage();

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    });
  })
]).then((values)=>{
  console.log(values);
  renderOrederSummary();
  renderPaymentSummary();
});
*/

/*
new Promise((resolve)=>{
  loadProducts(()=>{
    resolve();
  });
}).then(()=>{
  return new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    });
  });
}).then(()=>{
  renderOrederSummary();
  renderPaymentSummary();
});
*/


// loadProducts(()=>{
//   loadCart(() =>{
//     renderOrederSummary();
//     renderPaymentSummary();
//   });
// });
